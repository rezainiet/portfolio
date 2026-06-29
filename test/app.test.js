import http from 'node:http';
import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../src/app.js';
import { loadConfig } from '../src/config/env.js';

const silentLogger = { info() {}, warn() {}, error() {} };

const startTestServer = async () => {
  const server = http.createServer(createApp({ config: loadConfig({ NODE_ENV: 'test' }), logger: silentLogger }));
  await new Promise((resolve) => server.listen(0, resolve));
  const { port } = server.address();
  return { server, baseUrl: `http://127.0.0.1:${port}` };
};

test('health endpoint returns ok', async () => {
  const { server, baseUrl } = await startTestServer();
  const response = await fetch(`${baseUrl}/health`);
  const body = await response.json();

  assert.equal(response.status, 200);
  assert.deepEqual(body, { status: 'ok' });
  await new Promise((resolve) => server.close(resolve));
});

test('unknown routes return the standard error format', async () => {
  const { server, baseUrl } = await startTestServer();
  const response = await fetch(`${baseUrl}/missing`);
  const body = await response.json();

  assert.equal(response.status, 404);
  assert.deepEqual(body, {
    error: {
      code: 'NOT_FOUND',
      message: 'Route not found: /missing',
    },
  });
  await new Promise((resolve) => server.close(resolve));
});
