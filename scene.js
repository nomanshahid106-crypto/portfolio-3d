// Custom cursor ring that follows the pointer on fine-pointer devices.
// (The loading overlay was removed at the user's request on 2026-12-02 —
// the site now opens directly.)
(function () {
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
