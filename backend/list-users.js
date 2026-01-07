/**
 * Script to list all users in the database
 * Usage: node list-users.js
 */

require('dotenv').config();
const { sequelize } = require('./config/database');
const User = require('./models/User');

const listUsers = async () => {
  try {
    // Connect to database
    await sequelize.authenticate();
    console.log('✅ Connected to database');

    // Sync models
    await sequelize.sync();

    // Get all users
    const users = await User.findAll({
      attributes: ['id', 'username', 'email', 'role', 'createdAt'],
      order: [['createdAt', 'DESC']]
    });

    if (users.length === 0) {
      console.log('📭 No users found in the database.');
      console.log('');
      console.log('💡 Create an admin user with:');
      console.log('   node create-admin.js');
      process.exit(0);
    }

    console.log(`\n📋 Found ${users.length} user(s):\n`);
    console.log('─'.repeat(80));
    
    users.forEach((user, index) => {
      console.log(`${index + 1}. Username: ${user.username}`);
      console.log(`   Email: ${user.email}`);
      console.log(`   Role: ${user.role}`);
      console.log(`   Created: ${user.createdAt.toLocaleString()}`);
      console.log('─'.repeat(80));
    });

    console.log('\n💡 To create a new admin user:');
    console.log('   node create-admin.js [username] [email] [password]\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error listing users:', error.message);
    process.exit(1);
  }
};

listUsers();
