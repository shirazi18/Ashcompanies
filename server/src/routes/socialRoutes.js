const express = require('express');
const verifyJWT = require('../middleware/auth');
const {
  getSocialLinks,
  createSocialLink,
  updateSocialLink,
  deleteSocialLink,
} = require('../controllers/socialController');

const router = express.Router();

router.get('/', getSocialLinks);
router.post('/', verifyJWT, createSocialLink);
router.put('/:id', verifyJWT, updateSocialLink);
router.delete('/:id', verifyJWT, deleteSocialLink);

module.exports = router;
