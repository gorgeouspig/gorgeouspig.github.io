// Language toggle shared by the gallery pages. Load in <head> so the choice applies before first paint.
(function () {
  var root = document.documentElement, l = null;
  function set(v) { l = v; root.setAttribute('data-lang', v); root.lang = v; }
  try { l = localStorage.getItem('lang'); } catch (e) {}
  set(l === 'ja' || l === 'en' ? l : /^ja\b/i.test(navigator.language || '') ? 'ja' : 'en');
  document.addEventListener('DOMContentLoaded', function () {
    var btns = document.querySelectorAll('[data-set-lang]');
    function sync() { btns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.setLang === l)); }); }
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        set(b.dataset.setLang);
        try { localStorage.setItem('lang', l); } catch (e) {}
        sync();
      });
    });
    sync();
  });
})();
