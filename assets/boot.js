/* Sayfa çizilmeden önce koşar (head içinde, bekletir): tema, dil ve açılış ekranı.
   Çeviriler sayfanın sonunda yüklenir. O ana kadar gövde gizli kalır ki önce İngilizce görünüp sonra değişmesin.
   Bekleme 150 ms'yi geçerse baykuşlu açılış ekranı çıkar; ana sayfaya ilk girişte hemen çıkar.
   Ana sayfada data-hero ilk bölümün ekranlarını adlarıyla verir: hemen indirilir ve gelmeleri beklenir. */
(function () {
  var CODES = ['en', 'tr', 'de', 'es', 'fr', 'ru', 'pt', 'id'];
  var root = document.documentElement, start = Date.now();
  var hero = (document.currentScript.getAttribute('data-hero') || '').split(' ').filter(Boolean);

  function read(box, key) { try { return window[box].getItem(key); } catch (e) { return null; } }

  var theme = read('localStorage', 'sst_theme');
  if (theme !== 'light' && theme !== 'dark') theme = window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  root.setAttribute('data-theme', theme);

  // ?lang=tr, sonra kayıtlı seçim, sonra tarayıcının dili.
  function firstLang() {
    var asked = (/[?&]lang=([a-z]{2})/i.exec(location.search) || [])[1];
    var list = [asked, read('localStorage', 'sst_lang')].concat(navigator.languages || [navigator.language]);
    for (var i = 0; i < list.length; i++) {
      var c = (list[i] || '').slice(0, 2).toLowerCase();
      if (c === 'in') c = 'id';
      if (CODES.indexOf(c) >= 0) return c;
    }
    return 'en';
  }
  var lang = root.lang = firstLang();

  hero.forEach(function (name) {
    var dir = lang === 'id' && name.indexOf('ipad') === 0 ? 'en' : lang; // iPad çekimi Endonezce yok
    var link = document.createElement('link');
    link.rel = 'preload'; link.as = 'image'; link.href = './assets/screens/' + dir + '/' + name + '.webp';
    link.setAttribute('fetchpriority', 'high');
    document.head.appendChild(link);
  });

  var first = hero.length > 0 && !read('sessionStorage', 'sst_seen');
  try { sessionStorage.setItem('sst_seen', '1'); } catch (e) {}
  var waiting = hero.length > 0 || lang !== 'en';
  root.classList.add('js');
  if (waiting) root.classList.add('wait');
  if (first) root.classList.add('first');

  function show() {
    if (!waiting) return;
    waiting = false;
    var gone = Date.now() - start, seen = first || gone > 150;
    // Açılış ekranı göründüyse göz kırpar gibi kaybolmasın.
    setTimeout(function () {
      root.classList.remove('wait', 'first');
      if (!seen) return;
      root.classList.add('ready');
      setTimeout(function () { root.classList.remove('ready'); }, 400);
    }, seen ? Math.max(0, (first ? 700 : 550) - gone) : 0);
  }
  // Çeviri hiç gelmezse sayfa yine açılır, İngilizce metniyle.
  setTimeout(function () { if (waiting) { root.lang = 'en'; show(); } }, 10000);

  window.SSTBoot = {
    lang: lang,
    // Metin hazır. Ana sayfa ilk bölümün resimlerini de bekler, ama en çok 4 saniye.
    text: function () {
      var left = hero.length ? Array.prototype.filter.call(document.querySelectorAll('.hero img'), function (i) { return i.getAttribute('src') && !i.complete; }) : [];
      var n = left.length;
      if (!n) return show();
      function one() { if (!--n) show(); }
      left.forEach(function (i) { i.addEventListener('load', one, { once: true }); i.addEventListener('error', one, { once: true }); });
      setTimeout(show, Math.max(0, 4000 - (Date.now() - start)));
    }
  };
})();
