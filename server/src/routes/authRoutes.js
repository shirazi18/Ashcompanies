const express = require('express');
const { login, getMe, changePassword } = require('../controllers/authController');
const verifyJWT = require('../middleware/auth');

const router = express.Router();

router.post('/login', login);
router.get('/me', verifyJWT, getMe);
router.put('/change-password', verifyJWT, changePassword);

module.exports = router;
