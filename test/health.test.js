import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from '../app.js';

let server;
let base;

before(async () => {
  server = createServer();
  await new Promise((resolve) => server.listen(0, resolve));
  base = `http://localhost:${server.address().port}`;
});

after(() => new Promise((resolve) => server.close(resolve)));

test('GET /health responde 200 con {ok:true, uptime} entero mayor o igual a 0', async () => {
  const res = await fetch(`${base}/health`);
  assert.equal(res.status, 200);
  assert.match(res.headers.get('content-type'), /application\/json/);
  const body = await res.json();
  assert.deepEqual(Object.keys(body).sort(), ['ok', 'uptime']);
  assert.equal(body.ok, true);
  assert.ok(Number.isInteger(body.uptime));
  assert.ok(body.uptime >= 0);
});

test('una ruta desconocida responde 404', async () => {
  const res = await fetch(`${base}/nope`);
  assert.equal(res.status, 404);
});
