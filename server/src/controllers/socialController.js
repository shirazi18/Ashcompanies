const asyncHandler = require('../utils/asyncHandler');
const SocialLink = require('../models/SocialLink');

const getSocialLinks = asyncHandler(async (req, res) => {
  const links = await SocialLink.find().sort({ order: 1 });
  res.json(links);
});

const createSocialLink = asyncHandler(async (req, res) => {
  const link = await SocialLink.create(req.body);
  res.status(201).json(link);
});

const updateSocialLink = asyncHandler(async (req, res) => {
  const link = await SocialLink.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!link) {
    return res.status(404).json({ message: 'Social link not found' });
  }

  res.json(link);
});

const deleteSocialLink = asyncHandler(async (req, res) => {
  const link = await SocialLink.findByIdAndDelete(req.params.id);

  if (!link) {
    return res.status(404).json({ message: 'Social link not found' });
  }

  res.json({ message: 'Social link deleted' });
});

module.exports = { getSocialLinks, createSocialLink, updateSocialLink, deleteSocialLink };
