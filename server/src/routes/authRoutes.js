const express = require('express');
const { login, getMe } = require('../controllers/authController');
const verifyJWT = require('../middleware/auth');

const router = express.Router();

router.post('/login', login);
router.get('/me', verifyJWT, getMe);

module.exports = router;
