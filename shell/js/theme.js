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

  /* 主题广播：外壳换档时让同源 iframe（子系统页）一起换 ——
     子系统页只要自己有 html[data-theme="light"] 的变量就能跟着变。
     跨源 iframe 走 postMessage（对方监听 'daniuai:theme' 即可）。 */
  function broadcast(resolved, mode) {
    var frs = [];
    try { frs = document.querySelectorAll('iframe'); } catch (e) { return; }
    for (var i = 0; i < frs.length; i++) {
      var f = frs[i];
      try {
        var d = f.contentDocument;
        if (d && d.documentElement) {
          d.documentElement.setAttribute('data-theme', resolved);
          d.documentElement.setAttribute('data-theme-mode', mode);
        }
      } catch (e) { /* 跨源：下面的 postMessage 兜底 */ }
      try { f.contentWindow.postMessage({ type: 'daniuai:theme', theme: resolved, mode: mode }, '*'); } catch (e) {}
    }
  }

  function apply(theme) {
    var t = THEMES.indexOf(theme) >= 0 ? theme : 'system';
    var el = document.documentElement;
    var resolved = resolve(t);
    el.setAttribute('data-theme', resolved);
    el.setAttribute('data-theme-mode', t);
    try { localStorage.setItem(KEY, t); } catch (e) {}
    broadcast(resolved, t);
    return t;
  }

  /* 子系统 iframe 晚于外壳加载 —— 在 load 事件时补广播一次 */
  function watchFrames() {
    try {
      var frs = document.querySelectorAll('iframe');
      for (var i = 0; i < frs.length; i++) {
        (function (f) {
          if (f.__dnThemeWatched) return;
          f.__dnThemeWatched = true;
          f.addEventListener('load', function () {
            var t = current();
            broadcast(resolve(t), t);
          });
        })(frs[i]);
      }
    } catch (e) {}
  }

  function current() {
    try { return localStorage.getItem(KEY) || 'system'; } catch (e) { return 'system'; }
  }

  global.Theme = {
    THEMES: THEMES,
    apply: apply,
    current: current,
    resolve: resolve,
    broadcast: function () { var t = current(); broadcast(resolve(t), t); },
    init: function () { var t = apply(current()); watchFrames(); return t; }
  };

  if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', function () {
      apply(current());
      watchFrames();
      // 子系统 iframe 是动态创建的（loadPage 时才建），用 MutationObserver 补挂 load 监听
      try {
        if (global.MutationObserver && document.body) {
          new MutationObserver(function () { watchFrames(); })
            .observe(document.body, { childList: true, subtree: true });
        }
      } catch (e) {}
    });
  }
})(typeof window !== 'undefined' ? window : globalThis);
