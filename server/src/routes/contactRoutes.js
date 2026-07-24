const express = require('express');
const verifyJWT = require('../middleware/auth');
const { createMessage, getMessages, markAsRead, deleteMessage } = require('../controllers/contactController');

const router = express.Router();

router.post('/', createMessage);
router.get('/', verifyJWT, getMessages);
router.patch('/:id/read', verifyJWT, markAsRead);
router.delete('/:id', verifyJWT, deleteMessage);

module.exports = router;
