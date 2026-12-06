{
  /* ---------- Theme toggle ---------- */
  const root = document.documentElement;
  const current = () => root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  const toggle = document.getElementById('theme-toggle');
  toggle.addEventListener('click', () => {
    const next = current() === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  /* ---------- Project drawings (one ink, 320x180) ---------- */
  const svg = inner => `<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid meet" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;

  const art = {
    // Network split by a firewall: DMZ web server, attacker path, LAN machines
    lab: svg(`
      <rect x="22" y="34" width="112" height="112" rx="10" class="soft" stroke-dasharray="5 6"/>
      <rect x="186" y="34" width="112" height="112" rx="10" class="soft" stroke-dasharray="5 6"/>
      <text x="30" y="28" fill="currentColor" stroke="none" font-size="12" font-family="Inter, sans-serif" class="soft">DMZ</text>
      <text x="194" y="28" fill="currentColor" stroke="none" font-size="12" font-family="Inter, sans-serif" class="soft">LAN</text>
      <rect x="148" y="62" width="24" height="56" rx="4" fill="currentColor" fill-opacity=".15"/>
      <path d="M152 76h16M152 90h16M152 104h16"/>
      <rect x="50" y="62" width="56" height="56" rx="6"/>
      <path d="M60 76h36M60 90h36M60 104h20"/>
      <circle cx="94" cy="104" r="4" fill="currentColor"/>
      <rect x="208" y="52" width="40" height="30" rx="4"/><path d="M222 90h12M228 82v8"/>
      <rect x="236" y="100" width="40" height="30" rx="4"/><path d="M250 138h12M256 130v8"/>
      <path d="M106 90 C130 90 135 148 160 140 S200 70 208 68" stroke-dasharray="2 7" stroke-width="3"/>
      <path d="M200 62l9 6-10 4" />`),
    // Activity log sheet turning into a PDF
    log: svg(`
      <rect x="62" y="22" width="120" height="146" rx="8" fill="currentColor" fill-opacity=".08"/>
      <path d="M80 48h60M80 70h44M80 92h70M80 114h52M80 136h62" class="soft"/>
      <path d="M150 44l5 5 9-10M150 66l5 5 9-10M150 110l5 5 9-10"/>
      <rect x="196" y="58" width="72" height="92" rx="8"/>
      <path d="M248 58v20h20"/>
      <path d="M210 98h40M210 112h40M210 126h26" class="soft"/>
      <rect x="206" y="132" width="44" height="22" rx="4" fill="currentColor" stroke="none"/>
      <text x="228" y="148" text-anchor="middle" font-size="12" font-weight="600" font-family="Inter, sans-serif" stroke="none" fill="var(--panel)">PDF</text>
      <path d="M182 96h10" stroke-dasharray="2 5"/>`),
    // Ranked restaurants: podium with stars
    rank: svg(`
      <rect x="62" y="96" width="62" height="64" rx="6" class="soft"/>
      <rect x="130" y="64" width="62" height="96" rx="6" fill="currentColor" fill-opacity=".15"/>
      <rect x="198" y="116" width="62" height="44" rx="6" class="soft"/>
      <text x="161" y="122" text-anchor="middle" font-size="30" font-weight="300" font-family="Inter Tight, sans-serif" fill="currentColor" stroke="none">1</text>
      <text x="93" y="138" text-anchor="middle" font-size="24" font-weight="300" font-family="Inter Tight, sans-serif" fill="currentColor" stroke="none" class="soft">2</text>
      <text x="229" y="146" text-anchor="middle" font-size="20" font-weight="300" font-family="Inter Tight, sans-serif" fill="currentColor" stroke="none" class="soft">3</text>
      <path d="M161 22l5.3 10.8 11.9 1.7-8.6 8.4 2 11.8-10.6-5.6-10.6 5.6 2-11.8-8.6-8.4 11.9-1.7z" fill="currentColor"/>
      <path d="M93 62l3.5 7 7.7 1.2-5.6 5.4 1.3 7.7-6.9-3.6-6.9 3.6 1.3-7.7-5.6-5.4 7.7-1.2z" class="soft"/>
      <path d="M229 86l3 6 6.6 1-4.8 4.6 1.1 6.6-5.9-3.1-5.9 3.1 1.1-6.6-4.8-4.6 6.6-1z" class="soft"/>`),
    // Forecast: history line, dashed prediction inside a confidence band
    forecast: svg(`
      <path d="M36 150h252M36 150V26" class="soft" stroke-width="1.5"/>
      <path d="M196 92 C220 70 246 60 284 40 L284 92 C250 104 222 112 196 104z" fill="currentColor" fill-opacity=".14" stroke="none"/>
      <path d="M40 128 C60 120 70 96 90 104 S120 132 140 112 S170 84 196 98"/>
      <path d="M196 98 C220 88 248 80 284 66" stroke-dasharray="6 7"/>
      <path d="M196 34v116" class="soft" stroke-width="1.5" stroke-dasharray="3 5"/>
      <circle cx="196" cy="98" r="5" fill="currentColor"/>`),
    // Recipe card with a pot
    recipe: svg(`
      <rect x="52" y="30" width="122" height="130" rx="10" fill="currentColor" fill-opacity=".08"/>
      <path d="M70 56h70M70 76h50" />
      <circle cx="74" cy="100" r="3" fill="currentColor" stroke="none"/><path d="M84 100h60" class="soft"/>
      <circle cx="74" cy="118" r="3" fill="currentColor" stroke="none"/><path d="M84 118h44" class="soft"/>
      <circle cx="74" cy="136" r="3" fill="currentColor" stroke="none"/><path d="M84 136h54" class="soft"/>
      <path d="M196 98h80v34a18 18 0 0 1-18 18h-44a18 18 0 0 1-18-18z" fill="currentColor" fill-opacity=".15"/>
      <path d="M188 98h96M184 110h12M276 110h12"/>
      <path d="M220 84c-6-8 6-12 0-22M236 84c-6-8 6-12 0-22M252 84c-6-8 6-12 0-22" class="soft"/>`)
  };

  /* ---------- Projects ---------- */
  const projects = [
    {
      name: 'php2shell-lab', art: 'lab', featured: true, badge: "Master's final project, in progress",
      text: "A reproducible lab for my cybersecurity thesis, built to turn theory into practice. It reproduces a php2shell attack on a web server in a DMZ and the lateral movement into the internal network. Scripts create, provision and snapshot six VirtualBox machines: pfSense routes between the DMZ and the LAN, a Windows Server 2022 domain controller and a Windows 11 workstation form the target network, and Wazuh collects the evidence.",
      tags: ['VirtualBox', 'Bash', 'PowerShell', 'pfSense', 'Wazuh', 'DVWA'],
      repo: null
    },
    {
      name: 'DevActivityLog', art: 'log',
      text: 'Records what I do during freelance hours and generates the evidence PDF in a standard format, ready to hand to the client.',
      tags: ['Vue.js', 'PrimeVue'],
      repo: 'https://github.com/NoeliaIntriago/dev-activity-log'
    },
    {
      name: 'Dashboard ShriMP', art: 'forecast',
      text: 'A machine-learning model that forecasts shrimp feed production from climate conditions and seasonal trends, presented and deployed as an interactive dashboard.',
      tags: ['Python', 'Streamlit', 'MySQL'],
      repo: 'https://github.com/NoeliaIntriago/Dashboard-ShriMP'
    },
    {
      name: 'ResRank', art: 'rank', badge: 'University project',
      text: 'University restaurants register their places and students leave their opinions, so the best-rated options rise to the top.',
      tags: ['React', 'Node.js', 'MySQL'],
      repo: 'https://github.com/NoeliaIntriago/ResRank'
    },
    {
      name: 'CookHub', art: 'recipe',
      text: 'Saves and organises recipes. It began with local storage only; the next step is a hosted database so recipes follow you across devices.',
      tags: ['Angular', 'Backend: to be decided'],
      repo: 'https://github.com/NoeliaIntriago/CookHub'
    }
  ];

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const tagList = (tags, strong = []) => `<ul class="tags">${tags.map(t => `<li${strong.includes(t) ? ' class="strong"' : ''}>${esc(t)}</li>`).join('')}</ul>`;

  document.getElementById('project-list').innerHTML = projects.map(p => `
    <article class="project${p.featured ? ' featured' : ''}">
      <div class="art">${art[p.art]}</div>
      <div class="body">
        <div class="p-head"><h3>${esc(p.name)}</h3>${p.badge ? `<span class="badge">${esc(p.badge)}</span>` : ''}</div>
        <p>${esc(p.text)}</p>
        ${tagList(p.tags)}
        ${p.repo
          ? `<a class="repo" href="${esc(p.repo)}" target="_blank" rel="noopener">View on GitHub →</a>`
          : `<span class="repo private">Private repository</span>`}
      </div>
    </article>`).join('');

  /* ---------- Skills ---------- */
  const skills = [
    { group: 'Daily at work', note: 'The ERP stack I use in production', tags: ['Vue.js', 'Laravel', 'MySQL', 'PostgreSQL'], strong: ['Vue.js'] },
    { group: 'Used in projects', note: 'Comfortable, less depth', tags: ['React', 'Angular', 'Node.js', 'Python', 'Streamlit', 'MongoDB', 'PrimeVue'] },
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
