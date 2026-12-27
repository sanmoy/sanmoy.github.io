// Nascent Software site behaviour: phone menu, Games menu on tap, hide Chrome Web Store links on phones.
(function () {
  // Phones and tablets can't install Chrome extensions: hide those links (as the old page did).
  if (/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)) document.documentElement.classList.add('is-mobile');

  var header = document.querySelector('.site-header');
  if (!header) return;
  var menuBtn = header.querySelector('.menu-btn');
  var games = header.querySelector('.nav-games');
  var gamesBtn = games && games.querySelector('button');

  if (menuBtn) menuBtn.addEventListener('click', function () {
    var open = header.classList.toggle('menu-open');
    menuBtn.setAttribute('aria-expanded', String(open));
    if (open && games) { games.classList.add('open'); gamesBtn.setAttribute('aria-expanded', 'true'); }
  });

  if (gamesBtn) gamesBtn.addEventListener('click', function () {
    var open = games.classList.toggle('open');
    gamesBtn.setAttribute('aria-expanded', String(open));
  });

  // Menu links to a part of a page (Mobile apps, Open source, About): underline the one you are on,
  // close the phone menu, and light up the card it lands on so the click visibly does something.
  var inPage = header.querySelectorAll('.nav > a[href*="#"]');
  function syncCurrent() {
    if (!location.hash) return;
    var match = null;
    inPage.forEach(function (a) { if (a.pathname === location.pathname && a.hash === location.hash) match = a; });
    if (!match) return;
    header.querySelectorAll('.nav > a[aria-current]').forEach(function (a) { a.removeAttribute('aria-current'); });
    match.setAttribute('aria-current', 'location');
  }
  function flash(hash) {
    var el = hash && document.getElementById(hash.slice(1));
    if (!el || !el.classList.contains('ws-card')) return;
    el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash');
  }
  inPage.forEach(function (a) {
    a.addEventListener('click', function () {
      if (header.classList.contains('menu-open')) { header.classList.remove('menu-open'); menuBtn.setAttribute('aria-expanded', 'false'); }
      if (a.pathname === location.pathname) setTimeout(function () { syncCurrent(); flash(a.hash); }, 0);
    });
  });
  window.addEventListener('hashchange', syncCurrent);
  syncCurrent(); flash(location.hash);

  // Close the Games menu on outside click or Escape.
  document.addEventListener('click', function (e) {
    if (games && !games.contains(e.target) && !header.classList.contains('menu-open')) {
      games.classList.remove('open'); gamesBtn.setAttribute('aria-expanded', 'false');
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (games) {
      games.classList.remove('open'); gamesBtn.setAttribute('aria-expanded', 'false');
      if (games.contains(document.activeElement)) document.activeElement.blur();
    }
    if (header.classList.contains('menu-open')) { header.classList.remove('menu-open'); menuBtn.setAttribute('aria-expanded', 'false'); menuBtn.focus(); }
  });
})();
