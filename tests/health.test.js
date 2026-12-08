const { test } = require('node:test');
const assert = require('node:assert');
const request = require('supertest');
const app = require('../src/app');

test('backend health check', async () => {
  const res = await request(app).get('/api/v1/organizations');
  assert.ok([401, 403].includes(res.statusCode) || res.body.error === 'No token');
});