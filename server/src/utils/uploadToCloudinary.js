const cloudinary = require('../config/cloudinary');

function uploadToCloudinary(buffer, folder = 'ash-academy', resourceType = 'image') {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream({ folder, resource_type: resourceType }, (error, result) => {
      if (error) return reject(error);
      resolve(result);
    });
    stream.end(buffer);
  });
}

module.exports = uploadToCloudinary;
