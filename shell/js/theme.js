/* ============================================================
   DaNiu-AI Agents · 主题（5 档，纯 localStorage 记忆）
   跟随系统 / 深色 / 浅色 / 暗夜蓝 / 护眼暖灰
   ============================================================ */
(function (global) {
  'use strict';
  var KEY = 'daniuai_theme';
  var THEMES = ['system', 'dark', 'light', 'midnight', 'warm'];

  function resolve(theme) {
    if (theme === 'system') {
      try {
        return (global.matchMedia && global.matchMedia('(prefers-color-scheme: light)').matches) ? 'light' : 'dark';
      } catch (e) { return 'dark'; }
    }
    if (theme === 'midnight' || theme === 'warm') return 'dark';
    return theme === 'light' ? 'light' : 'dark';
  }

  function apply(theme) {
    var t = THEMES.indexOf(theme) >= 0 ? theme : 'system';
    var el = document.documentElement;
    el.setAttribute('data-theme', resolve(t));
    el.setAttribute('data-theme-mode', t);
    try { localStorage.setItem(KEY, t); } catch (e) {}
    return t;
  }

  function current() {
    try { return localStorage.getItem(KEY) || 'system'; } catch (e) { return 'system'; }
  }

  global.Theme = {
    THEMES: THEMES,
    apply: apply,
    current: current,
    resolve: resolve,
    init: function () { return apply(current()); }
  };

  if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', function () { apply(current()); });
  }
})(typeof window !== 'undefined' ? window : globalThis);
