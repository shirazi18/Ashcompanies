const mongoose = require('mongoose');

const teamMemberSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    role: { type: String, required: true },
    bio: { type: String, required: true },
    profileImage: {
      url: { type: String, required: true },
      publicId: { type: String },
    },
    instagramUrl: { type: String },
    linkedinUrl: { type: String },
    youtubeOrTiktokUrl: { type: String },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('TeamMember', teamMemberSchema);
