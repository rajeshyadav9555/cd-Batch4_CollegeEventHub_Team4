const mongoose = require('mongoose');
require('dotenv').config();

let connectionPromise;

const connectDB = async () => {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('MONGODB_URI is required');
  }

  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }
  if (mongoose.connection.readyState === 2 && connectionPromise) {
    return connectionPromise;
  }

  connectionPromise = mongoose.connect(uri, {
    dbName: process.env.MONGODB_DB_NAME || 'campuseventhub'
  }).then(() => {
    console.log(`MongoDB connected to database "${mongoose.connection.name}"`);
    return mongoose.connection;
  }).catch((err) => {
    connectionPromise = undefined;
    throw err;
  });

  return connectionPromise;
};

module.exports = { mongoose, connectDB };
