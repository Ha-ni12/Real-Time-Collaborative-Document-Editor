const { test, before, after } = require('node:test');
const assert = require('node:assert');
const { io: Client } = require('socket.io-client');
const { createServer } = require('../server');

// Start a server on an ephemeral port for the whole test file.
let server, port, baseUrl;

before(async () => {
    const created = createServer();
    server = created.server;
    await new Promise((resolve) => server.listen(0, resolve));
    port = server.address().port;
    baseUrl = `http://localhost:${port}`;
});

after(() => {
    server.close();
});

test('GET / returns the health text', async () => {
    const res = await fetch(`${baseUrl}/`);
    assert.strictEqual(res.status, 200);
    const body = await res.text();
    assert.match(body, /Socket.IO server is running/);
});

test('GET /health returns JSON ok', async () => {
    const res = await fetch(`${baseUrl}/health`);
    assert.strictEqual(res.status, 200);
    const json = await res.json();
    assert.strictEqual(json.status, 'ok');
});

test('a document-update emitted by client A reaches client B (real-time broadcast)', async () => {
    const a = Client(baseUrl, { forceNew: true });
    const b = Client(baseUrl, { forceNew: true });

    const bGotUpdate = new Promise((resolve, reject) => {
        const timer = setTimeout(() => reject(new Error('B never received broadcast')), 3000);
        b.once('document-update', (data) => {
            clearTimeout(timer);
            resolve(data);
        });
    });

    // Wait for both to connect, then A emits.
    await Promise.all([
        new Promise((r) => a.once('connect', r)),
        new Promise((r) => b.once('connect', r)),
    ]);

    a.emit('document-update', { doc: 'test', content: 'hello from A' });

    const received = await bGotUpdate;
    assert.deepStrictEqual(received, { doc: 'test', content: 'hello from A' });

    a.close();
    b.close();
});

test('document-update does NOT echo back to the sender', async () => {
    const a = Client(baseUrl, { forceNew: true });
    await new Promise((r) => a.once('connect', r));

    const aGetsEcho = new Promise((resolve) => {
        a.once('document-update', () => resolve(true));
        setTimeout(() => resolve(false), 400); // no echo expected
    });

    a.emit('document-update', { doc: 'x', content: 'y' });
    assert.strictEqual(await aGetsEcho, false);

    a.close();
});