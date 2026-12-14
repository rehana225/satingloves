/* satingloves.org: static-site behaviour (menus, videos, Two Offers activity, inquiry forms).
   No tracking IDs live in this file. */
(function () {
  var script = document.currentScript || document.querySelector('script[src*="assets/js/site.js"]');
  var ROOT = script ? script.src.replace(/assets\/js\/site\.js.*$/, '') : '/';
  function url(path) { return ROOT + path.replace(/^\//, ''); }
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var CHECK = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check size-3" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>';
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ---------- Navigation ---------- */
  var NAV = [
    { label: 'Schools & Districts', short: 'schools', to: '/schools', children: [
      ['Schools & Districts', '/schools', 'How partnerships work'], ['CTE Leaders', '/schools/cte', 'Programs of study & Perkins'], ['Curriculum Leaders', '/schools/curriculum', 'Standards & mandates']] },
    { label: 'Programs', short: 'programs', to: '/programs', children: [
      ['All Programs', '/programs', 'Two flagship programs'], ['Entrepreneurship & Business Execution', '/programs/entrepreneurship', 'Idea to first sale'], ['Beyond the Paycheck', '/programs/paycheck', 'Paycheck literacy']] },
    { label: 'Resources', short: 'resources', to: '/resources', children: [
      ['Resource Library', '/resources', 'Guides, overviews & samples'], ['Arizona', '/schools/arizona', 'State requirements & funding'], ['Louisiana', '/schools/louisiana', 'State requirements & funding'],
      ['Texas', '/schools/texas', 'State requirements & funding'], ['Colorado', '/schools/colorado', 'State requirements & funding'], ['Tennessee', '/schools/tennessee', 'State requirements & funding'],
      ['California', '/schools/california', 'State requirements & funding'], ['Funding Guide', '/resources/funding-guide', 'What each fund can pay for'], ['Standards Guide', '/resources/standards-guide', 'Mandates by state'],
      ['Procurement FAQ', '/resources/procurement-faq', 'Purchasing objections, answered']] },
    { label: 'Impact', short: 'impact', to: '/impact', children: [['Impact', '/impact', 'Evidence & testimonials'], ['Maricopa High School', '/impact/maricopa', 'Case study, Nov 16, 2026']] },
    { label: 'Community', short: 'community', to: '/community', children: [
      ['Community', '/community', 'Beyond the school day'], ['Youth Organizations', '/community/youth-organizations', 'Clubs & nonprofits'], ['Workforce Development', '/community/workforce', 'Readiness for work'],
      ['Families', '/community/families', 'Students & parents'], ['Corporate Sponsorship', '/community/sponsorship', 'Sponsor student access']] },
    { label: 'About', short: 'about', to: '/about', children: [
      ['Meet Rehana', '/about', 'Founder & educator'], ['Speaking & Events', '/events', 'Where district leaders gather'], ['Educator PD', '/about/educator-pd', 'Teacher development'], ['Multi-School Partnerships', '/about/multi-school', 'District-wide agreements']] }
  ];

  NAV.forEach(function (item) {
    var btn = document.querySelector('button[aria-controls="menu-' + item.short + '"]');
    if (!btn) return;
    var wrap = btn.closest('.relative');
    var menu = document.createElement('div');
    menu.id = 'menu-' + item.short; menu.className = 'absolute right-0 top-full w-[min(480px,90vw)] pt-2'; menu.hidden = true;
    menu.innerHTML = '<div class="max-h-[calc(100vh-6rem)] overflow-y-auto rounded-lg border border-border bg-card p-2 shadow-card">' + item.children.map(function (c) {
      return '<a href="' + url(c[1]) + '" class="group flex items-baseline gap-3 rounded-md px-4 py-2.5 normal-case tracking-normal text-primary transition hover:bg-badge focus-visible:outline-2 focus-visible:outline-[color:var(--gold)]"><span class="text-sm font-bold leading-snug group-hover:text-accent">' + esc(c[0]) + '</span><span class="text-xs leading-snug text-muted-foreground">' + esc(c[2]) + '</span></a>';
    }).join('') + '</div>';
    wrap.appendChild(menu);
    var chevron = btn.querySelector('svg');
    function set(open) {
      menu.hidden = !open; btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', (open ? 'Close ' : 'Open ') + item.label + ' menu');
      if (chevron) chevron.classList.toggle('rotate-180', open);
    }
    wrap.addEventListener('mouseenter', function () { set(true); });
    wrap.addEventListener('mouseleave', function () { set(false); });
    wrap.addEventListener('focusout', function (e) { if (!wrap.contains(e.relatedTarget)) set(false); });
    btn.addEventListener('click', function (e) { set(e.detail === 0 ? menu.hidden : true); });
    wrap.addEventListener('keydown', function (e) {
      var links = menu.querySelectorAll('a');
      if (e.key === 'Escape') { set(false); btn.focus(); }
      if (e.key === 'ArrowDown') { e.preventDefault(); set(true); var i = Array.prototype.indexOf.call(links, document.activeElement); links[(i + 1) % links.length].focus(); }
      if (e.key === 'ArrowUp' && !menu.hidden) { e.preventDefault(); var j = Array.prototype.indexOf.call(links, document.activeElement); links[(j - 1 + links.length) % links.length].focus(); }
    });
  });

  var mobileBtn = document.querySelector('button[aria-controls="mobile-navigation"]');
  if (mobileBtn) {
    var header = mobileBtn.closest('header');
    var panel = document.createElement('div');
    panel.id = 'mobile-navigation'; panel.className = 'max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-border bg-background lg:hidden'; panel.hidden = true;
    panel.innerHTML = '<nav aria-label="Mobile navigation" class="mx-auto max-w-3xl px-5 py-5"><a href="' + url('/') + '" class="block border-b border-border py-3 text-xs uppercase tracking-[0.22em] text-primary">Home</a>' +
      NAV.map(function (item) {
        return '<div class="border-b border-border py-3"><a href="' + url(item.to) + '" class="block py-1 text-base font-bold text-primary">' + esc(item.label) + '</a><div class="mt-1 grid gap-1 pl-3">' +
          item.children.map(function (c) { return '<a href="' + url(c[1]) + '" class="py-1.5 text-primary"><span class="block text-sm leading-snug">' + esc(c[0]) + '</span><span class="block text-xs leading-snug text-muted-foreground">' + esc(c[2]) + '</span></a>'; }).join('') + '</div></div>';
      }).join('') +
      '<a href="' + url('/partner') + '" class="mt-5 inline-flex rounded-md bg-primary px-5 py-3 text-base font-semibold text-primary-foreground">Partner With Us</a></nav>';
    header.appendChild(panel);
    var openIcon = mobileBtn.innerHTML;
    var xIcon = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x size-5" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>';
    mobileBtn.addEventListener('click', function () {
      var open = panel.hidden; panel.hidden = !open;
      mobileBtn.setAttribute('aria-expanded', String(open)); mobileBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      mobileBtn.innerHTML = open ? xIcon : openIcon;
    });
  }

  /* ---------- Videos ---------- */
  var PLAY = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-play" aria-hidden="true"><path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"></path></svg>';
  var PAUSE = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-pause" aria-hidden="true"><rect x="14" y="3" width="5" height="18" rx="1"></rect><rect x="5" y="3" width="5" height="18" rx="1"></rect></svg>';
  document.querySelectorAll('video').forEach(function (v) {
    var btn = v.parentElement && v.parentElement.parentElement.querySelector('button[aria-label$="video"]');
    function sync() { if (!btn) return; var playing = !v.paused; btn.setAttribute('aria-label', playing ? 'Pause video' : 'Play video'); btn.innerHTML = playing ? PAUSE : PLAY; }
    v.addEventListener('play', sync); v.addEventListener('pause', sync);
    if (btn) btn.addEventListener('click', function () { if (v.paused) v.play().catch(function () {}); else v.pause(); });
    if (!reduce) v.play().catch(function () {});
  });
  document.querySelectorAll('iframe[src*="youtube-nocookie.com/embed/"]').forEach(function (f) {
    if (reduce) f.src = f.src.replace('autoplay=1', 'autoplay=0');
    var btn = f.parentElement.querySelector('button[aria-label$="video"]');
    if (!btn) return;
    var playing = !reduce; btn.setAttribute('aria-label', playing ? 'Pause video' : 'Play video'); btn.innerHTML = playing ? PAUSE : PLAY;
    btn.addEventListener('click', function () {
      playing = !playing;
      f.contentWindow && f.contentWindow.postMessage(JSON.stringify({ event: 'command', func: playing ? 'playVideo' : 'pauseVideo', args: [] }), '*');
      btn.setAttribute('aria-label', playing ? 'Pause video' : 'Play video'); btn.innerHTML = playing ? PAUSE : PLAY;
    });
  });

  /* ---------- Two Offers activity (home page) ---------- */
  var box = document.querySelector('[data-two-offers]');
  if (box) {
    var ROWS = [
      ['Annual salary', '$42,000', '$48,000'], ['Health insurance', 'Employer-paid, costs you $0', 'You pay $150 a month, $1,800 a year'],
      ['Your 3% to retirement', '−$1,260', '−$1,440'], ['Taxes', 'about −$6,540', 'about −$7,440'], ['Take-home pay', 'about $34,200', 'about $37,320'],
      ['Commute, each way', '10 minutes, about 5 miles', '45 minutes, about 30 miles'], ['Miles you drive in a year', '2,550 miles', '15,300 miles'],
      ['Commute cost', '−$890', '−$5,355'], ['Cash in your pocket', 'about $33,300', 'about $32,000'], ['Retirement match', '+$1,260', '$0, no match'],
      ['Total into retirement', '$2,520', '$1,440'], ['Paid time off', '10 days, about $1,615', '5 days, about $923'], ['Schedule', 'Flexible', 'Fixed'],
      ['Hours a year in the car', 'about 85 hours', 'about 380 hours']];
    var NOTES = { A: { pros: 'employer pays health insurance, 3% retirement match, 10 paid days off, flexible schedule, short commute.', cons: 'lower salary, lower take-home pay before the commute.' },
      B: { pros: 'higher salary, higher take-home pay before the commute.', cons: 'you pay $150 a month for health insurance, no retirement match, only 5 paid days off, fixed schedule, long commute.' } };
    var QUESTIONS = [['What am I getting?', 'Pay, benefits, training, credentials, experience, flexibility'], ['What am I giving up?', 'Money, time, flexibility, transportation, other offers'],
      ['What will it actually cost me?', 'Deductions, expenses, tuition, fees, debt, commuting'], ['What could I gain?', 'Income, skills, advancement, relationships, what comes next'],
      ['What will my days look like?', 'Schedule, commute, the people, time left over'], ['What evidence do I have?', 'Written pay terms, benefit details, outcomes for past graduates']];
    var head = box.firstElementChild;
    var picks = head.querySelectorAll('button[aria-pressed]');
    var ON = 'border-activity-badge bg-activity-badge text-primary hover:bg-activity-badge', OFF = 'border-primary-foreground bg-transparent text-primary-foreground hover:bg-primary-foreground/10';
    function styleBtn(b, on) { (on ? OFF : ON).split(' ').forEach(function (c) { b.classList.remove(c); }); (on ? ON : OFF).split(' ').forEach(function (c) { b.classList.add(c); }); b.setAttribute('aria-pressed', String(on)); var t = b.textContent.replace(/\s+/g, ' ').trim(); b.innerHTML = (on ? CHECK.replace('size-3', 'size-4') : '') + ' ' + esc(t); }
    function pros(o) { return '<ul class="mt-4 space-y-3 text-sm leading-relaxed text-activity-body"><li><strong class="text-accent">Pros:</strong> ' + NOTES[o].pros + '</li><li><strong class="text-accent">Cons:</strong> ' + NOTES[o].cons + '</li></ul>'; }
    var body, punch, reset;
    function start(first) {
      picks.forEach(function (b) { b.disabled = true; styleBtn(b, b.textContent.trim().slice(-1) === first); });
      reset = document.createElement('button'); reset.type = 'button'; reset.setAttribute('aria-label', 'Start again'); reset.title = 'Start again';
      reset.className = 'inline-flex items-center justify-center gap-2 rounded-md cursor-pointer size-9 absolute right-4 top-4 bg-transparent text-primary-foreground hover:bg-primary-foreground/10';
      reset.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path></svg>';
      reset.addEventListener('click', restart); head.appendChild(reset);
      body = document.createElement('div'); body.className = 'p-6 md:p-8';
      body.innerHTML = '<p role="status" class="mb-5 inline-flex rounded-full bg-activity-badge px-3 py-1 text-sm font-semibold text-primary">Your first pick: Job ' + first + '</p>' +
        '<div role="region" aria-label="Job offer comparison"><table class="hidden w-full table-fixed text-left sm:table"><caption class="sr-only">Two Offers comparison</caption><thead class="bg-primary"><tr><th scope="col" class="w-[30%] px-4 py-4"><span class="sr-only">Offer detail</span></th><th scope="col" class="px-4 py-4">Job Offer A</th><th scope="col" class="px-4 py-4">Job Offer B</th></tr></thead><tbody></tbody></table>' +
        '<div class="grid gap-7 sm:hidden">' + ['A', 'B'].map(function (o) { return '<div data-offer="' + o + '"><h3 class="border-b border-gold/30 pb-3 font-display text-2xl text-accent">Job Offer ' + o + '</h3><dl class="mt-3 space-y-1"></dl></div>'; }).join('') + '</div></div>';
      box.appendChild(body);
      var tbody = body.querySelector('tbody'), n = 0;
      function addRow() {
        var r = ROWS[n];
        var tr = document.createElement('tr'); tr.className = 'border-b border-card bg-activity-row';
        tr.innerHTML = '<th scope="row" class="px-4 py-3.5 align-top font-semibold text-primary">' + r[0] + '</th><td class="px-4 py-3.5 align-top text-activity-body">' + r[1] + '</td><td class="px-4 py-3.5 align-top text-activity-body">' + r[2] + '</td>';
        tbody.appendChild(tr);
        ['A', 'B'].forEach(function (o, i) { var dl = body.querySelector('[data-offer="' + o + '"] dl'); var dv = document.createElement('div'); dv.className = 'bg-activity-row px-4 py-3'; dv.innerHTML = '<dt class="text-sm font-semibold text-primary">' + r[0] + '</dt><dd class="mt-1 text-base text-activity-body">' + r[i + 1] + '</dd>'; dl.appendChild(dv); });
        n++;
      }
      function finish() {
        ['A', 'B'].forEach(function (o) { body.querySelector('[data-offer="' + o + '"]').insertAdjacentHTML('beforeend', pros(o)); });
        body.insertAdjacentHTML('beforeend', '<div class="mt-7 text-sm leading-relaxed text-activity-body"><p class="font-semibold text-primary">How you get it</p><ul class="mt-2 list-disc space-y-2 pl-5"><li>260 weekdays in a year, 255 days actually driven to work, 2 trips a day, 35 cents a mile for gas and wear on the car.</li><li>Taxes are about 16.5% of what is left after health insurance and your 3% retirement.</li><li>One paid day off is worth $42,000 ÷ 260 = about $162 for Job A, and $48,000 ÷ 260 = about $185 for Job B.</li></ul></div><div class="mt-7 hidden grid-cols-2 gap-8 sm:grid">' + ['A', 'B'].map(function (o) { return '<div><h3 class="font-display text-xl text-accent">Job ' + o + '</h3>' + pros(o) + '</div>'; }).join('') + '</div>');
        punch = document.createElement('div');
        punch.innerHTML = '<div data-offer-punchline class="bg-primary p-6 text-primary-foreground md:p-8"><p class="max-w-4xl font-display text-xl leading-relaxed md:text-2xl">Job B pays $6,000 more. Job A comes out about $1,300 ahead in cash, about $1,100 ahead in retirement, and about 300 hours back in your life. That’s about <strong class="font-semibold text-gold">$2,400</strong> ahead overall.</p>' +
          (first === 'B' ? '<div class="mt-6"><p class="font-semibold">Did you change your vote?</p><div class="mt-3 flex gap-3" role="group" aria-label="Choose your final job offer">' + ['A', 'B'].map(function (o) { return '<button type="button" data-final="' + o + '" aria-pressed="false" class="inline-flex items-center justify-center gap-2 rounded-md font-medium cursor-pointer shadow px-4 py-2 h-9 border ' + OFF + '">Job ' + o + '</button>'; }).join('') + '</div></div>' : '') +
          '</div><div class="p-6 md:p-8"><h3 class="font-display text-2xl text-primary">Before you say yes: the Opportunity Evaluation Test</h3><ol class="mt-5 divide-y divide-border">' +
          QUESTIONS.map(function (q, i) { return '<li><label class="flex cursor-pointer items-start gap-3 py-4"><input type="checkbox" class="mt-1 size-4 shrink-0 accent-primary"/><span class="text-activity-body"><strong class="text-primary">' + (i + 1) + '. ' + q[0] + '</strong>: ' + q[1] + '</span></label></li>'; }).join('') + '</ol></div>';
        box.appendChild(punch);
        punch.querySelectorAll('[data-final]').forEach(function (b) { b.addEventListener('click', function () { punch.querySelectorAll('[data-final]').forEach(function (x) { styleBtn(x, x === b); }); }); });
      }
      if (reduce) { while (n < ROWS.length) addRow(); finish(); }
      else { var t = setInterval(function () { if (n < ROWS.length) addRow(); else { clearInterval(t); finish(); } }, 350); }
    }
    function restart() {
      if (body) body.remove(); if (punch) punch.remove(); if (reset) reset.remove(); body = punch = reset = null;
      picks.forEach(function (b) { b.disabled = false; styleBtn(b, false); });
    }
    picks.forEach(function (b) { b.addEventListener('click', function () { start(b.textContent.trim().slice(-1)); }); });
  }

  /* character counters under long text fields */
  document.querySelectorAll('textarea[maxLength]').forEach(function (t) {
    var c = t.nextElementSibling;
    if (!c || !/^\d+\/\d+$/.test(c.textContent.trim())) return;
    var update = function () { c.textContent = t.value.length + '/' + t.maxLength; };
    t.addEventListener('input', update); update();
  });

  /* ---------- Inquiry forms: validate, then open a pre-addressed email ---------- */
  var ACTIVE = 'border-[color:var(--gold)] bg-[color:var(--gold)]/10 text-primary', IDLE = 'border-input bg-background hover:border-[color:var(--gold)]/60';
  document.querySelectorAll('form').forEach(function (form) {
    var chips = form.querySelectorAll('button[type=button][aria-pressed]');
    if (!form.querySelector('[type=submit]')) return;
    var single = /speaking/i.test(form.querySelector('[type=submit]').textContent);
    function paint(b, on) {
      b.setAttribute('aria-pressed', String(on));
      (on ? IDLE : ACTIVE).split(' ').forEach(function (c) { b.classList.remove(c); }); (on ? ACTIVE : IDLE).split(' ').forEach(function (c) { b.classList.add(c); });
      var box = b.querySelector('span');
      if (box) { box.innerHTML = on ? CHECK : ''; ['border-[color:var(--gold)]', 'bg-[color:var(--gold)]', 'text-primary'].forEach(function (c) { box.classList.toggle(c, on); }); box.classList.toggle('border-input', !on); }
    }
    chips.forEach(function (b) { b.addEventListener('click', function () { if (single) chips.forEach(function (x) { paint(x, x === b); }); else paint(b, b.getAttribute('aria-pressed') !== 'true'); }); });
    var status = document.createElement('p'); status.setAttribute('role', 'status'); status.setAttribute('aria-live', 'polite'); status.className = 'text-sm text-primary';
    form.querySelector('[type=submit]').insertAdjacentElement('afterend', status);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var lines = [], bad = null, subjectBits = {};
      form.querySelectorAll('label').forEach(function (lab) {
        var field = lab.parentElement;
        if (!field || field.closest('[aria-hidden="true"]')) return;
        var name = lab.textContent.replace('*', '').trim(); var required = /\*/.test(lab.textContent);
        var input = field.querySelector('input, select, textarea');
        var group = field.querySelectorAll('button[aria-pressed]');
        var value = '';
        if (group.length) value = Array.prototype.filter.call(group, function (b) { return b.getAttribute('aria-pressed') === 'true'; }).map(function (b) { return b.textContent.trim(); }).join('; ');
        else if (input) value = (input.value || '').trim();
        else return;
        var ok = !required || (value !== '' && (!input || input.type !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)));
        if (input) input.setAttribute('aria-invalid', ok ? 'false' : 'true');
        if (!ok && !bad) bad = input || group[0];
        if (value) { lines.push(name + ': ' + value); subjectBits[name.toLowerCase()] = value; }
      });
      if (bad) { status.textContent = 'Please complete the fields marked with *.'; bad.focus(); return; }
      var isSpeaking = single;
      var subject = (isSpeaking ? 'Speaking inquiry: ' + (subjectBits['event name'] || subjectBits['organization'] || '') : 'Inquiry: ' + (subjectBits['organization / school'] || subjectBits['full name'] || '')).trim();
      var body = 'Hello Rehana,\n\n' + lines.join('\n') + '\n\nSent from the inquiry form at ' + location.hostname + location.pathname;
      window.location.href = 'mailto:rehana@satingloves.org?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      status.textContent = 'Your email app should now be open with your inquiry ready to send. If it did not open, email rehana@satingloves.org or ';
      var c = document.createElement('button'); c.type = 'button'; c.className = 'underline'; c.textContent = 'copy your details';
      c.addEventListener('click', function () { var t = 'To: rehana@satingloves.org\nSubject: ' + subject + '\n\n' + body; if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(t).then(function () { c.textContent = 'copied'; }); else window.prompt('Copy this:', t); });
      status.appendChild(c); status.appendChild(document.createTextNode('.'));
    });
  });
})();
