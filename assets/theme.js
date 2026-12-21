// Manglisi.vip — light/dark switch for pages that do not load app.js (blog, 404)
(function () {
  'use strict';
  var KEY = 'manglisi-theme';

  function stored() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function apply(theme, save) {
    document.documentElement.setAttribute('data-theme', theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#111612' : '#f6f3ec');
    if (save) { try { localStorage.setItem(KEY, theme); } catch (e) {} }
  }

  var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  var s = stored();
  apply(s === 'dark' || s === 'light' ? s : (mq && mq.matches ? 'dark' : 'light'), false);

  function bind() {
    var btn = document.querySelector('.theme-toggle');
    if (btn) {
      btn.addEventListener('click', function () {
        var cur = document.documentElement.getAttribute('data-theme') || 'light';
        apply(cur === 'dark' ? 'light' : 'dark', true);
      });
    }
    if (mq && mq.addEventListener) {
      mq.addEventListener('change', function (e) {
        var v = stored();
        if (v === 'dark' || v === 'light') return;
        apply(e.matches ? 'dark' : 'light', false);
      });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind);
  else bind();
})();
