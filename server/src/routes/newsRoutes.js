const express = require('express');
const verifyJWT = require('../middleware/auth');
const {
  getNews,
  getAllNewsAdmin,
  getNewsBySlug,
  createNews,
  updateNews,
  deleteNews,
} = require('../controllers/newsController');

const router = express.Router();

router.get('/', getNews);
router.get('/admin', verifyJWT, getAllNewsAdmin);
router.get('/:slug', getNewsBySlug);
router.post('/', verifyJWT, createNews);
router.put('/:id', verifyJWT, updateNews);
router.delete('/:id', verifyJWT, deleteNews);

module.exports = router;
