/* All site text in English and Spanish.
   UI strings are keyed by the data-i18n attributes in index.html;
   projects and skills are rendered by main.js. */
window.I18N = {
  en: {
    'meta.title': 'Noelia Intriago',
    'meta.description': "Full-stack developer focused on ERP systems with Laravel and Vue.js, finishing a master's in cybersecurity.",
    'nav.work': 'Work',
    'nav.projects': 'Projects',
    'nav.skills': 'Skills',
    'nav.contact': 'Contact',
    'nav.theme': 'Switch colour theme',
    'hero.lede': 'Full-stack developer. I build ERP software with Laravel and Vue.js, and I care most about one thing: making business processes easy to follow.',
    'hero.p1': 'My favourite part of the job happens before the code: sitting with the people who run a process, finding where it gets confusing, and turning it into screens where the right path is the obvious one.',
    'hero.p2': "I'm also finishing a master's in cybersecurity, and building an attack lab to turn that theory into practice.",
    'hero.status': 'Happily employed, and open to collaborating on ERP projects.',
    'hero.cv': 'Download CV',
    'route.label': 'Path so far',
    'route.1.when': 'Feb 2023',
    'route.1.title': 'Joined Santa Priscila',
    'route.1.text': 'Software developer on the company ERP',
    'route.2.title': 'Graduated from ESPOL',
    'route.2.text': 'Computing Science Engineering',
    'route.3.when': 'Now',
    'route.3.title': "Master's in Cybersecurity",
    'route.3.text': 'UEES, working on my final project',
    'route.4.when': 'Next',
    'route.4.title': 'More ERP collaborations',
    'route.4.text': 'Processes people can actually follow',
    'work.title': 'Work',
    'work.lead': 'Almost four years on an ERP that runs real business processes every day.',
    'work.job.title': 'Software developer',
    'work.job.date': 'Feb 2023 – now',
    'work.job.text': "I develop features across the company's Laravel and Vue.js ERP, from the database to the interface. Much of my work starts as a conversation with the teams who use it: mapping how a process really runs, then shaping the screens so it stays correct without slowing anyone down.",
    'work.master.title': "Master's in Cybersecurity",
    'work.master.date': 'In progress',
    'work.master.text': 'The coursework gave me the theory. My final project, <a href="#projects">php2shell-lab</a>, is where I\'m building the hands-on side by reproducing a real web attack end to end.',
    'work.degree.title': 'Computing Science Engineer',
    'work.degree.text': 'Graduation project: <a href="#projects">Dashboard ShriMP</a>, a machine-learning forecast for shrimp feed production.',
    'projects.title': 'Projects',
    'projects.lead': 'Things I built to solve my own problems, finish a degree, or learn something properly.',
    'projects.private': 'Private repository',
    'projects.demo': 'Live demo',
    'projects.code': 'Code',
    'projects.thesis': 'Thesis',
    'projects.shotAlt': 'Screenshot of {name}: {caption}',
    'projects.offline': 'Demo offline: its hosted database is no longer running',
    'skills.title': 'Skills',
    'skills.lead': "Vue.js is where I'm strongest. The rest I've used at work or in my own projects.",
    'contact.title': "Building an ERP? Let's talk.",
    'contact.text': 'I enjoy working out how a process should flow before anyone writes code. If that would help your team, send me a message.',
    'contact.email': 'Email me'
  },

  es: {
    'meta.title': 'Noelia Intriago',
    'meta.description': 'Desarrolladora full-stack enfocada en sistemas ERP con Laravel y Vue.js, terminando una maestría en ciberseguridad.',
    'nav.work': 'Experiencia',
    'nav.projects': 'Proyectos',
    'nav.skills': 'Habilidades',
    'nav.contact': 'Contacto',
    'nav.theme': 'Cambiar tema de color',
    'hero.lede': 'Desarrolladora full-stack. Construyo software ERP con Laravel y Vue.js, y lo que más me importa es que los procesos de negocio sean fáciles de seguir.',
    'hero.p1': 'Mi parte favorita del trabajo ocurre antes del código: sentarme con quienes ejecutan un proceso, encontrar dónde se vuelve confuso y convertirlo en pantallas donde el camino correcto sea el más obvio.',
    'hero.p2': 'También estoy terminando una maestría en ciberseguridad, y construyendo un laboratorio de ataque para llevar esa teoría a la práctica.',
    'hero.status': 'Con trabajo estable, y abierta a colaborar en proyectos ERP.',
    'hero.cv': 'Descargar CV',
    'route.label': 'Mi recorrido',
    'route.1.when': 'Feb 2023',
    'route.1.title': 'Ingreso a Santa Priscila',
    'route.1.text': 'Desarrolladora de software en el ERP de la empresa',
    'route.2.title': 'Graduada de la ESPOL',
    'route.2.text': 'Ingeniería en Ciencias de la Computación',
    'route.3.when': 'Ahora',
    'route.3.title': 'Maestría en Ciberseguridad',
    'route.3.text': 'UEES, desarrollando mi proyecto final',
    'route.4.when': 'Lo próximo',
    'route.4.title': 'Más colaboraciones ERP',
    'route.4.text': 'Procesos que la gente realmente pueda seguir',
    'work.title': 'Experiencia',
    'work.lead': 'Casi cuatro años en un ERP que sostiene procesos de negocio reales todos los días.',
    'work.job.title': 'Desarrolladora de software',
    'work.job.date': 'Feb 2023 – actualidad',
    'work.job.text': 'Desarrollo funcionalidades en todo el ERP de la empresa, hecho con Laravel y Vue.js, desde la base de datos hasta la interfaz. Gran parte de mi trabajo empieza como una conversación con los equipos que lo usan: entender cómo funciona realmente un proceso y diseñar las pantallas para que se mantenga correcto sin frenar a nadie.',
    'work.master.title': 'Maestría en Ciberseguridad',
    'work.master.date': 'En curso',
    'work.master.text': 'Las materias me dieron la teoría. Mi proyecto final, <a href="#projects">php2shell-lab</a>, es donde construyo la parte práctica, reproduciendo un ataque web real de principio a fin.',
    'work.degree.title': 'Ingeniera en Ciencias de la Computación',
    'work.degree.text': 'Proyecto de graduación: <a href="#projects">Dashboard ShriMP</a>, un pronóstico con machine learning de la producción de alimento para camarón.',
    'projects.title': 'Proyectos',
    'projects.lead': 'Cosas que construí para resolver mis propios problemas, terminar una carrera o aprender algo a fondo.',
    'projects.private': 'Repositorio privado',
    'projects.demo': 'Ver demo',
    'projects.code': 'Código',
    'projects.thesis': 'Tesis',
    'projects.shotAlt': 'Captura de {name}: {caption}',
    'projects.offline': 'Demo fuera de línea: su base de datos en la nube ya no está activa',
    'skills.title': 'Habilidades',
    'skills.lead': 'Vue.js es mi punto más fuerte. El resto lo he usado en el trabajo o en mis propios proyectos.',
    'contact.title': '¿Construyes un ERP? Conversemos.',
    'contact.text': 'Disfruto definir cómo debe fluir un proceso antes de que alguien escriba código. Si eso le sirve a tu equipo, escríbeme.',
    'contact.email': 'Escríbeme'
  }
};

/* ---------- Projects ---------- */
window.FEATURED = {
  name: 'php2shell-lab',
  tags: ['VirtualBox', 'Bash', 'PowerShell', 'pfSense', 'Wazuh', 'DVWA'],
  en: {
    meta: "Master's final project, UEES",
    status: 'In progress',
    tagline: 'A reproducible attack lab, built to see an attack happen instead of only reading about it.',
    text: 'It reproduces a php2shell compromise of a web server in a DMZ, then the pivot into an internal Windows domain, while a SIEM records the evidence.',
    highlights: [
      'Six VirtualBox machines created, provisioned and snapshotted by script',
      'pfSense separates the DMZ from the LAN, with a Windows Server 2022 domain controller and a Windows 11 workstation',
      'Wazuh collects the evidence from every machine',
      'Isolated by design: install with internet, snapshot, then cut the network'
    ]
  },
  es: {
    meta: 'Proyecto final de maestría, UEES',
    status: 'En curso',
    tagline: 'Un laboratorio de ataque reproducible, hecho para ver un ataque en acción y no solo leer sobre él.',
    text: 'Reproduce el compromiso de un servidor web en una DMZ mediante php2shell y el movimiento lateral hacia un dominio Windows interno, mientras un SIEM registra la evidencia.',
    highlights: [
      'Seis máquinas de VirtualBox creadas, aprovisionadas y con snapshots mediante scripts',
      'pfSense separa la DMZ de la LAN, con un controlador de dominio Windows Server 2022 y una estación Windows 11',
      'Wazuh recolecta la evidencia de todas las máquinas',
      'Aislado por diseño: se instala con internet, se toma un snapshot y luego se corta la red'
    ]
  }
};

window.PROJECTS = [
  {
    name: 'DevActivityLog', year: '2025', statusClass: 'live',
    img: 'assets/devactivitylog.png',
    shots: [{ src: 'assets/devactivitylog-shot.jpg', en: 'Logging activities for a period', es: 'Registro de actividades de un período' }],
    tags: ['Vue 3', 'TypeScript', 'PrimeVue', 'pdfmake'],
    demo: 'https://dev-activity-log.vercel.app',
    repo: 'https://github.com/NoeliaIntriago/dev-activity-log',
    en: {
      status: 'Live',
      tagline: 'Turns two weeks of freelance work into a PDF report ready to sign.',
      text: 'I had to document my freelance hours in a fixed format, so I built a tool for it. Log activities per period or per day, paste screenshots as annexes, and export a clean report.',
      highlights: ['Runs fully in the browser, with data saved locally', 'Large images resized automatically to keep the PDF tidy', 'Versioned releases with semantic-release']
    },
    es: {
      status: 'En línea',
      tagline: 'Convierte dos semanas de trabajo freelance en un reporte PDF listo para firmar.',
      text: 'Necesitaba documentar mis horas freelance en un formato fijo, así que construí una herramienta para eso. Registras actividades por período o por día, pegas capturas como anexos y exportas un reporte limpio.',
      highlights: ['Funciona completamente en el navegador, con los datos guardados localmente', 'Las imágenes grandes se ajustan solas para mantener el PDF ordenado', 'Versiones publicadas con semantic-release']
    }
  },
  {
    name: 'Dashboard ShriMP', year: '2024',
    img: 'assets/shrimp.png',
    dark: true, // the app has a dark UI: show screenshots whole on a dark ground
    shots: [
      { src: 'assets/shrimp-dashboard.jpg', en: 'Sales dashboard', es: 'Dashboard de ventas' },
      { src: 'assets/shrimp-prediction.jpg', en: 'Four-week forecast', es: 'Pronóstico a cuatro semanas' },
      { src: 'assets/shrimp-clients.jpg', en: 'Sales by client', es: 'Ventas por cliente' },
      { src: 'assets/shrimp-products.jpg', en: 'Sales by product', es: 'Ventas por producto' }
    ],
    tags: ['Python', 'Machine learning', 'Streamlit', 'MySQL'],
    thesis: null, // add the thesis URL here when the repository is back online
    repo: 'https://github.com/NoeliaIntriago/Dashboard-ShriMP',
    en: {
      status: 'Graduation project',
      tagline: 'Forecasting shrimp feed production with machine learning.',
      text: 'My graduation project at ESPOL: a model that forecasts shrimp feed production from climate conditions and seasonal trends, inside a Streamlit app to explore sales, run predictions and load new data.',
      highlights: ['Four-week forecast, overall and by line group (SEEDING and VOLUMA)', 'Weekly predictions per client and product, exportable to Excel', 'Sales dashboard with daily trends and top products and clients', 'Excel uploads for exports, raw material, shrimp prices and sales']
    },
    es: {
      status: 'Proyecto de graduación',
      tagline: 'Pronóstico de la producción de balanceado para camarón con machine learning.',
      text: 'Mi proyecto de graduación en la ESPOL: un modelo que pronostica la producción de balanceado para camarón a partir de condiciones climáticas y tendencias estacionales, dentro de una aplicación en Streamlit para explorar ventas, generar predicciones y cargar datos nuevos.',
      highlights: ['Pronóstico a cuatro semanas, total y por grupo de líneas (SEEDING y VOLUMA)', 'Predicciones semanales por cliente y producto, exportables a Excel', 'Dashboard de ventas con tendencia diaria y productos y clientes principales', 'Carga desde Excel de exportaciones, materia prima, precio del camarón y ventas']
    }
  },
  {
    name: 'ResRank', year: '2024',
    img: 'assets/resrank.png',
    tags: ['React', 'Express', 'Node.js', 'MySQL'],
    repo: 'https://github.com/NoeliaIntriago/ResRank',
    en: {
      status: 'University project',
      tagline: 'Campus restaurant ratings, with a role for everyone involved.',
      text: 'Students discover, rate and review the restaurants on campus. Owners manage their menus, hours and location, and admins manage users and campus points.',
      highlights: ['Campus map built with Leaflet', 'JWT authentication with three roles']
    },
    es: {
      status: 'Proyecto universitario',
      tagline: 'Calificaciones de los restaurantes del campus, con un rol para cada participante.',
      text: 'Los estudiantes descubren, califican y comentan los restaurantes del campus. Los dueños gestionan sus menús, horarios y ubicación, y los administradores gestionan usuarios y puntos del campus.',
      highlights: ['Mapa del campus construido con Leaflet', 'Autenticación JWT con tres roles']
    }
  },
  {
    name: 'CookHub', year: '2025', statusClass: 'wip',
    draw: 'recipe',
    tags: ['Angular', 'TypeScript'],
    repo: 'https://github.com/NoeliaIntriago/CookHub',
    en: {
      status: 'In progress',
      tagline: 'A personal recipe book that lives in the browser.',
      text: 'Create, edit and organise recipes as cards, and move them around with JSON import and export. It works with local storage today; a hosted database is next, so recipes sync across devices.',
      highlights: ['Recipe import and export as JSON', 'Next: search by ingredient and recipe photos']
    },
    es: {
      status: 'En curso',
      tagline: 'Un recetario personal que vive en el navegador.',
      text: 'Crea, edita y organiza recetas en tarjetas, y llévalas a otro lado con importación y exportación en JSON. Hoy funciona con almacenamiento local; lo siguiente es una base de datos en la nube para sincronizar las recetas entre dispositivos.',
      highlights: ['Importación y exportación de recetas en JSON', 'Próximamente: búsqueda por ingrediente y fotos de recetas']
    }
  }
];

/* ---------- Skills ---------- */
window.SKILLS = [
  { tags: ['Vue.js', 'Laravel', 'MySQL', 'PostgreSQL'], strong: ['Vue.js'],
    en: { group: 'Daily at work', note: 'The ERP stack I use in production' },
    es: { group: 'En el día a día', note: 'El stack del ERP que uso en producción' } },
  { tags: ['TypeScript', 'React', 'Angular', 'Node.js', 'Python', 'Streamlit', 'MongoDB', 'PrimeVue'],
    en: { group: 'Used in projects', note: 'Comfortable, less depth' },
    es: { group: 'Usado en proyectos', note: 'Con soltura, menos profundidad' } },
  { tags: ['VirtualBox', 'Bash', 'PowerShell', 'pfSense', 'Wazuh'],
    en: { group: 'Security lab', note: 'Building hands-on practice' },
    es: { group: 'Laboratorio de seguridad', note: 'Ganando práctica real' } },
  { en: { group: 'Languages', note: 'Spoken', tags: ['Spanish, native', 'English, B2'] },
    es: { group: 'Idiomas', note: 'Hablados', tags: ['Español, nativo', 'Inglés, B2'] } }
];
