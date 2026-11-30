import test from 'node:test';
import assert from 'node:assert/strict';
import app from '../src/app.js';

test('Backend Health Check Endpoint', async (t) => {
  const server = app.listen(0);
  const address = server.address();
  const port = address.port;
  const baseUrl = `http://localhost:${port}`;

  t.after(() => {
    server.close();
  });

  await t.test('GET /api/v1/health returns 200 with healthy status', async () => {
    const response = await fetch(`${baseUrl}/api/v1/health`);
    assert.strictEqual(response.status, 200);

    const data = await response.json();
    assert.strictEqual(data.success, true);
    assert.strictEqual(data.data.status, 'healthy');
    assert.strictEqual(data.data.service, 'devshree-jewellers-backend');
    assert.strictEqual(typeof data.data.timestamp, 'string');
  });

  await t.test('GET /unknown-route returns 404 standardized error', async () => {
    const response = await fetch(`${baseUrl}/unknown-route`);
    assert.strictEqual(response.status, 404);

    const data = await response.json();
    assert.strictEqual(data.success, false);
    assert.strictEqual(data.code, 'ROUTE_NOT_FOUND');
  });
});
