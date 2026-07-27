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

const guideSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    coverImage: { type: imageSchema, required: true },
    shortDescription: { type: String, required: true },
    fullDescription: { type: String, required: true },
    previewFile: { type: fileSchema },
    price: { type: Number, required: true, min: 0 },
    currency: { type: String, default: 'USD' },
    salesPlatform: { type: String, required: true },
    externalUrl: { type: String, required: true },
    isPublished: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Guide', guideSchema);
