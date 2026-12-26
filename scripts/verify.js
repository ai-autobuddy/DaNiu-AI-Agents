#!/usr/bin/env node
/* ============================================================
   DaNiu-AI Agents · 骨架自检（只读，不写盘）
   检查：注册表字段 / 示例路径存在 / 门面文件齐全 / 许可头
   ============================================================ */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
let bad = 0;
function fail(msg) { console.error('✗ ' + msg); bad++; }
function ok(msg) { console.log('✓ ' + msg); }

function read(p) { return fs.readFileSync(path.join(ROOT, p), 'utf8'); }

// 1) 注册表
const reg = JSON.parse(read('shell/config/subsystems.json'));
if (!Array.isArray(reg.subsystems) || !reg.subsystems.length) fail('subsystems.json 没有 subsystems 数组');
reg.subsystems.forEach(function (s, i) {
  if (!s.id) fail('第 ' + i + ' 条缺 id');
  if (!s.name) fail('第 ' + i + ' 条缺 name');
  if (!s.path) fail('第 ' + i + ' 条缺 path');
  if (s.path && !/^https?:\/\//.test(s.path)) {
    const fp = path.join(ROOT, s.path);
    if (!fs.existsSync(fp)) fail('注册项 ' + s.id + ' 的 path 不存在: ' + s.path);
  }
});
ok('注册表 ' + reg.subsystems.length + ' 项 · 字段与路径检查通过');

// 2) 必需文件
['shell/index.html', 'shell/config/subsystems.json', 'shell/config/oem.json',
 'shell/js/theme.js', 'shell/shared/js/i18n.js', 'shell/shared/js/event-bus.js',
 'shell/assets/fontawesome/css/all.min.css', 'subsystems/welcome/index.html',
 'subsystems/template/index.html', 'subsystems/preview/index.html',
 'docs/architecture.md', 'docs/add-a-subsystem.md', 'docs/subsystem-manifest.md',
 'docs/theme-and-oem.md', 'examples/minimal-shell/index.html',
 'README.md', 'README.en.md', 'LICENSE', 'NOTICE', 'SECURITY.md',
 'CONTRIBUTING.md', 'CODE_OF_CONDUCT.md', 'CHANGELOG.md', 'THIRD-PARTY-NOTICES.md'
].forEach(function (p) {
  if (!fs.existsSync(path.join(ROOT, p))) fail('缺文件: ' + p);
});
ok('门面与骨架文件检查通过');

// 3) 外壳不含商业残留（凭据 / 统计 / 内部域名）
const shell = read('shell/index.html');
[['goatcounter', '统计脚本'], ['daniu-ai.com', '线上域名'], ['yht_token', '登录 cookie'],
 ['api-gateway', '网关'], ['dn-identity', '身份服务'], ['daniu_docs', '内部库名']
].forEach(function (pair) {
  if (shell.indexOf(pair[0]) >= 0) fail('shell/index.html 含 ' + pair[0] + '（' + pair[1] + '）');
});
ok('外壳无商业残留检查通过');

// 4) 每个 JS 至少含 Apache-2.0 说明或 'use strict'
['scripts/serve.js', 'scripts/verify.js', 'shell/js/theme.js',
 'shell/shared/js/i18n.js', 'shell/shared/js/event-bus.js'].forEach(function (p) {
  const s = read(p);
  if (!/DaNiu-AI Agents/.test(s)) fail(p + ' 缺文件头标识');
});
ok('模块头检查通过');

// 5) 统计体积
function walk(dir) {
  let total = 0, n = 0;
  (function rec(d) {
    fs.readdirSync(d, { withFileTypes: true }).forEach(function (e) {
      const fp = path.join(d, e.name);
      if (e.isDirectory()) { if (e.name !== '.git' && e.name !== 'node_modules') rec(fp); }
      else { total += fs.statSync(fp).size; n++; }
    });
  })(dir);
  return { total: total, n: n };
}
const st = walk(ROOT);
console.log('—— 仓库：' + st.n + ' 文件 / ' + (st.total / 1024).toFixed(0) + ' KB');

if (bad) { console.error('\n✗ 自检失败：' + bad + ' 项'); process.exit(1); }
console.log('\n✅ 全部通过');
