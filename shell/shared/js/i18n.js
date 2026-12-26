/* ============================================================
   DaNiu-AI Agents · 最小 i18n（locales/*.json 扁平 key）
   用法：I18n.t('nav.subsystems') ／ I18n.set('en-US')
   ============================================================ */
(function (global) {
  'use strict';
  var DICT = {};
  var lang = 'zh-CN';

  function t(key, fallback) {
    var v = DICT[key];
    return (v === undefined || v === null || v === '') ? (fallback === undefined ? key : fallback) : v;
  }

  async function load(code) {
    try {
      var res = await fetch('locales/' + code + '.json', { cache: 'no-store' });
      DICT = await res.json();
      lang = code;
      return DICT;
    } catch (e) {
      console.warn('[i18n] 语言包读取失败:', code);
      return DICT;
    }
  }

  global.I18n = { t: t, load: load, set: load, get lang() { return lang; } };
})(typeof window !== 'undefined' ? window : globalThis);
