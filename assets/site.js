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
