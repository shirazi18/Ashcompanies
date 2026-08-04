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

const curriculumSectionSchema = new mongoose.Schema(
  {
    sectionTitle: { type: String, required: true },
    lessons: [{ type: String }],
  },
  { _id: false }
);

const faqSchema = new mongoose.Schema(
  {
    question: { type: String, required: true },
    answer: { type: String, required: true },
  },
  { _id: false }
);

const instructorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    bio: { type: String },
    image: { type: String },
  },
  { _id: false }
);

const courseSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    coverImage: { type: imageSchema, required: true },
    promoVideoUrl: { type: String },
    materialPdf: { type: fileSchema },
    shortDescription: { type: String, required: true },
    fullDescription: { type: String, required: true },
    category: { type: String, required: true },
    language: { type: String, default: 'English', trim: true },
    level: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'], required: true },
    duration: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    currency: { type: String, default: 'USD' },
    salesPlatform: { type: String, required: true },
    externalUrl: { type: String, required: true },
    whoIsThisFor: [{ type: String }],
    whatYouWillLearn: [{ type: String }],
    curriculum: [curriculumSectionSchema],
    instructor: instructorSchema,
    faqs: [faqSchema],
    isFeatured: { type: Boolean, default: false },
    isPublished: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Course', courseSchema);
