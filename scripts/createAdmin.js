const { MongoClient } = require('mongodb');
const bcrypt = require('bcryptjs');
require('dotenv').config({ path: '.env.local' });

async function createAdmin() {
  const uri = process.env.MONGODB_URI;
  const client = new MongoClient(uri);

  try {
    await client.connect();
    console.log('Connected to MongoDB');

    const db = client.db();
    const users = db.collection('users');

    // Check if admin exists
    const existingAdmin = await users.findOne({ email: 'admin@example.com' });
    
    if (existingAdmin) {
      console.log('Admin already exists!');
      return;
    }

    // Create admin
    const hashedPassword = await bcrypt.hash('admin123', 10);
    
    await users.insertOne({
      name: 'Super Admin',
      email: 'admin@example.com',
      password: hashedPassword,
      role: 'Admin',
      status: 'Active',
      createdAt: new Date()
    });

    console.log('✅ Admin created successfully!');
    console.log('Email: admin@example.com');
    console.log('Password: admin123');

  } catch (error) {
    console.error('Error:', error);
  } finally {
    await client.close();
  }
}

createAdmin();