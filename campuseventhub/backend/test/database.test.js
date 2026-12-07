const assert = require('node:assert/strict');
const { test } = require('node:test');
const { connectDB } = require('../src/config/database');

test('rejects malformed MongoDB connection strings without connecting', async () => {
  const previousUri = process.env.MONGODB_URI;
  process.env.MONGODB_URI = 'not-a-mongodb-uri';

  try {
    await assert.rejects(connectDB(), /MONGODB_URI must start with mongodb:\/\/ or mongodb\+srv:\/\//);
  } finally {
    if (previousUri === undefined) {
      delete process.env.MONGODB_URI;
    } else {
      process.env.MONGODB_URI = previousUri;
    }
  }
});
