const Profile = require('../models/Profile');

const getProfile = async (req, res, next) => {
  try {
    const profile = await Profile.findOne({ userId: req.params.userId });
    if (!profile) return res.status(404).json({ message: 'Profile not found' });
    res.json(profile);
  } catch (error) {
    next(error);
  }
};

const upsertProfile = async (req, res, next) => {
  try {
    const payload = req.body;
    const profile = await Profile.findOneAndUpdate({ userId: req.params.userId }, payload, { new: true, upsert: true });
    res.json(profile);
  } catch (error) {
    next(error);
  }
};

module.exports = { getProfile, upsertProfile };
