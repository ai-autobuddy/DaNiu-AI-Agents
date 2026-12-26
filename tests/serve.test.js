/* ============================================================
   DaNiu-AI Agents · 静态服务器冒烟（node --test）
   起 serve.js → 探活 /shell/ 与 /health → 404
   ============================================================ */
'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { spawn } = require('node:child_process');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const PORT = 8123;

function waitFor(url, timeoutMs) {
  const deadline = Date.now() + (timeoutMs || 8000);
  return new Promise(function (resolve, reject) {
    (function poll() {
      const req = require('http').get(url, function (res) {
        res.resume();
        if (res.statusCode < 500) return resolve(res.statusCode);
        retry();
      });
      req.on('error', retry);
      function retry() {
        if (Date.now() > deadline) return reject(new Error('服务器未就绪: ' + url));
        setTimeout(poll, 150);
      }
    })();
  });
}

function get(url) {
  return new Promise(function (resolve, reject) {
    require('http').get(url, function (res) {
      let b = '';
      res.on('data', function (c) { b += c; });
      res.on('end', function () { resolve({ status: res.statusCode, body: b }); });
    }).on('error', reject);
  });
}

test('静态服务器：/shell/ 200 · /health ok · 随机路径 404', async function () {
  const child = spawn(process.execPath, [path.join(ROOT, 'scripts/serve.js')], {
    env: Object.assign({}, process.env, { PORT: String(PORT) }),
    stdio: 'ignore'
  });
  try {
    const base = 'http://127.0.0.1:' + PORT;
    const st = await waitFor(base + '/health');
    assert.strictEqual(st, 200);

    const health = await get(base + '/health');
    const j = JSON.parse(health.body);
    assert.strictEqual(j.ok, true);

    const shell = await get(base + '/shell/');
    assert.strictEqual(shell.status, 200);
    assert.ok(shell.body.indexOf('navMenu') >= 0, '外壳页应含 navMenu');

    const reg = await get(base + '/shell/config/subsystems.json');
    assert.strictEqual(reg.status, 200);
    assert.ok(JSON.parse(reg.body).subsystems.length >= 3);

    const miss = await get(base + '/__no_such_path__');
    assert.strictEqual(miss.status, 404);
  } finally {
    child.kill();
  }
});
