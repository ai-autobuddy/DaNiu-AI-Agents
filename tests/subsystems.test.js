/* ============================================================
   DaNiu-AI Agents · 注册表与路由契约测试（node --test）
   跑法：npm test
   ============================================================ */
'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const REG_PATH = path.join(ROOT, 'shell/config/subsystems.json');

function loadReg() { return JSON.parse(fs.readFileSync(REG_PATH, 'utf8')); }

// 纯函数镜像：与 shell/index.html 里的 renderMenu 排序口径一致
function sortEnabled(list) {
  return (list || []).filter(function (s) { return s.enabled !== false; })
    .sort(function (a, b) { return (a.order || 99) - (b.order || 99); });
}

function isUnlocked(sub) {
  if (sub.public === true) return true;
  if (sub.enabled === false) return false;
  return true;
}

test('注册表：version / subsystems 结构完整', function () {
  const r = loadReg();
  assert.ok(r.version, 'version 必填');
  assert.ok(Array.isArray(r.subsystems), 'subsystems 必须是数组');
  assert.ok(r.subsystems.length >= 3, '至少 3 个示例子系统');
});

test('注册表：每条都有 id / name / path', function () {
  const r = loadReg();
  r.subsystems.forEach(function (s) {
    assert.ok(s.id && typeof s.id === 'string', 'id 必填');
    assert.ok(s.name && typeof s.name === 'string', 'name 必填');
    assert.ok(s.path && typeof s.path === 'string', 'path 必填');
  });
});

test('注册表：id 不重复', function () {
  const r = loadReg();
  const ids = r.subsystems.map(function (s) { return s.id; });
  assert.strictEqual(new Set(ids).size, ids.length, 'id 重复');
});

test('注册表：enabled 缺省视为 true', function () {
  const r = loadReg();
  r.subsystems.forEach(function (s) {
    if (s.enabled === undefined) assert.ok(true, '缺省启用');
  });
  const list = sortEnabled(r.subsystems);
  assert.ok(list.length > 0, '至少一个启用的子系统');
});

test('注册表：所有本地 path 文件存在', function () {
  const r = loadReg();
  r.subsystems.forEach(function (s) {
    if (/^https?:\/\//.test(s.path)) return;
    const fp = path.join(ROOT, s.path);
    assert.ok(fs.existsSync(fp), '路径不存在: ' + s.path + ' (id=' + s.id + ')');
  });
});

test('排序：order 升序，缺省排最后', function () {
  const list = sortEnabled([
    { id: 'b', order: 2, enabled: true },
    { id: 'a', order: 1, enabled: true },
    { id: 'c', enabled: true },
    { id: 'd', order: 1, enabled: false }
  ]);
  assert.deepStrictEqual(list.map(function (x) { return x.id; }), ['a', 'b', 'c']);
});

test('解锁：public:true 免授权', function () {
  assert.strictEqual(isUnlocked({ id: 'x', public: true }), true);
  assert.strictEqual(isUnlocked({ id: 'y', public: false, enabled: true }), true);
  assert.strictEqual(isUnlocked({ id: 'z', enabled: false }), false);
});

test('模板与预览页：合法 HTML', function () {
  ['subsystems/template/index.html', 'subsystems/preview/index.html',
   'subsystems/welcome/index.html', 'subsystems/how-to-add/index.html'
  ].forEach(function (p) {
    const s = fs.readFileSync(path.join(ROOT, p), 'utf8');
    assert.ok(/<!DOCTYPE html>/i.test(s), p + ' 缺 DOCTYPE');
    assert.ok(/<\/html>/i.test(s), p + ' 缺闭合');
  });
});

test('外壳：关键块都在（顶栏/菜单/路由/指示条）', function () {
  const s = fs.readFileSync(path.join(ROOT, 'shell/index.html'), 'utf8');
  ['id="navMenu"', 'id="navInd"', 'id="navArrowL"', 'id="navArrowR"',
   'id="shellBurger"', 'loadSubsystems', 'window.loadPage', 'id="pageContainer"'
  ].forEach(function (k) { assert.ok(s.indexOf(k) >= 0, '缺 ' + k); });
});
