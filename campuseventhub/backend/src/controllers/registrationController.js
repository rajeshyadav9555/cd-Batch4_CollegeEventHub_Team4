const { Registration, Event } = require('../models');

exports.registerForEvent = async (req, res) => {
  try {
    const { eventId } = req.body;
    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ message: 'Event not found' });
    const reg = await Registration.create({ EventId: eventId, UserId: req.user.id });
    res.json(reg);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getMyRegistrations = async (req, res) => {
  try {
    const regs = await Registration.find({ UserId: req.user.id }).populate('EventId');
    res.json(regs.map((reg) => {
      const event = reg.EventId;
      const registration = reg.toJSON();
      registration.Event = event?._id ? event.toJSON() : null;
      return registration;
    }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
