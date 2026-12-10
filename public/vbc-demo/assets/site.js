/* VBC demo: shared header, footer and the bits that read from /content/*.json.
   Staff never touch this file — they edit the JSON files (see editing.html). */
(function () {
  var BASE = '/vbc-demo/';
  var LOGO = 'https://images.squarespace-cdn.com/content/v1/57ad1412414fb5e8bfce7b43/1472178875019-74L8YF8X9X7WHUM4VIAH/VBC+Logo.jpg?format=300w';
  var VIC = location.pathname.indexOf(BASE + 'victoria/') === 0;
  var NAV = VIC ? [
    ['victoria/index.html', 'Home'],
    ['victoria/two-ways.html', 'Two ways to train'],
    ['victoria/mission-partners.html', 'Mission partners'],
    ['victoria/stephen.html', 'Meet Stephen'],
    ['courses.html', 'Courses'],
    ['stories.html', 'Stories']
  ] : [
    ['index.html', 'Home'],
    ['courses.html', 'Courses'],
    ['how-it-works.html', 'How it works'],
    ['online.html', 'Online'],
    ['western-australia.html', 'WA'],
    ['stories.html', 'Stories'],
    ['about.html', 'About'],
    ['support.html', 'Support']
  ];
  var HOME = VIC ? 'victoria/index.html' : 'index.html';
  var ENQ = VIC ? 'victoria/enquire.html' : 'apply.html';
  var here = location.pathname.slice(BASE.length) || 'index.html'; if (/\/$/.test(here)) here += 'index.html';

  function el(html) { var d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  // Demo bar + header
  var header = el(
    '<div>' +
    '<div class="demobar"><div class="demobar-in"><b>This is a concept demo, not the official VBC website.</b><span>Built by Nicholas Lockwood with Claude to show what vbc.edu.au could become. Please don&rsquo;t share the link.</span></div><div class="demobar-nav"><span class="vswitch">' + (VIC
      ? '<a href="' + BASE + 'index.html">National</a><a href="' + BASE + 'victoria/index.html" class="on">Victoria</a>'
      : '<a href="' + BASE + 'classic.html"' + (here === 'classic.html' ? ' class="on"' : '') + '>A: Straight rebuild</a><a href="' + BASE + 'index.html"' + (here === 'index.html' ? ' class="on"' : '') + '>B: Reimagined</a><a href="' + BASE + 'victoria/index.html">Victoria</a>') + '</span> <a href="' + BASE + 'editing.html">How it was made</a></div></div>' +
    '<header class="hdr"><div class="wrap">' +
    '<a class="logo" href="' + BASE + HOME + '"><img src="' + LOGO + '" alt=""><span>Vocational Bible College<small>' + (VIC ? 'Victoria' : 'Everyday ministry training') + '</small></span></a>' +
    '<nav class="nav" aria-label="Main">' + NAV.map(function (n) {
      return '<a href="' + BASE + n[0] + '"' + (here === n[0] ? ' class="active" aria-current="page"' : '') + '>' + n[1] + '</a>';
    }).join('') + '</nav>' +
    '<a class="btn primary small cta" href="' + BASE + ENQ + '">Enquire</a>' +
    '<button class="burger" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button>' +
    '</div></header></div>'
  );
  document.body.insertBefore(header, document.body.firstChild);
  var hdr = header.querySelector('.hdr');
  var burger = header.querySelector('.burger');
  burger.addEventListener('click', function () {
    var open = hdr.classList.toggle('menu-open');
    burger.setAttribute('aria-expanded', open);
  });
  addEventListener('scroll', function () { hdr.classList.toggle('scrolled', scrollY > 8); }, { passive: true });

  // Footer
  document.body.appendChild(el(
    '<footer class="ftr"><div class="wrap"><div class="cols">' +
    '<div><a class="logo" href="' + BASE + 'index.html" style="color:#fff"><img src="' + LOGO + '" alt="" style="border-radius:10px;background:#fff"><span>Vocational Bible College</span></a>' +
    '<p style="margin-top:18px;max-width:22em">Practical Bible training for everyday Christians, in the local church, with a mentor alongside.</p></div>' +
    '<div><h4>Study</h4><a href="' + BASE + 'courses.html">Courses</a><a href="' + BASE + 'how-it-works.html">Apprenticeships</a><a href="' + BASE + 'online.html">Online campus</a><a href="' + BASE + 'apply.html">How to apply</a></div>' +
    '<div><h4>VBC</h4><a href="' + BASE + 'about.html">About</a><a href="' + BASE + 'western-australia.html">Western Australia</a><a href="' + BASE + 'victoria/index.html">Victoria</a><a href="' + BASE + 'stories.html">Stories</a><a href="' + BASE + 'support.html">Support VBC</a></div>' +
    '<div><h4>Stay in touch</h4><p>Stories and prayer points, a few times a year.</p>' +
    '<form onsubmit="event.preventDefault();this.innerHTML=\'<p style=&quot;color:#fff&quot;>Thanks! (Demo: nothing was sent.)</p>\'"><input type="email" required placeholder="Your email" aria-label="Email"><button class="btn primary small">Join</button></form></div>' +
    '</div><div class="base"><span>&copy; 2026 Vocational Bible College Ltd &middot; ABN 95 609 027 410 &middot; RTO 41496</span><span>Concept demo, December 2026</span></div></div></footer>'
  ));

  // Scroll reveal
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px' }) : null;
  function reveal(root) {
    (root || document).querySelectorAll('.reveal:not(.in)').forEach(function (n) { io ? io.observe(n) : n.classList.add('in'); });
  }
  reveal();

  function getJSON(name) {
    return fetch(BASE + 'content/' + name, { cache: 'no-cache' }).then(function (r) { return r.json(); });
  }

  // Stories: <div data-stories="all|wa|featured" data-limit="3">
  document.querySelectorAll('[data-stories]').forEach(function (box) {
    var which = box.getAttribute('data-stories'), limit = +box.getAttribute('data-limit') || 99;
    getJSON('stories.json').then(function (list) {
      list = list.filter(function (s) { return which === 'all' || (s.tags || []).indexOf(which) > -1; }).slice(0, limit);
      box.innerHTML = list.map(function (s) {
        var link = s.link ? '<a class="arrow" href="' + esc(s.link) + '">Read ' + esc(s.name.split(' ')[0]) + '&rsquo;s story</a>' : '';
        return '<article class="card story reveal"><span class="kicker">' + esc(s.role) + '</span><h3>' + esc(s.title) + '</h3><p>' + esc(s.summary) + '</p>' + link + '</article>';
      }).join('');
      reveal(box);
    });
  });

  // Hubs with filters and a contact sheet
  var hubBox = document.querySelector('[data-hubs]');
  if (hubBox) {
    var sheet = el('<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="sheet-h"><div class="panel"></div></div>');
    document.body.appendChild(sheet);
    var panel = sheet.querySelector('.panel');
    function close() { sheet.classList.remove('open'); }
    sheet.addEventListener('click', function (e) { if (e.target === sheet || e.target.closest('.x')) close(); });
    addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });

    getJSON('hubs.json').then(function (data) {
      var hubs = data.hubs, regions = ['All'];
      hubs.forEach(function (h) { if (regions.indexOf(h.region) < 0) regions.push(h.region); });
      var filters = document.querySelector('[data-hub-filters]');
      filters.innerHTML = regions.map(function (r, i) { return '<button class="chip' + (i ? '' : ' on') + '" data-r="' + esc(r) + '">' + esc(r) + '</button>'; }).join('');
      hubBox.innerHTML = hubs.map(function (h, i) {
        var st = h.status === 'Running' ? 'live' : 'soon';
        return '<article class="card hub reveal" data-region="' + esc(h.region) + '">' +
          '<span class="region">' + esc(h.region) + '</span><h3>' + esc(h.name) + '</h3><p>' + esc(h.blurb) + '</p>' +
          '<div class="meta"><span class="pill ' + st + '">' + esc(h.status) + '</span>' + (h.courses || []).map(function (c) { return '<span class="pill">' + esc(c) + '</span>'; }).join('') + '</div>' +
          '<button class="btn primary small" data-i="' + i + '"><span class="arrow">Contact ' + esc(h.contact.name.split(' ')[0]) + '</span></button></article>';
      }).join('') +
        '<article class="card hub new reveal" data-region="All"><span class="region">Your church?</span><h3>Start the next hub</h3><p>' + esc(data.nextHub) + '</p><a class="btn ghost small" href="#contact"><span class="arrow">Let&rsquo;s talk</span></a></article>';
      reveal(hubBox);

      filters.addEventListener('click', function (e) {
        var b = e.target.closest('.chip'); if (!b) return;
        filters.querySelectorAll('.chip').forEach(function (c) { c.classList.toggle('on', c === b); });
        var r = b.getAttribute('data-r');
        hubBox.querySelectorAll('.hub').forEach(function (h) {
          var hr = h.getAttribute('data-region');
          h.classList.toggle('hidden', !(r === 'All' || hr === r || hr === 'All'));
        });
      });

      hubBox.addEventListener('click', function (e) {
        var b = e.target.closest('[data-i]'); if (!b) return;
        var h = hubs[+b.getAttribute('data-i')], c = h.contact;
        var initials = c.short || c.name.split(' ').map(function (w) { return w[0]; }).join('').slice(0, 2);
        var subject = encodeURIComponent('VBC hub enquiry: ' + h.name);
        panel.innerHTML = '<button class="x" aria-label="Close">&times;</button>' +
          '<span class="eyebrow">' + esc(h.name) + '</span><h3 id="sheet-h" style="font-size:26px">Talk to the hub</h3>' +
          '<div class="person"><div class="avatar">' + esc(initials) + '</div><div><b style="color:var(--ink);font-size:19px">' + esc(c.name) + '</b><br><span class="note" style="font-size:15px">' + esc(c.role) + '</span></div></div>' +
          '<div class="row"><a class="btn primary" href="mailto:' + esc(c.email) + '?subject=' + subject + '">Email ' + esc(c.short || c.name.split(' ')[0]) + '</a>' +
          (c.phone ? '<a class="btn ghost" href="tel:' + esc(c.phone.replace(/\s/g, '')) + '">Call ' + esc(c.phone) + '</a>' : '') + '</div>' +
          '<p class="note" style="margin-top:16px">' + esc(c.email) + '</p>';
        sheet.classList.add('open');
        panel.querySelector('.x').focus();
      });
    });
  }

  // "Which one sounds like you?"
  var cards = document.querySelectorAll('.you-card');
  cards.forEach(function (c) {
    c.addEventListener('click', function () {
      var k = c.getAttribute('data-you');
      cards.forEach(function (o) { o.setAttribute('aria-selected', o === c); });
      document.querySelectorAll('.you-answer').forEach(function (a) { a.hidden = a.getAttribute('data-for') !== k; });
      var a = document.querySelector('.you-answer[data-for="' + k + '"]');
      var grid = c.parentNode;
      if (innerWidth <= 560) { c.insertAdjacentElement('afterend', a); a.style.flexBasis = '100%'; a.style.marginTop = '0'; }
      else { grid.insertAdjacentElement('afterend', a); a.style.flexBasis = ''; a.style.marginTop = ''; }
      setTimeout(function () { var r = a.getBoundingClientRect(); if (r.top > innerHeight * 0.7 || r.top < 0) (innerWidth <= 560 ? c : a).scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 30);
    });
  });

  // Enquiry page: carry over the choice from the homepage
  var topic = new URLSearchParams(location.search).get('topic');
  var msgs = { hands: "I'm not really a study person, but I'd love to know more.", years: "It's been a long time since I studied. Could I do this?", busy: "My life is full, but I'd love to grow. What could part-time look like?", called: "I think God might be calling me and I'd like to talk it through.", ordained: "I work in a trade but I'd like to head towards being a pastor. What would the path look like?", esl: "English is my second language. I'd love to know if I could study with VBC.", pastor: "I'm a pastor and I'd like to talk about training our leaders through a hub.", livein: "I'm interested in the Global Disciples Melbourne live-in program.", mission: "We're a mission sending organisation and we'd like to talk about training our people.", trainer: "I'd like to talk about becoming a VBC trainer in Victoria." };
  var tsel = { pastor: 'hosting training at my church', livein: 'Global Disciples Melbourne (live-in)', mission: 'a mission partnership', trainer: 'becoming a trainer' };
  if (topic && msgs[topic]) { var m = document.getElementById('m'); if (m && !m.value) m.value = msgs[topic]; var t = document.getElementById('t'); if (t) { var want = VIC ? (tsel[topic] || 'a no-pressure chat') : (topic === 'pastor' ? 'starting a training hub' : 'a no-pressure chat'); if ([].some.call(t.options, function (o) { return o.text === want; })) t.value = want; } }

  // Mail-composer forms: <form data-mailto="addr">
  document.querySelectorAll('form[data-mailto]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var to = f.getAttribute('data-mailto'), lines = [];
      f.querySelectorAll('[name]').forEach(function (i) { if (i.value) lines.push(i.getAttribute('data-label') + ': ' + i.value); });
      var topic = (f.querySelector('[name=topic]') || {}).value || 'Enquiry';
      location.href = 'mailto:' + to + '?subject=' + encodeURIComponent('VBC: ' + topic) + '&body=' + encodeURIComponent(lines.join('\n'));
    });
  });
})();
