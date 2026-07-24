const mongoose = require('mongoose');

const socialLinkSchema = new mongoose.Schema(
  {
    platform: {
      type: String,
      enum: ['Instagram', 'LinkedIn', 'YouTube', 'TikTok', 'Facebook', 'X', 'Other'],
      required: true,
    },
    url: { type: String, required: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('SocialLink', socialLinkSchema);
