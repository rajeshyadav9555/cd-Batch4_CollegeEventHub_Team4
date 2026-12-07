const mongoose = require('mongoose');
require('dotenv').config();

const connectDB = async () => {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('MONGODB_URI is required');
  }

  await mongoose.connect(uri, {
    dbName: process.env.MONGODB_DB_NAME || 'campuseventhub'
  });
  console.log(`MongoDB connected to database "${mongoose.connection.name}"`);
};

module.exports = { mongoose, connectDB };
