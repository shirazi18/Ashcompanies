const asyncHandler = require('../utils/asyncHandler');
const slugify = require('../utils/slugify');
const NewsPost = require('../models/NewsPost');

async function uniqueSlug(title, excludeId) {
  const base = slugify(title);
  let slug = base;
  let counter = 1;

  while (await NewsPost.findOne({ slug, _id: { $ne: excludeId } })) {
    slug = `${base}-${counter}`;
    counter += 1;
  }

  return slug;
}

const getNews = asyncHandler(async (req, res) => {
  const posts = await NewsPost.find({ isPublished: true }).sort({ publishedAt: -1 });
  res.json(posts);
});

const getAllNewsAdmin = asyncHandler(async (req, res) => {
  const posts = await NewsPost.find().sort({ publishedAt: -1 });
  res.json(posts);
});

const getNewsBySlug = asyncHandler(async (req, res) => {
  const post = await NewsPost.findOne({ slug: req.params.slug, isPublished: true });

  if (!post) {
    return res.status(404).json({ message: 'News post not found' });
  }

  res.json(post);
});

const createNews = asyncHandler(async (req, res) => {
  const slug = await uniqueSlug(req.body.title);
  const post = await NewsPost.create({ ...req.body, slug });
  res.status(201).json(post);
});

const updateNews = asyncHandler(async (req, res) => {
  const post = await NewsPost.findById(req.params.id);

  if (!post) {
    return res.status(404).json({ message: 'News post not found' });
  }

  const updates = { ...req.body };
  if (updates.title && updates.title !== post.title) {
    updates.slug = await uniqueSlug(updates.title, post._id);
  }

  Object.assign(post, updates);
  await post.save();
  res.json(post);
});

const deleteNews = asyncHandler(async (req, res) => {
  const post = await NewsPost.findByIdAndDelete(req.params.id);

  if (!post) {
    return res.status(404).json({ message: 'News post not found' });
  }

  res.json({ message: 'News post deleted' });
});

module.exports = { getNews, getAllNewsAdmin, getNewsBySlug, createNews, updateNews, deleteNews };
