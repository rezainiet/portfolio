import test from 'node:test';
import assert from 'node:assert/strict';
import { loadConfig } from '../src/config/env.js';

test('loads default development configuration', () => {
  const config = loadConfig({});
  assert.equal(config.nodeEnv, 'development');
  assert.equal(config.port, 3000);
});

test('rejects invalid NODE_ENV values', () => {
  assert.throws(() => loadConfig({ NODE_ENV: 'invalid' }), /NODE_ENV/);
});

test('requires DATABASE_URL in production', () => {
  assert.throws(() => loadConfig({ NODE_ENV: 'production' }), /DATABASE_URL/);
});
