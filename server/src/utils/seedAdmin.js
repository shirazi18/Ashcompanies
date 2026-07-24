require('dotenv').config();
const connectDB = require('../config/db');
const Admin = require('../models/Admin');

async function seedAdmin() {
  const email = process.env.SEED_ADMIN_EMAIL;
  const password = process.env.SEED_ADMIN_PASSWORD;
  const name = process.env.SEED_ADMIN_NAME || 'Admin';

  if (!email || !password) {
    console.error('Set SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD before running this script.');
    process.exit(1);
  }

  await connectDB();

  const existing = await Admin.findOne({ email: email.toLowerCase() });
  if (existing) {
    console.log(`Admin with email ${email} already exists.`);
    process.exit(0);
  }

  const passwordHash = await Admin.hashPassword(password);
  await Admin.create({ name, email: email.toLowerCase(), passwordHash });

  console.log(`Admin account created for ${email}.`);
  process.exit(0);
}

seedAdmin().catch((err) => {
  console.error(err);
  process.exit(1);
});
