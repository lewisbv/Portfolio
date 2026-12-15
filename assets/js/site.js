(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* top bar shadow + mobile menu */
  var bar = document.querySelector('.topbar');
  var onScroll = function () { bar && bar.classList.toggle('scrolled', window.scrollY > 4); };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  var btn = document.querySelector('.menu-btn'), nav = document.getElementById('nav');
  if (btn && nav) btn.addEventListener('click', function () {
    var open = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', open); nav.classList.toggle('open', open);
  });

  /* fade things in as they scroll into view */
  var els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || reduce) {
    els.forEach(function (e) { e.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach(function (e) { io.observe(e); });
  }

  /* project grid: sort + filter */
  var grid = document.getElementById('project-grid');
  if (!grid) return;
  var tiles = Array.prototype.slice.call(grid.querySelectorAll('.tile'));
  var state = { sort: 'featured', type: 'all', skill: null };
  var note = document.getElementById('result-note');

  function fromHash() {
    var h = new URLSearchParams(location.hash.slice(1));
    if (h.get('sort')) state.sort = h.get('sort');
    if (h.get('type')) state.type = h.get('type');
    if (h.get('skill')) state.skill = h.get('skill');
  }
  function toHash() {
    var h = new URLSearchParams();
    if (state.sort !== 'featured') h.set('sort', state.sort);
    if (state.type !== 'all') h.set('type', state.type);
    if (state.skill) h.set('skill', state.skill);
    var s = h.toString();
    history.replaceState(null, '', s ? '#' + s : location.pathname);
  }

  function apply(animate) {
    // FLIP: remember where tiles were
    var first = new Map();
    if (animate && !reduce) tiles.forEach(function (t) { if (!t.classList.contains('hide')) first.set(t, t.getBoundingClientRect()); });

    var sorted = tiles.slice().sort(function (a, b) {
      if (state.sort === 'newest') return b.dataset.date.localeCompare(a.dataset.date);
      if (state.sort === 'oldest') return a.dataset.date.localeCompare(b.dataset.date);
      return (+a.dataset.order) - (+b.dataset.order);
    });
    var shown = 0;
    sorted.forEach(function (t) {
      var ok = (state.type === 'all' || t.dataset.type === state.type) &&
               (!state.skill || t.dataset.skills.split('|').indexOf(state.skill) > -1);
      t.classList.toggle('hide', !ok);
      if (ok) shown++;
      grid.appendChild(t);
    });

    if (animate && !reduce) {
      tiles.forEach(function (t) {
        if (t.classList.contains('hide')) return;
        var last = t.getBoundingClientRect(), f = first.get(t);
        if (f) {
          var dx = f.left - last.left, dy = f.top - last.top;
          if (dx || dy) t.animate([{ transform: 'translate(' + dx + 'px,' + dy + 'px)' }, { transform: 'none' }], { duration: 450, easing: 'cubic-bezier(.2,.7,.2,1)' });
        } else {
          t.animate([{ opacity: 0, transform: 'scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: 350, easing: 'ease-out' });
        }
      });
    }

    document.querySelectorAll('[data-sort]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.sort === state.sort); });
    var sel = document.getElementById('type-filter'); if (sel) sel.value = state.type;
    document.querySelectorAll('[data-skill]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.skill === state.skill); });

    if (note) {
      var filtered = state.type !== 'all' || state.skill;
      note.innerHTML = filtered ? shown + ' of ' + tiles.length + ' projects · <button type="button" id="clear-filters">Show all</button>' : '';
      var c = document.getElementById('clear-filters');
      if (c) c.addEventListener('click', function () { state.type = 'all'; state.skill = null; apply(true); toHash(); });
    }
  }

  document.querySelectorAll('[data-sort]').forEach(function (b) {
    b.addEventListener('click', function () { state.sort = b.dataset.sort; apply(true); toHash(); });
  });
  var sel = document.getElementById('type-filter');
  if (sel) sel.addEventListener('change', function () { state.type = sel.value; apply(true); toHash(); });
  document.querySelectorAll('[data-skill]').forEach(function (b) {
    b.addEventListener('click', function () { state.skill = state.skill === b.dataset.skill ? null : b.dataset.skill; apply(true); toHash(); });
  });

  fromHash(); apply(false);
  window.addEventListener('hashchange', function () { state = { sort: 'featured', type: 'all', skill: null }; fromHash(); apply(true); });
})();
