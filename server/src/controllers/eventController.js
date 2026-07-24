const asyncHandler = require('../utils/asyncHandler');
const slugify = require('../utils/slugify');
const Event = require('../models/Event');

async function uniqueSlug(title, excludeId) {
  const base = slugify(title);
  let slug = base;
  let counter = 1;

  while (await Event.findOne({ slug, _id: { $ne: excludeId } })) {
    slug = `${base}-${counter}`;
    counter += 1;
  }

  return slug;
}

const getEvents = asyncHandler(async (req, res) => {
  const events = await Event.find({ isPublished: true }).sort({ startDate: 1 });
  res.json(events);
});

const getAllEventsAdmin = asyncHandler(async (req, res) => {
  const events = await Event.find().sort({ startDate: 1 });
  res.json(events);
});

const getEventBySlug = asyncHandler(async (req, res) => {
  const event = await Event.findOne({ slug: req.params.slug, isPublished: true });

  if (!event) {
    return res.status(404).json({ message: 'Event not found' });
  }

  res.json(event);
});

const createEvent = asyncHandler(async (req, res) => {
  const slug = await uniqueSlug(req.body.title);
  const event = await Event.create({ ...req.body, slug });
  res.status(201).json(event);
});

const updateEvent = asyncHandler(async (req, res) => {
  const event = await Event.findById(req.params.id);

  if (!event) {
    return res.status(404).json({ message: 'Event not found' });
  }

  const updates = { ...req.body };
  if (updates.title && updates.title !== event.title) {
    updates.slug = await uniqueSlug(updates.title, event._id);
  }

  Object.assign(event, updates);
  await event.save();
  res.json(event);
});

const deleteEvent = asyncHandler(async (req, res) => {
  const event = await Event.findByIdAndDelete(req.params.id);

  if (!event) {
    return res.status(404).json({ message: 'Event not found' });
  }

  res.json({ message: 'Event deleted' });
});

module.exports = { getEvents, getAllEventsAdmin, getEventBySlug, createEvent, updateEvent, deleteEvent };
