const { Event } = require('../models');

const serializeEvent = (event) => {
  const organizer = event.organizerId;
  const result = event.toJSON();
  result.organizerId = organizer?._id
    ? organizer._id.toString()
    : organizer?.toString() || null;
  result.organizer = organizer?._id
    ? {
        id: organizer._id.toString(),
        name: organizer.name,
        ...(organizer.email ? { email: organizer.email } : {})
      }
    : null;
  return result;
};

exports.createEvent = async (req, res) => {
  try {
    const { title, description, location, date, capacity } = req.body;
    const event = await Event.create({ title, description, location, date, capacity, organizerId: req.user.id });
    res.json(event);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getEvents = async (req, res) => {
  try {
    const events = await Event.find().populate('organizerId', 'name email');
    res.json(events.map(serializeEvent));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id).populate('organizerId', 'name');
    if (!event) return res.status(404).json({ message: 'Not found' });
    res.json(serializeEvent(event));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: 'Not found' });
    if (event.organizerId?.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Forbidden' });
    }
    event.set(req.body);
    await event.save();
    res.json(event);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: 'Not found' });
    if (event.organizerId?.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Forbidden' });
    }
    await event.deleteOne();
    res.json({ message: 'deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
