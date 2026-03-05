const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    fullName: { type: String, required: true },
    sports: [{ type: String }],
    bio: { type: String, default: '' },
    achievements: [{ title: String, issuer: String, date: String }],
    certificates: [{ name: String, url: String, issuedAt: String }],
    stats: {
      matches: { type: Number, default: 0 },
      wins: { type: Number, default: 0 },
      medals: { type: Number, default: 0 }
    },
    visibility: { type: String, enum: ['public', 'private'], default: 'public' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Profile', profileSchema);
