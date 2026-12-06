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
    'work.job.text': "I develop features across the company's Laravel and Vue.js ERP, from the database to the interface, in the administrative modules: purchasing, accounts payable and imports. This year I've focused on improving their interface. Much of my work starts as a conversation with the teams who use it: mapping how a process really runs, then shaping the screens so it stays correct without slowing anyone down.",
    'work.master.title': "Master's in Cybersecurity",
    'work.master.date': 'In progress',
    'work.master.text': 'The coursework gave me the theory. My final project, <a href="#projects">php2shell-lab</a>, is where I\'m building the hands-on side by reproducing a real web attack end to end.',
    'work.degree.title': 'Computing Science Engineer',
    'work.degree.text': 'Graduation project: <a href="#projects">Dashboard ShriMP</a>, a machine-learning forecast for shrimp feed production.',
    'nav.case': 'Case study',
    'case.title': 'Accounts payable: from 44 minutes to under 3',
    'case.lead': "Approving invoices in our ERP also writes them into the company's legacy system. My team and I made that step around 15 times faster on large batches, without changing how the accounts payable team works.",
    'case.fig1': 'largest batch, about 97 documents',
    'case.fig2': 'faster on batches of more than 50 documents',
    'case.fig3': 'per document within a batch',
    'case.chartTitle': 'The bigger the batch, the bigger the gain',
    'case.chartNote': "Time from the start of a batch to its last document. Before: batches processed before the fixes. Now: batches since 23 Nov 2026, with the current 0.5 s pause between documents. Source: the ERP's job logs.",
    'case.before': 'Before',
    'case.now': 'Now',
    'case.batches': '{n} batches',
    'case.flowTitle': 'How an invoice moves',
    'case.sources': 'An invoice comes from',
    'case.problemTitle': 'The problem',
    'case.problem': "Invoices enter the new ERP from several sources, are created, and then approved. Approval is when the ERP writes the provision, payments and accounting entries into the legacy system (PostgreSQL to MySQL 5.6), which works only in USD. Foreign documents can use one exchange rate when registered and another when paid. With large batches, approving could take most of an hour.",
    'case.changedTitle': 'What we changed',
    'case.changed': ['Fixed how the accounting stored procedure used cursors', 'Removed transaction-control statements from inside the procedure', 'Stored precalculated values in tables instead of recalculating them on every run', 'Added indexes to the legacy tables', 'Added explicit casts so type mismatches no longer stopped MySQL from using those indexes'],
    'case.roleTitle': 'My part',
    'case.role': "The accounting query was first written by my manager, who knows the legacy tables in depth, and my team lead extended it to new cases. I made several of the optimizations and requested the legacy indexes. The cast fix behind the drop in accounting time is mine.",
    'case.nextTitle': 'Still improving',
    'case.next': ['Expense accounts come from configuration tables by process and division, so users stop changing them by hand', 'Proposed: adjustment journals that record the exchange-rate difference in accounting while the legacy process stays as it is', 'Ongoing interface improvements with the accounts payable team'],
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
    'work.job.text': 'Desarrollo funcionalidades en el ERP de la empresa, hecho con Laravel y Vue.js, desde la base de datos hasta la interfaz, en los módulos administrativos: Compras, Cuentas por Pagar e Importaciones. Este año me he enfocado en mejorar su interfaz. Gran parte de mi trabajo empieza como una conversación con los equipos que lo usan: entender cómo funciona realmente un proceso y diseñar las pantallas para que se mantenga correcto sin frenar a nadie.',
    'work.master.title': 'Maestría en Ciberseguridad',
    'work.master.date': 'En curso',
    'work.master.text': 'Las materias me dieron la teoría. Mi proyecto final, <a href="#projects">php2shell-lab</a>, es donde construyo la parte práctica, reproduciendo un ataque web real de principio a fin.',
    'work.degree.title': 'Ingeniera en Ciencias de la Computación',
    'work.degree.text': 'Proyecto de graduación: <a href="#projects">Dashboard ShriMP</a>, un pronóstico con machine learning de la producción de alimento para camarón.',
    'nav.case': 'Caso',
    'case.title': 'Cuentas por Pagar: de 44 minutos a menos de 3',
    'case.lead': 'Aprobar facturas en nuestro ERP también las registra en el sistema legacy de la empresa. Con mi equipo logramos que ese paso sea unas 15 veces más rápido en lotes grandes, sin cambiar la forma de trabajar del equipo de Cuentas por Pagar.',
    'case.fig1': 'el lote más grande, unos 97 documentos',
    'case.fig2': 'más rápido en lotes de más de 50 documentos',
    'case.fig3': 'por documento dentro de un lote',
    'case.chartTitle': 'Cuanto más grande el lote, mayor la mejora',
    'case.chartNote': 'Tiempo desde que empieza un lote hasta su último documento. Antes: lotes procesados antes de las correcciones. Ahora: lotes desde el 23 de noviembre de 2026, con la pausa actual de 0,5 s entre documentos. Fuente: los registros del job del ERP.',
    'case.before': 'Antes',
    'case.now': 'Ahora',
    'case.batches': '{n} lotes',
    'case.flowTitle': 'Cómo se mueve una factura',
    'case.sources': 'Una factura llega desde',
    'case.problemTitle': 'El problema',
    'case.problem': 'Las facturas entran al nuevo ERP desde varios orígenes, se crean y luego se aprueban. En la aprobación, el ERP genera en el sistema legacy (de PostgreSQL a MySQL 5.6) la provisión, los abonos y la contabilidad, y el legacy trabaja todo en USD. Los documentos del exterior pueden tener una tasa de cambio al registrarse y otra al pagarse. Con lotes grandes, aprobar podía tomar casi una hora.',
    'case.changedTitle': 'Qué cambiamos',
    'case.changed': ['Corregimos el uso de cursores en el procedimiento de contabilización', 'Retiramos los controles de transacción (begin, commit, rollback) dentro del procedimiento', 'Guardamos cálculos en tablas para consultarlos en lugar de recalcularlos en cada ejecución', 'Agregamos índices a las tablas legacy', 'Agregamos casts explícitos para que las diferencias de tipo no impidieran a MySQL usar esos índices'],
    'case.roleTitle': 'Mi parte',
    'case.role': 'El query contabilizador lo escribió primero mi jefe, que conoce a fondo las tablas del legacy, y mi líder de equipo lo amplió para los nuevos casos. Yo hice varias de las optimizaciones y solicité los índices en el legacy. El cast que redujo el tiempo de contabilización es mío.',
    'case.nextTitle': 'Lo que sigue',
    'case.next': ['Las cuentas contables del gasto salen de tablas de configuración por proceso y división, para que los usuarios no tengan que cambiarlas a mano', 'En propuesta: diarios de ajuste para reflejar contablemente el diferencial cambiario, manteniendo el proceso actual en el legacy', 'Mejoras continuas de la interfaz junto al equipo de Cuentas por Pagar'],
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
  { en: { group: 'ERP processes', note: 'Daily, and familiar', tags: ['Purchasing', 'Accounts payable', 'Imports', 'Inventory', 'Finance', 'Petty cash', 'Tax'] },
    es: { group: 'Procesos ERP', note: 'Del día a día, y conocidos', tags: ['Compras', 'Cuentas por Pagar', 'Importaciones', 'Inventario', 'Financiero', 'Caja Chica', 'Tributación'] },
    strongBy: { en: ['Purchasing', 'Accounts payable', 'Imports'], es: ['Compras', 'Cuentas por Pagar', 'Importaciones'] } },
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

/* ---------- Case study: accounts payable batch times (seconds) ---------- */
window.CASE = {
  largest: { before: 2640, after: 162 },
  perDoc: { before: 1.9, after: 1.3 },
  sizes: [
    { en: '1–5 documents', es: '1 a 5 documentos', before: 6, after: 4, nBefore: 151, nAfter: 45 },
    { en: '6–20 documents', es: '6 a 20 documentos', before: 114, after: 12, nBefore: 98, nAfter: 37 },
    { en: '21–50 documents', es: '21 a 50 documentos', before: 489, after: 34, nBefore: 21, nAfter: 22 },
    { en: 'More than 50', es: 'Más de 50', before: 1620, after: 109, nBefore: 15, nAfter: 12 }
  ],
  sources: {
    en: ['Local purchase order (goods or services)', 'Import expense', 'Deductible petty-cash record', 'Fishing settlement'],
    es: ['Orden de compra local (bien o servicio)', 'Gasto de importación', 'Registro de caja chica deducible', 'Liquidación de pesca']
  },
  steps: {
    en: [
      { t: 'Created', d: 'In the new ERP, with the exchange rate at registration' },
      { t: 'Approved', d: 'Triggers the sync to the legacy system' },
      { t: 'Legacy system', d: 'Provision, payments and accounting entries, all in USD' },
      { t: 'Paid', d: 'Possibly at a different exchange rate' }
    ],
    es: [
      { t: 'Creada', d: 'En el nuevo ERP, con la tasa de cambio del registro' },
      { t: 'Aprobada', d: 'Dispara la sincronización con el legacy' },
      { t: 'Sistema legacy', d: 'Provisión, abonos y contabilidad, todo en USD' },
      { t: 'Pagada', d: 'Posiblemente con otra tasa de cambio' }
    ]
  }
};
