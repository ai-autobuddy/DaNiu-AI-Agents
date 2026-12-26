/* ============================================================
   DaNiu-AI Agents · 极简事件总线（外壳与子系统之间广播）
   与框架层的 event-bus 契约兼容：on / off / emit
   ============================================================ */
(function (global) {
  'use strict';
  function EventBus() { this._m = {}; }
  EventBus.prototype.on = function (ev, fn) {
    (this._m[ev] = this._m[ev] || []).push(fn);
    return this;
  };
  EventBus.prototype.off = function (ev, fn) {
    var a = this._m[ev]; if (!a) return this;
    this._m[ev] = a.filter(function (f) { return f !== fn; });
    return this;
  };
  EventBus.prototype.emit = function (ev) {
    var args = Array.prototype.slice.call(arguments, 1);
    var a = this._m[ev] || [];
    a.slice().forEach(function (f) { try { f.apply(null, args); } catch (e) { console.error(e); } });
    return this;
  };
  global.EventBus = EventBus;
  global.bus = global.bus || new EventBus();
})(typeof window !== 'undefined' ? window : globalThis);
