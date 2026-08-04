const asyncHandler = require('../utils/asyncHandler');
const slugify = require('../utils/slugify');
const Course = require('../models/Course');

async function uniqueSlug(title, excludeId) {
  const base = slugify(title);
  let slug = base;
  let counter = 1;

  while (await Course.findOne({ slug, _id: { $ne: excludeId } })) {
    slug = `${base}-${counter}`;
    counter += 1;
  }

  return slug;
}

const getCourses = asyncHandler(async (req, res) => {
  const { featured, category, level, language } = req.query;
  const filter = { isPublished: true };

  if (featured === 'true') filter.isFeatured = true;
  if (category) filter.category = category;
  if (level) filter.level = level;
  if (language) filter.language = language;

  const courses = await Course.find(filter).sort({ createdAt: -1 });
  res.json(courses);
});

const getAllCoursesAdmin = asyncHandler(async (req, res) => {
  const courses = await Course.find().sort({ createdAt: -1 });
  res.json(courses);
});

const getCourseBySlug = asyncHandler(async (req, res) => {
  const course = await Course.findOne({ slug: req.params.slug, isPublished: true });

  if (!course) {
    return res.status(404).json({ message: 'Course not found' });
  }

  res.json(course);
});

const getCourseMaterial = asyncHandler(async (req, res) => {
  const course = await Course.findOne({ slug: req.params.slug, isPublished: true });

  if (!course || !course.materialPdf?.url) {
    return res.status(404).json({ message: 'Course material not found' });
  }

  const upstream = await fetch(course.materialPdf.url);

  if (!upstream.ok) {
    return res.status(502).json({ message: 'Could not fetch course material' });
  }

  const filename = course.materialPdf.filename || `${course.slug}.pdf`;
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);

  const buffer = Buffer.from(await upstream.arrayBuffer());
  res.send(buffer);
});

const createCourse = asyncHandler(async (req, res) => {
  const slug = await uniqueSlug(req.body.title);
  const course = await Course.create({ ...req.body, slug });
  res.status(201).json(course);
});

const updateCourse = asyncHandler(async (req, res) => {
  const course = await Course.findById(req.params.id);

  if (!course) {
    return res.status(404).json({ message: 'Course not found' });
  }

  const updates = { ...req.body };
  if (updates.title && updates.title !== course.title) {
    updates.slug = await uniqueSlug(updates.title, course._id);
  }

  Object.assign(course, updates);
  await course.save();
  res.json(course);
});

const deleteCourse = asyncHandler(async (req, res) => {
  const course = await Course.findByIdAndDelete(req.params.id);

  if (!course) {
    return res.status(404).json({ message: 'Course not found' });
  }

  res.json({ message: 'Course deleted' });
});

const toggleFeatured = asyncHandler(async (req, res) => {
  const course = await Course.findById(req.params.id);

  if (!course) {
    return res.status(404).json({ message: 'Course not found' });
  }

  course.isFeatured = !course.isFeatured;
  await course.save();
  res.json(course);
});

module.exports = {
  getCourses,
  getAllCoursesAdmin,
  getCourseBySlug,
  getCourseMaterial,
  createCourse,
  updateCourse,
  deleteCourse,
  toggleFeatured,
};
