const assert = require('node:assert/strict');
const http = require('node:http');
const { test } = require('node:test');
const { createServer } = require('../src/index');

test('GET / returns the current JSON API response', async () => {
  const server = createServer();
  let listening = false;

  try {
    await new Promise((resolve, reject) => {
      server.once('error', reject);
      server.listen(0, resolve);
    });
    listening = true;

    const { port } = server.address();
    const response = await new Promise((resolve, reject) => {
      const request = http.get(`http://127.0.0.1:${port}/`, resolve);
      request.once('error', reject);
    });
    let body = '';
    for await (const chunk of response) {
      body += chunk;
    }

    assert.equal(response.statusCode, 200);
    assert.match(response.headers['content-type'], /application\/json/);
    assert.deepEqual(JSON.parse(body), { status: 'ok' });
  } finally {
    if (listening) {
      await new Promise((resolve, reject) => {
        server.close((error) => (error ? reject(error) : resolve()));
      });
    }
  }
});
