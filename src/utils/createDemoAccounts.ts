// Instructions for creating demo accounts
// Copy this code and run it in your browser console after the app loads

export async function createDemoAccounts() {
  const baseUrl = window.location.origin;
  
  console.log('Creating demo accounts...');
  
  try {
    // Create regular user
    const userResponse = await fetch('/api/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'user@demo.com',
        password: 'password123',
        name: 'Demo User',
        role: 'user'
      })
    });
    
    console.log('✓ Created regular user: user@demo.com / password123');
    
    // Create admin user
    const adminResponse = await fetch('/api/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'admin@demo.com',
        password: 'admin123',
        name: 'Admin User',
        role: 'admin'
      })
    });
    
    console.log('✓ Created admin user: admin@demo.com / admin123');
    console.log('✓ Demo accounts created successfully!');
    
  } catch (error) {
    console.error('Error creating demo accounts:', error);
  }
}

// Uncomment to run:
// createDemoAccounts();
