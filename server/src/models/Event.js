const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    coverImage: {
      url: { type: String, required: true },
      publicId: { type: String },
    },
    description: { type: String, required: true },
    location: { type: String, required: true },
    isOnline: { type: Boolean, default: false },
    startDate: { type: Date, required: true },
    endDate: { type: Date },
    registrationUrl: { type: String },
    isPublished: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Event', eventSchema);
