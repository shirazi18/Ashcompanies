const express = require('express');
const verifyJWT = require('../middleware/auth');
const {
  getGuides,
  getAllGuidesAdmin,
  getGuideBySlug,
  getGuidePreview,
  createGuide,
  updateGuide,
  deleteGuide,
} = require('../controllers/guideController');

const router = express.Router();

router.get('/', getGuides);
router.get('/admin', verifyJWT, getAllGuidesAdmin);
router.get('/:slug/preview', getGuidePreview);
router.get('/:slug', getGuideBySlug);
router.post('/', verifyJWT, createGuide);
router.put('/:id', verifyJWT, updateGuide);
router.delete('/:id', verifyJWT, deleteGuide);

module.exports = router;
