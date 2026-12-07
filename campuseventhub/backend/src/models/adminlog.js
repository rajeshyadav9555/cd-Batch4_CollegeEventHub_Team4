const { mongoose } = require('../config/database');

const adminLogSchema = new mongoose.Schema({
  action: String,
  meta: mongoose.Schema.Types.Mixed
}, { timestamps: true });

module.exports = mongoose.model('AdminLog', adminLogSchema);
