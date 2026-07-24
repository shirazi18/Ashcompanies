const asyncHandler = require('../utils/asyncHandler');
const ContactMessage = require('../models/ContactMessage');

const createMessage = asyncHandler(async (req, res) => {
  const { fullName, email, phone, subject, message } = req.body;

  if (!fullName || !email || !subject || !message) {
    return res.status(400).json({ message: 'Full name, email, subject, and message are required' });
  }

  const contactMessage = await ContactMessage.create({ fullName, email, phone, subject, message });
  res.status(201).json(contactMessage);
});

const getMessages = asyncHandler(async (req, res) => {
  const messages = await ContactMessage.find().sort({ createdAt: -1 });
  res.json(messages);
});

const markAsRead = asyncHandler(async (req, res) => {
  const message = await ContactMessage.findByIdAndUpdate(req.params.id, { isRead: true }, { new: true });

  if (!message) {
    return res.status(404).json({ message: 'Message not found' });
  }

  res.json(message);
});

const deleteMessage = asyncHandler(async (req, res) => {
  const message = await ContactMessage.findByIdAndDelete(req.params.id);

  if (!message) {
    return res.status(404).json({ message: 'Message not found' });
  }

  res.json({ message: 'Message deleted' });
});

module.exports = { createMessage, getMessages, markAsRead, deleteMessage };
