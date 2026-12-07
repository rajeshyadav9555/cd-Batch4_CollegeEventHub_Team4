const assert = require('node:assert/strict');
const { test } = require('node:test');
const getJwtSecret = require('../src/config/jwt');

const withEnvironment = (values, callback) => {
  const previous = {};
  for (const key of Object.keys(values)) {
    previous[key] = process.env[key];
    if (values[key] === undefined) {
      delete process.env[key];
    } else {
      process.env[key] = values[key];
    }
  }

  try {
    callback();
  } finally {
    for (const key of Object.keys(values)) {
      if (previous[key] === undefined) {
        delete process.env[key];
      } else {
        process.env[key] = previous[key];
      }
    }
  }
};

test('requires a non-placeholder JWT secret in production', () => {
  withEnvironment({ NODE_ENV: 'production', JWT_SECRET: undefined }, () => {
    assert.throws(getJwtSecret, /Set JWT_SECRET/);
  });
  withEnvironment({ NODE_ENV: 'production', JWT_SECRET: 'change_this_secret' }, () => {
    assert.throws(getJwtSecret, /Set JWT_SECRET/);
  });
});

test('uses the configured production JWT secret', () => {
  withEnvironment({ NODE_ENV: 'production', JWT_SECRET: 'a-unique-production-secret' }, () => {
    assert.equal(getJwtSecret(), 'a-unique-production-secret');
  });
});

test('uses the development fallback only outside production', () => {
  withEnvironment({ NODE_ENV: 'development', JWT_SECRET: undefined }, () => {
    assert.equal(getJwtSecret(), 'change_this_secret');
  });
});
