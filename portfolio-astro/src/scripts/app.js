let mobileRenderer = null;
export function registerMobileRenderer(fn) { mobileRenderer = fn; }

const A = n => `/assets/${n}`;
const ic = (f, s = 14, cls = '') => `<img class="ic ${cls}" src="${A(f)}" width="${s}" height="${s}" alt="">`;
const $ = id => document.getElementById(id);

const PROJECTS = [
  { id: 'northline', name: 'Northline', sub: 'AI Revenue Intelligence Platform', type: 'case', date: '01 Dec 2026', ts: '2026-12-01', img: '/assets/ui-northline.jpg' },
  { id: 'codera', name: 'Codera', sub: 'AI Developer Tool', type: 'case', date: '05 Dec 2026', ts: '2026-12-05', img: '/assets/ui-codera.jpg' },
  { id: 'lumen', name: 'Lumen', sub: 'Health Analytics Dashboard', type: 'case', date: '18 Nov 2026', ts: '2026-11-18', img: '/assets/ui-lumen.jpg' },
  { id: 'pocketly', name: 'Pocketly', sub: 'Personal Finance App', type: 'case', date: '04 Nov 2026', ts: '2026-11-04', img: '/assets/ui-pocketly.jpg' },
  { id: 'atlas', name: 'Atlas', sub: 'Logistics Fleet Tracking', type: 'case', date: '22 Oct 2026', ts: '2026-10-22', img: '/assets/ui-atlas.jpg' },
  { id: 'verdant', name: 'Verdant', sub: 'Sustainability Reporting Suite', type: 'case', date: '09 Oct 2026', ts: '2026-10-09', img: '/assets/ui-verdant.jpg' },
  { id: 'orbit', name: 'Orbit', sub: 'Team Rituals & Async Standups', type: 'case', date: '27 Sep 2026', ts: '2026-09-27', img: '/assets/ui-orbit.jpg' },
  { id: 'kiln', name: 'Kiln', sub: 'Design Token Pipeline', type: 'explore', date: '14 Sep 2026', ts: '2026-09-14', img: '/assets/ui-kiln.jpg' },
  { id: 'paperplane', name: 'Paperplane', sub: 'Motion Study: Onboarding', type: 'explore', date: '02 Sep 2026', ts: '2026-09-02', img: '/assets/ui-paperplane.jpg' },
  { id: 'driftwood', name: 'Driftwood', sub: 'Visual Identity Exploration', type: 'explore', date: '19 Aug 2026', ts: '2026-08-19', img: '/assets/ui-driftwood.jpg' },
];

const state = { open: null, svcOpen: null, filter: 'case', sort: 'newest', sound: true };

const tools = [
  ['UX Research', [['Claude', '6c3c6'], ['Tally', 'b7860'], ['Hotjar', 'da596'], ['Mixpanel', '3320a'], ['Google Analytics', 'd8723'], ['Dovetail', 'e2c5d']]],
  ['Brand & Product design', [['Gemini', 'd8d6d'], ['ChatGPT', '5e42d'], ['Blender', 'e3acf'], ['Figma', '4b753'], ['Paper', '40424'], ['Midjourney', 'd9fba']]],
  ['Motion design', [['Rive', 'b83f9'], ['After Effects', 'ff464'], ['Lottie', '56892']]],
];

const accordions = [
  { id: 'experience', label: 'Experience', body: () => `
      <p class="sub exp-sub">5+ Years bridging research, design, and business.</p>
      <div class="exp-wrap">
        <div class="exp-row">
          <div class="exp-list">
            <div class="exp-item" data-exp="0" style="--ei:0">
              <p class="exp-role">Product Designer</p>
              <p class="exp-org">Self-employed</p>
              <p class="exp-time">CURRENTLY</p>
            </div>
            <div class="exp-item" data-exp="1" style="--ei:1">
              <p class="exp-role">UI/UX Designer</p>
              <p class="exp-org">PT GolekTruk Dot Com</p>
              <p class="exp-time">2021 - 2026</p>
            </div>
            <div class="exp-item" data-exp="2" style="--ei:2">
              <p class="exp-role">IT Support</p>
              <p class="exp-org">PT Pupuk Kujang Cikampek</p>
              <p class="exp-time">2020</p>
            </div>
          </div>
          <div class="exp-spine" aria-hidden="true">
            <div class="exp-seg current" data-exp="0" style="--ei:0"><span class="exp-dot active"></span><span class="exp-line active"></span></div>
            <div class="exp-seg mid" data-exp="1" style="--ei:1"><span class="exp-dot"></span><span class="exp-line"></span></div>
            <div class="exp-seg last" data-exp="2" style="--ei:2"><span class="exp-dot"></span><span class="exp-line last"></span></div>
          </div>
        </div>
        <a class="btn-ghost exp-cv" href="#"><span class="cv-lbl">Download Full CV</span><span class="cv-ic" aria-hidden="true">${ic('4437a.svg', 14, 'cv-arr a')}${ic('4437a.svg', 14, 'cv-arr b')}</span></a>
      </div>` },
  { id: 'services', label: 'Services', body: () => `
      <p class="sub" style="margin-bottom:16px;max-width:none">Here’s what I can do for you</p>
      <div class="svc-acc">
      ${[
        ['UX Research & Audit', 'Spot product friction via audits, interviews, and usability tests—turning behavior into clear priorities.', '22372.svg', 16, 16],
        ['Brand identity', 'Build a distinct brand identity, from positioning and voice to scalable visual systems.', '4c42c.svg', 11, 12],
        ['Product design', 'Design complete interfaces—from user flows and edge states to dev-ready component systems.', '6b509.svg', 12, 12],
        ['Motion design', 'Craft purposeful UI micro-interactions, smooth transitions, and crisp launch or product explainer videos.', 'f48e9.svg', 16, 16],
      ].map(([t, d, f, iw, ih], i) => {
        const isOpen = state.svcOpen === i;
        return `<div class="svc-item${isOpen ? ' open' : ''}" data-svc="${i}" role="button" tabindex="0" aria-expanded="${isOpen}">
          <div class="svc-head">
            <div class="svc-title"><span class="svc-ic"><img class="ic" src="${A(f)}" width="${iw}" height="${ih}" alt=""></span><span>${t}</span></div>
            ${ic('bb942.svg', 16, 'svc-chev')}
          </div>
          <div class="svc-desc-wrap"><div class="svc-desc">
            <p>${d}</p>
          </div></div>
        </div>`;
      }).join('')}
      </div>` },
  { id: 'tools', label: 'My favorite tools', body: () => tools.map(([g, list]) => `
      <div class="tools-group"><div class="lbl">${g}</div><div class="tools-grid">
      ${list.map(([n, f]) => `<div class="tool${n.length > 13 ? ' xs' : ''}">${ic(f + '.svg', 20)}<span>${n}</span></div>`).join('')}
      </div></div>`).join('') },
];

const soundBtn = (cls = '', iconSize = 14, showLabel = true, onIcon = '33937.svg') => `<button type="button" class="sound-btn${cls ? ' ' + cls : ''}${state.sound ? '' : ' is-muted'}" data-act="sound" aria-pressed="${!state.sound}" aria-label="${state.sound ? 'Mute sound' : 'Unmute sound'}">${showLabel ? `<span class="sound-lbl"><span class="s-lbl on">Sound</span><span class="s-lbl off">Muted</span></span>` : ''}<span class="sound-ic" style="width:${iconSize}px;height:${iconSize}px">${ic(onIcon, iconSize, 's-ic on')}${ic('5ec8c.svg', iconSize, 's-ic off')}</span></button>`;

const isLight = () => document.body.classList.contains('light');
const themeBtn = (cls = '', iconSize = 14, showLabel = true) => {
  const light = isLight();
  return `<button type="button" class="theme-btn${cls ? ' ' + cls : ''}${light ? ' is-light' : ''}" data-act="theme" aria-pressed="${light}" aria-label="${light ? 'Light theme active, switch to dark theme' : 'Dark theme active, switch to light theme'}">${showLabel ? `<span class="theme-lbl"><span class="t-lbl dark">Dark</span><span class="t-lbl light">Light</span></span>` : ''}<span class="theme-ic" style="width:${iconSize}px;height:${iconSize}px">${ic('0fa6d.svg', iconSize, 't-ic moon')}${ic('1c4f2.svg', iconSize, 't-ic sun')}</span></button>`;
};

const topRow = () => `<div class="toprow">
  ${soundBtn('', 14, true, '33937.svg')}
  ${themeBtn('', 14, true)}</div>`;

const avatar = `<div class="avatar"><div class="a1"><div class="a2"><img src="${A('d406b.png')}" alt="Adi Firmansyah"></div></div></div>`;
const profile = `<div>${avatar}
  <div class="profile-text">
    <p class="name">Adi Firmansyah</p><p class="role">UX Researcher &amp; Designer with<br>5+ years of experience.</p>
  </div></div>`;

const SOCIAL_ITEMS = [
  ['X (Twitter)', '3906a', 'a8c18', 'https://x.com/adi_uiux'],
  ['LinkedIn', '8737a', 'c62d3', 'https://www.linkedin.com/in/adi-firmansyah-byadi/'],
  ['Instagram', '63a26', '90302', 'https://www.instagram.com/adi.f_/'],
  ['Email', '201d1', 'b814c', 'mailto:hello@adifirmansyah.com'],
];

const footer = `<div><p class="based">Based in </p><div class="loc">${ic('41ac2.svg')} Purwakarta, Indonesia</div>
  <div class="socials">${SOCIAL_ITEMS.map(([lbl, f, , url]) => `<a href="${url}"${url.startsWith('http') ? ' target="_blank" rel="noopener noreferrer"' : ''} class="social-link" data-tooltip="${lbl}" aria-label="${lbl}">${ic(f + '.svg', 24)}</a>`).join('')}</div></div>`;

const animChars = str => `<span class="char-track" aria-hidden="true">${[...str].map((ch, i) => `<span class="ch" style="--i:${i}" data-ch="${ch === ' ' ? '\u00A0' : ch}">${ch === ' ' ? '&nbsp;' : ch}</span>`).join('')}</span>`;

const dsBtn = ({
  label = 'Button',
  variant = 'primary',
  size = 'lg',
  showLeftIcon = false,
  leftIcon = '4437a.svg',
  showRightIcon = false,
  rightIcon = '4437a.svg',
  href = '#',
  cls = '',
  attrs = ''
} = {}) => {
  const iconSize = size === 'lg' ? 16 : size === 'sm' ? 12 : 14;
  const baseCls = variant === 'primary' ? 'btn-primary' : 'btn-ghost';
  const leftSlot = showLeftIcon && leftIcon ? `<span class="btn-ic-left" aria-hidden="true">${ic(leftIcon, iconSize)}</span>` : '';
  const rightSlot = showRightIcon && rightIcon ? `<span class="btn-ic-right" aria-hidden="true">${ic(rightIcon, iconSize)}</span>` : '';
  const content = variant === 'primary' ? animChars(label) : `<span>${label}</span>`;
  return `<a class="${baseCls}${cls ? ' ' + cls : ''}" href="${href}" aria-label="${label}"${attrs ? ' ' + attrs : ''}>${leftSlot}${content}${rightSlot}</a>`;
};

function renderLeft(detail) {
  $('left').innerHTML = detail
    ? `${profile}
       <div style="margin-top:16px;flex:1">
         <div class="meta-row"><span class="k">Role</span><span class="v">Lead Product Designer</span></div>
         <div class="meta-row"><span class="k">Timeline</span><span class="v">12 wks, MVP to launch</span></div>
         <div class="meta-row"><span class="k">Integrations</span><span class="v">Salesforce, HubSpot, Gong, Linear, Slack</span></div>
         <a class="btn-primary" href="#" data-contact aria-label="Discuss This Project" style="margin-top:24px">${animChars('Discuss This Project')}</a></div>${footer}`
    : `<div>${profile}
       <h2 class="tagline">AI-first speed. Human-crafted quality.</h2>
       <p class="bio">AI helps me move faster, while human insight and craft shape every detail—so every experience feels effortless, converts better, and meets a high standard of quality.</p>
       <p class="collab">Let’s collab! Say hi here or on social.</p>
       <a class="btn-primary" href="#" data-contact aria-label="Get in Touch">${animChars('Get in Touch')}</a></div>${footer}`;
}

function renderHome(animate = false) {
  renderLeft(false);
  const filtered = PROJECTS.filter(p => state.filter === p.type);
  const list = state.sort === 'oldest' ? [...filtered].reverse() : filtered;
  const pageTitle = state.filter === 'explore' ? 'Exploration' : 'Case Study';
  const sortLabel = state.sort === 'oldest' ? 'Oldest' : 'Newest';
  const isExplore = state.filter === 'explore';
  const renderExploreMedia = p => p.img
    ? `<img class="showcase-img" src="${p.img}" alt="${p.name || 'Exploration'}" loading="lazy">`
    : 'Show case';
  const listHtml = list.length
    ? (isExplore
      ? `<div class="explore-stack">${list.map((p, i) => `<div class="proj proj-explore" style="--pi:${i}"><div class="showcase" data-explore="${p.id}" role="button" tabindex="0" aria-label="Open exploration ${i + 1}">${renderExploreMedia(p)}</div></div>`).join('')}</div>`
      : list.map((p, i) => `<div class="proj" style="--pi:${i}"><div class="proj-head" data-go="${p.id}">
        <div class="proj-title">${p.name} / <span>${p.sub}</span></div>
        <span class="proj-date">${p.date}</span>
      </div>
      <div class="showcase" data-go="${p.id}">${p.img ? `<img class="showcase-img" src="${p.img}" alt="${p.name} — ${p.sub}" loading="lazy">` : 'Show case'}</div></div>`).join(''))
    : '<p class="empty" style="--pi:0">Nothing here yet — explorations coming soon.</p>';
  $('center').innerHTML = `<div class="inner${animate ? ' view-switch' : ''}">
    <div class="page-head">
      <h1 class="page">${pageTitle}</h1>
      <button type="button" class="sort-pill" data-act="sort" aria-label="Sort projects">
        <span>Sort: ${sortLabel}</span>${ic('c2555.svg', 14)}
      </button>
    </div>
    ${listHtml}</div>`;
  $('right').classList.toggle('Right-open', !!state.open);
  $('right').innerHTML = topRow() + accordions.map(a => `<div class="acc ${state.open === a.id ? 'open' : ''}" data-acc="${a.id}">
    <button type="button" class="acc-head geist" aria-expanded="${state.open === a.id}"><span class="acc-label">${a.label}</span><span class="acc-plus">${ic('ded2d.svg', 16)}</span></button>
    <div class="acc-body-wrap"><div class="acc-body">${a.body()}</div></div></div>`).join('');
}

const chapters = ['Overview', 'Evidence proximity', 'Weight calibration', '⌘K triage', 'Outcome'];

function renderDetail(id) {
  const p = PROJECTS.find(x => x.id === id) || PROJECTS[0];
  renderLeft(true);
  const liveArrow = `<span class="live-ic" aria-hidden="true">${ic('43236.svg', 12, 'live-arr a')}${ic('43236.svg', 12, 'live-arr b')}</span>`;
  $('center').innerHTML = `<div class="inner detail-enter"><div class="back"><button type="button" class="b" data-go="">${ic('0b4a7.svg', 28)}<span>Back</span></button>
    <div class="sp"><a class="btn-ghost btn-sm live-btn" href="#"><span>Live App</span>${liveArrow}</a><span class="read">6 MIN READ</span></div></div>
    <div class="cs">
      <div><h2>${p.name}: Explainable AI Revenue Forecasting</h2>
        <p class="lead">Rebuilding enterprise CRM trust with verbatim call citations, 1-click weight calibration, and sub-120ms ⌘K triage.</p></div>
      <div class="hero"><div class="in"><p>$1,420,500 ARR · 94% Confidence</p><p>3 Verbatim Gong Call Citations Linked · ⌘K Audit</p></div></div>
      <div class="metrics"><div class="metric"><b>74% → 9%</b><span>Manual Rep Overrides</span></div>
        <div class="metric g"><b>+42.8%</b><span>Forecast Accuracy</span></div>
        <div class="metric"><b>118ms</b><span>Median Triage Latency</span></div></div>
      <section id="ch0" class="prose">
        <p>01 · OVERVIEW &amp; THE FRICTION SPACE</p>
        <p>Northline gives revenue leaders something legacy CRMs lack: verifiable AI trust. Black-box models predict deal churn fast, but account executives do not know why a deal score dropped from 88 to 61 overnight. When reps cannot audit the reasoning, they default to spreadsheet shadow pipelines, resulting in 74% manual overrides across enterprise teams.</p>
        <p class="sec">We partnered with 18 VP Revenue Operations leaders and 42 Account Executives to redesign the forecasting surface from the ground up. Shipped as a high-craft design system, it integrates across five enterprise stacks: Salesforce, HubSpot, Gong, Linear, and Slack.</p>
        <div class="callout"><p>Core Design Hypothesis</p><p>If every AI score change is anchored to a verifiable customer quote within one hover state, manual spreadsheet overrides will drop below 15% within a single quarter.</p></div>
        <div class="showcase" style="cursor:default">${p.img ? `<img class="showcase-img" src="${p.img}" alt="${p.name} — ${p.sub}">` : 'Show case · Pipeline Overview &amp; Risk Matrix'}</div>
      </section>
      <section id="ch1" class="prose">
        <div class="callout"><p>02 · Evidence Proximity</p><p>Placed timestamped Gong call quotes and email sentiment shifts directly inside the deal score card.</p></div>
        <p>In legacy tools, verifying why an AI flagged "Procurement Stall" required opening three separate tabs: the CRM opportunity record, the call recording library, and the email thread history. Most managers abandoned the audit after 30 seconds.</p>
        <p class="sec">We collapsed that distance to zero. Clicking any risk badge expands an inline transcript snippet with a 12-second audio scrubber, highlighting the exact sentence where the CFO mentioned budget freeze or security review delays.</p>
        <div class="showcase" style="cursor:default">Show case · Inline Verbatim Call Citation Card</div>
        <div class="metrics">
          <div class="metric"><b>3.4s</b><span>Time to Verify Signal</span></div>
          <div class="metric g"><b>91.6%</b><span>Citation Trust Score</span></div>
          <div class="metric"><b>0 Tabs</b><span>Context Switches</span></div>
        </div>
      </section>
      <section id="ch2" class="prose">
        <div class="callout"><p>03 · Weight Calibration</p><p>Replaced opaque model probabilities with transparent, 1-click signal weight sliders and live confidence intervals.</p></div>
        <p>Every enterprise sales motion weights signals differently. A usage-led PLG expansion relies heavily on product telemetry, whereas a six-figure security platform depends on legal redline velocity and multi-threading across buying committees.</p>
        <p class="sec">Instead of forcing a single rigid model, Northline exposes four primary signal drivers: Buyer Engagement, Multi-Threading Depth, Commercial Momentum, and Technical Fit. RevOps admins can tune weights per segment and preview historical backtest accuracy before publishing changes to the floor.</p>
        <div class="showcase" style="cursor:default">Show case · Interactive Signal Weight Calibrator</div>
        <p class="sec">Each adjustment recalculates Q3 commit bands in real time, showing exactly which borderline deals move between Best Case and Commit.</p>
      </section>
      <section id="ch3" class="prose">
        <div class="callout"><p>04 · ⌘K Triage</p><p>Designed a sub-120ms keyboard command workflow so VPs can audit 40+ at-risk deals during live Monday forecast calls.</p></div>
        <p>Weekly forecast reviews move fast. Mouse-heavy tables with nested dropdowns slow down live executive discussions and create awkward pauses while sharing screens on Zoom.</p>
        <p class="sec">We built a keyboard-first triage loop modeled after high-frequency trading desks and issue trackers. Pressing ⌘K opens an instant command bar where leaders can filter by risk delta, jump to a rep's commit queue, accept an AI score adjustment with Enter, or request rep context via Slack with a single shortcut.</p>
        <div class="showcase" style="cursor:default">Show case · Sub-120ms ⌘K Triage Command Bar</div>
      </section>
      <section id="ch4" class="prose">
        <div class="callout"><p>05 · Outcome &amp; Business Impact</p><p>Rolled out to 140+ enterprise AEs across three global regions, cutting manual overrides from 74% to 9% in 90 days.</p></div>
        <p>Within twelve weeks of general availability, Northline became the primary Monday forecast surface for all participating revenue pods. Weekly pipeline review meetings shortened from 55 minutes to 18 minutes because reps no longer spent the first half of the call debating raw data validity.</p>
        <p class="sec">Quarter-end revenue forecast variance tightened to within 3.2% of actual closed-won ARR, earning expansion contracts across four Fortune 500 sales organizations.</p>
        <div class="metrics">
          <div class="metric g"><b>±3.2%</b><span>Q4 Commit Variance</span></div>
          <div class="metric"><b>55m → 18m</b><span>Weekly Review Duration</span></div>
          <div class="metric g"><b>140+ AEs</b><span>Active Weekly Users</span></div>
        </div>
        <div class="showcase" style="cursor:default">Show case · Executive Q4 Rollout Telemetry</div>
      </section>
    </div></div>`;
  $('right').innerHTML = topRow() + `<div class="progress" id="readProg"><div class="row"><span style="font-weight:600">Reading</span><span id="pct">0%</span></div>
    <div class="track"><div class="fill" id="fill"></div></div></div>
    <div class="chapters"><h4>Chapters</h4><div class="chap-list" id="chapList"><span class="chap-rail" id="chapRail" aria-hidden="true"></span>${chapters.map((c, i) => `<button type="button" class="chap ${i === 0 ? 'active' : ''}" data-ch="${i}"><b>0${i + 1}</b><span>${c}</span></button>`).join('')}</div></div>`;
  initDetailObservers();
  smoothScroll.reset(0);
  onScroll();
  syncChapRail(0, true);
}

let scrollIdleTimer = null;
const smoothScroll = (() => {
  let target = 0;
  let current = 0;
  let rafId = null;
  let lastTs = 0;
  let internalWrite = false;
  const LAMBDA = 10.5; // Framer/Lenis exponential damping constant

  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

  const step = (ts) => {
    const c = $('center');
    if (!c) { rafId = null; return; }
    const dt = lastTs ? Math.min((ts - lastTs) / 1000, 0.05) : 1 / 60;
    lastTs = ts;

    const max = Math.max(0, c.scrollHeight - c.clientHeight);
    target = clamp(target, 0, max);

    const diff = target - current;
    if (Math.abs(diff) > 0.35) {
      // Frame-rate independent exponential decay: lerp(current, target, 1 - exp(-lambda * dt))
      current += diff * (1 - Math.exp(-LAMBDA * dt));
      internalWrite = true;
      c.scrollTop = current;
      rafId = requestAnimationFrame(step);
    } else {
      current = target;
      internalWrite = true;
      c.scrollTop = target;
      rafId = null;
      lastTs = 0;
      const tabs = $('tabs');
      if (tabs) tabs.classList.remove('is-scrolling');
    }
  };

  const onWheel = (e) => {
    if (document.body.classList.contains('is-m') || document.body.classList.contains('is-t')) return;
    if (e.ctrlKey || e.metaKey) return;
    const sheet = $('contactSheet');
    if (sheet && sheet.classList.contains('open')) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const c = $('center');
    if (!c) return;
    const max = Math.max(0, c.scrollHeight - c.clientHeight);
    if (max <= 0) return;

    e.preventDefault();
    if (!rafId) {
      current = c.scrollTop;
      target = current;
    }
    // Normalize deltaModes: 0 = pixel, 1 = line (~36px), 2 = page
    const mult = e.deltaMode === 1 ? 36 : e.deltaMode === 2 ? c.clientHeight * 0.85 : 1;
    target = clamp(target + e.deltaY * mult, 0, max);

    if (!rafId) {
      lastTs = 0;
      rafId = requestAnimationFrame(step);
    }
  };

  addEventListener('wheel', onWheel, { passive: false });

  return {
    reset(to = 0) {
      if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
      lastTs = 0;
      current = to;
      target = to;
      const c = $('center');
      if (c) { internalWrite = true; c.scrollTop = to; }
      const tabs = $('tabs');
      if (tabs) tabs.classList.remove('is-scrolling');
    },
    scrollToTop() {
      const c = $('center');
      if (!c) return;
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
        this.reset(0);
        onScroll();
        return;
      }
      if (!rafId) current = c.scrollTop;
      target = 0;
      if (!rafId) { lastTs = 0; rafId = requestAnimationFrame(step); }
    },
    scrollToEl(el) {
      const c = $('center');
      if (!c || !el) return;
      const max = Math.max(0, c.scrollHeight - c.clientHeight);
      if (!rafId) current = c.scrollTop;
      const cRect = c.getBoundingClientRect();
      const eRect = el.getBoundingClientRect();
      const revealOffset = (el.classList.contains('reveal-ready') && !el.classList.contains('in-view')) ? 12 : 0;
      // Clear the 76px .fade-top blur overlay with 20px breathing room (96px offset)
      target = clamp(c.scrollTop + (eRect.top - cRect.top - revealOffset) - 96, 0, max);
      if (!rafId) { lastTs = 0; rafId = requestAnimationFrame(step); }
    },
    syncExternal() {
      if (internalWrite) { internalWrite = false; return; }
      const c = $('center');
      if (c && !rafId) { current = c.scrollTop; target = current; }
    },
    isRunning: () => !!rafId,
  };
})();

function syncToTopBtn() {
  const btn = $('toTop');
  if (!btn) return;
  const isMobileOrTablet = document.body.classList.contains('is-m') || document.body.classList.contains('is-t');
  const y = isMobileOrTablet ? window.scrollY : ($('center') ? $('center').scrollTop : 0);
  btn.classList.toggle('show', y > 180);
}
addEventListener('scroll', syncToTopBtn, { passive: true });
addEventListener('resize', syncToTopBtn, { passive: true });

let detailObserver = null;
function initDetailObservers() {
  if (detailObserver) { detailObserver.disconnect(); detailObserver = null; }
  const c = $('center');
  if (!c || typeof IntersectionObserver === 'undefined') return;
  const targets = c.querySelectorAll('.cs section.prose');
  if (!targets.length) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  targets.forEach((sec, idx) => {
    if (idx === 0 || reduced) sec.classList.add('in-view');
    else sec.classList.add('reveal-ready');
  });
  if (reduced) return;
  detailObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        detailObserver.unobserve(entry.target);
      }
    });
  }, { root: c, threshold: 0.08, rootMargin: '0px 0px -32px 0px' });
  targets.forEach((sec, idx) => { if (idx > 0) detailObserver.observe(sec); });
}

function syncChapRail(activeIdx, instant = false) {
  const list = $('chapList');
  const rail = $('chapRail');
  if (!list || !rail) return;
  const btns = list.querySelectorAll('.chap');
  const activeBtn = btns[activeIdx];
  if (!activeBtn) return;
  const y = activeBtn.offsetTop + (activeBtn.offsetHeight - 14) / 2;
  if (instant) {
    rail.style.transition = 'none';
    rail.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
    void rail.offsetHeight;
    rail.style.transition = '';
  } else {
    rail.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
  }
}

function onScroll(e) {
  smoothScroll.syncExternal();
  const c = $('center');
  const ft = $('fadeTop');
  if (ft) ft.classList.toggle('show', c.scrollTop > 4);
  syncToTopBtn();
  const tabs = $('tabs');
  if (tabs && e && e.type === 'scroll' && !document.body.classList.contains('is-detail')) {
    tabs.classList.add('is-scrolling');
    clearTimeout(scrollIdleTimer);
    scrollIdleTimer = setTimeout(() => {
      if (!smoothScroll.isRunning()) tabs.classList.remove('is-scrolling');
    }, 140);
  }
  const fill = $('fill'); if (!fill) return;
  const max = c.scrollHeight - c.clientHeight;
  const ratio = max > 0 ? Math.min(1, Math.max(0, c.scrollTop / max)) : 0;
  const pct = Math.round(ratio * 100);
  fill.style.transform = `scaleX(${ratio.toFixed(4)})`;
  $('pct').textContent = pct + '%';
  const prog = $('readProg');
  if (prog) prog.classList.toggle('is-done', pct >= 98);
  let cur = 0;
  const triggerY = Math.max(115, innerHeight * .36);
  chapters.forEach((_, i) => { const s = $('ch' + i); if (s && s.getBoundingClientRect().top <= triggerY) cur = i; });
  if (max > 0 && c.scrollTop >= max - 8) cur = chapters.length - 1;
  document.querySelectorAll('.chap').forEach((b, i) => b.classList.toggle('active', i === cur));
  syncChapRail(cur);
}
$('center').addEventListener('scroll', onScroll, { passive: true });

function renderTabs() {
  const t = [['case', 'Case Study', 'cd795'], ['explore', 'Exploration', '2c7a9']];
  const activeIdx = Math.max(0, t.findIndex(([k]) => k === state.filter));
  $('tabs').style.setProperty('--tab-idx', activeIdx);
  $('tabs').innerHTML = t.map(([k, l, f]) => `<button type="button" class="tab ${state.filter === k ? 'active' : ''}" data-tab="${k}" aria-label="${l}">${ic(f + '.svg')}${animChars(l)}</button>`).join('');
}

function navigateTo(projectId = '') {
  const nextUrl = projectId ? `#/project/${projectId}` : (location.pathname + location.search);
  const currentUrl = location.hash ? (location.pathname + location.search + location.hash) : (location.pathname + location.search);
  const targetFull = projectId ? (location.pathname + location.search + nextUrl) : nextUrl;
  if (currentUrl === targetFull) return false;
  history.pushState(null, '', nextUrl);
  route(true);
  return true;
}

function route(animate = false) {
  const m = location.hash.match(/^#\/project\/(\w+)/);
  if (!m && location.hash) {
    history.replaceState(null, '', location.pathname + location.search);
  }
  document.body.classList.toggle('is-detail', !!m);
  m ? renderDetail(m[1]) : renderHome(animate);
  renderTabs();
  $('tabs').style.display = m ? 'none' : '';
  if (mobileRenderer) { mobileRenderer(animate); if (m) window.scrollTo(0, 0); }
  if (!m) { smoothScroll.reset(0); onScroll(); }
  syncToTopBtn();
}
addEventListener('popstate', () => route(true));
addEventListener('hashchange', () => route(true));
document.addEventListener('click', e => {
  const contactBtn = e.target.closest('[data-contact]');
  if (contactBtn) {
    e.preventDefault();
    openContact();
    return;
  }
  const closeExploreBtn = e.target.closest('[data-close-explore]');
  if (closeExploreBtn || e.target.classList.contains('exp-modal-backdrop')) {
    closeExploreModal();
    return;
  }
  const exploreNav = e.target.closest('[data-exp-nav]');
  if (exploreNav) {
    stepExploreModal(Number(exploreNav.dataset.expNav));
    return;
  }
  const exploreTrigger = e.target.closest('[data-explore]');
  if (exploreTrigger) {
    e.preventDefault();
    openExploreModal(exploreTrigger.dataset.explore);
    return;
  }
  const closeTrigger = e.target.closest('[data-close-contact]');
  if (closeTrigger || e.target.classList.contains('sheet-backdrop')) {
    closeContact(!!(closeTrigger && closeTrigger.classList.contains('sheet-cancel')));
    return;
  }
  const t = e.target.closest('[data-go],[data-acc],[data-svc],[data-act],[data-tab],[data-ch]'); if (!t) return;
  if (t.matches('a[href="#"]')) e.preventDefault();
  const d = t.dataset;
  if (d.go !== undefined) {
    navigateTo(d.go || '');
  }
  else if (d.tab) {
    if (state.filter === d.tab && !location.hash.startsWith('#/project')) return;
    playUiFx('tab', d.tab === 'explore');
    state.filter = d.tab;
    if (location.hash.startsWith('#/project')) navigateTo('');
    else route(true);
  }
  else if (d.ch) {
    playUiFx('chapter');
    smoothScroll.scrollToEl($('ch' + d.ch));
  }
  else if (d.act === 'theme') {
    const light = document.body.classList.toggle('light');
    try { localStorage.setItem('theme', light ? 'light' : 'dark'); } catch {}
    if (state.sound) playThemeToggleFx(light);
    document.querySelectorAll('[data-act="theme"]').forEach(btn => {
      btn.classList.toggle('is-light', light);
      btn.setAttribute('aria-pressed', String(light));
      btn.setAttribute('aria-label', light ? 'Light theme active, switch to dark theme' : 'Dark theme active, switch to light theme');
      btn.classList.remove('is-toggling');
      void btn.offsetWidth;
      btn.classList.add('is-toggling');
    });
  }
  else if (d.act === 'sound') {
    state.sound = !state.sound;
    playSoundToggleFx(state.sound);
    document.querySelectorAll('[data-act="sound"]').forEach(btn => {
      btn.classList.toggle('is-muted', !state.sound);
      btn.setAttribute('aria-pressed', String(!state.sound));
      btn.setAttribute('aria-label', state.sound ? 'Mute sound' : 'Unmute sound');
      btn.classList.remove('is-toggling');
      void btn.offsetWidth;
      btn.classList.add('is-toggling');
    });
  }
  else if (d.act === 'top') {
    playUiFx('top');
    if (document.body.classList.contains('is-m') || document.body.classList.contains('is-t')) {
      window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    } else {
      smoothScroll.scrollToTop();
    }
  }
  else if (d.act === 'sort') {
    state.sort = state.sort === 'newest' ? 'oldest' : 'newest';
    playUiFx('sort', state.sort === 'newest');
    renderHome(true);
    if (mobileRenderer) mobileRenderer(true);
  }
  else if (d.svc !== undefined) {
    const idx = Number(d.svc);
    state.svcOpen = state.svcOpen === idx ? null : idx;
    playUiFx('svc', state.svcOpen === idx);
    document.querySelectorAll('.svc-item').forEach((el, i) => {
      const on = state.svcOpen === i;
      el.classList.toggle('open', on);
      el.setAttribute('aria-expanded', on);
    });
  }
  else if (d.acc && e.target.closest('.acc-head')) {
    const prevOpen = state.open;
    state.open = state.open === d.acc ? null : d.acc;
    playUiFx('acc', state.open === d.acc);
    if (state.open !== 'services') {
      state.svcOpen = null;
      document.querySelectorAll('.svc-item').forEach(el => {
        el.classList.remove('open');
        el.setAttribute('aria-expanded', 'false');
      });
    }
    const rightEl = $('right');
    if (rightEl) rightEl.classList.toggle('Right-open', !!state.open);
    document.querySelectorAll('#right .acc').forEach(el => {
      const isOpen = el.dataset.acc === state.open;
      if (el._enterTimer) { clearTimeout(el._enterTimer); el._enterTimer = null; }
      if (isOpen && prevOpen !== state.open) {
        el.classList.add('is-entering');
        el._enterTimer = setTimeout(() => {
          el.classList.remove('is-entering');
          el._enterTimer = null;
        }, 780);
      } else if (!isOpen) {
        el.classList.remove('is-entering');
      }
      el.classList.toggle('open', isOpen);
      const head = el.querySelector('.acc-head');
      if (head) head.setAttribute('aria-expanded', String(isOpen));
    });
  }
});
document.addEventListener('click', e => { if (e.target.closest('a[href="#"]')) e.preventDefault(); });

const CONTACT_INTENTS = [
  ['Full Design Coverage', 'Hi Adi, I’d love to share what I’m working on and explore how we can collaborate. Are you open to a quick chat?'],
  ['UX Research & Audit', 'Hi Adi, I’d like to get your perspective on our user experience and discuss a potential research or audit project.'],
  ['Design & Motion', 'Hi Adi, I’m looking for design and motion support for an upcoming project. Would you be open to a quick chat?'],
  ['Coffee Chat', 'Hi Adi, I’d love to connect for a quick coffee chat. When are you usually free?']
];

const TOAST_COPY = {
  'Full Design Coverage': name => ['Collaboration inquiry sent', `Thanks, ${name}! Your Full Design Coverage note is on its way.`],
  'UX Research & Audit': name => ['Research & audit inquiry sent', `Thanks, ${name}! Adi will review your UX Audit request shortly.`],
  'Design & Motion': name => ['Design & motion inquiry sent', `Thanks, ${name}! Adi will follow up on your project scope soon.`],
  'Coffee Chat': name => ['Coffee chat request sent', `Thanks, ${name}! Adi will reply with available times soon.`]
};

function showToast(title, message, duration = 4200) {
  let wrap = $('toastWrap');
  if (!wrap) {
    wrap = document.createElement('div');
    wrap.className = 'toast-wrap';
    wrap.id = 'toastWrap';
    wrap.setAttribute('aria-live', 'polite');
    wrap.setAttribute('aria-atomic', 'true');
    document.body.appendChild(wrap);
  }
  wrap.innerHTML = '';
  const el = document.createElement('div');
  el.className = 'toast';
  el.setAttribute('role', 'status');
  el.style.setProperty('--toast-duration', `${duration}ms`);
  const icWrap = document.createElement('span');
  icWrap.className = 'toast-ic';
  icWrap.setAttribute('aria-hidden', 'true');
  icWrap.innerHTML = '<svg viewBox="0 0 16 16"><path d="M3.2 8.4L6.6 11.8L12.8 4.6"/></svg>';
  const body = document.createElement('div');
  body.className = 'toast-body';
  const titleEl = document.createElement('div');
  titleEl.className = 'toast-title';
  titleEl.textContent = title;
  const msgEl = document.createElement('div');
  msgEl.className = 'toast-msg';
  msgEl.textContent = message;
  const progressEl = document.createElement('span');
  progressEl.className = 'toast-progress';
  progressEl.setAttribute('aria-hidden', 'true');
  body.append(titleEl, msgEl);
  el.append(icWrap, body, progressEl);
  wrap.appendChild(el);
  void el.offsetHeight;
  el.classList.add('show');

  let dismissed = false;
  const dismiss = () => {
    if (dismissed) return;
    dismissed = true;
    clearTimeout(timer);
    el.classList.remove('show');
    el.classList.add('hide');
    setTimeout(() => el.remove(), 220);
  };
  const timer = setTimeout(dismiss, duration);
  el.addEventListener('click', dismiss);
}

let lastContactTrigger = null;
let turnstileWidgetId = null;
let turnstileRenderTimer = null;

function mountTurnstile(attempt = 0) {
  const sheet = $('contactSheet');
  const el = $('contactTurnstile');
  if (!sheet || !sheet.classList.contains('open') || !el) return;
  if (window.turnstile && typeof window.turnstile.render === 'function') {
    if (turnstileWidgetId !== null) return;
    el.innerHTML = '';
    const statusEl = $('contactStatus');
    turnstileWidgetId = window.turnstile.render(el, {
      sitekey: el.dataset.sitekey || '0x4AAAAAAGsLOmiP8wRsV8q0',
      theme: document.body.classList.contains('light') ? 'light' : 'dark',
      callback: () => {
        if (statusEl && statusEl.classList.contains('is-error')) {
          statusEl.textContent = '';
          statusEl.className = 'sheet-status';
        }
      },
      'expired-callback': () => {
        if (turnstileWidgetId !== null && window.turnstile) {
          try { window.turnstile.reset(turnstileWidgetId); } catch (_) {}
        }
      },
      'error-callback': () => {
        if (statusEl) {
          statusEl.textContent = 'Turnstile verification failed to load. Please check that the domain is allowed and no ad-blocker is blocking it.';
          statusEl.className = 'sheet-status is-visible is-error';
        }
      },
    });
    return;
  }
  if (attempt < 40) {
    turnstileRenderTimer = setTimeout(() => mountTurnstile(attempt + 1), 150);
  }
}
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const BAD_WORDS = [
  // Indonesian
  'anjing', 'anjir', 'anjay', 'asu', 'babik', 'babi', 'bacot', 'bangsat', 'bego',
  'bencong', 'bgst', 'bloon', 'bodoh', 'bokep', 'brengsek', 'budek', 'cok',
  'dancok', 'goblok', 'goblog', 'idiot', 'jancok', 'jancuk', 'jablay', 'kampang',
  'kampret', 'keparat', 'kntl', 'kontol', 'kunyuk', 'lonte', 'memek', 'monyet',
  'ngentot', 'ngewe', 'perek', 'puki', 'pukimak', 'setan', 'sialan', 'sinting',
  'tai', 'taik', 'telek', 'tobrut', 'tolol',
  // English
  'asshole', 'bastard', 'bitch', 'bullshit', 'cock', 'cunt', 'dick', 'douchebag',
  'fuck', 'fucker', 'fucking', 'motherfucker', 'nigga', 'nigger', 'pussy',
  'shit', 'shitty', 'slut', 'whore', 'wanker'
];
const BAD_WORD_RE = new RegExp(`\\b(${BAD_WORDS.join('|')})\\b`, 'i');
const normalizeProfanity = str => str
  .toLowerCase()
  .normalize('NFKD')
  .replace(/[\u0300-\u036f]/g, '')
  .replace(/0/g, 'o')
  .replace(/[1!|]/g, 'i')
  .replace(/3/g, 'e')
  .replace(/[4@]/g, 'a')
  .replace(/[5$]/g, 's')
  .replace(/7/g, 't')
  .replace(/(.)\1{2,}/g, '$1$1');
const containsBadWord = str => BAD_WORD_RE.test(str) || BAD_WORD_RE.test(normalizeProfanity(str));

function openContact(presetIntent = null) {
  const w = $('contactSheet');
  if (!w) return;
  if (!w.classList.contains('open') && document.activeElement instanceof HTMLElement) {
    lastContactTrigger = document.activeElement;
  }
  const formEl = $('contactForm');
  if (formEl && !formEl.dataset.bound) {
    formEl.dataset.bound = '1';
    const backdrop = w.querySelector('.sheet-backdrop');
    const form = formEl;
    const initSendBtn = form.querySelector('.sheet-send');
    if (initSendBtn) initSendBtn.innerHTML = animChars('Send Message');
    const handle = form.querySelector('.sheet-handle');
    const head = form.querySelector('.sheet-head');
    const nameInput = form.querySelector('input[name="name"]');
    const emailInput = form.querySelector('input[name="email"]');
    const msgInput = form.querySelector('textarea[name="message"]');
    const subjectInput = form.querySelector('input[name="subject"]');
    const statusEl = $('contactStatus');
    const fields = { name: nameInput, email: emailInput, message: msgInput };
    const subjectWrap = $('sheetSubjectWrap');
    const subjectEl = $('sheetSubject');
    const subjectIntentEl = subjectEl.querySelector('.sheet-subject-intent');
    const subjectNameEl = subjectEl.querySelector('.sheet-subject-name');
    const chipsWrap = form.querySelector('.sheet-chips');
    const chipPill = chipsWrap.querySelector('.chip-pill');
    const chips = [...form.querySelectorAll('.intent-chip')];
    const presetMessages = new Set(CONTACT_INTENTS.map(([, msg]) => msg));
    let selectedIntent = null;
    let pillWasVisible = false;

    const syncChipPill = (instant = false) => {
      const activeChip = chips.find(c => c.dataset.intent === selectedIntent);
      if (!activeChip) {
        chipPill.classList.remove('visible');
        pillWasVisible = false;
        return;
      }
      const x = activeChip.offsetLeft;
      const y = activeChip.offsetTop;
      const width = activeChip.offsetWidth;
      const height = activeChip.offsetHeight;
      if (instant || !pillWasVisible) {
        chipPill.style.transition = 'none';
        chipPill.style.width = `${width}px`;
        chipPill.style.height = `${height}px`;
        chipPill.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        void chipPill.offsetWidth;
        chipPill.style.transition = '';
      } else {
        chipPill.style.width = `${width}px`;
        chipPill.style.height = `${height}px`;
        chipPill.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }
      chipPill.classList.add('visible');
      pillWasVisible = true;
    };

    if (typeof ResizeObserver !== 'undefined') {
      new ResizeObserver(() => {
        if (selectedIntent) syncChipPill(true);
      }).observe(chipsWrap);
    }

    const syncSubject = () => {
      if (!selectedIntent) {
        subjectWrap.classList.remove('open');
        subjectWrap.setAttribute('aria-hidden', 'true');
        if (subjectInput) subjectInput.value = '';
        return;
      }
      subjectIntentEl.textContent = selectedIntent;
      const typedName = nameInput.value.trim();
      subjectNameEl.textContent = typedName || '[YOUR NAME]';
      if (subjectInput) subjectInput.value = typedName ? `${selectedIntent} inquiry from ${typedName}` : `${selectedIntent} inquiry`;
      subjectWrap.classList.add('open');
      subjectWrap.setAttribute('aria-hidden', 'false');
    };

    const setIntent = intent => {
      selectedIntent = intent;
      chips.forEach(c => {
        const active = c.dataset.intent === selectedIntent;
        c.classList.toggle('active', active);
        c.setAttribute('aria-pressed', String(active));
      });
      syncChipPill();
      const currentMsg = msgInput.value.trim();
      if (selectedIntent) {
        const match = CONTACT_INTENTS.find(([label]) => label === selectedIntent);
        if (match && (!currentMsg || presetMessages.has(currentMsg))) {
          msgInput.value = match[1];
        }
      } else if (presetMessages.has(currentMsg)) {
        msgInput.value = '';
      }
      syncSubject();
    };

    form._setIntent = setIntent;

    chips.forEach(chip => {
      chip.addEventListener('click', () => {
        const next = chip.dataset.intent;
        const nextVal = selectedIntent === next ? null : next;
        setIntent(nextVal);
        playUiFx('chip', !!nextVal);
      });
    });

    const setStatus = (msg = '', kind = '') => {
      if (!statusEl) return;
      statusEl.textContent = msg;
      statusEl.classList.toggle('is-visible', Boolean(msg));
      statusEl.classList.toggle('is-error', kind === 'error');
      statusEl.classList.toggle('is-ok', kind === 'ok');
    };

    const getFieldErr = (key, val) => {
      const v = val.trim();
      if (key === 'name') {
        if (!v) return 'Please enter your name.';
        if (v.length > 100) return 'Name must be 100 characters or fewer.';
        if (containsBadWord(v)) return 'Please avoid using inappropriate language.';
        return '';
      }
      if (key === 'email') {
        if (!v) return 'Please enter your email address.';
        if (v.length > 200 || !EMAIL_RE.test(v)) return 'Please enter a valid email address (max 200 characters).';
        if (containsBadWord(v.split('@')[0])) return 'Please enter an appropriate email address.';
        return '';
      }
      if (key === 'message') {
        if (!v) return 'Please write a short message.';
        if (v.length < 5) return 'Message must be at least 5 characters.';
        if (v.length > 3000) return 'Message must be 3000 characters or fewer.';
        if (containsBadWord(v)) return 'Please keep your message respectful and free of profanity.';
        return '';
      }
      return '';
    };

    const setFieldError = (key, errMsg) => {
      const input = fields[key];
      if (!input) return;
      const wrap = input.closest('.field');
      const errEl = $(`err-${key}`);
      const invalid = Boolean(errMsg);
      wrap.classList.toggle('is-invalid', invalid);
      input.setAttribute('aria-invalid', String(invalid));
      if (errEl) errEl.textContent = errMsg;
    };

    const validateField = key => {
      const input = fields[key];
      const errMsg = getFieldErr(key, input.value);
      setFieldError(key, errMsg);
      return !errMsg;
    };

    Object.entries(fields).forEach(([key, input]) => {
      input.addEventListener('input', () => {
        if (input.closest('.field').classList.contains('is-invalid')) {
          validateField(key);
        }
      });
      input.addEventListener('blur', () => {
        if (input.value.trim() || input.closest('.field').classList.contains('is-invalid')) {
          validateField(key);
        }
      });
    });

    nameInput.addEventListener('input', syncSubject);

    // 1:1 Pointer Drag-to-Dismiss on sheet handle & header
    let dragId = null;
    let dragStartY = 0;
    let dragOffset = 0;
    let dragCurY = 0;
    let lastSampleY = 0;
    let lastSampleT = 0;
    let velocityY = 0;

    const startDrag = e => {
      if (e.button && e.button !== 0) return;
      if (e.target.closest('.sheet-close')) return;
      dragId = e.pointerId;
      const matrix = new DOMMatrixReadOnly(getComputedStyle(form).transform);
      dragOffset = Number.isFinite(matrix.m42) ? matrix.m42 : 0;
      dragStartY = e.clientY;
      dragCurY = dragOffset;
      lastSampleY = e.clientY;
      lastSampleT = performance.now();
      velocityY = 0;
      w.classList.add('is-dragging');
      w.classList.add('open');
      form.style.transform = `translate3d(0, ${dragCurY.toFixed(1)}px, 0)`;
      if (e.currentTarget.setPointerCapture) e.currentTarget.setPointerCapture(e.pointerId);
    };

    const moveDrag = e => {
      if (dragId !== e.pointerId) return;
      const raw = dragOffset + (e.clientY - dragStartY);
      const y = raw < 0 ? Math.max(-32, raw * 0.18) : raw;
      dragCurY = y;
      const now = performance.now();
      const dt = now - lastSampleT;
      if (dt > 8) {
        velocityY = (e.clientY - lastSampleY) / dt;
        lastSampleY = e.clientY;
        lastSampleT = now;
      }
      form.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
      const h = form.offsetHeight || 400;
      const progress = Math.max(0, Math.min(1, y / h));
      backdrop.style.opacity = String((1 - progress * 0.85).toFixed(3));
    };

    const endDrag = e => {
      if (dragId !== e.pointerId) return;
      dragId = null;
      const h = form.offsetHeight || 400;
      const shouldDismiss = dragCurY > Math.min(110, h * 0.3) || velocityY > 0.38;
      w.classList.remove('is-dragging');
      void form.offsetHeight;
      form.style.transform = '';
      backdrop.style.opacity = '';
      if (shouldDismiss) closeContact();
    };

    [handle, head].forEach(el => {
      el.addEventListener('pointerdown', startDrag);
      el.addEventListener('pointermove', moveDrag);
      el.addEventListener('pointerup', endDrag);
      el.addEventListener('pointercancel', endDrag);
    });

    const resetSheet = () => {
      if (form._submitTimer) {
        clearTimeout(form._submitTimer);
        form._submitTimer = null;
      }
      if (form._resetTimer) {
        clearTimeout(form._resetTimer);
        form._resetTimer = null;
      }
      form._pendingReset = false;
      subjectWrap.style.transition = 'none';
      chipPill.style.transition = 'none';
      form.reset();
      Object.keys(fields).forEach(k => setFieldError(k, ''));
      setStatus('');
      setIntent(null);
      subjectIntentEl.textContent = '';
      subjectNameEl.textContent = '[YOUR NAME]';
      const sendBtn = form.querySelector('.sheet-send');
      if (sendBtn) {
        sendBtn.disabled = false;
        if (sendBtn.classList.contains('is-sent') || sendBtn.classList.contains('is-sending')) {
          sendBtn.classList.remove('is-sent', 'is-sending');
          sendBtn.innerHTML = animChars('Send Message');
        }
      }
      void subjectWrap.offsetHeight;
      subjectWrap.style.transition = '';
      chipPill.style.transition = '';
    };

    form._resetSheet = resetSheet;
    form._scheduleReset = () => {
      if (form._resetTimer) clearTimeout(form._resetTimer);
      form._pendingReset = true;
      form._resetTimer = setTimeout(resetSheet, 340);
    };

    form.addEventListener('submit', async e => {
      e.preventDefault();
      const b = form.querySelector('.sheet-send');
      if (b.classList.contains('is-sent') || b.classList.contains('is-sending') || b.disabled) return;

      const order = ['name', 'email', 'message'];
      let firstInvalid = null;
      for (const key of order) {
        if (!validateField(key) && !firstInvalid) firstInvalid = fields[key];
      }
      if (firstInvalid) {
        setStatus('Please review the highlighted fields.', 'error');
        firstInvalid.focus();
        playUiFx('chip', false);
        return;
      }

      const tokenInput = form.querySelector('input[name="cf-turnstile-response"]');
      if (!tokenInput || !tokenInput.value.trim()) {
        setStatus('Please wait a moment while security verification completes...', 'error');
        playUiFx('chip', false);
        return;
      }

      const rawName = nameInput.value.trim();
      const firstName = rawName ? rawName.split(/\s+/)[0] : 'there';
      const intentKey = selectedIntent;
      const [toastTitle, toastMsg] = intentKey && TOAST_COPY[intentKey]
        ? TOAST_COPY[intentKey](firstName)
        : ['Message sent', `Thanks for reaching out, ${firstName}! Adi will get back to you soon.`];

      b.disabled = true;
      b.classList.add('is-sending');
      b.textContent = 'Sending...';
      setStatus('Sending...', '');

      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          body: new FormData(form),
        });
        const data = await res.json().catch(() => null);
        if (!res.ok || !data?.ok) {
          throw new Error(data?.error || 'Failed to send message. Please try again.');
        }

        b.classList.remove('is-sending');
        b.classList.add('is-sent');
        b.innerHTML = `<span class="sent-state"><svg class="sent-check" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.2 8.4L6.6 11.8L12.8 4.6"/></svg><span>Message Sent</span></span>`;
        setStatus('Message sent!', 'ok');
        playUiFx('submit');
        form._submitTimer = setTimeout(() => {
          form._submitTimer = null;
          resetSheet();
          closeContact(false, true);
          showToast(toastTitle, toastMsg, 4200);
        }, 700);
      } catch (err) {
        b.disabled = false;
        b.classList.remove('is-sending');
        b.innerHTML = animChars('Send Message');
        setStatus(err?.message || 'Failed to send message. Please try again.', 'error');
        playUiFx('chip', false);
      } finally {
        if (window.turnstile && turnstileWidgetId !== null && typeof window.turnstile.reset === 'function') {
          try { window.turnstile.reset(turnstileWidgetId); } catch (_) {}
        }
      }
    });
    void w.offsetHeight;
  }
  const form = $('contactForm');
  if (form) {
    if (form._pendingReset && form._resetSheet) form._resetSheet();
    if (form._setIntent && presetIntent !== undefined && presetIntent) {
      form._setIntent(presetIntent);
    }
  }
  const wasOpen = w.classList.contains('open');
  w.classList.add('open');
  w.setAttribute('aria-hidden', 'false');
  document.body.classList.add('sheet-open');
  if (!wasOpen) {
    playUiFx('sheet', true);
    if (turnstileRenderTimer) clearTimeout(turnstileRenderTimer);
    turnstileRenderTimer = setTimeout(() => {
      turnstileRenderTimer = null;
      mountTurnstile();
    }, 120);
    const focusTarget = form?.querySelector('input[name="name"]') || form?.querySelector('.sheet-close');
    if (focusTarget) requestAnimationFrame(() => focusTarget.focus({ preventScroll: true }));
  }
}
function closeContact(shouldReset = false, silent = false) {
  const w = $('contactSheet');
  if (!w) return;
  const form = $('contactForm');
  if (form && form._submitTimer) {
    clearTimeout(form._submitTimer);
    form._submitTimer = null;
    const b = form.querySelector('.sheet-send');
    if (b) b.disabled = false;
  }
  const wasOpen = w.classList.contains('open');
  w.classList.remove('open');
  w.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('sheet-open');
  if (wasOpen && !silent) playUiFx('sheet', false);
  if (turnstileRenderTimer) {
    clearTimeout(turnstileRenderTimer);
    turnstileRenderTimer = null;
  }
  if (shouldReset && form && form._scheduleReset) {
    form._scheduleReset();
  }
  if (wasOpen && lastContactTrigger && lastContactTrigger.isConnected) {
    lastContactTrigger.focus({ preventScroll: true });
    lastContactTrigger = null;
  }
}
addEventListener('keydown', e => {
  const sheetWrap = $('contactSheet');
  if (e.key === 'Tab' && sheetWrap && sheetWrap.classList.contains('open')) {
    const form = $('contactForm');
    if (form) {
      const focusables = [...form.querySelectorAll('button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')].filter(el => el.offsetParent !== null);
      if (focusables.length) {
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && (document.activeElement === first || !form.contains(document.activeElement))) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
  }
  if (e.key === 'Escape') {
    const em = $('exploreModal');
    if (em && em.classList.contains('open')) { closeExploreModal(); return; }
    closeContact();
  } else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    const em = $('exploreModal');
    if (em && em.classList.contains('open')) {
      e.preventDefault();
      stepExploreModal(e.key === 'ArrowRight' ? 1 : -1);
    }
  } else if ((e.key === 'Enter' || e.key === ' ') && document.activeElement && document.activeElement.hasAttribute('data-explore')) {
    e.preventDefault();
    openExploreModal(document.activeElement.dataset.explore);
  }
});

let exploreItemsCache = [];
let exploreActiveIdx = 0;

function getExploreList() {
  const base = PROJECTS.filter(p => p.type === 'explore');
  return state.sort === 'oldest' ? [...base].reverse() : base;
}

function ensureExploreModalMarkup() {
  const m = $('exploreModal');
  if (!m || m.querySelector('.exp-modal-body')) return m;
  m.innerHTML = `<div class="exp-modal-backdrop"></div>
    <div class="exp-modal-body" role="dialog" aria-modal="true" aria-label="Exploration preview">
      <button type="button" class="exp-close" data-close-explore aria-label="Close preview">${ic('8ca9b.svg', 14)}</button>
      <div class="exp-stage-frame" id="expStageFrame"></div>
      <div class="exp-bar" id="expModalBar">
        <button type="button" class="exp-nav" data-exp-nav="-1" aria-label="Previous image">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M10 3.5L5.5 8L10 12.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
        <span class="exp-modal-count" id="expModalCount">01 / 01</span>
        <button type="button" class="exp-nav" data-exp-nav="1" aria-label="Next image">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
      </div>
    </div>`;
  return m;
}

function renderExploreSlide(animate = false, dir = 1) {
  const item = exploreItemsCache[exploreActiveIdx];
  if (!item) return;
  const total = exploreItemsCache.length;
  const countEl = $('expModalCount');
  if (countEl) countEl.textContent = `${String(exploreActiveIdx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
  const frame = $('expStageFrame');
  if (frame) {
    frame.classList.remove('slide-next', 'slide-prev');
    frame.innerHTML = item.img
      ? `<img class="exp-modal-img" src="${item.img}" alt="Exploration ${exploreActiveIdx + 1}">`
      : `<div class="exp-modal-placeholder"><span>Show case · 0${exploreActiveIdx + 1}</span></div>`;
    if (animate) {
      void frame.offsetWidth;
      frame.classList.add(dir >= 0 ? 'slide-next' : 'slide-prev');
    }
  }
}

function openExploreModal(id) {
  const m = ensureExploreModalMarkup();
  if (!m) return;
  exploreItemsCache = getExploreList();
  if (!exploreItemsCache.length) return;
  const idx = exploreItemsCache.findIndex(p => p.id === id);
  exploreActiveIdx = idx >= 0 ? idx : 0;
  const bar = $('expModalBar');
  if (bar) bar.hidden = exploreItemsCache.length <= 1;
  renderExploreSlide(false);
  const wasOpen = m.classList.contains('open');
  void m.offsetHeight;
  m.classList.add('open');
  m.setAttribute('aria-hidden', 'false');
  if (!wasOpen) playUiFx('sheet', true);
}

function stepExploreModal(delta) {
  if (exploreItemsCache.length <= 1) return;
  const next = (exploreActiveIdx + delta + exploreItemsCache.length) % exploreItemsCache.length;
  const dir = delta >= 0 ? 1 : -1;
  exploreActiveIdx = next;
  playUiFx('tab', dir > 0);
  renderExploreSlide(true, dir);
}

function closeExploreModal() {
  const m = $('exploreModal');
  if (!m) return;
  const wasOpen = m.classList.contains('open');
  m.classList.remove('open');
  m.setAttribute('aria-hidden', 'true');
  if (wasOpen) playUiFx('sheet', false);
}

// Cursor-Following Radial Circle Glow & Pressed Heartbeat Controller for .btn-primary
(() => {
  let curX = 0;
  let curY = 0;
  let targetX = 0;
  let targetY = 0;
  let rafId = null;
  let activeBtn = null;
  const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const getLocalPos = (btn, clientX, clientY) => {
    const r = btn.getBoundingClientRect();
    return {
      x: clientX - r.left,
      y: clientY - r.top
    };
  };

  const applyPos = (btn, x, y) => {
    btn.style.setProperty('--glow-x', `${x.toFixed(1)}px`);
    btn.style.setProperty('--glow-y', `${y.toFixed(1)}px`);
  };

  const tick = () => {
    if (!activeBtn || !activeBtn.isConnected) {
      activeBtn = null;
      rafId = null;
      return;
    }
    const dx = targetX - curX;
    const dy = targetY - curY;
    if (!reducedMotion() && Math.hypot(dx, dy) > 0.25) {
      curX += dx * 0.24;
      curY += dy * 0.24;
      applyPos(activeBtn, curX, curY);
      rafId = requestAnimationFrame(tick);
    } else {
      curX = targetX;
      curY = targetY;
      applyPos(activeBtn, curX, curY);
      rafId = null;
    }
  };

  document.addEventListener('pointerover', e => {
    if (e.pointerType === 'touch') return;
    const btn = e.target.closest('.btn-primary');
    if (!btn || activeBtn === btn) return;
    activeBtn = btn;
    const pos = getLocalPos(btn, e.clientX, e.clientY);
    curX = pos.x;
    curY = pos.y;
    targetX = pos.x;
    targetY = pos.y;
    applyPos(btn, curX, curY);
    btn.style.setProperty('--glow-opacity', '1');
  });

  document.addEventListener('pointermove', e => {
    if (!activeBtn || e.pointerType === 'touch') return;
    if (!activeBtn.isConnected || e.target.closest('.btn-primary') !== activeBtn) {
      if (activeBtn.isConnected) activeBtn.style.setProperty('--glow-opacity', '0');
      activeBtn = null;
      return;
    }
    const pos = getLocalPos(activeBtn, e.clientX, e.clientY);
    targetX = pos.x;
    targetY = pos.y;
    if (!rafId) rafId = requestAnimationFrame(tick);
  });

  document.addEventListener('pointerout', e => {
    const btn = e.target.closest('.btn-primary');
    if (!btn || btn.contains(e.relatedTarget)) return;
    btn.style.setProperty('--glow-opacity', '0');
    if (activeBtn === btn) activeBtn = null;
  });

  document.addEventListener('pointerdown', e => {
    const btn = e.target.closest('.btn-primary');
    if (!btn) return;
    if (!btn.classList.contains('is-sent')) playUiFx('cta');
    btn.classList.remove('is-pressing');
    void btn.offsetWidth;
    btn.classList.add('is-pressing');
  });

  document.addEventListener('animationend', e => {
    if (e.animationName === 'btnHeartbeat' && e.target.classList.contains('btn-primary')) {
      e.target.classList.remove('is-pressing');
    } else if (e.animationName === 'soundMuteShake' || e.animationName === 'soundUnmutePop') {
      const sb = e.target.closest('.sound-btn');
      if (sb) sb.classList.remove('is-toggling');
    } else if (e.animationName === 'themeToLightPop' || e.animationName === 'themeToDarkPop') {
      const tb = e.target.closest('.theme-btn');
      if (tb) tb.classList.remove('is-toggling');
    }
  });
})();

// Subtle, purposeful Web Audio tactile feedback engine (respects state.sound)
let audioCtx = null;
let audioMaster = null;
const MASTER_GAIN = 3.2;

function getAudioCtx() {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx) {
      audioCtx = new Ctx();
      const comp = audioCtx.createDynamicsCompressor();
      comp.threshold.value = -12;
      comp.knee.value = 18;
      comp.ratio.value = 6;
      comp.attack.value = 0.002;
      comp.release.value = 0.08;
      const master = audioCtx.createGain();
      master.gain.value = MASTER_GAIN;
      master.connect(comp);
      comp.connect(audioCtx.destination);
      audioMaster = master;
    }
    return audioCtx;
  } catch (_) { return null; }
}

function withAudioCtx(fn) {
  const ctx = getAudioCtx();
  if (!ctx || !audioMaster) return;
  const run = () => {
    try { fn(ctx, audioMaster); } catch (_) {}
  };
  if (ctx.state === 'running') {
    run();
  } else {
    ctx.resume().then(() => {
      if (ctx.state === 'running') run();
    }).catch(() => {});
  }
}

function playTone({ type = 'sine', freq, toFreq, dur = 0.04, gain = 0.03, delay = 0, filterFreq = 0 }) {
  withAudioCtx((ctx, out) => {
    const start = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    if (toFreq) osc.frequency.exponentialRampToValueAtTime(toFreq, start + dur * 0.9);
    amp.gain.setValueAtTime(0.0001, start);
    amp.gain.linearRampToValueAtTime(gain, start + 0.003);
    amp.gain.exponentialRampToValueAtTime(0.0001, start + dur);
    if (filterFreq) {
      const lpf = ctx.createBiquadFilter();
      lpf.type = 'lowpass';
      lpf.frequency.setValueAtTime(filterFreq, start);
      osc.connect(lpf);
      lpf.connect(amp);
    } else {
      osc.connect(amp);
    }
    amp.connect(out);
    osc.start(start);
    osc.stop(start + dur + 0.008);
  });
}

let noiseBuf = null;
function getNoiseBuf(ctx) {
  if (noiseBuf && noiseBuf.sampleRate === ctx.sampleRate) return noiseBuf;
  const len = Math.floor(ctx.sampleRate * 0.08);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  noiseBuf = buf;
  return buf;
}

function playNoise({ dur = 0.016, gain = 0.008, delay = 0, filterType = 'bandpass', filterFreq = 2000, q = 1.5 }) {
  withAudioCtx((ctx, out) => {
    const start = ctx.currentTime + delay;
    const src = ctx.createBufferSource();
    src.buffer = getNoiseBuf(ctx);
    const flt = ctx.createBiquadFilter();
    flt.type = filterType;
    flt.frequency.setValueAtTime(filterFreq, start);
    flt.Q.setValueAtTime(q, start);
    const amp = ctx.createGain();
    amp.gain.setValueAtTime(0.0001, start);
    amp.gain.linearRampToValueAtTime(gain, start + 0.002);
    amp.gain.exponentialRampToValueAtTime(0.0001, start + dur);
    src.connect(flt);
    flt.connect(amp);
    amp.connect(out);
    src.start(start);
    src.stop(start + dur + 0.006);
  });
}

function playThemeToggleFx(toLight) {
  playTone({
    freq: toLight ? 580 : 640,
    toFreq: toLight ? 780 : 440,
    dur: 0.055,
    gain: 0.032
  });
  if (toLight) playTone({ type: 'triangle', freq: 1160, dur: 0.045, gain: 0.008, delay: 0.01, filterFreq: 2400 });
}

function playSoundToggleFx(isOn) {
  playTone({
    freq: isOn ? 440 : 420,
    toFreq: isOn ? 880 : 180,
    dur: isOn ? 0.065 : 0.05,
    gain: isOn ? 0.04 : 0.032
  });
}

function playUiFx(kind, arg) {
  if (!state.sound) return;
  switch (kind) {
    case 'cta':
      // Deep weighted keycap thock + transient click
      playTone({ type: 'triangle', freq: 185, toFreq: 72, dur: 0.03, gain: 0.042, filterFreq: 750 });
      playNoise({ dur: 0.008, gain: 0.01, filterType: 'bandpass', filterFreq: 1600, q: 1.2 });
      break;
    case 'tab':
      // Wooden slide tick + subtle paper slide texture
      playTone({ type: 'triangle', freq: arg ? 340 : 460, toFreq: arg ? 460 : 340, dur: 0.026, gain: 0.022, filterFreq: 1200 });
      playNoise({ dur: 0.014, gain: 0.007, filterType: 'bandpass', filterFreq: 2400, q: 1.6 });
      break;
    case 'sheet':
      // Smooth sub-airy drawer glide + low air breath
      playTone({ freq: arg ? 220 : 320, toFreq: arg ? 360 : 175, dur: arg ? 0.08 : 0.068, gain: 0.022, filterFreq: 950 });
      playNoise({ dur: 0.05, gain: 0.008, filterType: 'lowpass', filterFreq: 650, q: 0.8 });
      break;
    case 'menu':
      // Crisp two-step harmonic interval for full-screen mobile overlay
      playTone({ type: 'triangle', freq: arg ? 392 : 523, dur: 0.036, gain: 0.02, filterFreq: 1500 });
      playTone({ type: 'triangle', freq: arg ? 523 : 392, dur: 0.044, gain: 0.02, delay: 0.032, filterFreq: 1500 });
      break;
    case 'chip':
      // Glassy droplet pop on select, soft drop on deselect
      playTone({ freq: arg ? 740 : 580, toFreq: arg ? 1040 : 420, dur: arg ? 0.022 : 0.018, gain: arg ? 0.02 : 0.015 });
      break;
    case 'submit':
      // Warm 3-note ascending triad chime (C5 -> E5 -> G5)
      playTone({ freq: 523.25, dur: 0.09, gain: 0.028 });
      playTone({ freq: 659.25, dur: 0.1, gain: 0.028, delay: 0.055 });
      playTone({ freq: 783.99, dur: 0.15, gain: 0.03, delay: 0.11 });
      playTone({ type: 'triangle', freq: 1567.98, dur: 0.1, gain: 0.007, delay: 0.11, filterFreq: 2400 });
      break;
    case 'acc':
      // Hollow panel unfold / fold shut
      playTone({ type: 'triangle', freq: arg ? 330 : 400, toFreq: arg ? 440 : 280, dur: arg ? 0.042 : 0.036, gain: arg ? 0.024 : 0.02, filterFreq: 1050 });
      break;
    case 'svc':
      // Delicate nested sub-item pip
      playTone({ freq: arg ? 760 : 740, toFreq: arg ? 920 : 600, dur: 0.018, gain: arg ? 0.016 : 0.014 });
      break;
    case 'sort':
      // Rhythmic double-flip mechanical click
      playNoise({ dur: 0.01, gain: 0.008, filterType: 'bandpass', filterFreq: 3200, q: 2 });
      playTone({ freq: arg ? 490 : 660, dur: 0.014, gain: 0.015 });
      playNoise({ dur: 0.01, gain: 0.008, delay: 0.038, filterType: 'bandpass', filterFreq: 3200, q: 2 });
      playTone({ freq: arg ? 660 : 490, dur: 0.016, gain: 0.016, delay: 0.038 });
      break;
    case 'chapter':
      // Light anchor tick for chapter jump
      playTone({ freq: 580, toFreq: 660, dur: 0.018, gain: 0.015 });
      break;
    case 'top':
      // Soft upward lift back to top
      playTone({ freq: 440, toFreq: 640, dur: 0.032, gain: 0.018 });
      break;
    case 'hover-cta':
      // Soft warm air shimmer matching radial glow
      playNoise({ dur: 0.024, gain: 0.008, filterType: 'bandpass', filterFreq: 950, q: 2.2 });
      playTone({ freq: 320, toFreq: 400, dur: 0.02, gain: 0.006, filterFreq: 900 });
      break;
    case 'hover-tab':
      // Dry paper brush (pure filtered noise, zero oscillator pitch)
      playNoise({ dur: 0.014, gain: 0.007, filterType: 'bandpass', filterFreq: 2800, q: 1.4 });
      break;
    case 'hover-social':
      // Tiny crystal micro-ping
      playTone({ freq: 1180, dur: 0.014, gain: 0.005 });
      break;
    case 'hover-nav':
      // Low muted wood tap
      playTone({ type: 'triangle', freq: 240, toFreq: 210, dur: 0.012, gain: 0.008, filterFreq: 600 });
      break;
    case 'hover-chip':
      // Crisp ultra-short highpass micro-tick
      playNoise({ dur: 0.008, gain: 0.005, filterType: 'highpass', filterFreq: 4200, q: 0.9 });
      break;
  }
}

// Unlock Web Audio cleanly on first user gesture to avoid browser autoplay warnings on hover
let audioUnlocked = false;
const unlockAudio = () => {
  if (audioUnlocked && audioCtx && audioCtx.state === 'running') return;
  const ctx = getAudioCtx();
  if (!ctx) return;
  const prime = () => {
    try {
      const buf = ctx.createBuffer(1, 1, 22050);
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.connect(ctx.destination);
      src.start(0);
    } catch (_) {}
    if (ctx.state === 'running') audioUnlocked = true;
  };
  if (ctx.state === 'running') {
    audioUnlocked = true;
  } else {
    ctx.resume().then(prime).catch(() => {});
  }
};
['touchstart', 'touchend', 'pointerdown', 'keydown', 'click'].forEach(ev =>
  addEventListener(ev, unlockAudio, { capture: true, passive: true })
);
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && audioCtx && audioCtx.state === 'suspended') {
    audioUnlocked = false;
  }
});

// Subtle, anti-spam hover micro-SFX for intentional interactive controls
(() => {
  const HOVER_SEL = '.btn-primary, .tab:not(.active), .m-pill:not(.on), .social-link, .acc-head, .m-sec-h, .exp-cv, .intent-chip:not(.active), .svc-item:not(.open), .sort-pill, .sound-btn, .theme-btn, .btn-ghost, .to-top, .back .b, .chap:not(.active), .exp-nav, .exp-close';
  const GLOBAL_COOLDOWN_MS = 140;
  const ELEMENT_COOLDOWN_MS = 450;
  const POST_ACTION_GUARD_MS = 240;
  const DWELL_MS = 32;

  let lastHoverTarget = null;
  let lastHoverFxAt = 0;
  let lastActionAt = 0;
  let dwellTimer = null;
  const elementCooldowns = new WeakMap();

  const markAction = () => {
    lastActionAt = performance.now();
    if (dwellTimer) {
      clearTimeout(dwellTimer);
      dwellTimer = null;
    }
  };
  ['pointerdown', 'click'].forEach(ev => document.addEventListener(ev, markAction, { capture: true, passive: true }));

  const triggerHoverFx = target => {
    if (!state.sound || !audioUnlocked || !target.isConnected) return;
    if (target.classList.contains('btn-primary')) {
      if (!target.classList.contains('is-sent')) playUiFx('hover-cta');
    } else if (target.classList.contains('tab') || target.classList.contains('m-pill')) {
      if (!target.classList.contains('active') && !target.classList.contains('on')) playUiFx('hover-tab');
    } else if (target.classList.contains('social-link')) {
      playUiFx('hover-social');
    } else if (target.classList.contains('acc-head') || target.classList.contains('m-sec-h') || target.classList.contains('exp-cv')) {
      playUiFx('hover-nav');
    } else {
      playUiFx('hover-chip');
    }
  };

  document.addEventListener('pointerover', e => {
    if (!state.sound || !audioUnlocked || e.pointerType === 'touch') return;
    const target = e.target.closest(HOVER_SEL);
    if (!target || target === lastHoverTarget) return;
    if (e.relatedTarget && target.contains(e.relatedTarget)) return;
    lastHoverTarget = target;
    if (dwellTimer) {
      clearTimeout(dwellTimer);
      dwellTimer = null;
    }

    const now = performance.now();
    if (now - lastActionAt < POST_ACTION_GUARD_MS) return;
    if (now - lastHoverFxAt < GLOBAL_COOLDOWN_MS) return;
    const prevElAt = elementCooldowns.get(target) || 0;
    if (now - prevElAt < ELEMENT_COOLDOWN_MS) return;

    dwellTimer = setTimeout(() => {
      dwellTimer = null;
      if (lastHoverTarget !== target) return;
      const tNow = performance.now();
      if (tNow - lastActionAt < POST_ACTION_GUARD_MS) return;
      if (tNow - lastHoverFxAt < GLOBAL_COOLDOWN_MS) return;
      const elAt = elementCooldowns.get(target) || 0;
      if (tNow - elAt < ELEMENT_COOLDOWN_MS) return;
      lastHoverFxAt = tNow;
      elementCooldowns.set(target, tNow);
      triggerHoverFx(target);
    }, DWELL_MS);
  });

  document.addEventListener('pointerout', e => {
    if (!lastHoverTarget) return;
    const target = e.target.closest(HOVER_SEL);
    if (target === lastHoverTarget && !target.contains(e.relatedTarget)) {
      lastHoverTarget = null;
      if (dwellTimer) {
        clearTimeout(dwellTimer);
        dwellTimer = null;
      }
    }
  });
})();

route();


export { A, ic, PROJECTS, state, tools, soundBtn, themeBtn, avatar, SOCIAL_ITEMS, animChars, chapters, route, playUiFx };
