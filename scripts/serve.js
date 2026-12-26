#!/usr/bin/env node
/* ============================================================
   DaNiu-AI Agents · 本地静态服务器（零依赖，纯 node http）
   用法：npm start  → http://127.0.0.1:8090/shell/
   ============================================================ */
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const ROOT = path.resolve(__dirname, '..');
const PORT = Number(process.env.PORT || 8090);
const HOST = process.env.HOST || '127.0.0.1';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.ico': 'image/x-icon',
  '.md': 'text/markdown; charset=utf-8'
};

function send(res, code, body, type) {
  res.writeHead(code, {
    'Content-Type': type || 'text/plain; charset=utf-8',
    'Cache-Control': 'no-store'
  });
  res.end(body);
}

const server = http.createServer(function (req, res) {
  let p;
  try { p = decodeURIComponent(url.parse(req.url).pathname); } catch (e) { return send(res, 400, 'bad path'); }

  if (p === '/' || p === '') { p = '/shell/'; }
  if (p === '/health') { return send(res, 200, JSON.stringify({ ok: true, name: 'daniu-ai-agents', version: require(path.join(ROOT, 'package.json')).version }), 'application/json; charset=utf-8'); }

  if (p.endsWith('/')) p += 'index.html';
  const fp = path.join(ROOT, path.normalize(p).replace(/^(\.\.[\/\\])+/, ''));
  if (!fp.startsWith(ROOT)) return send(res, 403, 'forbidden');

  fs.stat(fp, function (err, st) {
    if (err || !st.isFile()) return send(res, 404, 'not found: ' + p);
    const type = MIME[path.extname(fp).toLowerCase()] || 'application/octet-stream';
    fs.createReadStream(fp).on('error', function () { send(res, 500, 'read error'); }).pipe(res.writeHead(200, { 'Content-Type': type, 'Cache-Control': 'no-store' }));
  });
});

server.listen(PORT, HOST, function () {
  console.log('DaNiu-AI Agents shell → http://' + HOST + ':' + PORT + '/shell/');
  console.log('  注册表 config/subsystems.json · Ctrl+C 停止');
});
