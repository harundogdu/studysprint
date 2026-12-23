/* Bütün sayfaların ortak kodu: dil, tema, üst menü, kaydırınca beliren bölümler.
   Sayfanın kendi metinleri SST.page(sozluk) ile gelir (home.js, support.js, legal.js).
   HTML'deki İngilizce metin varsayılandır; İngilizceye dönünce oradan okunur. */
(function () {
  var LANGS = [['en', 'English'], ['tr', 'Türkçe'], ['de', 'Deutsch'], ['es', 'Español'], ['fr', 'Français'], ['ru', 'Русский'], ['pt', 'Português'], ['id', 'Bahasa Indonesia']];
  var CODES = LANGS.map(function (l) { return l[0]; });

  // Üst ve alt çubuk her sayfada aynı.
  var COMMON = {
    tr: { skip:'İçeriğe geç', nav_label:'Ana menü', nav_features:'Özellikler', nav_devices:'Cihazlar', nav_reviews:'Yorumlar', nav_support:'Destek', nav_get:'İndir', theme_label:'Açık ve koyu görünüm arasında geç', lang_label:'Dil', menu_label:'Menü', toc:'Bu sayfada',
      ft_desc:'Baykuşlu çalışma sayacı. iPhone, iPad, Apple Watch ve Android için.', ft_app:'Uygulama', ft_new:'Yenilikler', ft_help:'Yardım', ft_faq:'Sorular ve cevaplar', ft_contact:'Bize yaz', ft_legal:'Yasal', ft_privacy:'Gizlilik politikası', ft_terms:'Kullanım şartları', ft_delete:'Verilerini sil', ft_version:'Son sürüm 1.6.8' },
    de: { skip:'Zum Inhalt', nav_label:'Hauptmenü', nav_features:'Funktionen', nav_devices:'Geräte', nav_reviews:'Bewertungen', nav_support:'Hilfe', nav_get:'App laden', theme_label:'Zwischen hell und dunkel wechseln', lang_label:'Sprache', menu_label:'Menü', toc:'Auf dieser Seite',
      ft_desc:'Ein Lerntimer mit Eule, für iPhone, iPad, Apple Watch und Android.', ft_app:'App', ft_new:'Neuigkeiten', ft_help:'Hilfe', ft_faq:'Fragen und Antworten', ft_contact:'Schreib uns', ft_legal:'Rechtliches', ft_privacy:'Datenschutz', ft_terms:'Nutzungsbedingungen', ft_delete:'Deine Daten löschen', ft_version:'Aktuelle Version 1.6.8' },
    es: { skip:'Ir al contenido', nav_label:'Menú principal', nav_features:'Funciones', nav_devices:'Dispositivos', nav_reviews:'Opiniones', nav_support:'Ayuda', nav_get:'Descargar', theme_label:'Cambiar entre claro y oscuro', lang_label:'Idioma', menu_label:'Menú', toc:'En esta página',
      ft_desc:'Un temporizador de estudio con un búho, para iPhone, iPad, Apple Watch y Android.', ft_app:'App', ft_new:'Novedades', ft_help:'Ayuda', ft_faq:'Preguntas y respuestas', ft_contact:'Escríbenos', ft_legal:'Legal', ft_privacy:'Política de privacidad', ft_terms:'Términos del servicio', ft_delete:'Borrar tus datos', ft_version:'Última versión 1.6.8' },
    fr: { skip:'Aller au contenu', nav_label:'Menu principal', nav_features:'Fonctions', nav_devices:'Appareils', nav_reviews:'Avis', nav_support:'Aide', nav_get:'Télécharger', theme_label:'Passer du clair au sombre', lang_label:'Langue', menu_label:'Menu', toc:'Sur cette page',
      ft_desc:'Un minuteur de révision avec une chouette, pour iPhone, iPad, Apple Watch et Android.', ft_app:'App', ft_new:'Nouveautés', ft_help:'Aide', ft_faq:'Questions et réponses', ft_contact:'Écris-nous', ft_legal:'Mentions légales', ft_privacy:'Politique de confidentialité', ft_terms:"Conditions d'utilisation", ft_delete:'Supprimer tes données', ft_version:'Dernière version 1.6.8' },
    ru: { skip:'К содержанию', nav_label:'Главное меню', nav_features:'Возможности', nav_devices:'Устройства', nav_reviews:'Отзывы', nav_support:'Помощь', nav_get:'Скачать', theme_label:'Светлая или тёмная тема', lang_label:'Язык', menu_label:'Меню', toc:'На этой странице',
      ft_desc:'Таймер для учёбы с совой: iPhone, iPad, Apple Watch и Android.', ft_app:'Приложение', ft_new:'Что нового', ft_help:'Помощь', ft_faq:'Вопросы и ответы', ft_contact:'Написать нам', ft_legal:'Документы', ft_privacy:'Политика конфиденциальности', ft_terms:'Условия использования', ft_delete:'Удалить свои данные', ft_version:'Последняя версия 1.6.8' },
    pt: { skip:'Ir para o conteúdo', nav_label:'Menu principal', nav_features:'Recursos', nav_devices:'Aparelhos', nav_reviews:'Avaliações', nav_support:'Ajuda', nav_get:'Baixar', theme_label:'Alternar entre claro e escuro', lang_label:'Idioma', menu_label:'Menu', toc:'Nesta página',
      ft_desc:'Um timer de estudos com uma coruja, para iPhone, iPad, Apple Watch e Android.', ft_app:'App', ft_new:'Novidades', ft_help:'Ajuda', ft_faq:'Perguntas e respostas', ft_contact:'Fale com a gente', ft_legal:'Legal', ft_privacy:'Política de privacidade', ft_terms:'Termos de serviço', ft_delete:'Apagar seus dados', ft_version:'Versão mais recente 1.6.8' },
    id: { skip:'Langsung ke isi', nav_label:'Menu utama', nav_features:'Fitur', nav_devices:'Perangkat', nav_reviews:'Ulasan', nav_support:'Bantuan', nav_get:'Unduh', theme_label:'Ganti tampilan terang dan gelap', lang_label:'Bahasa', menu_label:'Menu', toc:'Di halaman ini',
      ft_desc:'Timer belajar dengan burung hantu, untuk iPhone, iPad, Apple Watch, dan Android.', ft_app:'Aplikasi', ft_new:'Yang baru', ft_help:'Bantuan', ft_faq:'Tanya jawab', ft_contact:'Tulis ke kami', ft_legal:'Hukum', ft_privacy:'Kebijakan privasi', ft_terms:'Ketentuan layanan', ft_delete:'Hapus datamu', ft_version:'Versi terbaru 1.6.8' }
  };

  // Bağımsızlık notu altlıkta her sayfada durur.
  var EXAMS = {
    tr:'Study Sprint Timer hiçbir sınav kurumuyla bağlantılı değildir.', de:'Study Sprint Timer steht mit keiner Prüfungsstelle in Verbindung.', es:'Study Sprint Timer no está vinculado a ninguna entidad examinadora.', fr:"Study Sprint Timer n'est lié à aucun organisme d'examen.",
    ru:'Study Sprint Timer не связан ни с одной экзаменационной организацией.', pt:'O Study Sprint Timer não tem vínculo com nenhuma banca ou órgão de exames.', id:'Study Sprint Timer tidak terkait dengan lembaga ujian mana pun.'
  };
  Object.keys(EXAMS).forEach(function (l) { COMMON[l].ft_exams = EXAMS[l]; });

  var root = document.documentElement, boot = window.SSTBoot || { lang: 'en' }; // boot.js: dil ve açılış ekranı
  var page = {}, listeners = [], original = {}, lang = 'en';
  var meta = document.querySelector('meta[name="description"]');
  var enTitle = document.title, enDesc = meta ? meta.content : '';

  function store(key, value) {
    try { if (value === undefined) return localStorage.getItem(key); localStorage.setItem(key, value); } catch (e) {}
    return null;
  }

  // İngilizce asılları ilk çeviriden önce sakla.
  function each(attr, read, write) {
    document.querySelectorAll('[' + attr + ']').forEach(function (el) {
      var key = el.getAttribute(attr), id = attr + ':' + key;
      if (original[id] === undefined) original[id] = read(el);
      var text = (page[lang] && page[lang][key]) != null ? page[lang][key] : (COMMON[lang] && COMMON[lang][key]) != null ? COMMON[lang][key] : (page.en && page.en[key]) != null ? page.en[key] : original[id];
      if (text != null) write(el, lang === 'fr' ? spaced(text) : text);
    });
  }

  // Fransızcada ? ! : ; önündeki boşluk satır sonunda kopmasın.
  function spaced(t) { return t.replace(/ ([?!:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0'); }

  function apply(next) {
    lang = CODES.indexOf(next) < 0 ? 'en' : next;
    root.lang = lang;
    each('data-i18n', function (el) { return el.innerHTML; }, function (el, t) { if (el.innerHTML !== t) el.innerHTML = t; });
    each('data-i18n-alt', function (el) { return el.alt; }, function (el, t) { el.alt = t; });
    each('data-i18n-label', function (el) { return el.getAttribute('aria-label'); }, function (el, t) { el.setAttribute('aria-label', t); });
    var code = document.getElementById('langCode');
    if (code) code.textContent = lang.toUpperCase();
    document.querySelectorAll('#langMenu button').forEach(function (b) {
      if (b.lang === lang) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
    });
    var own = page[lang] || {};
    document.title = own.title || enTitle;
    if (meta) meta.content = own.desc || enDesc;
    listeners.forEach(function (f) { f(lang, own); });
    fit(); contents(); columns(); watch();
  }

  // Uzun sayfalarda içindekiler (#toc) başlıklardan çıkar.
  function contents() {
    var box = document.getElementById('toc');
    if (!box) return;
    // Liste kutunun içinde kayar; kaydırma çubuğu yuvarlak köşelere binmez.
    var list = box.querySelector('div') || box.appendChild(document.createElement('div'));
    list.textContent = '';
    document.querySelectorAll('.prose h2').forEach(function (h, i) {
      if (!h.id) h.id = (h.getAttribute('data-i18n') || 'part-' + (i + 1)).replace(/_/g, '-');
      var a = document.createElement('a');
      a.href = '#' + h.id; a.textContent = h.textContent;
      list.appendChild(a);
    });
  }

  // Tablolar telefonda karta döner; her hücre sütununun adını taşır.
  function columns() {
    document.querySelectorAll('.prose table').forEach(function (t) {
      var names = Array.prototype.map.call(t.querySelectorAll('thead th'), function (h) { return h.textContent; });
      t.querySelectorAll('tbody tr').forEach(function (r) {
        Array.prototype.forEach.call(r.cells, function (c, i) { if (names[i]) c.setAttribute('data-label', names[i]); });
      });
    });
  }

  // Başlığın em cinsinden genişliği (--ems): CSS bununla yazıyı kutuya sığdırır.
  // Renkli başlıkta en geniş satır, düz sayfa başlığında en uzun kelime ölçülür.
  var pen = document.createElement('canvas').getContext('2d');
  function fit() {
    var heads = document.querySelectorAll('.hl, .page-hero h1');
    if (!heads.length || !pen) return;
    function measure() {
      pen.font = '900 100px Nunito, sans-serif';
      heads.forEach(function (h) {
        var one = h.querySelector('.l1'), two = h.querySelector('.l2');
        var parts = two ? [pen.measureText(one.textContent).width, pen.measureText(two.textContent).width + 72]
          : h.textContent.trim().split(/\s+/).map(function (word) { return pen.measureText(word).width; });
        h.style.setProperty('--ems', (Math.max.apply(null, parts) / 100 + .06).toFixed(2));
      });
    }
    measure();
    if (document.fonts && document.fonts.load) {
      var text = Array.prototype.map.call(heads, function (h) { return h.textContent; }).join('');
      document.fonts.load('900 100px Nunito', text).then(measure, function () {});
    }
  }

  // Yüklenmekte olan resimler: ekranların yerinde parıltı görünür, çıkartmalar gelince belirir.
  function watch() {
    document.querySelectorAll('img').forEach(function (img) {
      if (!img.getAttribute('src') || (img.complete && img.naturalWidth) || img.classList.contains('load')) return;
      function done() { img.classList.remove('load'); }
      img.classList.add('load');
      img.addEventListener('load', done, { once: true });
      img.addEventListener('error', done, { once: true });
    });
  }

  // Sayfa açıldıktan sonra aşağıdaki resimler de sırayla iner; kaydırınca hazır olur.
  window.addEventListener('load', function () {
    var net = navigator.connection || {};
    if (net.saveData || /2g/.test(net.effectiveType || '')) return;
    setTimeout(function () {
      document.querySelectorAll('img[loading="lazy"]').forEach(function (img) { img.loading = 'eager'; });
    }, 400);
  });

  window.SST = {
    onLang: function (f) { listeners.push(f); },
    page: function (dict) { page = dict; apply(boot.lang); if (boot.text) boot.text(); },
    lang: function () { return lang; }
  };

  function popover(box, button) {
    if (!box || !button) return function () {};
    function set(open) { box.classList.toggle('open', open); button.setAttribute('aria-expanded', open ? 'true' : 'false'); }
    button.addEventListener('click', function (e) { e.stopPropagation(); set(!box.classList.contains('open')); });
    document.addEventListener('click', function (e) { if (!box.contains(e.target)) set(false); });
    box.addEventListener('focusout', function (e) { if (e.relatedTarget && !box.contains(e.relatedTarget)) set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && box.classList.contains('open')) { set(false); button.focus(); } });
    return set;
  }

  var langBox = document.getElementById('lang'), menu = document.getElementById('langMenu');
  if (langBox && menu) {
    var setLang = popover(langBox, langBox.querySelector('.lang-btn'));
    LANGS.forEach(function (l) {
      var b = document.createElement('button');
      b.type = 'button'; b.lang = l[0]; b.textContent = l[1];
      b.addEventListener('click', function () { store('sst_lang', l[0]); apply(l[0]); setLang(false); langBox.querySelector('.lang-btn').focus(); });
      menu.appendChild(b);
    });
  }

  var nav = document.getElementById('nav');
  var setNav = popover(nav, document.getElementById('menuBtn'));
  if (nav) nav.querySelectorAll('.links a').forEach(function (a) { a.addEventListener('click', function () { setNav(false); }); });

  var toggle = document.getElementById('themeToggle');
  if (toggle) toggle.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    store('sst_theme', next);
  });

  // İçindekiler geniş ekranda açık, dar ekranda kapalı başlar.
  var toc = document.getElementById('toc');
  if (toc) {
    var wide = matchMedia('(min-width:700px)'), sync = function () { toc.open = wide.matches; };
    sync();
    if (wide.addEventListener) wide.addEventListener('change', sync);
    toc.addEventListener('click', function (e) { if (e.target.tagName === 'A' && !wide.matches) toc.open = false; });
  }

  var here = location.pathname.replace(/\.html$/, '');
  document.querySelectorAll('.links a, .foot nav a').forEach(function (a) {
    if (!a.hash && a.origin === location.origin && a.pathname.replace(/\.html$/, '') === here) a.setAttribute('aria-current', 'page');
  });

  var parts = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) parts.forEach(function (p) { p.classList.add('in'); });
  else {
    var seen = new IntersectionObserver(function (list) {
      list.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); } });
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
    parts.forEach(function (p) { seen.observe(p); });
  }
})();
