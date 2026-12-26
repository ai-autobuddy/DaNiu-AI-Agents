#!/usr/bin/env node
/* ============================================================
   DaNiu-AI Agents · 最小可运行示例（零依赖）
   跑法：node examples/minimal-shell/run.js
   做两件事：① 校验注册表；② 打印「你的顶栏菜单会长什么样」
   ============================================================ */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
const reg = JSON.parse(fs.readFileSync(path.join(ROOT, 'shell/config/subsystems.json'), 'utf8'));
const list = (reg.subsystems || []).filter(function (s) { return s.enabled !== false; })
  .sort(function (a, b) { return (a.order || 99) - (b.order || 99); });

console.log('DaNiu-AI Agents · 顶栏菜单预览（' + list.length + ' 项）');
console.log('─'.repeat(56));
list.forEach(function (s, i) {
  const badge = s.badge ? ' [' + s.badge + ']' : '';
  const lock = s.public ? '' : ' (需授权)';
  console.log((i + 1) + '. ' + (s.icon || 'fa-cube') + '  ' + s.name + badge + lock);
  console.log('     → ' + s.path + (s.desc ? '   ' + s.desc : ''));
});
console.log('─'.repeat(56));
console.log('加一项：把页面放进 subsystems/<id>/index.html，再往 config/subsystems.json 加一条即可。');
