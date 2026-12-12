import { A, ic, PROJECTS, state, tools, soundBtn, themeBtn, avatar, SOCIAL_ITEMS, animChars, chapters, route, playUiFx, registerMobileRenderer } from './app.js';

/* Mobile (<= 767px) & Tablet (768px - 1199px) layouts. Shares state/helpers with app.js */
const mq = window.matchMedia('(max-width: 767px)');
const mqT = window.matchMedia('(min-width: 768px) and (max-width: 1199px)');
mq.addEventListener('change', () => route());
mqT.addEventListener('change', () => route());

const mState = { menu: false, sec: null, svcOpen: null, chapOpen: false };

const mSocials = () => `<div class="m-social">${SOCIAL_ITEMS.map(([lbl, , f, url]) => `<a href="${url}"${url.startsWith('http') ? ' target="_blank" rel="noopener noreferrer"' : ''} class="social-link" data-tooltip="${lbl}" aria-label="${lbl}">${ic(f + '.svg', 20)}</a>`).join('')}</div>`;
const mUtils = (right) => `<div class="m-utils">
  ${soundBtn('m-sound-btn', 14, true, '33937.svg')}
  ${themeBtn('m-theme-btn', 14, true)}${right || ''}</div>`;
const mHead = (right) => `<div class="m-head">${avatar}${mUtils(right)}</div>`;
const mMenuBtn = open => `<button type="button" class="m-menubtn${open ? ' is-open' : ''}" data-m="menu" aria-expanded="${open}" aria-label="${open ? 'Close menu' : 'Open menu'}"><span class="m-menu-lbl-wrap"><span class="m-mlbl a">MENU</span><span class="m-mlbl b">CLOSE</span></span><span class="m-menu-ic" aria-hidden="true">${ic('3af47.svg', 14)}</span></button>`;

function mPills() {
  const t = [['case', 'Case Study', '76904'], ['explore', 'Exploration', 'd7dbf']];
  return `<div class="m-pills">${t.map(([k, l, f]) => `<button class="m-pill ${state.filter === k ? 'on' : ''}" data-tab="${k}" aria-label="${l}">${ic(f + '.svg')}${animChars(l)}</button>`).join('')}</div>`;
}

function mOverlayMarkup() {
  const any = !!mState.sec;
  return `<div class="m-overlay${mState.menu ? ' is-open' : ''}${any ? ' open' : ''}" aria-hidden="${!mState.menu}">
    <div class="m-ov-main"><p class="m-menu-lbl">Menu</p>
      <div class="m-secs">${mSections.map(([id, t, n], i) => {
        const on = mState.sec === id;
        return `<div class="m-sec sec-${id}${on ? ' on' : ''}${any && !on ? ' dim' : ''}${id === 'experience' ? ' first' : ''}" data-sec="${id}" style="--si:${i}">
          <button type="button" class="m-sec-h" data-m="sec:${id}" aria-expanded="${on}">
            <span class="m-num">0${i + 1}</span>
            <span class="m-t">${t}</span>
            <span class="m-n">${n}</span>
            <span class="m-sec-plus" aria-hidden="true">${ic('3af47.svg', 14)}</span>
          </button>
          <div class="m-sec-b-wrap"><div class="m-sec-b">${mSectionBody[id]()}</div></div>
        </div>`;
      }).join('')}</div></div>
    <div class="m-ov-foot"><div class="m-loc">${ic('8a4b2.svg', 12)}<span>Purwakarta, Indonesia</span></div>${mSocials()}</div>
  </div>`;
}

function mHome() {
  const filtered = PROJECTS.filter(p => p.type === state.filter);
  const list = state.sort === 'oldest' ? [...filtered].reverse() : filtered;
  return `<div class="m-page${mState.menu ? ' menu-open' : ''}">
    <div class="m-intro">
      ${mHead(mMenuBtn(mState.menu))}
      <div class="m-who"><div class="m-name"><b>Adi Firmansyah</b><span>UX Researcher &amp; Designer with<br>5+ years of experience.</span></div>
        <div class="m-chip">${ic('8a4b2.svg', 12)}<span>Purwakarta, Indonesia</span></div></div>
      <p class="m-bio"><b>AI-first speed. Human-crafted quality.</b> AI helps me move faster, while human insight and craft shape every detail—so every experience feels effortless, converts better, and meets a high standard of quality.</p>
      <div class="m-cta-row"><a class="btn-primary m-cta" href="#" data-contact aria-label="Get in Touch">${animChars('Get in Touch')}</a>${mSocials()}</div>
    </div>
    <div class="m-list">${mPills()}
      ${list.length
        ? (state.filter === 'explore'
          ? `<div class="m-explore-stack">${list.map((p, i) => `<div class="m-show m-show-only" data-explore="${p.id}" role="button" tabindex="0" aria-label="Open exploration ${i + 1}">${p.img ? `<img class="showcase-img" src="${p.img}" alt="">` : 'Show case'}</div>`).join('')}</div>`
          : list.map(p => `<div class="m-card" data-go="${p.id}"><p><b>${p.name} /</b> <span>${p.sub}</span></p><div class="m-show">${p.img ? `<img class="showcase-img" src="${p.img}" alt="${p.name} — ${p.sub}" loading="lazy">` : 'Show case'}</div></div>`).join(''))
        : '<p class="empty">Nothing here yet — explorations coming soon.</p>'}</div>
    <div class="m-blur-top" id="mBlurTop"></div>
    <div class="m-blur"></div>
    ${mOverlayMarkup()}
  </div>`;
}

const mSectionBody = {
  experience: () => `<p class="m-sub">5+ Years bridging research, design, and business.</p>
    <div class="m-exp-wrap">
      <div class="m-exp-row exp-row">
        <div class="exp-spine" aria-hidden="true">
          <div class="exp-seg current" data-exp="0" style="--ei:0"><span class="exp-dot active"></span><span class="exp-line active"></span></div>
          <div class="exp-seg mid" data-exp="1" style="--ei:1"><span class="exp-dot"></span><span class="exp-line"></span></div>
          <div class="exp-seg last" data-exp="2" style="--ei:2"><span class="exp-dot"></span><span class="exp-line last"></span></div>
        </div>
        <div class="m-exp-list">
          <div class="m-exp-item exp-item" data-exp="0" style="--ei:0"><p class="exp-role">Product Designer</p><p class="exp-org">Self-employed</p><p class="exp-time">CURRENTLY</p></div>
          <div class="m-exp-item exp-item" data-exp="1" style="--ei:1"><p class="exp-role">UI/UX Designer</p><p class="exp-org">PT GolekTruk Dot Com</p><p class="exp-time">2021 - 2026</p></div>
          <div class="m-exp-item exp-item" data-exp="2" style="--ei:2"><p class="exp-role">IT Support</p><p class="exp-org">PT Pupuk Kujang Cikampek</p><p class="exp-time">2020</p></div>
        </div>
      </div>
      <a class="m-cv exp-cv" href="#"><span class="cv-lbl">Download Full CV</span><span class="cv-ic" aria-hidden="true">${ic('4437a.svg', 14, 'cv-arr a')}${ic('4437a.svg', 14, 'cv-arr b')}</span></a>
    </div>`,
  services: () => `<p class="m-sub l">Here’s what I can do for you</p><div class="m-svc-acc">${[
      ['UX Research & Audit', 'Spot product friction via audits, interviews, and usability tests—turning behavior into clear priorities.', '22372.svg', 16, 16],
      ['Brand identity', 'Build a distinct brand identity, from positioning and voice to scalable visual systems.', '4c42c.svg', 11, 12],
      ['Product design', 'Design complete interfaces—from user flows and edge states to dev-ready component systems.', '6b509.svg', 12, 12],
      ['Motion design', 'Craft purposeful UI micro-interactions, smooth transitions, and crisp launch or product explainer videos.', 'f48e9.svg', 16, 16]]
      .map(([t, d, f, iw, ih], i) => {
        const isOpen = mState.svcOpen === i;
        return `<div class="m-svc-item${isOpen ? ' open' : ''}" data-m="svc:${i}" style="--svi:${i}" role="button" tabindex="0" aria-expanded="${isOpen}">
          <div class="svc-head">
            <div class="svc-title"><span class="svc-ic"><img class="ic" src="${A(f)}" width="${iw}" height="${ih}" alt=""></span><span>${t}</span></div>
            ${ic('bb942.svg', 16, 'svc-chev')}
          </div>
          <div class="svc-desc-wrap"><div class="svc-desc">
            <p>${d}</p>
          </div></div>
        </div>`;
      }).join('')}</div>`,
  tools: () => `<div class="m-items t-tools-wrap">${tools.map(([g, list], gi) => `<div class="t-tool-cat" style="--tgi:${gi}"><p class="m-lbl">${g}</p><div class="m-tools">${list.map(([n, f], ti) =>
      `<div class="m-tool${n.length > 13 ? ' xs' : ''}" style="--ti:${ti}"><span class="t-logo">${ic(f + '.svg', n === 'Claude' ? 16 : 20)}</span><span>${n}</span></div>`).join('')}</div></div>`).join('')}</div>`,
};
const mSections = [['experience', 'Experience', '3 Roles'], ['services', 'Services', '4 Areas'], ['tools', 'My favorite tools', '15 Tools']];

function mDetail(id) {
  const p = PROJECTS.find(x => x.id === id) || PROJECTS[0];
  return `<div class="m-page m-detail">
    <div class="m-dtop">${mUtils('')}</div>
    <div class="m-back"><button type="button" data-go="">${ic('0b4a7.svg', 28)}<b>Back</b></button>
      <div><a class="m-live live-btn" href="#"><span>Live App</span><span class="live-ic" aria-hidden="true">${ic('43236.svg', 12, 'live-arr a')}${ic('43236.svg', 12, 'live-arr b')}</span></a><span class="read">6 MIN READ</span></div></div>
    <div class="m-cs">
      <div><h2>${p.name}: Explainable AI Revenue Forecasting</h2>
        <p class="m-lead">Rebuilding enterprise CRM trust with verbatim call citations, 1-click weight calibration, and sub-120ms ⌘K triage.</p></div>
      <div class="m-meta"><div><span>Role</span><b>Lead Product Designer</b></div><div><span>Timeline</span><b>12 wks, MVP to launch</b></div>
        <div><span>Integrations</span><b>Salesforce, HubSpot, Gong, Linear, Slack</b></div></div>
      <div class="m-hero"><div><b>$1,420,500 ARR · 94% Confidence</b><p>3 Verbatim Gong Call Citations Linked · ⌘K Audit</p></div></div>
      <div class="m-metrics"><div><b>74% → 9%</b><span>Manual Overrides</span></div><div><b class="g">+42.8%</b><span>Forecast Accuracy</span></div><div><b>118ms</b><span>Triage Latency</span></div></div>
      <section id="mch0" class="m-prose"><p>01 · OVERVIEW &amp; THE FRICTION SPACE</p>
        <p class="s">Northline gives revenue leaders something legacy CRMs lack: verifiable AI trust. Black-box models predict deal churn fast, but account executives do not know why a deal score dropped from 88 to 61 overnight. The result is 74% manual overrides.</p>
        <p class="sec">We partnered with 18 VP Revenue Operations leaders and 42 Account Executives to redesign the forecasting surface from the ground up across Salesforce, HubSpot, Gong, Linear, and Slack.</p>
        <div class="m-callout"><b>Core Design Hypothesis</b><p>If every AI score change is anchored to a verifiable customer quote within one tap, manual spreadsheet overrides will drop below 15% within a single quarter.</p></div>
        <div class="m-showp">${p.img ? `<img class="showcase-img" src="${p.img}" alt="${p.name} — ${p.sub}">` : 'Show case · Pipeline Risk Matrix'}</div></section>
      <section id="mch1" class="m-prose"><div class="m-callout"><b>02 · Evidence Proximity</b><p>Placed timestamped Gong call quotes and email sentiment shifts directly inside the score card.</p></div>
        <p class="s">In legacy tools, verifying why an AI flagged "Procurement Stall" required opening three separate tabs. We collapsed that distance to zero with an inline 12-second audio scrubber and highlighted transcript quotes.</p>
        <div class="m-showp">Show case · Verbatim Call Citation</div>
        <div class="m-metrics"><div><b>3.4s</b><span>Verify Time</span></div><div><b class="g">91.6%</b><span>Trust Score</span></div><div><b>0 Tabs</b><span>Context Switch</span></div></div></section>
      <section id="mch2" class="m-prose"><div class="m-callout"><b>03 · Weight Calibration</b><p>Replaced opaque model probabilities with transparent, 1-click signal weight sliders and live confidence intervals.</p></div>
        <p class="s">Northline exposes four primary signal drivers: Buyer Engagement, Multi-Threading Depth, Commercial Momentum, and Technical Fit. RevOps admins can tune weights per segment and preview historical backtest accuracy live.</p>
        <div class="m-showp">Show case · Signal Weight Calibrator</div></section>
      <section id="mch3" class="m-prose"><div class="m-callout"><b>04 · ⌘K Triage</b><p>Designed a sub-120ms command workflow so VPs can audit 40+ at-risk deals during live Monday forecast calls.</p></div>
        <p class="s">Built a rapid triage loop where leaders filter by risk delta, jump to a rep's commit queue, accept an AI score adjustment, or request rep context via Slack in one action.</p>
        <div class="m-showp">Show case · ⌘K Triage Command Bar</div></section>
      <section id="mch4" class="m-prose"><div class="m-callout"><b>05 · Outcome &amp; Business Impact</b><p>Rolled out to 140+ enterprise AEs across three global regions, cutting manual overrides from 74% to 9% in 90 days.</p></div>
        <p class="s">Weekly pipeline review meetings shortened from 55 minutes to 18 minutes, and quarter-end revenue forecast variance tightened to within 3.2% of actual closed-won ARR.</p>
        <div class="m-metrics"><div><b class="g">±3.2%</b><span>Commit Variance</span></div><div><b>55m → 18m</b><span>Review Time</span></div><div><b class="g">140+ AEs</b><span>Active Users</span></div></div>
        <div class="m-showp">Show case · Executive Q4 Telemetry</div></section>
    </div>
    <div class="m-blur-top" id="mBlurTop"></div>
    <div class="m-hudwrap"><div class="m-hud" id="mHud">
      <div class="m-chap-wrap" id="mChapMenu" aria-hidden="true">
        <div class="m-chap-list">${chapters.map((c, i) => `<button type="button" class="m-chap-item${i === 0 ? ' active' : ''}" data-m="ch:${i}"><span class="m-chap-n">0${i + 1}</span><span class="m-chap-t">${c}</span></button>`).join('')}</div>
      </div>
      <div class="m-hud-top"><span id="mpct">Reading · 0%</span><button type="button" class="m-chap-btn" id="mchapBtn" data-m="chapters" aria-expanded="false" aria-controls="mChapMenu"><span id="mchap">01 / 05 · Chapters</span><svg class="m-chap-arr" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M3.5 8.75L7 5.25L10.5 8.75" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>
      <div class="m-track"><div id="mfill"></div></div>
      <a class="btn-primary m-cta full" href="#" data-contact aria-label="Discuss This Project">${animChars('Discuss This Project')}</a></div></div></div>`;
}

function renderMobile() {
  const el = document.getElementById('m');
  const isM = mq.matches;
  const isT = mqT.matches;
  document.body.classList.toggle('is-m', isM);
  document.body.classList.toggle('is-t', isT);
  if (!isM && !isT) {
    document.body.classList.remove('m-menu-lock');
    el.innerHTML = '';
    return;
  }
  const m = location.hash.match(/^#\/project\/(\w+)/);
  mState.chapOpen = false;
  document.body.classList.remove('m-chap-open');
  document.body.classList.toggle('m-menu-lock', !m && mState.menu);
  el.innerHTML = m ? mDetail(m[1]) : mHome();
  mScroll();
}

let mMenuCloseTimer = null;
function syncMobileSections() {
  const ov = document.querySelector('.m-overlay');
  if (!ov) return;
  const any = !!mState.sec;
  ov.classList.toggle('open', any);
  ov.querySelectorAll('.m-sec').forEach(sec => {
    const id = sec.dataset.sec;
    const isOn = mState.sec === id;
    if (sec._enterTimer) { clearTimeout(sec._enterTimer); sec._enterTimer = null; }
    if (isOn) {
      sec.classList.add('is-entering');
      sec._enterTimer = setTimeout(() => {
        sec.classList.remove('is-entering');
        sec._enterTimer = null;
      }, 760);
    } else {
      sec.classList.remove('is-entering');
    }
    sec.classList.toggle('on', isOn);
    sec.classList.toggle('dim', any && !isOn);
    const head = sec.querySelector('.m-sec-h');
    if (head) head.setAttribute('aria-expanded', String(isOn));
  });
}

function toggleMobileMenu() {
  if (mMenuCloseTimer) { clearTimeout(mMenuCloseTimer); mMenuCloseTimer = null; }
  mState.menu = !mState.menu;
  if (typeof playUiFx === 'function') playUiFx('menu', mState.menu);
  const page = document.querySelector('.m-page');
  const ov = document.querySelector('.m-overlay');
  const btn = document.querySelector('.m-menubtn');
  if (!page || !ov || !btn) { renderMobile(); return; }

  document.body.classList.toggle('m-menu-lock', mState.menu);
  page.classList.toggle('menu-open', mState.menu);
  ov.classList.toggle('is-open', mState.menu);
  ov.setAttribute('aria-hidden', String(!mState.menu));
  btn.classList.toggle('is-open', mState.menu);
  btn.setAttribute('aria-expanded', String(mState.menu));
  btn.setAttribute('aria-label', mState.menu ? 'Close menu' : 'Open menu');

  if (!mState.menu) {
    mState.sec = null;
    mState.svcOpen = null;
    mMenuCloseTimer = setTimeout(() => {
      if (!mState.menu) {
        syncMobileSections();
        document.querySelectorAll('.m-svc-item').forEach(el => {
          el.classList.remove('open');
          el.setAttribute('aria-expanded', 'false');
        });
      }
      mMenuCloseTimer = null;
    }, 260);
  }
}

function mScroll() {
  const bt = document.getElementById('mBlurTop');
  if (bt) bt.classList.toggle('show', scrollY > 4);
  const f = document.getElementById('mfill'); if (!f) return;
  const max = document.documentElement.scrollHeight - innerHeight;
  const pct = max > 0 ? Math.round(scrollY / max * 100) : 0;
  f.style.width = pct + '%';
  const done = pct >= 98;
  const pe = document.getElementById('mpct');
  pe.textContent = `Reading · ${pct}%`;
  pe.classList.toggle('is-done', done);
  f.classList.toggle('is-done', done);
  let cur = 0;
  chapters.forEach((_, i) => { const s = document.getElementById('mch' + i); if (s && s.getBoundingClientRect().top < innerHeight * .5) cur = i; });
  if (max > 0 && scrollY >= max - 8) cur = chapters.length - 1;
  document.getElementById('mchap').textContent = `0${cur + 1} / 05 · Chapters`;
  document.querySelectorAll('#mChapMenu .m-chap-item').forEach((el, i) => el.classList.toggle('active', i === cur));
}
addEventListener('scroll', mScroll);

function setMobileChapOpen(open) {
  mState.chapOpen = open;
  const hud = document.getElementById('mHud');
  const btn = document.getElementById('mchapBtn');
  const menu = document.getElementById('mChapMenu');
  document.body.classList.toggle('m-chap-open', open);
  if (hud) hud.classList.toggle('chap-open', open);
  if (btn) btn.setAttribute('aria-expanded', String(open));
  if (menu) menu.setAttribute('aria-hidden', String(!open));
}

document.addEventListener('click', e => {
  const t = e.target.closest('[data-m]');
  if (!t) {
    if (mState.chapOpen && !e.target.closest('#mHud')) setMobileChapOpen(false);
    return;
  }
  const v = t.dataset.m;
  if (v === 'chapters') {
    const next = !mState.chapOpen;
    if (typeof playUiFx === 'function') playUiFx('acc', next);
    setMobileChapOpen(next);
    return;
  }
  if (v.startsWith('ch:')) {
    const idx = Number(v.slice(3));
    const sec = document.getElementById('mch' + idx);
    if (typeof playUiFx === 'function') playUiFx('chapter');
    setMobileChapOpen(false);
    if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }
  if (v === 'menu') {
    toggleMobileMenu();
    return;
  }
  if (v.startsWith('sec:')) {
    const id = v.slice(4);
    mState.sec = mState.sec === id ? null : id;
    if (typeof playUiFx === 'function') playUiFx('acc', mState.sec === id);
    if (mState.sec !== 'services') {
      mState.svcOpen = null;
      document.querySelectorAll('.m-svc-item').forEach(el => {
        el.classList.remove('open');
        el.setAttribute('aria-expanded', 'false');
      });
    }
    syncMobileSections();
    return;
  }
  if (v.startsWith('svc:')) {
    const idx = Number(v.slice(4));
    mState.svcOpen = mState.svcOpen === idx ? null : idx;
    if (typeof playUiFx === 'function') playUiFx('svc', mState.svcOpen === idx);
    document.querySelectorAll('.m-svc-item').forEach((el, i) => {
      const on = mState.svcOpen === i;
      el.classList.toggle('open', on);
      el.setAttribute('aria-expanded', String(on));
    });
    return;
  }
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && mState.chapOpen) setMobileChapOpen(false);
});

registerMobileRenderer(renderMobile);
renderMobile();
