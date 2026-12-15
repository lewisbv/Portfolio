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

  /* links that leave the site, and PDFs, open in a new tab */
  document.querySelectorAll('a[href]').forEach(function (a) {
    var href = a.getAttribute('href');
    if (/^mailto:|^#/.test(href) || a.hasAttribute('download')) return;
    var u; try { u = new URL(href, location.href); } catch (e) { return; }
    if (u.origin !== location.origin || /\.pdf$/i.test(u.pathname)) {
      a.target = '_blank'; a.rel = 'noopener';
    }
  });

  /* toast */
  var toast = document.getElementById('toast'), toastT;
  function showToast(html) {
    if (!toast) return;
    toast.innerHTML = html; toast.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(function () { toast.classList.remove('show'); }, 4500);
  }

  /* email button: copy the address instead of launching a mail app */
  document.querySelectorAll('.js-email').forEach(function (a) {
    a.addEventListener('click', function (ev) {
      var email = a.getAttribute('data-email');
      if (!navigator.clipboard) return; /* fall back to mailto */
      ev.preventDefault();
      navigator.clipboard.writeText(email).then(function () {
        showToast('Copied ' + email + '<a href="mailto:' + email + '">Open mail app</a>');
      }, function () { location.href = 'mailto:' + email; });
    });
  });

  /* dev panel (open any page with ?dev) */
  var root = document.documentElement, panel = document.getElementById('devpanel');
  if (panel && root.classList.contains('dev')) {
    var segs = panel.querySelectorAll('.dev-seg button');
    var mark = function () { segs.forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-aud') === root.getAttribute('data-aud')); }); };
    var loadFrames = function () {
      document.querySelectorAll('iframe[data-src]').forEach(function (f) {
        if (f.offsetParent !== null) { f.src = f.getAttribute('data-src'); f.removeAttribute('data-src'); }
      });
    };
    segs.forEach(function (b) {
      b.addEventListener('click', function () {
        root.setAttribute('data-aud', b.getAttribute('data-aud'));
        localStorage.setItem('lbv-aud', b.getAttribute('data-aud')); mark(); loadFrames();
      });
    });
    mark(); loadFrames();
    var todos = document.getElementById('dev-todos');
    todos.checked = root.hasAttribute('data-todos');
    todos.addEventListener('change', function () {
      if (todos.checked) root.setAttribute('data-todos', ''); else root.removeAttribute('data-todos');
      localStorage.setItem('lbv-todos', todos.checked ? '1' : '0');
    });
    var tg = panel.querySelector('.dev-toggle');
    if (localStorage.getItem('lbv-dev-closed')) { panel.classList.add('closed'); tg.setAttribute('aria-expanded', 'false'); }
    tg.addEventListener('click', function () {
      var closed = panel.classList.toggle('closed');
      tg.setAttribute('aria-expanded', !closed);
      localStorage.setItem('lbv-dev-closed', closed ? '1' : '');
    });
  }

  /* photo rows of three: click a small one and it takes the big slot */
  document.querySelectorAll('.gallery').forEach(function (g) {
    var items = Array.prototype.filter.call(g.children, function (c) { return c.matches('figure, .video, .fig'); });
    if (items.length !== 3) return;
    g.classList.add('swap');
    /* the last item is the hero photo: move it to the middle, where it starts big */
    g.insertBefore(items[2], items[1]);
    items = [items[0], items[2], items[1]];
    /* every item gets a caption to show when it is big (its alt text if it has none) */
    items.forEach(function (it) {
      if (it.querySelector('figcaption')) return;
      var im = it.querySelector('img'), t = im ? im.alt : (it.querySelector('iframe') || {}).title;
      if (!t) return;
      var fc = document.createElement('figcaption'); fc.textContent = t; it.appendChild(fc);
    });
    var hint = function (it, big) { it.setAttribute('title', big ? '' : 'Click to make this one big'); };
    var setBig = function (i) {
      items.forEach(function (it, j) {
        it.classList.toggle('big', j === i);
        g.style.setProperty('--g' + (j + 1), j === i ? '2fr' : '1fr');
        hint(it, j === i);
      });
    };
    setBig(1);
    items.forEach(function (it, i) {
      it.addEventListener('click', function (ev) {
        if (it.classList.contains('big')) return; /* big photo: lightbox handles it */
        ev.preventDefault(); ev.stopPropagation(); setBig(i);
      }, true);
    });
  });

  /* click any photo to enlarge */
  var pics = Array.prototype.slice.call(document.querySelectorAll('.content .fig img, .gallery .fig img, .hero-photo img, .about .photo img'));
  if (pics.length) {
    var lb = document.createElement('div');
    lb.className = 'lightbox'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Enlarged photo');
    lb.innerHTML = '<img alt=""><p></p><button class="lb-close" aria-label="Close">&times;</button><button class="lb-prev" aria-label="Previous photo">&#8249;</button><button class="lb-next" aria-label="Next photo">&#8250;</button>';
    document.body.appendChild(lb);
    var lbImg = lb.querySelector('img'), lbCap = lb.querySelector('p'), cur = 0, lastFocus = null;
    var show = function (i) {
      cur = (i + pics.length) % pics.length;
      var im = pics[cur], cap = im.closest('figure') && im.closest('figure').querySelector('figcaption');
      lbImg.src = im.currentSrc || im.src; lbImg.alt = im.alt;
      lbCap.textContent = cap ? cap.textContent : '';  /* no caption for photos without one, e.g. the photos of me */
    };
    var open = function (i) { lastFocus = document.activeElement; show(i); lb.classList.add('open'); lb.querySelector('.lb-close').focus(); };
    var close = function () { lb.classList.remove('open'); if (lastFocus) lastFocus.focus(); };
    pics.forEach(function (im, i) {
      im.addEventListener('click', function () {
        var row = im.closest('.gallery.swap > *');
        if (row && !row.classList.contains('big')) return;
        open(i);
      });
    });
    lb.addEventListener('click', function (e) { if (e.target === lb || e.target === lbImg) close(); });
    lb.querySelector('.lb-close').addEventListener('click', close);
    lb.querySelector('.lb-prev').addEventListener('click', function () { show(cur - 1); });
    lb.querySelector('.lb-next').addEventListener('click', function () { show(cur + 1); });
    var multi = pics.length > 1;
    lb.querySelector('.lb-prev').hidden = lb.querySelector('.lb-next').hidden = !multi;
    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft' && multi) show(cur - 1);
      else if (e.key === 'ArrowRight' && multi) show(cur + 1);
    });
  }

  /* video thumbnails: load the player only when the thumbnail is clicked */
  document.querySelectorAll('.video .poster').forEach(function (p) {
    p.addEventListener('click', function () {
      var ifr = document.createElement('iframe');
      ifr.src = p.getAttribute('data-src'); ifr.title = p.getAttribute('data-title');
      ifr.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen';
      ifr.setAttribute('allowfullscreen', '');
      p.parentNode.appendChild(ifr);
    });
  });

  /* video clip carousels: buttons switch between clips of one video */
  document.querySelectorAll('.clips').forEach(function (c) {
    var frames = c.querySelectorAll('.frame'), btns = c.querySelectorAll('.clip-nav button');
    btns.forEach(function (b, i) {
      b.addEventListener('click', function () {
        frames.forEach(function (f, j) {
          var on = j === i; f.classList.toggle('on', on);
          var ifr = f.querySelector('iframe');
          if (!ifr) return;
          if (f.querySelector('.poster')) { if (!on) f.removeChild(ifr); return; } /* back to its thumbnail */
          if (on && !ifr.src) ifr.src = ifr.getAttribute('data-src');
          if (!on && ifr.src) { ifr.setAttribute('data-src', ifr.src); ifr.removeAttribute('src'); }
        });
        btns.forEach(function (x, j) { x.classList.toggle('on', j === i); x.setAttribute('aria-pressed', j === i); });
      });
    });
  });

  /* project grid: sort + filter */
  var grid = document.getElementById('project-grid');
  if (!grid) return;
  var tiles = Array.prototype.slice.call(grid.querySelectorAll('.tile')).filter(function (t) { return getComputedStyle(t).display !== 'none'; });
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
