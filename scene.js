// Scene dressing for the editorial design: the brief loading overlay
// (monogram + counting percentage, like the reference site) and the
// custom cursor ring that follows the pointer on fine-pointer devices.
(function () {
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Loader — quick count to 100, then fade out. Skipped for reduced motion.
  var loader = document.getElementById('loader');
  var pct = document.getElementById('loader-pct');
  if (loader) {
    if (reduced) { loader.classList.add('done'); }
    else {
      var n = 0, started = Date.now();
      var iv = setInterval(function () {
        n += Math.floor(Math.random() * 16) + 7;
        if (n >= 100) {
          n = 100; clearInterval(iv);
          // Stay long enough for the animated name to finish writing itself
          var wait = Math.max(120, 1400 - (Date.now() - started));
          setTimeout(function () { loader.classList.add('done'); }, wait);
        }
        if (pct) pct.textContent = n + '%';
      }, 70);
      // Hard stop: never trap the visitor behind the loader
      setTimeout(function () { loader.classList.add('done'); }, 2500);
    }
  }

  // Custom cursor ring
  var cursor = document.getElementById('cursor');
  if (cursor && window.matchMedia('(pointer: fine)').matches && !reduced) {
    var cx = -100, cy = -100, tx = -100, ty = -100;
    document.addEventListener('mousemove', function (ev) { tx = ev.clientX; ty = ev.clientY; });
    (function loop() {
      cx += (tx - cx) * 0.2; cy += (ty - cy) * 0.2;
      cursor.style.left = cx + 'px'; cursor.style.top = cy + 'px';
      requestAnimationFrame(loop);
    })();
    document.querySelectorAll('a, button, .work-card, .chip, select, input, textarea').forEach(function (el) {
      el.addEventListener('mouseenter', function () { cursor.classList.add('grow'); });
      el.addEventListener('mouseleave', function () { cursor.classList.remove('grow'); });
    });
  }
})();
