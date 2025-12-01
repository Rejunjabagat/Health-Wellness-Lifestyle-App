import { Hono } from 'npm:hono';
import { cors } from 'npm:hono/cors';
import { logger } from 'npm:hono/logger';
import { createClient } from 'jsr:@supabase/supabase-js@2';
import * as kv from './kv_store.tsx';
import * as bcrypt from 'https://deno.land/x/bcrypt@v0.4.1/mod.ts';

const app = new Hono();

app.use('*', cors());
app.use('*', logger(console.log));

const supabase = createClient(
  Deno.env.get('SUPABASE_URL') ?? '',
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
);

// Helper function to generate unique ID
function generateId() {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

// Helper function to get user from token
async function getUserFromToken(authHeader: string | null) {
  if (!authHeader) return null;
  const token = authHeader.split(' ')[1];
  if (!token) return null;
  
  const { data: { user }, error } = await supabase.auth.getUser(token);
  if (error || !user) return null;
  
  return user;
}

// ==================== AUTH ROUTES ====================

// Sign up
app.post('/make-server-38caf124/signup', async (c) => {
  try {
    const { email, password, name, role = 'user' } = await c.req.json();
    
    if (!email || !password || !name) {
      return c.json({ error: 'Missing required fields' }, 400);
    }
    
    // Check if user already exists
    const existingUser = await kv.get(`user:${email}`);
    if (existingUser) {
      return c.json({ error: 'User already exists' }, 400);
    }
    
    // Create user in Supabase Auth
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true, // Auto-confirm since email server not configured
      user_metadata: { name, role }
    });
    
    if (error) {
      console.log('Signup error during user creation:', error);
      return c.json({ error: error.message }, 400);
    }
    
    // Store user data in KV
    const userId = data.user.id;
    const userData = {
      id: userId,
      email,
      name,
      role,
      created_at: new Date().toISOString()
    };
    
    await kv.set(`user:${email}`, userData);
    await kv.set(`user:id:${userId}`, userData);
    
    // Create default profile
    const profileData = {
      userId,
      age: null,
      gender: null,
      goal: null,
      activity_level: 'moderate'
    };
    await kv.set(`profile:${userId}`, profileData);
    
    return c.json({ success: true, user: userData });
  } catch (error) {
    console.log('Signup error:', error);
    return c.json({ error: 'Signup failed' }, 500);
  }
});

// Login handled by Supabase client in frontend

// ==================== USER PROFILE ROUTES ====================

// Get user profile
app.get('/make-server-38caf124/user/profile', async (c) => {
  try {
    const user = await getUserFromToken(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const profile = await kv.get(`profile:${user.id}`);
    const userData = await kv.get(`user:id:${user.id}`);
    
    return c.json({ 
      success: true, 
      profile: profile || {},
      user: userData 
    });
  } catch (error) {
    console.log('Get profile error:', error);
    return c.json({ error: 'Failed to get profile' }, 500);
  }
});

// Update user profile
app.put('/make-server-38caf124/user/profile', async (c) => {
  try {
    const user = await getUserFromToken(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const updates = await c.req.json();
    const existingProfile = await kv.get(`profile:${user.id}`) || {};
    
    const updatedProfile = {
      ...existingProfile,
      ...updates,
      userId: user.id
    };
    
    await kv.set(`profile:${user.id}`, updatedProfile);
    
    return c.json({ success: true, profile: updatedProfile });
  } catch (error) {
    console.log('Update profile error:', error);
    return c.json({ error: 'Failed to update profile' }, 500);
  }
});

// ==================== WORKOUT ROUTES ====================

// Create workout
app.post('/make-server-38caf124/workouts', async (c) => {
  try {
    const user = await getUserFromToken(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const data = await c.req.json();
    const id = generateId();
    const workout = {
      id,
      userId: user.id,
      date: data.date || new Date().toISOString().split('T')[0],
      exercise: data.exercise,
      duration: data.duration,
      calories_burned: data.calories_burned,
      notes: data.notes || '',
      created_at: new Date().toISOString()
    };
    
    await kv.set(`workout:${user.id}:${id}`, workout);
    
    return c.json({ success: true, workout });
  } catch (error) {
    console.log('Create workout error:', error);
    return c.json({ error: 'Failed to create workout' }, 500);
  }
});

// Get workouts
app.get('/make-server-38caf124/workouts', async (c) => {
  try {
    const user = await getUserFromToken(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const workouts = await kv.getByPrefix(`workout:${user.id}:`);
    
    return c.json({ success: true, workouts: workouts || [] });
  } catch (error) {
    console.log('Get workouts error:', error);
    return c.json({ error: 'Failed to get workouts' }, 500);
  }
});

// Update workout
app.put('/make-server-38caf124/workouts/:id', async (c) => {
  try {
    const user = await getUserFromToken(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const id = c.req.param('id');
    const updates = await c.req.json();
    const existing = await kv.get(`workout:${user.id}:${id}`);
    
    if (!existing) {
      return c.json({ error: 'Workout not found' }, 404);
    }
    
    const updated = { ...existing, ...updates };
    await kv.set(`workout:${user.id}:${id}`, updated);
    
    return c.json({ success: true, workout: updated });
  } catch (error) {
    console.log('Update workout error:', error);
    return c.json({ error: 'Failed to update workout' }, 500);
  }
});

// Delete workout
app.delete('/make-server-38caf124/workouts/:id', async (c) => {
  try {
    const user = await getUserFromToken(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const id = c.req.param('id');
    await kv.del(`workout:${user.id}:${id}`);
    
    return c.json({ success: true });
  } catch (error) {
    console.log('Delete workout error:', error);
    return c.json({ error: 'Failed to delete workout' }, 500);
  }
});

// ==================== MEAL ROUTES ====================

// Create meal
app.post('/make-server-38caf124/meals', async (c) => {
  try {
    const user = await getUserFromToken(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const data = await c.req.json();
    const id = generateId();
    const meal = {
      id,
      userId: user.id,
      date: data.date || new Date().toISOString().split('T')[0],
      meal_type: data.meal_type,
      food: data.food,
      calories: data.calories,
      protein: data.protein || 0,
      carbs: data.carbs || 0,
      fat: data.fat || 0,
      created_at: new Date().toISOString()
    };
    
    await kv.set(`meal:${user.id}:${id}`, meal);
    
    return c.json({ success: true, meal });
  } catch (error) {
    console.log('Create meal error:', error);
    return c.json({ error: 'Failed to create meal' }, 500);
  }
});

// Get meals
app.get('/make-server-38caf124/meals', async (c) => {
  try {
    const user = await getUserFromToken(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const meals = await kv.getByPrefix(`meal:${user.id}:`);
    
    return c.json({ success: true, meals: meals || [] });
  } catch (error) {
    console.log('Get meals error:', error);
    return c.json({ error: 'Failed to get meals' }, 500);
  }
});

// Update meal
app.put('/make-server-38caf124/meals/:id', async (c) => {
  try {
    const user = await getUserFromToken(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const id = c.req.param('id');
    const updates = await c.req.json();
    const existing = await kv.get(`meal:${user.id}:${id}`);
    
    if (!existing) {
      return c.json({ error: 'Meal not found' }, 404);
    }
    
    const updated = { ...existing, ...updates };
    await kv.set(`meal:${user.id}:${id}`, updated);
    
    return c.json({ success: true, meal: updated });
  } catch (error) {
    console.log('Update meal error:', error);
    return c.json({ error: 'Failed to update meal' }, 500);
  }
});

// Delete meal
app.delete('/make-server-38caf124/meals/:id', async (c) => {
  try {
    const user = await getUserFromToken(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const id = c.req.param('id');
    await kv.del(`meal:${user.id}:${id}`);
    
    return c.json({ success: true });
  } catch (error) {
    console.log('Delete meal error:', error);
    return c.json({ error: 'Failed to delete meal' }, 500);
  }
});

// ==================== MOOD ROUTES ====================

// Create mood log
app.post('/make-server-38caf124/moods', async (c) => {
  try {
    const user = await getUserFromToken(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const data = await c.req.json();
    const id = generateId();
    const mood = {
      id,
      userId: user.id,
      date: data.date || new Date().toISOString().split('T')[0],
      mood: data.mood,
      energy_level: data.energy_level,
      notes: data.notes || '',
      created_at: new Date().toISOString()
    };
    
    await kv.set(`mood:${user.id}:${id}`, mood);
    
    return c.json({ success: true, mood });
  } catch (error) {
    console.log('Create mood error:', error);
    return c.json({ error: 'Failed to create mood log' }, 500);
  }
});

// Get moods
app.get('/make-server-38caf124/moods', async (c) => {
  try {
    const user = await getUserFromToken(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const moods = await kv.getByPrefix(`mood:${user.id}:`);
    
    return c.json({ success: true, moods: moods || [] });
  } catch (error) {
    console.log('Get moods error:', error);
    return c.json({ error: 'Failed to get moods' }, 500);
  }
});

// ==================== BMI ROUTES ====================

// Create BMI record
app.post('/make-server-38caf124/bmi', async (c) => {
  try {
    const user = await getUserFromToken(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const data = await c.req.json();
    const id = generateId();
    
    // Calculate BMI
    const heightInMeters = data.height / 100;
    const bmi = data.weight / (heightInMeters * heightInMeters);
    
    const bmiRecord = {
      id,
      userId: user.id,
      date: data.date || new Date().toISOString().split('T')[0],
      weight: data.weight,
      height: data.height,
      bmi: parseFloat(bmi.toFixed(2)),
      created_at: new Date().toISOString()
    };
    
    await kv.set(`bmi:${user.id}:${id}`, bmiRecord);
    
    return c.json({ success: true, bmi: bmiRecord });
  } catch (error) {
    console.log('Create BMI error:', error);
    return c.json({ error: 'Failed to create BMI record' }, 500);
  }
});

// Get BMI records
app.get('/make-server-38caf124/bmi', async (c) => {
  try {
    const user = await getUserFromToken(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const records = await kv.getByPrefix(`bmi:${user.id}:`);
    
    return c.json({ success: true, records: records || [] });
  } catch (error) {
    console.log('Get BMI error:', error);
    return c.json({ error: 'Failed to get BMI records' }, 500);
  }
});

// ==================== HEALTH TIPS ROUTES ====================

// Get health tips
app.get('/make-server-38caf124/health-tips', async (c) => {
  try {
    const tips = await kv.getByPrefix('health_tip:');
    
    return c.json({ success: true, tips: tips || [] });
  } catch (error) {
    console.log('Get health tips error:', error);
    return c.json({ error: 'Failed to get health tips' }, 500);
  }
});

// Create health tip (admin only)
app.post('/make-server-38caf124/admin/health-tips', async (c) => {
  try {
    const user = await getUserFromToken(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const userData = await kv.get(`user:id:${user.id}`);
    if (!userData || userData.role !== 'admin') {
      return c.json({ error: 'Admin access required' }, 403);
    }
    
    const data = await c.req.json();
    const id = generateId();
    const tip = {
      id,
      title: data.title,
      content: data.content,
      category: data.category,
      author: userData.name,
      created_at: new Date().toISOString()
    };
    
    await kv.set(`health_tip:${id}`, tip);
    
    return c.json({ success: true, tip });
  } catch (error) {
    console.log('Create health tip error:', error);
    return c.json({ error: 'Failed to create health tip' }, 500);
  }
});

// ==================== ADMIN ROUTES ====================

// Get all users (admin only)
app.get('/make-server-38caf124/admin/users', async (c) => {
  try {
    const user = await getUserFromToken(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const userData = await kv.get(`user:id:${user.id}`);
    if (!userData || userData.role !== 'admin') {
      return c.json({ error: 'Admin access required' }, 403);
    }
    
    const allUsers = await kv.getByPrefix('user:id:');
    
    return c.json({ success: true, users: allUsers || [] });
  } catch (error) {
    console.log('Get users error:', error);
    return c.json({ error: 'Failed to get users' }, 500);
  }
});

// Delete user (admin only)
app.delete('/make-server-38caf124/admin/users/:id', async (c) => {
  try {
    const user = await getUserFromToken(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const userData = await kv.get(`user:id:${user.id}`);
    if (!userData || userData.role !== 'admin') {
      return c.json({ error: 'Admin access required' }, 403);
    }
    
    const targetUserId = c.req.param('id');
    const targetUser = await kv.get(`user:id:${targetUserId}`);
    
    if (!targetUser) {
      return c.json({ error: 'User not found' }, 404);
    }
    
    // Delete user data
    await kv.del(`user:${targetUser.email}`);
    await kv.del(`user:id:${targetUserId}`);
    await kv.del(`profile:${targetUserId}`);
    
    // Delete user's workouts, meals, moods, bmi
    const workouts = await kv.getByPrefix(`workout:${targetUserId}:`);
    const meals = await kv.getByPrefix(`meal:${targetUserId}:`);
    const moods = await kv.getByPrefix(`mood:${targetUserId}:`);
    const bmis = await kv.getByPrefix(`bmi:${targetUserId}:`);
    
    // Delete from Supabase Auth
    await supabase.auth.admin.deleteUser(targetUserId);
    
    return c.json({ success: true });
  } catch (error) {
    console.log('Delete user error:', error);
    return c.json({ error: 'Failed to delete user' }, 500);
  }
});

// Get system statistics (admin only)
app.get('/make-server-38caf124/admin/stats', async (c) => {
  try {
    const user = await getUserFromToken(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const userData = await kv.get(`user:id:${user.id}`);
    if (!userData || userData.role !== 'admin') {
      return c.json({ error: 'Admin access required' }, 403);
    }
    
    const allUsers = await kv.getByPrefix('user:id:');
    const allWorkouts = await kv.getByPrefix('workout:');
    const allMeals = await kv.getByPrefix('meal:');
    const allMoods = await kv.getByPrefix('mood:');
    const allBMIs = await kv.getByPrefix('bmi:');
    const allTips = await kv.getByPrefix('health_tip:');
    
    const stats = {
      total_users: allUsers?.length || 0,
      total_workouts: allWorkouts?.length || 0,
      total_meals: allMeals?.length || 0,
      total_mood_logs: allMoods?.length || 0,
      total_bmi_records: allBMIs?.length || 0,
      total_health_tips: allTips?.length || 0,
      active_users_today: 0 // Could be calculated based on recent activity
    };
    
    return c.json({ success: true, stats });
  } catch (error) {
    console.log('Get stats error:', error);
    return c.json({ error: 'Failed to get statistics' }, 500);
  }
});

Deno.serve(app.fetch);
