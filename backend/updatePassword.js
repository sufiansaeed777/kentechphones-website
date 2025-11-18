// Temporary script to update admin password directly
const bcrypt = require('bcryptjs');

async function getHashedPassword() {
  const password = 'Muneeb@2728';
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);
  
  console.log('Update your admin user with this command in MongoDB:');
  console.log('----------------------------------------');
  console.log(`db.users.updateOne({ username: "admin" }, { $set: { password: "${hashedPassword}", tokenVersion: 1 } })`);
  console.log('----------------------------------------');
  console.log('\nOr if using MongoDB Compass, update the admin user document:');
  console.log(`password: ${hashedPassword}`);
  console.log('tokenVersion: 1');
}

getHashedPassword();