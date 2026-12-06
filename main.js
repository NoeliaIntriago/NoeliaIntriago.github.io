{
  /* ---------- Theme toggle ---------- */
  const root = document.documentElement;
  const current = () => root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  document.getElementById('theme-toggle').addEventListener('click', () => {
    const next = current() === 'dark' ? 'light' : 'dark';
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
  ['work', 'projects', 'skills', 'contact'].forEach(id => { const el = document.getElementById(id); if (el) sectionObserver.observe(el); });

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const tagList = (tags, strong = []) => `<ul class="tags">${tags.map(t => `<li${strong.includes(t) ? ' class="strong"' : ''}>${esc(t)}</li>`).join('')}</ul>`;
  const hlList = items => `<ul class="hl">${items.map(i => `<li>${esc(i)}</li>`).join('')}</ul>`;

  /* ---------- Drawn icons (for projects without their own) ---------- */
  const icon = inner => `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
  const drawn = {
    recipe: icon(`<path d="M8 22h32v8a10 10 0 0 1-10 10H18A10 10 0 0 1 8 30z"/><path d="M4 22h40"/><path d="M18 16c-3-3 3-5 0-9M26 16c-3-3 3-5 0-9M34 16c-3-3 3-5 0-9" stroke-width="2.5"/>`)
  };

  /* ---------- Featured project art: DMZ, firewall, LAN ---------- */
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

  /* ---------- Projects ---------- */
  const featured = {
    name: 'php2shell-lab',
    meta: "Master's final project, UEES",
    status: 'In progress',
    tagline: 'A reproducible attack lab, built to see an attack happen instead of only reading about it.',
    text: 'It reproduces a php2shell compromise of a web server in a DMZ, then the pivot into an internal Windows domain, while a SIEM records the evidence.',
    highlights: [
      'Six VirtualBox machines created, provisioned and snapshotted by script',
      'pfSense separates the DMZ from the LAN, with a Windows Server 2022 domain controller and a Windows 11 workstation',
      'Wazuh collects the evidence from every machine',
      'Isolated by design: install with internet, snapshot, then cut the network'
    ],
    tags: ['VirtualBox', 'Bash', 'PowerShell', 'pfSense', 'Wazuh', 'DVWA']
  };

  const projects = [
    {
      name: 'DevActivityLog', year: '2025', status: 'Live', statusClass: 'live',
      img: 'assets/devactivitylog.png',
      tagline: 'Turns two weeks of freelance work into a PDF report ready to sign.',
      text: 'I had to document my freelance hours in a fixed format, so I built a tool for it. Log activities per period or per day, paste screenshots as annexes, and export a clean report.',
      highlights: ['Runs fully in the browser, with data saved locally', 'Large images resized automatically to keep the PDF tidy', 'Versioned releases with semantic-release'],
      tags: ['Vue 3', 'TypeScript', 'PrimeVue', 'pdfmake'],
      demo: 'https://dev-activity-log.vercel.app',
      repo: 'https://github.com/NoeliaIntriago/dev-activity-log'
    },
    {
      name: 'Dashboard ShriMP', year: '2024', status: 'Graduation project',
      img: 'assets/shrimp.png',
      tagline: 'Forecasting shrimp feed production with machine learning.',
      text: 'My graduation project at ESPOL: a model that estimates shrimp feed production from climate conditions and seasonal trends, delivered as an interactive dashboard.',
      highlights: ['Forecasts driven by climate and seasonal data', 'Dashboard built and deployed with Streamlit'],
      tags: ['Python', 'Machine learning', 'Streamlit', 'MySQL'],
      thesis: null, // add the thesis URL here when the repository is back online
      repo: 'https://github.com/NoeliaIntriago/Dashboard-ShriMP'
    },
    {
      name: 'ResRank', year: '2024', status: 'University project',
      img: 'assets/resrank.png',
      tagline: 'Campus restaurant ratings, with a role for everyone involved.',
      text: 'Students discover, rate and review the restaurants on campus. Owners manage their menus, hours and location, and admins manage users and campus points.',
      highlights: ['Campus map built with Leaflet', 'JWT authentication with three roles'],
      tags: ['React', 'Express', 'Node.js', 'MySQL'],
      repo: 'https://github.com/NoeliaIntriago/ResRank'
    },
    {
      name: 'CookHub', year: '2025', status: 'In progress', statusClass: 'wip',
      draw: 'recipe',
      tagline: 'A personal recipe book that lives in the browser.',
      text: 'Create, edit and organise recipes as cards, and move them around with JSON import and export. It works with local storage today; a hosted database is next, so recipes sync across devices.',
      highlights: ['Recipe import and export as JSON', 'Next: search by ingredient and recipe photos'],
      tags: ['Angular', 'TypeScript'],
      repo: 'https://github.com/NoeliaIntriago/CookHub'
    }
  ];

  const f = featured;
  document.getElementById('featured').innerHTML = `
    <article class="feature">
      <div class="f-text">
        <div class="f-top"><span class="status-pill">${esc(f.status)}</span><span>${esc(f.meta)}</span></div>
        <h3>${esc(f.name)}</h3>
        <p class="tagline">${esc(f.tagline)}</p>
        <p>${esc(f.text)}</p>
        ${hlList(f.highlights)}
        ${tagList(f.tags)}
        <span class="private">Private repository</span>
      </div>
      <div class="f-art">${labArt}</div>
    </article>`;

  const link = (href, label, main) => href ? `<a class="${main ? 'main' : ''}" href="${esc(href)}" target="_blank" rel="noopener">${label} ↗</a>` : '';

  document.getElementById('project-list').innerHTML = projects.map(p => `
    <article class="card">
      <div class="c-head">
        <div class="icon${p.img ? '' : ' drawn'}">${p.img ? `<img src="${esc(p.img)}" alt="" loading="lazy">` : drawn[p.draw]}</div>
        <div><h3>${esc(p.name)}</h3><span class="year">${esc(p.year)}</span></div>
        <span class="status-pill ${p.statusClass || ''}">${esc(p.status)}</span>
      </div>
      <p class="tagline">${esc(p.tagline)}</p>
      <p class="desc">${esc(p.text)}</p>
      ${hlList(p.highlights)}
      <div class="c-foot">
        ${tagList(p.tags)}
        <div class="c-links">${link(p.demo, 'Live demo', true)}${link(p.thesis, 'Thesis', !p.demo)}${link(p.repo, 'Code', !p.demo && !p.thesis)}</div>
      </div>
    </article>`).join('');

  /* ---------- Skills ---------- */
  const skills = [
    { group: 'Daily at work', note: 'The ERP stack I use in production', tags: ['Vue.js', 'Laravel', 'MySQL', 'PostgreSQL'], strong: ['Vue.js'] },
    { group: 'Used in projects', note: 'Comfortable, less depth', tags: ['TypeScript', 'React', 'Angular', 'Node.js', 'Python', 'Streamlit', 'MongoDB', 'PrimeVue'] },
    { group: 'Security lab', note: 'Building hands-on practice', tags: ['VirtualBox', 'Bash', 'PowerShell', 'pfSense', 'Wazuh'] },
    { group: 'Languages', note: 'Spoken', tags: ['Spanish, native', 'English, B2'] }
  ];

  document.getElementById('skill-list').innerHTML = skills.map(s => `
    <div class="skill-row">
      <div><h3>${esc(s.group)}</h3><p>${esc(s.note)}</p></div>
      ${tagList(s.tags, s.strong || [])}
    </div>`).join('');

  document.getElementById('year').textContent = new Date().getFullYear();
}
