// Language tabs: ?lang=fi in the URL wins, then the browser language, then English.
(function () {
  document.documentElement.classList.add('js');
  var LANGS = ['en', 'fi', 'sv', 'de'];
  function show(lang) {
    document.querySelectorAll('section[data-lang]').forEach(function (s) {
      s.classList.toggle('active', s.getAttribute('data-lang') === lang);
    });
    document.querySelectorAll('.tab').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-lang') === lang);
    });
    document.documentElement.lang = lang;
  }
  var param = new URLSearchParams(location.search).get('lang');
  var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
  var start = LANGS.indexOf(param) >= 0 ? param : LANGS.indexOf(nav) >= 0 ? nav : 'en';
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.tab').forEach(function (b) {
      b.addEventListener('click', function () { show(b.getAttribute('data-lang')); });
    });
    show(start);
  });
})();
