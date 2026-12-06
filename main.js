{
  const root = document.documentElement;

  /* ---------- Theme toggle ---------- */
  const currentTheme = () => root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  document.getElementById('theme-toggle').addEventListener('click', () => {
    const next = currentTheme() === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  /* ---------- Sticky nav: border once scrolled, highlight the current section ---------- */
  const nav = document.getElementById('nav');
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  const navLinks = [...nav.querySelectorAll('.nav-links a[href^="#"]')];
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  ['work', 'projects', 'education', 'skills', 'contact'].forEach(id => { const el = document.getElementById(id); if (el) sectionObserver.observe(el); });

  /* ---------- Helpers ---------- */
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const tagList = (tags, strong = []) => `<ul class="tags">${tags.map(t => `<li${strong.includes(t) ? ' class="strong"' : ''}>${esc(t)}</li>`).join('')}</ul>`;
  const hlList = items => `<ul class="hl">${items.map(i => `<li>${esc(i)}</li>`).join('')}</ul>`;

  /* Drawn icon for projects without their own */
  const icon = inner => `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
  const drawn = {
    recipe: icon(`<path d="M8 22h32v8a10 10 0 0 1-10 10H18A10 10 0 0 1 8 30z"/><path d="M4 22h40"/><path d="M18 16c-3-3 3-5 0-9M26 16c-3-3 3-5 0-9M34 16c-3-3 3-5 0-9" stroke-width="2.5"/>`)
  };

  /* Featured project art: DMZ, firewall, LAN */
  const labArt = `<svg viewBox="0 0 320 180" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <rect x="22" y="34" width="112" height="112" rx="10" class="soft" stroke-dasharray="5 6"/>
    <rect x="186" y="34" width="112" height="112" rx="10" class="soft" stroke-dasharray="5 6"/>
    <text x="30" y="26" fill="currentColor" stroke="none" font-size="12" font-family="Geist Mono, monospace" class="soft">DMZ</text>
    <text x="194" y="26" fill="currentColor" stroke="none" font-size="12" font-family="Geist Mono, monospace" class="soft">LAN</text>
    <rect x="148" y="62" width="24" height="56" rx="4" fill="currentColor" fill-opacity=".15"/>
    <path d="M152 76h16M152 90h16M152 104h16"/>
    <rect x="50" y="62" width="56" height="56" rx="6"/>
    <path d="M60 76h36M60 90h36M60 104h20"/>
    <circle cx="94" cy="104" r="4" fill="currentColor"/>
    <rect x="208" y="52" width="40" height="30" rx="4"/><path d="M222 90h12M228 82v8"/>
    <rect x="236" y="100" width="40" height="30" rx="4"/><path d="M250 138h12M256 130v8"/>
    <path d="M106 90 C130 90 135 148 160 140 S200 70 208 68" stroke-dasharray="2 7" stroke-width="3"/>
    <path d="M200 62l9 6-10 4"/>
  </svg>`;

  /* ---------- Render everything in one language ---------- */
  /* Case map wires: a curve from every origin into the record, then one out to each result.
     Drawn from the laid-out boxes, so it is redrawn on resize; phones stack the columns instead. */
  const drawMap = () => {
    const map = document.getElementById('case-map'), svg = map && map.querySelector('.m-wires');
    if (!svg) return;
    if (!matchMedia('(min-width: 901px)').matches) { svg.innerHTML = ''; return; }
    // layout positions (offsets ignore the entrance transforms, so wires meet the boxes where they settle)
    const rel = el => {
      let x = 0, y = 0;
      for (let e = el; e && e !== map; e = e.offsetParent) { x += e.offsetLeft; y += e.offsetTop; }
      return { l: x, r: x + el.offsetWidth, y: y + el.offsetHeight / 2 };
    };
    const c = rel(map.querySelector('.m-core')), srcs = [...map.querySelectorAll('.m-origins li')];
    const wires = srcs.map((li, i) => {
      const s = rel(li), mid = (s.r + c.l) / 2;
      const y = c.y + (i - (srcs.length - 1) / 2) * 5; // land side by side on the record's edge
      return { cls: li.closest('.m-from-legacy') ? 'l' : 'e', i, d: `M${s.r} ${s.y} C${mid} ${s.y} ${mid} ${y} ${c.l} ${y}` };
    });
    const ends = [...map.querySelectorAll('.m-out > div')].map((box, i) => {
      const b = rel(box), mid = (c.r + b.l) / 2;
      wires.push({ cls: 'o', i, d: `M${c.r} ${c.y} C${mid} ${c.y} ${mid} ${b.y} ${b.l} ${b.y}` });
      return { i, x: b.l, y: b.y };
    });
    const paths = svg.querySelectorAll('path'), dots = svg.querySelectorAll('circle');
    if (paths.length === wires.length && dots.length === ends.length) {
      // only move them: replacing the elements would restart their entrance animation
      wires.forEach((w, k) => paths[k].setAttribute('d', w.d));
      ends.forEach((e, k) => { dots[k].setAttribute('cx', e.x); dots[k].setAttribute('cy', e.y); });
      return;
    }
    svg.innerHTML = wires.map(w => `<path class="${w.cls}" style="--i:${w.i}" ${w.cls === 'l' ? '' : 'pathLength="1"'} d="${w.d}"/>`).join('')
      + ends.map(e => `<circle class="o" style="--i:${e.i}" cx="${e.x}" cy="${e.y}" r="4"/>`).join('');
  };
  let mapFrame;
  addEventListener('resize', () => { cancelAnimationFrame(mapFrame); mapFrame = requestAnimationFrame(drawMap); });
  if (document.fonts) document.fonts.ready.then(drawMap);

  const render = lang => {
    const t = window.I18N[lang];
    root.lang = lang;
    const isCase = document.body.classList.contains('case-page');
    document.title = isCase ? t['case.pageTitle'] : t['meta.title'];
    document.querySelector('meta[name=description]').setAttribute('content', t['meta.description']);

    document.querySelectorAll('[data-i18n]').forEach(el => { const v = t[el.dataset.i18n]; if (typeof v === 'string') el.textContent = v; });
    document.querySelectorAll('[data-i18n-html]').forEach(el => { const v = t[el.dataset.i18nHtml]; if (v) el.innerHTML = v; }); // trusted strings from i18n.js
    document.querySelectorAll('[data-i18n-aria]').forEach(el => { const v = t[el.dataset.i18nAria]; if (v) el.setAttribute('aria-label', v); });
    document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    const cv = document.getElementById('cv-link');
    if (cv) cv.setAttribute('href', `cv/noelia-intriago-cv-${lang}.pdf`);


    /* ---------- Case study (its own page) ---------- */
    if (document.getElementById('case-figs')) {
    const C = window.CASE;
    const dur = sec => sec < 60 ? `${sec} s` : `${Math.floor(sec / 60)} min${sec % 60 ? ` ${sec % 60} s` : ''}`;
    const times = (a, b) => { const x = a / b; return (x >= 10 ? Math.round(x) : Math.round(x * 10) / 10).toLocaleString(lang) + '×'; };
    const num = n => n.toLocaleString(lang);
    const big = C.sizes[C.sizes.length - 1];
    document.getElementById('case-figs').innerHTML = `
      <div class="fig-big"><span class="was">${dur(C.largest.before)}</span><strong data-to="${C.largest.after}" data-kind="dur">${dur(C.largest.after)}</strong><span class="lbl">${esc(t['case.fig1'])}</span></div>
      <div class="fig-row">
        <div><strong data-to="${big.before / big.after}" data-kind="x">${times(big.before, big.after)}</strong><span class="lbl">${esc(t['case.fig2'])}</span></div>
        <div class="fig-late"><span class="was">${num(C.perDoc.before)} s</span> <strong>${num(C.perDoc.after)} s</strong><span class="lbl">${esc(t['case.fig3'])}</span></div>
      </div>`;
    document.getElementById('batch-rows').innerHTML = C.sizes.map((r, i) => `
      <div class="b-row" style="--r:${i}">
        <div class="b-label">${esc(r[lang])}</div>
        <div class="b-bars">
          <div class="bar before" style="width:100%"><span>${dur(r.before)}</span></div>
          <div class="bar now" style="width:${Math.max(r.after / r.before * 100, 2).toFixed(1)}%"><span>${dur(r.after)}</span></div>
        </div>
        <div class="b-x" data-to="${r.before / r.after}" data-kind="x">${times(r.before, r.after)}</div>
        <div class="b-n">${esc(t['case.batches'].replace('{n}', r.nBefore))} → ${esc(t['case.batches'].replace('{n}', r.nAfter))}</div>
      </div>`).join('');
    const M = C.map;
    const items = arr => arr.map((x, i) => `<li style="--i:${i}">${esc(x)}</li>`).join('');
    document.getElementById('case-map').innerHTML = `
      <svg class="m-wires" aria-hidden="true"></svg>
      <div class="m-col m-origins">
        <div><span class="m-label">${esc(t['case.mapFromErp'])}</span><ul>${items(M.fromErp[lang])}</ul></div>
        <div class="m-from-legacy"><span class="m-label">${esc(t['case.mapFromLegacy'])}</span><ul>${items(M.fromLegacy[lang])}</ul></div>
        <p class="m-key" aria-hidden="true"><span><i></i>${esc(t['case.keyErp'])}</span><span><i class="d"></i>${esc(t['case.keyLegacy'])}</span></p>
      </div>
      <div class="m-core"><span class="m-states">${esc(t['case.mapStates'])}</span><strong>${esc(t['case.mapCenter'])}</strong><p>${esc(t['case.mapCenterText'])}</p></div>
      <div class="m-col m-out">
        <div><span class="m-label">${esc(t['case.mapErp'])}</span><ul>${items(M.erp[lang])}</ul></div>
        <div class="m-legacy"><span class="m-label">${esc(t['case.mapLegacy'])}</span><ul class="m-chips">${items(M.legacy[lang])}</ul></div>
      </div>`;
    drawMap();
    document.getElementById('case-seq').innerHTML = `
      <div class="s-lanes" aria-hidden="true">${C.lanes[lang].map((l, i) => `<span style="grid-column:${i + 2}">${esc(l)}</span>`).join('')}</div>
      <ol>${C.sequence.map((st, i) => `
        <li class="s-step" style="--from:${st.from + 1};--to:${st.to + 2}">
          <span class="s-n">${i + 1}</span>
          <div class="s-card${st.to === 3 ? ' touches-legacy' : ''}">
            <span class="s-where">${esc(C.lanes[lang].slice(st.from - 1, st.to).join(' · '))}</span>
            <strong>${esc(st[lang][0])}</strong><p>${esc(st[lang][1])}</p>
          </div>
        </li>`).join('')}</ol>`;
    document.getElementById('case-decisions').innerHTML = C.decisions.map(d => `<li><strong>${esc(d[lang][0])}</strong><p>${esc(d[lang][1])}</p></li>`).join('');
    document.getElementById('case-changed').innerHTML = t['case.changed'].map(x => `<li>${esc(x)}</li>`).join('');
    document.getElementById('case-next').innerHTML = t['case.next'].map(x => `<li>${esc(x)}</li>`).join('');
    }

    /* ---------- Projects (home page) ---------- */
    if (document.getElementById('featured')) {
    const f = window.FEATURED, fl = f[lang];
    document.getElementById('featured').innerHTML = `
      <article class="feature">
        <div class="f-text">
          <div class="f-top"><span class="status-pill">${esc(fl.status)}</span><span>${esc(fl.meta)}</span></div>
          <h3>${esc(f.name)}</h3>
          <p class="tagline">${esc(fl.tagline)}</p>
          <p>${esc(fl.text)}</p>
          ${hlList(fl.highlights)}
          ${tagList(f.tags)}
          <span class="private">${esc(t['projects.private'])}</span>
        </div>
        <div class="f-art">${labArt}</div>
      </article>`;

    const link = (href, label, main) => href ? `<a class="${main ? 'main' : ''}" href="${esc(href)}" target="_blank" rel="noopener">${esc(label)} ↗</a>` : '';

    const card = (p, solo) => {
      const l = p[lang];
      const shots = p.shots || [];
      const alt = sh => t['projects.shotAlt'].replace('{name}', p.name).replace('{caption}', sh[lang]);
      const shot = shots.length ? `
        <figure class="shot${p.dark ? ' dark' : ''}">
          <div class="shot-bar" aria-hidden="true"><i></i><i></i><i></i></div>
          <img class="shot-main" src="${esc(shots[0].src)}" alt="${esc(alt(shots[0]))}" loading="lazy">
          ${shots.length > 1 ? `
          <figcaption class="thumbs">
            ${shots.map((sh, i) => `<button type="button" class="thumb" aria-pressed="${i === 0}" data-src="${esc(sh.src)}" data-alt="${esc(alt(sh))}" aria-label="${esc(sh[lang])}" title="${esc(sh[lang])}"><img src="${esc(sh.src)}" alt="" loading="lazy"></button>`).join('')}
            <span class="thumb-label">${esc(shots[0][lang])}</span>
          </figcaption>` : ''}
        </figure>` : '';
      return `
      <article class="card${shots.length ? ' wide' : ''}${solo ? ' solo' : ''}">
        ${shot}
        <div class="c-body">
          ${solo ? '<div class="solo-a">' : ''}
          <div class="c-head">
            <div class="icon${p.img ? '' : ' drawn'}">${p.img ? `<img src="${esc(p.img)}" alt="" loading="lazy">` : drawn[p.draw]}</div>
            <div>
              <h3>${esc(p.name)}</h3>
              <div class="c-meta"><span class="year">${esc(p.year)}</span><span class="status-pill ${p.statusClass || ''}">${esc(l.status)}</span></div>
            </div>
          </div>
          <p class="tagline">${esc(l.tagline)}</p>
          <p class="desc">${esc(l.text)}</p>
          ${solo ? '</div><div class="solo-b">' : ''}
          ${hlList(l.highlights)}
          ${p.dark && !p.demo ? `<p class="note">${esc(t['projects.offline'])}</p>` : ''}
          <div class="c-foot">
            ${tagList(p.tags)}
            <div class="c-links">${link(p.demo, t['projects.demo'], true)}${link(p.thesis, t['projects.thesis'], !p.demo)}${link(p.repo, t['projects.code'], !p.demo && !p.thesis)}</div>
          </div>
          ${solo ? '</div>' : ''}
        </div>
      </article>`;
    };
    /* Per group: projects with screenshots get a full-width card; the rest share a row
       (a lone one is laid out wide too) */
    ['personal', 'academic'].forEach(g => {
      const ps = window.PROJECTS.filter(p => p.group === g);
      const wide = ps.filter(p => p.shots), rest = ps.filter(p => !p.shots);
      const list = document.getElementById('projects-' + g);
      list.className = 'projects' + (rest.length % 3 === 0 && rest.length ? ' three' : '');
      list.innerHTML = wide.map(p => card(p)).join('') + rest.map(p => card(p, rest.length === 1)).join('');
    });
    }

    const skillList = document.getElementById('skill-list');
    if (skillList) skillList.innerHTML = window.SKILLS.map(s => {
      const l = s[lang];
      return `
      <div class="skill-row">
        <div><h3>${esc(l.group)}</h3><p>${esc(l.note)}</p></div>
        ${tagList(l.tags || s.tags, s.strongBy ? s.strongBy[lang] : (s.strong || []))}
      </div>`;
    }).join('');
  };

  /* ---------- Screenshot galleries: thumbnails swap the main image ---------- */
  document.addEventListener('click', e => {
    const b = e.target.closest('.thumb');
    if (!b) return;
    const fig = b.closest('.shot'), main = fig.querySelector('.shot-main');
    main.src = b.dataset.src;
    main.alt = b.dataset.alt;
    fig.querySelectorAll('.thumb').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    fig.querySelector('.thumb-label').textContent = b.getAttribute('aria-label');
  });

  /* ---------- Language toggle ---------- */
  document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => {
    render(b.dataset.lang);
    try { localStorage.setItem('lang', b.dataset.lang); } catch (e) {}
  }));

  render(window.I18N[root.lang] ? root.lang : 'en');

  /* ---------- Case figures: the headline numbers count up on load; the chart grows when it is in view ---------- */
  const caseSection = document.getElementById('case');
  const motionOK = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  const whenVisible = (el, fn, threshold = .3) => {
    if (!('IntersectionObserver' in window)) return fn();
    const io = new IntersectionObserver(entries => { if (entries.some(e => e.isIntersecting)) { io.disconnect(); fn(); } }, { threshold });
    io.observe(el);
  };
  if (caseSection && document.getElementById('case-figs') && motionOK) {
    const fmt = (kind, v, final) => {
      if (kind === 'dur') { const s = Math.round(v); return s < 60 ? `${s} s` : `${Math.floor(s / 60)} min${s % 60 ? ` ${s % 60} s` : ''}`; }
      const x = final >= 10 ? Math.round(v) : Math.round(v * 10) / 10;
      return x.toLocaleString(root.lang) + '×';
    };
    const from = c => c.kind === 'x' ? 1 : 0; // times start at "no faster", durations at zero
    const countUp = (els, done) => {
      const counters = els.map(el => ({ el, to: +el.dataset.to, kind: el.dataset.kind }));
      const start = performance.now() + 150, span = 2000, ease = p => 1 - Math.pow(1 - p, 3);
      const tick = now => {
        const p = Math.min(Math.max((now - start) / span, 0), 1);
        counters.forEach(c => { if (c.el.isConnected) c.el.textContent = fmt(c.kind, from(c) + (c.to - from(c)) * ease(p), c.to); });
        if (p < 1) requestAnimationFrame(tick); else setTimeout(done, 800); // a language switch later won't replay it
      };
      requestAnimationFrame(tick);
    };
    const zero = els => els.forEach(el => { el.textContent = fmt(el.dataset.kind, el.dataset.kind === 'x' ? 1 : 0, +el.dataset.to); });
    const head = [...document.querySelectorAll('#case-figs [data-to]')];
    const chart = document.querySelector('.batch'), bars = [...chart.querySelectorAll('[data-to]')];
    zero(head); zero(bars);
    caseSection.classList.add('figs-play');
    chart.classList.add('bars-play', 'wait');
    countUp(head, () => caseSection.classList.remove('figs-play'));
    whenVisible(chart, () => { chart.classList.remove('wait'); countUp(bars, () => chart.classList.remove('bars-play')); });
  }

  /* ---------- Case map: play its build-up once, when it scrolls into view ---------- */
  const caseMap = document.getElementById('case-map');
  if (caseMap && 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    caseMap.classList.add('anim');
    const mapObserver = new IntersectionObserver(entries => {
      if (!entries.some(e => e.isIntersecting)) return;
      mapObserver.disconnect();
      caseMap.classList.add('in');
      setTimeout(() => caseMap.classList.add('done'), 2900); // later re-renders (language switch) don't replay it
    }, { threshold: .35 });
    mapObserver.observe(caseMap);
  }

  /* ---------- Route: plays when it scrolls into view; "Now" types itself when the document arrives ---------- */
  const route = document.querySelector('.route');
  const nowLabel = document.querySelector('.stop.now .when');
  if (route) {
    // the vertical (phone) route travels to the real station positions
    const measure = () => {
      const stops = route.querySelectorAll('.stop');
      route.style.setProperty('--y2', stops[1].offsetTop + 'px');
      route.style.setProperty('--y3', stops[2].offsetTop + 'px');
    };
    measure();
    if ('ResizeObserver' in window) new ResizeObserver(measure).observe(route);
  }
  if (route && nowLabel && motionOK) {
    const full = nowLabel.textContent;
    nowLabel.textContent = '';
    const type = () => {
      const text = nowLabel.textContent || full; // the language may have changed meanwhile
      let i = 0, shown = '';
      nowLabel.textContent = '';
      nowLabel.classList.add('typing');
      const tick = () => {
        if (nowLabel.textContent !== shown) return; // the language changed mid-way: keep its text
        shown = text.slice(0, ++i);
        nowLabel.textContent = shown;
        if (i < text.length) setTimeout(tick, 130);
      };
      tick();
    };
    route.classList.add('wait');
    whenVisible(route, () => {
      route.classList.remove('wait');
      const travel = document.getAnimations().find(a => a.animationName === 'travel' || a.animationName === 'vtravel');
      if (travel) travel.finished.then(type, type);
      else setTimeout(type, 3600);
    }, .25);
  } else if (nowLabel) {
    nowLabel.classList.add('typing');
  }
  document.getElementById('year').textContent = new Date().getFullYear();
}
