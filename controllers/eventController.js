const Event = require('../models/Event');

const listEvents = async (_req, res, next) => {
  try {
    const events = await Event.find().sort({ date: 1 });
    res.json(events);
  } catch (error) {
    next(error);
  }
};

const createEvent = async (req, res, next) => {
  try {
    const event = await Event.create({ ...req.body, createdBy: req.user._id });
    res.status(201).json(event);
  } catch (error) {
    next(error);
  }
};

const registerEvent = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: 'Event not found' });

    if (!event.participants.some((p) => String(p) === String(req.user._id))) {
      event.participants.push(req.user._id);
      await event.save();
    }

    res.json(event);
  } catch (error) {
    next(error);
  }
};

module.exports = { listEvents, createEvent, registerEvent };
