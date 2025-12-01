// Demo Setup Script
// This file contains instructions for creating demo accounts

/*
To create demo accounts, you can use the registration form or run these API calls:

1. Create a regular user:
POST https://{projectId}.supabase.co/functions/v1/make-server-38caf124/signup
{
  "email": "user@demo.com",
  "password": "password123",
  "name": "Demo User",
  "role": "user"
}

2. Create an admin user:
POST https://{projectId}.supabase.co/functions/v1/make-server-38caf124/signup
{
  "email": "admin@demo.com",
  "password": "admin123",
  "name": "Admin User",
  "role": "admin"
}

Demo Credentials:
- Regular User: user@demo.com / password123
- Admin User: admin@demo.com / admin123
*/

export const DEMO_CREDENTIALS = {
  user: {
    email: 'user@demo.com',
    password: 'password123',
  },
  admin: {
    email: 'admin@demo.com',
    password: 'admin123',
  },
};
