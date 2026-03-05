const mongoose = require('mongoose');

const newsSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    summary: String,
    source: String,
    category: { type: String, default: 'sports-update' },
    publishedAt: String,
    url: String
  },
  { timestamps: true }
);

module.exports = mongoose.model('News', newsSchema);
