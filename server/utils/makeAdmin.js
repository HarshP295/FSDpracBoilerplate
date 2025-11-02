/**
 * Utility script to make a user admin
 * Usage: node server/utils/makeAdmin.js <email>
 */

const fs = require('fs');
const path = require('path');
const usersFile = path.join(__dirname, '../data/users.json');

function readUsers() {
  try {
    return JSON.parse(fs.readFileSync(usersFile, 'utf8'));
  } catch {
    return [];
  }
}

async function makeAdmin(email) {
  try {
    const users = readUsers();
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    
    if (!user) {
      console.error(`User with email ${email} not found!`);
      process.exit(1);
    }

    if (user.role === 'admin') {
      console.log(`User ${user.username} (${user.email}) is already an admin.`);
      return;
    }

    // Update role
    user.role = 'admin';
    user.updatedAt = new Date().toISOString();

    // Save to file
    fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));

    console.log(`✅ Successfully made ${user.username} (${user.email}) an admin!`);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

// Get email from command line arguments
const email = process.argv[2];

if (!email) {
  console.log('Usage: node server/utils/makeAdmin.js <email>');
  console.log('Example: node server/utils/makeAdmin.js user@example.com');
  process.exit(1);
}

makeAdmin(email);

