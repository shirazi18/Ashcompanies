const express = require('express');
const verifyJWT = require('../middleware/auth');
const upload = require('../middleware/upload');
const { uploadImage } = require('../controllers/uploadController');

const router = express.Router();

router.post('/', verifyJWT, upload.single('image'), uploadImage);

module.exports = router;
