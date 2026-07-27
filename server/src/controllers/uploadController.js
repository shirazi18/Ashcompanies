const asyncHandler = require('../utils/asyncHandler');
const uploadToCloudinary = require('../utils/uploadToCloudinary');

const uploadImage = asyncHandler(async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file provided' });
  }

  const resourceType = req.file.mimetype.startsWith('image/') ? 'image' : 'raw';
  const result = await uploadToCloudinary(req.file.buffer, 'ash-academy', resourceType);
  res.status(201).json({ url: result.secure_url, publicId: result.public_id, filename: req.file.originalname });
});

module.exports = { uploadImage };
