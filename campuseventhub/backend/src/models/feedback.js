const { mongoose } = require('../config/database');

const feedbackSchema = new mongoose.Schema({
  rating: { type: Number, min: 1, max: 5 },
  comment: String,
  UserId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  EventId: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true }
}, {
  timestamps: true,
  toJSON: {
    virtuals: true,
    transform: (doc, ret) => {
      ret.id = ret._id.toString();
      ret.UserId = ret.UserId.toString();
      ret.EventId = ret.EventId.toString();
      delete ret._id;
      delete ret.__v;
      return ret;
    }
  }
});

module.exports = mongoose.model('Feedback', feedbackSchema);
