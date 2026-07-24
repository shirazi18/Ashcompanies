const mongoose = require('mongoose');

const newsPostSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    coverImage: {
      url: { type: String, required: true },
      publicId: { type: String },
    },
    excerpt: { type: String, required: true },
    content: { type: String, required: true },
    isPublished: { type: Boolean, default: true },
    publishedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = mongoose.model('NewsPost', newsPostSchema);
