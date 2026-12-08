/* Hero film: Paris-Brest (Higgsfield, iz njihove prave fotografije).
   - 1080p na desktopu, 720p na uskim ekranima
   - bez videa kad je uključen prefers-reduced-motion (ostaje poster)
   - pauza kad hero nije na ekranu */
(function () {
  var v = document.getElementById('heroFilm');
  if (!v) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var narrow = window.matchMedia('(max-width: 1180px)');

  if (narrow.matches && v.dataset.posterMobile) v.poster = v.dataset.posterMobile;
  if (reduce.matches) return;

  v.src = narrow.matches ? v.dataset.srcMobile : v.dataset.srcDesktop;
  v.preload = 'auto';
  v.muted = true;

  var inView = true, off = false;
  function play() {
    if (off || !inView || document.hidden || !v.paused) return;
    var p = v.play();
    if (p && p.catch) p.catch(function () {});
  }

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        inView = e.isIntersecting;
        inView ? play() : v.pause();
      });
    }, { threshold: 0.05 }).observe(v);
  }
  v.addEventListener('canplay', play);
  document.addEventListener('visibilitychange', play);
  play();

  reduce.addEventListener && reduce.addEventListener('change', function (e) {
    if (e.matches) { off = true; v.pause(); v.removeAttribute('src'); v.load(); }
  });
})();
