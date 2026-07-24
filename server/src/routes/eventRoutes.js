const express = require('express');
const verifyJWT = require('../middleware/auth');
const {
  getEvents,
  getAllEventsAdmin,
  getEventBySlug,
  createEvent,
  updateEvent,
  deleteEvent,
} = require('../controllers/eventController');

const router = express.Router();

router.get('/', getEvents);
router.get('/admin', verifyJWT, getAllEventsAdmin);
router.get('/:slug', getEventBySlug);
router.post('/', verifyJWT, createEvent);
router.put('/:id', verifyJWT, updateEvent);
router.delete('/:id', verifyJWT, deleteEvent);

module.exports = router;
