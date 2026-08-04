const mongoose = require('mongoose');

const imageSchema = new mongoose.Schema(
  {
    url: { type: String, required: true },
    publicId: { type: String },
  },
  { _id: false }
);

const fileSchema = new mongoose.Schema(
  {
    url: { type: String, required: true },
    publicId: { type: String },
    filename: { type: String },
  },
  { _id: false }
);

const purchaseLinkSchema = new mongoose.Schema(
  {
    platform: { type: String, required: true },
    url: { type: String, required: true },
  },
  { _id: false }
);

const versionSchema = new mongoose.Schema(
  {
    price: { type: Number, min: 0 },
    currency: { type: String, default: 'USD' },
    purchaseLinks: [purchaseLinkSchema],
  },
  { _id: false }
);

const guideSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    coverImage: { type: imageSchema, required: true },
    category: { type: String, trim: true },
    language: { type: String, default: 'English', trim: true },
    fullDescription: { type: String, required: true },
    previewFile: { type: fileSchema },
    shortVersion: { type: versionSchema },
    longVersion: { type: versionSchema },
    isPublished: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Guide', guideSchema);
