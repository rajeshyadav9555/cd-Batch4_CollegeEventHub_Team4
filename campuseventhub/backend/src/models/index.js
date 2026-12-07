const { mongoose } = require('../config/database');

module.exports = {
  mongoose,
  User: require('./user'),
  Event: require('./event'),
  Registration: require('./registration'),
  Feedback: require('./feedback'),
  AdminLog: require('./adminlog')
};
