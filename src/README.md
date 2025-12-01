# Health & Wellness Application

A comprehensive health and wellness tracking system built with React, Supabase, and Tailwind CSS. Track workouts, meals, mood, BMI, and visualize your progress with beautiful charts.

## 🎯 Features

### User Features
- ✅ **User Authentication** - Secure registration and login with password encryption
- 🏋️ **Workout Tracker** - Log exercises with duration and calories burned (full CRUD)
- 🍽️ **Meal Tracker** - Track meals with calorie and macronutrient information (full CRUD)
- 😊 **Mood & Energy Tracker** - Monitor daily mood and energy levels
- 📊 **BMI Calculator** - Calculate and track Body Mass Index over time
- 📈 **Progress Charts** - Visualize data with Chart.js (workouts, calories, mood, BMI)
- 💡 **Health Tips** - Get personalized wellness advice
- 👤 **Profile Management** - Update personal info and wellness goals
- 📱 **Fully Responsive** - Works perfectly on desktop, tablet, and mobile

### Admin Features
- 📊 **Admin Dashboard** - View system statistics and analytics
- 👥 **User Management** - View, search, and manage all users
- 💡 **Health Tips Management** - Create and publish health tips
- 📈 **System Reports** - Track overall platform usage

### Technical Features
- 🎨 **Sliding Sidebar** - Smooth sidebar that expands on hover
- 🔒 **Logout Confirmation** - Confirms before logging out
- 🌐 **RESTful API** - Clean API architecture with Supabase backend
- ⚡ **Dynamic Loading** - AJAX data fetching for smooth UX
- 📊 **Data Visualization** - Interactive charts with Chart.js
- 🎯 **Role-Based Access** - User and admin role management

## 🏗️ Architecture

### Frontend
- **React** - Component-based UI
- **Tailwind CSS** - Modern, responsive styling
- **Chart.js** - Data visualization
- **TypeScript** - Type-safe development

### Backend
- **Supabase** - Backend as a Service
- **Supabase Auth** - User authentication
- **Hono Server** - Edge functions for API
- **KV Store** - Key-value data storage

## 📁 File Structure

```
/
├── App.tsx                          # Main application component
├── components/
│   ├── Login.tsx                    # Login page
│   ├── Register.tsx                 # Registration page
│   ├── Sidebar.tsx                  # Sliding sidebar navigation
│   ├── LogoutDialog.tsx             # Logout confirmation modal
│   ├── UserDashboard.tsx            # User dashboard overview
│   ├── WorkoutTracker.tsx           # Workout CRUD interface
│   ├── MealTracker.tsx              # Meal tracking with calorie calculation
│   ├── MoodTracker.tsx              # Mood and energy logging
│   ├── BMICalculator.tsx            # BMI calculator and history
│   ├── ProgressCharts.tsx           # Data visualization charts
│   ├── HealthTips.tsx               # Health tips display
│   ├── Profile.tsx                  # User profile management
│   ├── AdminDashboard.tsx           # Admin statistics dashboard
│   ├── UserManagement.tsx           # Admin user management
│   └── AdminHealthTips.tsx          # Admin tips management
├── utils/
│   ├── api.ts                       # API helper functions
│   ├── auth.ts                      # Authentication utilities
│   └── setupDemo.ts                 # Demo account setup guide
├── supabase/functions/server/
│   └── index.tsx                    # Backend API server
└── styles/
    └── globals.css                  # Global styles and theme
```

## 🔌 API Endpoints

### Authentication
- `POST /signup` - Create new user account

### User Profile
- `GET /user/profile` - Get user profile
- `PUT /user/profile` - Update user profile

### Workouts
- `POST /workouts` - Create workout
- `GET /workouts` - Get all workouts
- `PUT /workouts/:id` - Update workout
- `DELETE /workouts/:id` - Delete workout

### Meals
- `POST /meals` - Create meal
- `GET /meals` - Get all meals
- `PUT /meals/:id` - Update meal
- `DELETE /meals/:id` - Delete meal

### Mood Logs
- `POST /moods` - Create mood log
- `GET /moods` - Get all mood logs

### BMI
- `POST /bmi` - Create BMI record
- `GET /bmi` - Get all BMI records

### Health Tips
- `GET /health-tips` - Get all health tips
- `POST /admin/health-tips` - Create health tip (admin only)

### Admin
- `GET /admin/users` - Get all users (admin only)
- `DELETE /admin/users/:id` - Delete user (admin only)
- `GET /admin/stats` - Get system statistics (admin only)

## 🚀 Getting Started

### Demo Credentials

**Regular User:**
- Email: `user@demo.com`
- Password: `password123`

**Admin User:**
- Email: `admin@demo.com`
- Password: `admin123`

### Creating Demo Accounts

1. Use the registration form to create a new account
2. For admin access, you'll need to create the account via API:

```bash
# Create admin account (requires server access)
curl -X POST https://{projectId}.supabase.co/functions/v1/make-server-38caf124/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@demo.com",
    "password": "admin123",
    "name": "Admin User",
    "role": "admin"
  }'
```

## 📊 Database Schema (KV Store)

### Users
- Key: `user:{email}` or `user:id:{userId}`
- Value: `{ id, email, name, role, created_at }`

### Profiles
- Key: `profile:{userId}`
- Value: `{ userId, age, gender, goal, activity_level }`

### Workouts
- Key: `workout:{userId}:{id}`
- Value: `{ id, userId, date, exercise, duration, calories_burned, notes, created_at }`

### Meals
- Key: `meal:{userId}:{id}`
- Value: `{ id, userId, date, meal_type, food, calories, protein, carbs, fat, created_at }`

### Mood Logs
- Key: `mood:{userId}:{id}`
- Value: `{ id, userId, date, mood, energy_level, notes, created_at }`

### BMI Records
- Key: `bmi:{userId}:{id}`
- Value: `{ id, userId, date, weight, height, bmi, created_at }`

### Health Tips
- Key: `health_tip:{id}`
- Value: `{ id, title, content, category, author, created_at }`

## 🎨 Features Breakdown

### 1. User Authentication
- Secure signup and login using Supabase Auth
- Password hashing (handled by Supabase)
- Session management with local storage
- Protected routes based on authentication status

### 2. Workout Tracking
- Add, edit, delete workouts
- Track exercise type, duration, and calories burned
- Add optional notes
- View workout history sorted by date

### 3. Meal Tracking
- Log meals by type (breakfast, lunch, dinner, snack)
- Track calories, protein, carbs, and fats
- View today's total calories
- View all-time calorie intake
- Full CRUD operations

### 4. Mood & Energy Tracking
- Log daily mood (great, good, okay, bad, terrible)
- Track energy level (1-10 scale)
- Add notes about your day
- View mood history with visual indicators

### 5. BMI Calculator
- Calculate BMI from weight and height
- Save BMI records over time
- View BMI history and trends
- See BMI category (underweight, normal, overweight, obese)

### 6. Progress Visualization
- **Workout Chart** - Calories burned over last 7 days (bar chart)
- **Calorie Chart** - Daily intake over last 7 days (line chart)
- **Mood Chart** - Energy level trend over last 7 days (line chart)
- **BMI Chart** - BMI progress over time (line chart)

### 7. Health Tips
- View curated health tips
- Tips categorized by: nutrition, fitness, mental health, sleep
- Personalized reminders based on user goals
- Admin can create and publish new tips

### 8. Admin Dashboard
- System-wide statistics
- User activity metrics
- Total counts for all entities
- Quick action buttons

### 9. User Management (Admin)
- View all registered users
- Search users by name or email
- Delete user accounts
- View user roles and join dates

## 🎯 Usage Guide

### For Users

1. **Getting Started**
   - Register a new account or login
   - Complete your profile with age, gender, and goals
   - Start tracking your wellness journey!

2. **Track Workouts**
   - Click "Workouts" in sidebar
   - Add new workout with details
   - Edit or delete existing workouts

3. **Track Meals**
   - Click "Meals" in sidebar
   - Log your meals throughout the day
   - Monitor calorie intake

4. **Monitor Mood**
   - Click "Mood Tracker" in sidebar
   - Log your daily mood and energy
   - Track patterns over time

5. **Calculate BMI**
   - Click "BMI Calculator" in sidebar
   - Enter weight and height
   - Save records to track progress

6. **View Progress**
   - Click "Progress" in sidebar
   - Analyze charts and trends
   - Use insights to improve your health

### For Admins

1. **View Dashboard**
   - Click "Admin Dashboard" for system overview
   - View total users, workouts, meals, etc.

2. **Manage Users**
   - Click "Manage Users"
   - Search for specific users
   - Delete accounts if needed

3. **Create Health Tips**
   - Click "Manage Tips"
   - Create new tips with category
   - Publish advice for all users

## 🔐 Security Features

- Password encryption via Supabase Auth
- Protected API routes requiring authentication
- Role-based access control (user vs admin)
- Secure token-based authentication
- Server-side validation

## 📱 Responsive Design

- Mobile-first approach
- Sliding sidebar collapses on mobile
- Touch-friendly interfaces
- Responsive tables and charts
- Optimized for all screen sizes

## 🎨 UI/UX Features

- Clean, modern design
- Smooth transitions and animations
- Color-coded categories
- Intuitive navigation
- Loading states
- Error handling
- Success/error messages
- Confirmation dialogs for destructive actions

## 🚀 Performance

- Lazy loading of data
- Efficient chart rendering
- Optimized API calls
- Client-side caching with localStorage
- Minimal re-renders with React best practices

## 🛠️ Technologies Used

- **React** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Supabase** - Backend & Auth
- **Hono** - Server framework
- **Chart.js** - Data visualization
- **Lucide React** - Icons
- **Deno** - Server runtime

## 📝 Notes

- This is a prototype/demo application
- Not intended for production use with sensitive health data
- Email confirmations are auto-confirmed (no email server configured)
- Data is stored in Supabase KV store (key-value pairs)
- All timestamps are in ISO format

## 🎉 Future Enhancements

- Email/SMS reminders for wellness activities
- Social features (friends, challenges)
- Integration with fitness APIs (Fitbit, Apple Health)
- Nutrition database API integration
- Exercise video tutorials
- Goal setting and achievements
- Export data to PDF/CSV
- Dark mode support
- Multi-language support

---

**Built with ❤️ for health and wellness tracking**
