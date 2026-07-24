const asyncHandler = require('../utils/asyncHandler');
const generateToken = require('../utils/generateToken');
const Admin = require('../models/Admin');

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  const admin = await Admin.findOne({ email: email.toLowerCase() });

  if (!admin || !(await admin.comparePassword(password))) {
    return res.status(401).json({ message: 'Invalid email or password' });
  }

  res.json({
    token: generateToken(admin._id),
    admin: { id: admin._id, name: admin.name, email: admin.email },
  });
});

const getMe = asyncHandler(async (req, res) => {
  res.json({ admin: req.admin });
});

module.exports = { login, getMe };
