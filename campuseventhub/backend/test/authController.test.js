const assert = require('node:assert/strict');
const { test } = require('node:test');
const authController = require('../src/controllers/authController');

test('rejects admin role during public registration', async () => {
  let statusCode;
  let responseBody;
  const response = {
    status(code) {
      statusCode = code;
      return this;
    },
    json(body) {
      responseBody = body;
      return this;
    },
  };

  await authController.register({ body: { role: 'admin' } }, response);

  assert.equal(statusCode, 400);
  assert.deepEqual(responseBody, { message: 'Invalid account type' });
});

test('does not claim to send phone codes without an SMS provider', async () => {
  let statusCode;
  let responseBody;
  const response = {
    status(code) {
      statusCode = code;
      return this;
    },
    json(body) {
      responseBody = body;
      return this;
    },
  };

  await authController.resendPhoneCode({}, response);

  assert.equal(statusCode, 503);
  assert.match(responseBody.message, /SMS delivery is not configured/);
});
