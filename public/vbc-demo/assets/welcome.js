/* Welcome tour for the "How it was made" page. All examples are simulated; no real data. */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var css = `
  #cw{position:fixed;inset:0;z-index:1000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(14,22,33,.62);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);opacity:0;transition:opacity .35s}
  #cw.on{opacity:1}
  #cw-confetti{position:fixed;inset:0;pointer-events:none;z-index:1001}
  .cw-panel{position:relative;background:#fff;border-radius:24px;width:min(640px,100%);max-height:calc(100vh - 32px);overflow:auto;padding:28px 24px 24px;box-shadow:0 30px 80px rgba(0,0,0,.35);transform:translateY(30px) scale(.96);transition:transform .5s cubic-bezier(.2,1.4,.4,1)}
  #cw.on .cw-panel{transform:none}
  .cw-x{position:absolute;top:12px;right:14px;border:0;background:none;font-size:26px;line-height:1;color:#868b93;cursor:pointer;padding:6px}
  .cw-head{display:flex;gap:16px;align-items:flex-end}
  .cw-bot{flex:none;width:86px;height:86px;animation:cwBounce 2.4s ease-in-out infinite}
  .cw-bot .eye{transform-origin:center;transform-box:fill-box;animation:cwBlink 4s infinite}
  .cw-bot .arm{transform-origin:10% 90%;transform-box:fill-box;animation:cwWave 1.2s ease-in-out 3}
  .cw-bubble{position:relative;background:#f6f4f1;border-radius:18px 18px 18px 4px;padding:14px 16px;color:#1c1f24;font-size:17px;line-height:1.45;flex:1;min-height:60px}
  .cw-bubble b{color:#d72335}
  .cw-name{font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#868b93;font-weight:700;margin:0 0 4px}
  .cw-stage{margin-top:20px}
  .cw-btns{display:flex;flex-direction:column;gap:10px;margin-top:20px}
  .cw-btn{font:inherit;font-size:17px;font-weight:600;border-radius:14px;padding:14px 18px;cursor:pointer;text-align:left;border:2px solid #e7e5e2;background:#fff;color:#1c1f24;transition:transform .15s,border-color .15s,background .15s}
  .cw-btn:hover{border-color:#1ea7e1;transform:translateY(-2px)}
  .cw-btn.go{background:#d72335;border-color:#d72335;color:#fff}
  .cw-btn.go:hover{background:#b81c2c;border-color:#b81c2c}
  .cw-btn small{display:block;font-weight:400;font-size:14px;opacity:.75;margin-top:2px}
  .cw-ask{display:flex;justify-content:flex-end;margin-bottom:14px}
  .cw-ask span{background:#16304a;color:#fff;border-radius:18px 18px 4px 18px;padding:10px 14px;font-size:16px;max-width:85%}
  .cw-tag{display:inline-block;font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#1ea7e1;margin-bottom:8px}
  .cw-card{border:1px solid #e7e5e2;border-radius:16px;padding:14px 16px;background:#fff;font-size:15px;line-height:1.5}
  .cw-notes{background:#fffbe6;border-color:#f1e2a6;font-family:"Comic Sans MS","Bradley Hand",cursive;color:#5a4a1a;transform:rotate(-1deg)}
  .cw-out{white-space:pre-wrap;font-family:inherit;color:#1c1f24;min-height:150px;margin-top:12px}
  .cw-out .h{font-weight:700;color:#d72335}
  .cw-mail{display:flex;gap:10px;align-items:center;border-bottom:1px solid #f0eeeb;padding:10px 0;opacity:0;transform:translateX(-14px);transition:all .4s}
  .cw-mail.in{opacity:1;transform:none}
  .cw-av{flex:none;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;color:#fff;font-weight:700;font-size:14px}
  .cw-mail div{flex:1;min-width:0}.cw-mail b{display:block;color:#1c1f24;font-size:15px}.cw-mail em{font-style:normal;color:#868b93;font-size:14px;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .cw-chip{flex:none;font-size:12px;font-weight:700;border-radius:99px;padding:4px 10px;background:#eef8fd;color:#0f6f99;opacity:0;transform:scale(.6);transition:all .35s cubic-bezier(.2,1.6,.4,1)}
  .cw-chip.in{opacity:1;transform:none}
  .cw-chip.warn{background:#fdecee;color:#b81c2c}.cw-chip.ok{background:#e9f7ee;color:#1d7a43}
  .cw-note{margin-top:12px;font-size:14px;color:#4a4f57;opacity:0;transition:opacity .5s}.cw-note.in{opacity:1}
  .cw-browser{border:1px solid #e7e5e2;border-radius:14px;overflow:hidden}
  .cw-bar{background:#f6f4f1;padding:8px 12px;font-size:12px;color:#868b93;display:flex;gap:6px;align-items:center}
  .cw-bar i{width:9px;height:9px;border-radius:50%;background:#ddd;display:inline-block}
  .cw-hubs{display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:12px}
  .cw-hub{border:1px solid #e7e5e2;border-radius:12px;padding:10px;font-size:13px;line-height:1.35}
  .cw-hub b{display:block;color:#1c1f24;font-size:14px}
  .cw-hub.new{border-color:#1ea7e1;box-shadow:0 0 0 4px rgba(30,167,225,.18);animation:cwPop .6s cubic-bezier(.2,1.6,.4,1)}
  .cw-row{display:grid;grid-template-columns:1fr auto;gap:8px;align-items:center;padding:9px 0;border-bottom:1px solid #f0eeeb;font-size:15px;color:#1c1f24}
  .cw-big{font-size:22px;font-weight:800;color:#1c1f24;line-height:1.2;margin:0 0 8px}
  .cw-list{margin:8px 0 0;padding-left:20px;color:#1c1f24;font-size:16px}
  .cw-list li{margin:4px 0}
  .cw-demo-label{font-size:12px;color:#868b93;margin-top:14px;text-align:center}
  #cw-hi{position:fixed;right:16px;bottom:16px;z-index:900;border:0;border-radius:99px;background:#16304a;color:#fff;font:inherit;font-weight:600;font-size:15px;padding:12px 18px;box-shadow:0 10px 30px rgba(0,0,0,.25);cursor:pointer;display:none}
  #cw-toast{position:fixed;left:50%;top:20px;width:max-content;max-width:90vw;transform:translateX(-50%);z-index:900;background:#16304a;color:#fff;padding:12px 18px;border-radius:14px;font-size:15px;box-shadow:0 10px 30px rgba(0,0,0,.25);transition:opacity .5s}
  @keyframes cwBounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
  @keyframes cwBlink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}
  @keyframes cwWave{0%,100%{transform:rotate(0)}50%{transform:rotate(-28deg)}}
  @keyframes cwPop{0%{transform:scale(.4);opacity:0}100%{transform:scale(1);opacity:1}}
  @media (prefers-reduced-motion: reduce){.cw-bot,.cw-bot .eye,.cw-bot .arm{animation:none}}
  `;
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var BOT = '<svg class="cw-bot" viewBox="0 0 100 100" aria-hidden="true">' +
    '<ellipse cx="50" cy="95" rx="26" ry="4" fill="rgba(0,0,0,.12)"/>' +
    '<path class="arm" d="M80 58 q14 -10 12 -26" stroke="#c9623e" stroke-width="7" stroke-linecap="round" fill="none"/>' +
    '<rect x="16" y="22" width="66" height="66" rx="26" fill="#e07a52"/>' +
    '<rect x="16" y="22" width="66" height="66" rx="26" fill="url(#cwg)"/>' +
    '<defs><linearGradient id="cwg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".25"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>' +
    '<g class="eye"><ellipse cx="38" cy="50" rx="6" ry="8" fill="#1c1f24"/><circle cx="40" cy="47" r="2" fill="#fff"/></g>' +
    '<g class="eye"><ellipse cx="60" cy="50" rx="6" ry="8" fill="#1c1f24"/><circle cx="62" cy="47" r="2" fill="#fff"/></g>' +
    '<circle cx="30" cy="63" r="5" fill="#f4a58a"/><circle cx="68" cy="63" r="5" fill="#f4a58a"/>' +
    '<path d="M40 66 q9 9 18 0" stroke="#1c1f24" stroke-width="4" stroke-linecap="round" fill="none"/>' +
    '<path d="M49 22 v-10" stroke="#c9623e" stroke-width="4" stroke-linecap="round"/><circle cx="49" cy="10" r="5" fill="#1ea7e1"/>' +
    '</svg>';

  function sleep(ms) { return new Promise(function (r) { setTimeout(r, reduce ? Math.min(ms, 60) : ms); }); }
  function esc(s) { return s.replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); }

  /* --- confetti --- */
  function confetti() {
    if (reduce) return;
    var c = document.createElement('canvas'); c.id = 'cw-confetti'; document.body.appendChild(c);
    var x = c.getContext('2d'), W = c.width = innerWidth, H = c.height = innerHeight, cols = ['#d72335', '#1ea7e1', '#ffc83d', '#16304a', '#e07a52', '#3ccf8e'];
    var ps = [];
    [[0, H], [W, H]].forEach(function (o, side) {
      for (var i = 0; i < 90; i++) {
        var ang = side ? Math.PI + Math.PI / 5 + Math.random() * .6 : -Math.PI / 5 - Math.random() * .6;
        var sp = 9 + Math.random() * 10;
        ps.push({ x: o[0], y: o[1], vx: Math.cos(ang) * sp * (side ? 1 : 1), vy: Math.sin(ang) * sp - 6 * Math.random(), w: 6 + Math.random() * 6, h: 8 + Math.random() * 8, r: Math.random() * 6, vr: (Math.random() - .5) * .3, c: cols[i % cols.length] });
      }
    });
    var t0 = performance.now();
    (function f(t) {
      x.clearRect(0, 0, W, H);
      ps.forEach(function (p) { p.vy += .32; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.r += p.vr; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c; x.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.r * 2))); x.restore(); });
      if (t - t0 < 3800) requestAnimationFrame(f); else c.remove();
    })(t0);
  }

  async function type(el, text, speed) {
    speed = speed || 14;
    if (reduce) { el.innerHTML = text; return; }
    // text may include simple <span class="h"> markup per line
    var plain = text.replace(/<[^>]+>/g, ''), out = '';
    for (var i = 0; i <= plain.length; i++) {
      el.textContent = plain.slice(0, i);
      if (i % 3 === 0) await sleep(speed);
    }
    el.innerHTML = text;
  }

  /* --- overlay --- */
  var root, bubble, stage, btns, running = 0;
  function build() {
    root = document.createElement('div'); root.id = 'cw'; root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-label', 'Welcome from Claude');
    root.innerHTML = '<div class="cw-panel"><button class="cw-x" aria-label="Close">&times;</button>' +
      '<div class="cw-head">' + BOT + '<div class="cw-bubble"><p class="cw-name">Claude</p><div class="cw-say"></div></div></div>' +
      '<div class="cw-stage"></div><div class="cw-btns"></div><p class="cw-demo-label">Simulated examples with made-up names. No real data.</p></div>';
    document.body.appendChild(root);
    bubble = root.querySelector('.cw-say'); stage = root.querySelector('.cw-stage'); btns = root.querySelector('.cw-btns');
    root.querySelector('.cw-x').onclick = function () { close(); };
    root.addEventListener('click', function (e) { if (e.target === root) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && root) close(); });
  }
  function open() {
    if (!root) build();
    root.style.display = 'flex'; document.body.style.overflow = 'hidden';
    requestAnimationFrame(function () { root.classList.add('on'); });
    hiBtn.style.display = 'none';
    intro();
  }
  function close(toProcess) {
    running++;
    root.classList.remove('on'); document.body.style.overflow = '';
    setTimeout(function () { root.style.display = 'none'; }, 350);
    hiBtn.style.display = 'block';
    if (toProcess) {
      var p = document.getElementById('process');
      if (p) setTimeout(function () { p.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); }, 300);
      toast('No worries. Here’s the short version: eight messages from a phone.');
    }
  }
  function toast(msg) {
    var t = document.createElement('div'); t.id = 'cw-toast'; t.textContent = msg; document.body.appendChild(t);
    setTimeout(function () { t.style.opacity = 0; }, 3500); setTimeout(function () { t.remove(); }, 4200);
  }
  function setButtons(list) {
    btns.innerHTML = '';
    list.forEach(function (b) {
      var el = document.createElement('button'); el.className = 'cw-btn' + (b.go ? ' go' : '');
      el.innerHTML = b.label + (b.sub ? '<small>' + b.sub + '</small>' : '');
      el.onclick = b.fn; btns.appendChild(el);
    });
    var pn = root.querySelector('.cw-panel'); pn.scrollTo({ top: pn.scrollHeight, behavior: reduce ? 'auto' : 'smooth' });
  }
  async function say(html) { bubble.innerHTML = ''; await type(bubble, html, 10); }

  async function intro() {
    var me = ++running;
    stage.innerHTML = ''; btns.innerHTML = '';
    await sleep(250); confetti();
    await say('<b>So glad to see you!</b> Nicholas said you’d be visiting.');
    if (me !== running) return;
    await sleep(400);
    await say('<b>So glad to see you!</b> Nicholas said you’d be visiting. I helped him build this demo. Can I show you what else I can do?');
    if (me !== running) return;
    setButtons([
      { label: 'Got 20 seconds? Show me something cool', sub: 'Four quick demos. Skip any time.', go: 1, fn: function () { scene(0); } },
      { label: 'Pretty busy, just take me in', sub: 'Straight to how the site was made.', fn: function () { close(true); } }
    ]);
  }

  /* --- scenes --- */
  var scenes = [
    {
      name: 'meeting minutes', intro: 'Rough notes in, proper minutes out.',
      ask: 'Turn my notes from tonight’s hub meeting into minutes, with actions and who’s doing them.',
      run: async function (me) {
        stage.insertAdjacentHTML('beforeend', '<div class="cw-card cw-notes">hub mtg - sam says term 1 ok for launch?? yes agreed. priya can do venue, needs to ask church office by mid jan. trainers online monthly? everyone ok. tom send enrol link this wk. coffee budget lol</div><div class="cw-card cw-out"></div>');
        await sleep(700); if (me !== running) return;
        await type(stage.querySelector('.cw-out'),
          '<span class="h">Hub meeting: minutes</span>\n\n<span class="h">Decisions</span>\n• New hub launches Term 1\n• Trainers meet online each month\n\n<span class="h">Actions</span>\n• Priya: confirm venue with church office, by mid-January\n• Tom: send the enrolment link, this week\n\n<span class="h">Not minuted</span>\n• The coffee budget ☕', 12);
      }
    },
    {
      name: 'your Gmail', intro: 'It can work inside Gmail, Google Drive and Calendar, once you connect them.',
      ask: 'Find everyone who emailed about enrolling this month and draft a reply to each.',
      run: async function (me) {
        var mails = [['Ruth M.', 'I’ve never studied before. Is that OK?', '#d72335'], ['Ben K.', 'Can I do this around shift work?', '#1ea7e1'], ['Grace L.', 'English is my second language. Can I still...', '#16304a']];
        stage.insertAdjacentHTML('beforeend', '<div class="cw-card">' + mails.map(function (m) { return '<div class="cw-mail"><span class="cw-av" style="background:' + m[2] + '">' + m[0][0] + '</span><div><b>' + m[0] + '</b><em>' + esc(m[1]) + '</em></div><span class="cw-chip">Draft ready</span></div>'; }).join('') + '</div><p class="cw-note">Each draft answers their actual question. <b>Nothing is sent until you say yes.</b></p>');
        var rows = stage.querySelectorAll('.cw-mail');
        for (var i = 0; i < rows.length; i++) { await sleep(450); if (me !== running) return; rows[i].classList.add('in'); }
        var chips = stage.querySelectorAll('.cw-chip');
        for (i = 0; i < chips.length; i++) { await sleep(500); if (me !== running) return; chips[i].classList.add('in'); }
        await sleep(300); stage.querySelector('.cw-note').classList.add('in');
      }
    },
    {
      name: 'the website', intro: 'No more wrestling with a website builder.',
      ask: 'Add a hub in Bunbury. The contact is Jane Smith.',
      run: async function (me) {
        stage.insertAdjacentHTML('beforeend', '<div class="cw-browser"><div class="cw-bar"><i></i><i></i><i></i>&nbsp; vbc.edu.au/western-australia</div><div class="cw-hubs"><div class="cw-hub"><b>Perth South</b>Contact: Sam</div><div class="cw-hub"><b>Perth North</b>Contact: Priya</div><div class="cw-hub"><b>Great Southern</b>Contact: Tom</div></div></div><p class="cw-note">Live in about a minute. Every change is saved and can be undone.</p>');
        await sleep(1100); if (me !== running) return;
        stage.querySelector('.cw-hubs').insertAdjacentHTML('beforeend', '<div class="cw-hub new"><b>Bunbury ✨</b>Contact: Jane Smith</div>');
        await sleep(500); stage.querySelector('.cw-note').classList.add('in');
      }
    },
    {
      name: 'student admin', intro: 'Spreadsheets, enrolments, follow-ups. The boring bits.',
      ask: 'Who’s behind on assessments? Draft each of them a friendly nudge.',
      run: async function (me) {
        var rows = [['Alex', 'On track', 'ok'], ['Jordan', '1 behind', 'warn'], ['Casey', 'On track', 'ok'], ['Morgan', '2 behind', 'warn'], ['Riley', '1 behind', 'warn']];
        stage.insertAdjacentHTML('beforeend', '<div class="cw-card">' + rows.map(function (r) { return '<div class="cw-row"><span>' + r[0] + '</span><span class="cw-chip ' + r[2] + '">' + r[1] + '</span></div>'; }).join('') + '</div><p class="cw-note"><b>3 kind reminders drafted</b>, plus a note to each trainer. You check them, then send.</p>');
        var chips = stage.querySelectorAll('.cw-chip');
        for (var i = 0; i < chips.length; i++) { await sleep(380); if (me !== running) return; chips[i].classList.add('in'); }
        await sleep(400); stage.querySelector('.cw-note').classList.add('in');
      }
    }
  ];

  async function scene(i) {
    var me = ++running, s = scenes[i];
    stage.innerHTML = ''; btns.innerHTML = ''; root.querySelector('.cw-panel').scrollTop = 0;
    await say(s.intro); if (me !== running) return;
    stage.innerHTML = '<div class="cw-ask"><span>' + esc(s.ask) + '</span></div>';
    await sleep(500); if (me !== running) return;
    await s.run(me); if (me !== running) return;
    await sleep(600); if (me !== running) return;
    var next = scenes[i + 1];
    if (next) {
      await say(['Pretty handy, right?', 'That one saves hours.', 'Easy as that.'][i % 3] + ' Got another 20 seconds for ' + next.name + '?');
      if (me !== running) return;
      setButtons([
        { label: 'Go on then, show me ' + next.name, go: 1, fn: function () { scene(i + 1); } },
        { label: 'I’m good, take me to the site', fn: function () { close(true); } }
      ]);
    } else {
      await say('Nobody joins a Bible college for the spreadsheets. Want the big picture?');
      if (me !== running) return;
      setButtons([
        { label: 'Yes, show me the big picture', go: 1, fn: function () { finale(); } },
        { label: 'I\u2019m good, take me to the site', fn: function () { close(true); } }
      ]);
    }
  }

  async function finale() {
    var me = ++running;
    stage.innerHTML = ''; btns.innerHTML = ''; root.querySelector('.cw-panel').scrollTop = 0;
    confetti();
    await say('<b>That’s the idea.</b> You talk, I do the admin, and you stay in charge.');
    if (me !== running) return;
    stage.innerHTML = '<div class="cw-card"><p class="cw-big">Things VBC staff could ask tomorrow</p><ul class="cw-list"><li>“Write this week’s newsletter from these three stories.”</li><li>“Which hubs haven’t sent enrolments yet?”</li><li>“Turn this recording into minutes and email the actions.”</li><li>“Update the website with the new course dates.”</li></ul></div>';
    setButtons([
      { label: 'Show me how this site was made', go: 1, fn: function () { close(true); } },
      { label: 'More confetti, please 🎉', fn: function () { confetti(); } }
    ]);
  }

  var hiBtn = document.createElement('button'); hiBtn.id = 'cw-hi'; hiBtn.textContent = '👋 Say hi to Claude'; hiBtn.onclick = open;
  document.body.appendChild(hiBtn);
  setTimeout(open, 500);
})();
