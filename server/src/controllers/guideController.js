const asyncHandler = require('../utils/asyncHandler');
const slugify = require('../utils/slugify');
const Guide = require('../models/Guide');

async function uniqueSlug(title, excludeId) {
  const base = slugify(title);
  let slug = base;
  let counter = 1;

  while (await Guide.findOne({ slug, _id: { $ne: excludeId } })) {
    slug = `${base}-${counter}`;
    counter += 1;
  }

  return slug;
}

const getGuides = asyncHandler(async (req, res) => {
  const { category, language } = req.query;
  const filter = { isPublished: true };
  if (category) filter.category = category;
  if (language) filter.language = language;

  const guides = await Guide.find(filter).sort({ createdAt: -1 });
  res.json(guides);
});

const getAllGuidesAdmin = asyncHandler(async (req, res) => {
  const guides = await Guide.find().sort({ createdAt: -1 });
  res.json(guides);
});

const getGuideBySlug = asyncHandler(async (req, res) => {
  const guide = await Guide.findOne({ slug: req.params.slug, isPublished: true });

  if (!guide) {
    return res.status(404).json({ message: 'Guide not found' });
  }

  res.json(guide);
});

const getGuidePreview = asyncHandler(async (req, res) => {
  const guide = await Guide.findOne({ slug: req.params.slug, isPublished: true });

  if (!guide || !guide.previewFile?.url) {
    return res.status(404).json({ message: 'Preview not found' });
  }

  const upstream = await fetch(guide.previewFile.url);

  if (!upstream.ok) {
    return res.status(502).json({ message: 'Could not fetch preview file' });
  }

  const filename = guide.previewFile.filename || `${guide.slug}-preview.pdf`;
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);

  const buffer = Buffer.from(await upstream.arrayBuffer());
  res.send(buffer);
});

const createGuide = asyncHandler(async (req, res) => {
  const slug = await uniqueSlug(req.body.title);
  const guide = await Guide.create({ ...req.body, slug });
  res.status(201).json(guide);
});

const updateGuide = asyncHandler(async (req, res) => {
  const guide = await Guide.findById(req.params.id);

  if (!guide) {
    return res.status(404).json({ message: 'Guide not found' });
  }

  const updates = { ...req.body };
  if (updates.title && updates.title !== guide.title) {
    updates.slug = await uniqueSlug(updates.title, guide._id);
  }

  Object.assign(guide, updates);
  await guide.save();
  res.json(guide);
});

const deleteGuide = asyncHandler(async (req, res) => {
  const guide = await Guide.findByIdAndDelete(req.params.id);

  if (!guide) {
    return res.status(404).json({ message: 'Guide not found' });
  }

  res.json({ message: 'Guide deleted' });
});

module.exports = {
  getGuides,
  getAllGuidesAdmin,
  getGuideBySlug,
  getGuidePreview,
  createGuide,
  updateGuide,
  deleteGuide,
};
