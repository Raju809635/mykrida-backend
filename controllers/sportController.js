const Sport = require('../models/Sport');

const listSports = async (_req, res, next) => {
  try {
    const sports = await Sport.find().sort({ name: 1 });
    res.json(sports);
  } catch (error) {
    next(error);
  }
};

const getSport = async (req, res, next) => {
  try {
    const sport = await Sport.findById(req.params.id);
    if (!sport) return res.status(404).json({ message: 'Sport not found' });
    res.json(sport);
  } catch (error) {
    next(error);
  }
};

module.exports = { listSports, getSport };
