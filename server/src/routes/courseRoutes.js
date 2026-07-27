const express = require('express');
const verifyJWT = require('../middleware/auth');
const {
  getCourses,
  getAllCoursesAdmin,
  getCourseBySlug,
  getCourseMaterial,
  createCourse,
  updateCourse,
  deleteCourse,
  toggleFeatured,
} = require('../controllers/courseController');

const router = express.Router();

router.get('/', getCourses);
router.get('/admin', verifyJWT, getAllCoursesAdmin);
router.get('/:slug/material', getCourseMaterial);
router.get('/:slug', getCourseBySlug);
router.post('/', verifyJWT, createCourse);
router.put('/:id', verifyJWT, updateCourse);
router.delete('/:id', verifyJWT, deleteCourse);
router.patch('/:id/feature', verifyJWT, toggleFeatured);

module.exports = router;
