const asyncHandler = require('../utils/asyncHandler');
const uploadToCloudinary = require('../utils/uploadToCloudinary');

const uploadImage = asyncHandler(async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No image file provided' });
  }

  const result = await uploadToCloudinary(req.file.buffer);
  res.status(201).json({ url: result.secure_url, publicId: result.public_id });
});

module.exports = { uploadImage };
