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

test('GET /login/status sin cookie responde 200 con {"loggedIn":false}', async () => {
  const res = await fetch(`${base}/login/status`);
  assert.equal(res.status, 200);
  assert.match(res.headers.get('content-type'), /application\/json/);
  assert.deepEqual(await res.json(), { loggedIn: false });
});

test('GET /login/status con cookie session responde {"loggedIn":true}', async () => {
  const res = await fetch(`${base}/login/status`, { headers: { cookie: 'theme=dark; session=abc123' } });
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { loggedIn: true });
});

test('una cookie session vacía no cuenta como sesión', async () => {
  const res = await fetch(`${base}/login/status`, { headers: { cookie: 'session=' } });
  assert.deepEqual(await res.json(), { loggedIn: false });
});
