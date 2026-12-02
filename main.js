// Content behaviour: rotating hero phrase, animated counters, scroll
// reveals, work filter, and the enquiry form (opens the visitor's email
// app addressed to Noman — nothing is stored on this site).
(function () {
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Rotating hero phrase (italic serif, indigo — the reference design's move)
  var phrases = ['websites & mobile apps.', 'APIs & integrations.', 'CRM & ERP systems.', 'e-commerce stores.'];
  var rot = document.getElementById('rotator'), ri = 0;
  if (rot && !reduced) {
    setInterval(function () {
      rot.classList.add('fade');
      setTimeout(function () { ri = (ri + 1) % phrases.length; rot.textContent = phrases[ri]; rot.classList.remove('fade'); }, 360);
    }, 2600);
  }

  // Counters (hero stats row only; the toolkit band is static)
  function runCounter(node) {
    if (node.dataset.done) return; node.dataset.done = 1;
    var target = +node.dataset.count, t0 = null;
    if (reduced) { node.textContent = target; return; }
    function step(ts) {
      if (!t0) t0 = ts;
      var p = Math.min((ts - t0) / 1200, 1), eased = 1 - Math.pow(1 - p, 3);
      node.textContent = Math.floor(target * eased);
      if (p < 1) requestAnimationFrame(step); else node.textContent = target;
    }
    requestAnimationFrame(step);
  }
  var cio = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { runCounter(e.target); cio.unobserve(e.target); } });
  }, { threshold: .4 });
  document.querySelectorAll('[data-count]').forEach(function (n) { cio.observe(n); });

  // Soft staggered reveals
  var rio = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); rio.unobserve(e.target); } });
  }, { threshold: .08 });
  document.querySelectorAll('.reveal').forEach(function (n) { rio.observe(n); });
  // Stagger children inside grids
  ['.toolkit', '.work-grid', '.principles-grid'].forEach(function (sel) {
    var grid = document.querySelector(sel); if (!grid) return;
    Array.prototype.forEach.call(grid.children, function (child, i) { child.style.transitionDelay = (i % 6) * 70 + 'ms'; });
  });

  // Work filter — a card shows if ANY of the filter's tokens match its cats
  var chips = document.querySelectorAll('.filters .chip');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chips.forEach(function (c) { c.classList.remove('active'); });
      chip.classList.add('active');
      var tokens = chip.dataset.filter.split(' ');
      document.querySelectorAll('.work-card').forEach(function (card) {
        var cats = card.dataset.cat.split(' ');
        var show = tokens.indexOf('all') > -1 || tokens.some(function (t) { return cats.indexOf(t) > -1; });
        card.classList.toggle('hide', !show);
      });
    });
  });

  // Enquiry form → mailto compose (no backend, nothing stored)
  var form = document.getElementById('enquiry-form');
  if (form) form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var name = form.querySelector('[name=name]').value.trim();
    var email = form.querySelector('[name=email]').value.trim();
    var need = form.querySelector('[name=need]').value;
    var msg = form.querySelector('[name=msg]').value.trim();
    var subject = encodeURIComponent('Portfolio enquiry — ' + need + (name ? ' — ' + name : ''));
    var body = encodeURIComponent(msg + '\n\n— ' + (name || 'Anonymous') + (email ? ' (' + email + ')' : ''));
    window.location.href = 'mailto:noman.shahid437@gmail.com?subject=' + subject + '&body=' + body;
  });
})();
