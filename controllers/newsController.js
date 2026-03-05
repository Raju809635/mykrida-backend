const News = require('../models/News');

const listNews = async (_req, res, next) => {
  try {
    const data = await News.find().sort({ createdAt: -1 }).limit(50);
    res.json(data);
  } catch (error) {
    next(error);
  }
};

module.exports = { listNews };
