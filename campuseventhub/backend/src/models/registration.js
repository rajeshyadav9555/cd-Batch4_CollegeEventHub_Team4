const { mongoose } = require('../config/database');

const idString = (value) => (
  value && typeof value.id === 'string' ? value.id : value.toString()
);

const registrationSchema = new mongoose.Schema({
  status: { type: String, enum: ['registered', 'cancelled'], default: 'registered' },
  UserId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  EventId: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true }
}, {
  timestamps: { createdAt: true, updatedAt: false },
  toJSON: {
    virtuals: true,
    transform: (doc, ret) => {
      ret.id = ret._id.toString();
      ret.UserId = idString(ret.UserId);
      ret.EventId = idString(ret.EventId);
      delete ret._id;
      delete ret.__v;
      return ret;
    }
  }
});

module.exports = mongoose.model('Registration', registrationSchema);
