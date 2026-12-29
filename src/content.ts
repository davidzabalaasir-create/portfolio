// Contenido editable del portfolio en español (es) e inglés (en).
// Para cambiar textos, proyectos o experiencia, edita este archivo.

export type Lang = 'es' | 'en'
export type CategoryId = 'redes' | 'sistemas' | 'seguridad'
export type FilterId = 'todos' | CategoryId

export type Project = {
  title: string
  category: CategoryId
  live: boolean
  stack: string[]
  description: Record<Lang, string>
  /** Caso de estudio: qué problema resuelve, papel del autor, decisiones y resultado. */
  problem: Record<Lang, string>
  role: Record<Lang, string>
  decisions: Record<Lang, string[]>
  /** En proyectos en evolución (live: false) se muestra como «estado y siguiente paso». */
  result: Record<Lang, string>
  /**
   * Imagen en public/proyectos/. Un .svg es un esquema; un .webp es una captura
   * y necesita dos tamaños: <nombre>-640.webp y <nombre>-1280.webp.
   */
  image: { file: string; alt: Record<Lang, string> }
  /** Enlace opcional a la documentación del laboratorio. */
  link?: string
  /** Web publicada del proyecto. */
  demo?: string
  /** Repositorio público del código. */
  repo?: string
}

export const EMAIL = 'davidzamaira2003@gmail.com'
export const LINKEDIN = 'https://www.linkedin.com/in/david-zabala-66b655233'
export const GITHUB = 'https://github.com/davidzabalaasir-create'

// Redes sociales: aparecen en contacto y en el pie de página.
// Para añadir una red nueva, crea su icono en SocialIcon.tsx y añade una línea aquí.
export type SocialId = 'linkedin' | 'github' | 'instagram' | 'tryhackme' | 'email'
export const SOCIALS: { id: SocialId; label: string; href: string }[] = [
  { id: 'linkedin', label: 'LinkedIn', href: LINKEDIN },
  { id: 'github', label: 'GitHub', href: GITHUB },
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/davidd_0.0' },
  { id: 'tryhackme', label: 'TryHackMe', href: 'https://tryhackme.com/p/david.zabala.asir' },
  { id: 'email', label: 'Email', href: `mailto:${EMAIL}` },
]

// El orden del array es el orden en la web: primero lo que se puede abrir y probar.
export const projects: Project[] = [
  {
    title: 'SYSADMIN CHEATSHEET',
    category: 'sistemas',
    live: true,
    stack: ['JavaScript', 'Tailwind', 'PWA'],
    description: {
      es: 'Biblioteca bilingüe de 546 comandos de Linux, Windows y equipos de red.',
      en: 'Bilingual library of 546 Linux, Windows and network device commands.',
    },
    problem: {
      es: 'Buscar un comando en mitad de una incidencia hace perder tiempo, y copiarlo sin saber qué toca puede empeorarla.',
      en: 'Looking up a command mid-incident wastes time, and pasting one without knowing what it touches can make things worse.',
    },
    role: {
      es: 'Proyecto personal: contenido, desarrollo y publicación.',
      en: 'Personal project: content, development and publishing.',
    },
    decisions: {
      es: [
        'Cada comando indica su nivel de riesgo y avisa antes de copiar uno destructivo.',
        'Funciona sin conexión, para usarlo también en equipos sin Internet.',
        'Sin dependencias de terceros en ejecución y con pruebas automáticas en cada cambio.',
      ],
      en: [
        'Every command shows its risk level and warns before copying a destructive one.',
        'It works offline, so it is also useful on machines without Internet access.',
        'No third-party runtime dependencies, and automated tests on every change.',
      ],
    },
    result: {
      es: 'Web pública en español e inglés con 546 comandos en 15 categorías, buscador, terminal simulada y modo práctica.',
      en: 'Public site in Spanish and English with 546 commands in 15 categories, search, a simulated terminal and a practice mode.',
    },
    image: {
      file: 'sysadmin-cheatsheet.webp',
      alt: {
        es: 'Captura de Sysadmin: lista de comandos por categoría y ficha del comando chage con su nivel de riesgo y un ejemplo',
        en: 'Sysadmin screenshot: command list by category and the entry for chage with its risk level and an example',
      },
    },
    demo: 'https://davidzabalaasir-create.github.io/sysadmin-cheatsheet/',
    repo: 'https://github.com/davidzabalaasir-create/sysadmin-cheatsheet',
  },
  {
    title: 'EJPTV2 CHEATSHEET',
    category: 'seguridad',
    live: true,
    stack: ['React', 'Vite', 'Tailwind'],
    description: {
      es: 'Web de estudio para la certificación de pentesting eJPTv2.',
      en: 'Study web app for the eJPTv2 pentesting certification.',
    },
    problem: {
      es: 'El examen es práctico y con tiempo limitado: hace falta encontrar rápido el comando adecuado para cada fase.',
      en: 'The exam is hands-on and timed: you need to find the right command for each phase quickly.',
    },
    role: {
      es: 'Proyecto personal: contenido, desarrollo y publicación.',
      en: 'Personal project: content, development and publishing.',
    },
    decisions: {
      es: [
        'Contenido ordenado por las fases de un pentest, no por herramienta.',
        'Buscador global con filtros por herramienta y gravedad.',
        'El progreso se guarda en el navegador: no hace falta crear una cuenta.',
      ],
      en: [
        'Content follows the phases of a pentest instead of being grouped by tool.',
        'Global search with filters by tool and severity.',
        'Progress is saved in the browser, so no account is needed.',
      ],
    },
    result: {
      es: 'Web pública que cubre desde el reconocimiento hasta la post-explotación, con lista de comprobación y botón de copiar.',
      en: 'Public site covering everything from reconnaissance to post-exploitation, with a checklist and copy buttons.',
    },
    image: {
      file: 'ejptv2-cheatsheet.webp',
      alt: {
        es: 'Captura de eJPTv2 Cheat Sheet: fase de reconocimiento con comandos de Nmap explicados',
        en: 'eJPTv2 Cheat Sheet screenshot: reconnaissance phase with explained Nmap commands',
      },
    },
    demo: 'https://ejptv2-pentest-cheatsheet.vercel.app',
  },
  {
    title: 'WIN11-TRIAGE',
    category: 'seguridad',
    live: true,
    stack: ['Python', 'Sigma', 'YARA', 'MITRE ATT&CK'],
    description: {
      es: 'Herramienta de triaje defensivo y respuesta a incidentes para Windows 11.',
      en: 'Defensive triage and incident response tool for Windows 11.',
    },
    problem: {
      es: 'Ante un equipo sospechoso hay demasiados procesos, tareas y conexiones que mirar, y no está claro por dónde empezar.',
      en: 'A suspicious machine has too many processes, tasks and connections to check, and it is not clear where to start.',
    },
    role: {
      es: 'Proyecto personal: desarrollo, pruebas, documentación y publicación.',
      en: 'Personal project: development, testing, documentation and publishing.',
    },
    decisions: {
      es: [
        'Solo lectura: nunca borra, termina procesos ni sube ficheros.',
        'Cada elemento recibe una puntuación de 0 a 100 con el motivo y su técnica de MITRE ATT&CK.',
        'Una sola señal débil nunca basta para marcar algo como detectado.',
      ],
      en: [
        'Read-only: it never deletes, kills processes or uploads files.',
        'Every item gets a 0 to 100 score with the reason and its MITRE ATT&CK technique.',
        'A single weak signal is never enough to flag something as detected.',
      ],
    },
    result: {
      es: 'Aplicación publicada con interfaz gráfica y línea de comandos, instalador para Windows y pruebas automáticas en cada cambio.',
      en: 'Published app with a graphical interface and a command line, a Windows installer and automated tests on every change.',
    },
    image: {
      file: 'win11-triage.webp',
      alt: {
        es: 'Captura de win11-triage con datos de demostración: elementos detectados, puntuación máxima y técnicas de MITRE ATT&CK',
        en: 'win11-triage screenshot with demo data: detected items, highest score and MITRE ATT&CK techniques',
      },
    },
    demo: 'https://davidzabalaasir-create.github.io/Win11_triage/',
    repo: 'https://github.com/davidzabalaasir-create/Win11_triage',
  },
  {
    title: 'BASHGAMES',
    category: 'sistemas',
    live: true,
    stack: ['Bash', 'Linux', 'Docker', 'Git'],
    description: {
      es: 'Mini juegos para aprender Linux en una terminal de verdad.',
      en: 'Mini games to learn Linux in a real terminal.',
    },
    problem: {
      es: 'Leer sobre comandos no basta: se aprenden usándolos, y practicar en el propio equipo da miedo a romper algo.',
      en: 'Reading about commands is not enough: you learn them by using them, and practising on your own machine feels risky.',
    },
    role: {
      es: 'Proyecto personal: diseño de los juegos, desarrollo y pruebas.',
      en: 'Personal project: game design, development and testing.',
    },
    decisions: {
      es: [
        'Las misiones validan el resultado, así que vale cualquier solución correcta.',
        'Se puede jugar en un contenedor Docker sin red ni privilegios.',
        'Pruebas automáticas en Linux y macOS con cada cambio.',
      ],
      en: [
        'Missions check the result, so any correct solution is accepted.',
        'It can be played in a Docker container with no network or privileges.',
        'Automated tests on Linux and macOS for every change.',
      ],
    },
    result: {
      es: 'Juego de código abierto con misiones de Linux, Git, Docker, SSH y administración de sistemas, quiz, examen y repaso espaciado. En español.',
      en: 'Open-source game with Linux, Git, Docker, SSH and system administration missions, a quiz, an exam and spaced repetition. In Spanish.',
    },
    image: {
      file: 'bashgames.webp',
      alt: {
        es: 'Captura de BashGames: una misión de Git para resolver un conflicto, con los comandos que hacen falta',
        en: 'BashGames screenshot: a Git mission about resolving a conflict, with the commands it needs',
      },
    },
    repo: 'https://github.com/davidzabalaasir-create/bashgames',
  },
  {
    title: 'LABORATORIO LAN',
    category: 'redes',
    live: true,
    stack: ['pfSense', 'VLAN', 'TCP/IP'],
    description: {
      es: 'Red segmentada en tres VLAN con un firewall pfSense.',
      en: 'Network split into three VLANs behind a pfSense firewall.',
    },
    problem: {
      es: 'En una red plana, un equipo de usuario comprometido llega a los servidores y a la gestión.',
      en: 'On a flat network, a compromised user machine can reach the servers and the management network.',
    },
    role: {
      es: 'Laboratorio propio: diseño de la red, configuración y pruebas.',
      en: 'Personal lab: network design, configuration and testing.',
    },
    decisions: {
      es: [
        'Una VLAN por rol: administración, servidores y usuarios.',
        'Usuarios solo accede a la web del servidor; los intentos hacia gestión se bloquean y se registran.',
        'DHCP por VLAN e IP reservada para el servidor.',
      ],
      en: [
        'One VLAN per role: management, servers and users.',
        'Users can only reach the server’s web ports; attempts to reach management are blocked and logged.',
        'DHCP per VLAN and a reserved IP for the server.',
      ],
    },
    result: {
      es: 'Tres redes aisladas con permisos por rol, que sirven de base a los demás laboratorios.',
      en: 'Three isolated networks with role-based access, used as the base for the other labs.',
    },
    image: {
      file: 'laboratorio-lan.svg',
      alt: {
        es: 'Esquema: Internet, firewall pfSense y tres VLAN (administración, servidores y usuarios); el paso de usuarios a administración está bloqueado',
        en: 'Diagram: Internet, pfSense firewall and three VLANs (management, servers and users); traffic from users to management is blocked',
      },
    },
  },
  {
    title: 'NEXUS MONITOR',
    category: 'sistemas',
    live: true,
    stack: ['Linux', 'Docker', 'Prometheus', 'Grafana'],
    description: {
      es: 'Panel para vigilar servidores, servicios y latencias.',
      en: 'Dashboard to watch servers, services and latency.',
    },
    problem: {
      es: 'Sin monitorización, una caída o un disco lleno se descubren cuando alguien se queja.',
      en: 'Without monitoring, you find out about an outage or a full disk when someone complains.',
    },
    role: {
      es: 'Laboratorio propio: despliegue, paneles y reglas de alerta.',
      en: 'Personal lab: deployment, dashboards and alert rules.',
    },
    decisions: {
      es: [
        'Todo en Docker Compose, para poder recrearlo con un comando.',
        'Comprobación por ping y HTTP además de CPU, memoria y disco.',
        'Paneles accesibles solo desde la red de administración.',
      ],
      en: [
        'Everything in Docker Compose, so it can be rebuilt with one command.',
        'Ping and HTTP checks as well as CPU, memory and disk.',
        'Dashboards reachable only from the management network.',
      ],
    },
    result: {
      es: 'Un único panel con el estado de la red y alertas por servicio caído, disco casi lleno y CPU alta.',
      en: 'A single view of the network’s health, with alerts for service down, disk almost full and high CPU.',
    },
    image: {
      file: 'nexus-monitor.svg',
      alt: {
        es: 'Esquema: node-exporter y blackbox envían métricas a Prometheus, que alimenta Grafana y las reglas de alerta',
        en: 'Diagram: node-exporter and blackbox feed metrics into Prometheus, which powers Grafana and the alert rules',
      },
    },
  },
  {
    title: 'BACKUP ZERO',
    category: 'sistemas',
    live: false,
    stack: ['Bash', 'Rsync', 'GPG', 'systemd'],
    description: {
      es: 'Copias de seguridad 3-2-1 automatizadas y cifradas.',
      en: 'Automated, encrypted 3-2-1 backups.',
    },
    problem: {
      es: 'Una copia que nunca se ha restaurado no garantiza que se puedan recuperar los datos.',
      en: 'A backup that has never been restored is no guarantee that the data can be recovered.',
    },
    role: {
      es: 'Laboratorio propio: diseño de la estrategia y script en Bash.',
      en: 'Personal lab: backup strategy and Bash script.',
    },
    decisions: {
      es: [
        'Copias incrementales: los archivos sin cambios no vuelven a ocupar espacio.',
        'La copia externa va cifrada con AES-256 y lleva suma de verificación.',
        'Ejecución diaria con systemd y restauración comparada con el original.',
      ],
      en: [
        'Incremental snapshots: unchanged files take up no extra space.',
        'The off-site copy is encrypted with AES-256 and has a checksum.',
        'Daily run with systemd, and restores compared against the original.',
      ],
    },
    result: {
      es: 'En evolución. Lo siguiente: avisos cuando una copia falle y una copia externa en la nube.',
      en: 'In progress. Next: alerts when a backup fails and a cloud off-site copy.',
    },
    image: {
      file: 'backup-zero.svg',
      alt: {
        es: 'Esquema 3-2-1: datos en srv-01, snapshots en backup-01 y una copia cifrada fuera del sitio',
        en: '3-2-1 diagram: data on srv-01, snapshots on backup-01 and an encrypted off-site copy',
      },
    },
  },
  {
    title: 'SURICATA SHIELD',
    category: 'seguridad',
    live: false,
    stack: ['Suricata', 'Linux', 'jq'],
    description: {
      es: 'Detección de intrusiones en la red del laboratorio.',
      en: 'Intrusion detection on the lab network.',
    },
    problem: {
      es: 'Un firewall bloquea, pero no explica qué está intentando hacer quien ataca.',
      en: 'A firewall blocks traffic, but it does not explain what an attacker is trying to do.',
    },
    role: {
      es: 'Laboratorio propio: reglas de detección, ataques controlados y análisis.',
      en: 'Personal lab: detection rules, controlled attacks and analysis.',
    },
    decisions: {
      es: [
        'Reglas propias para escaneos, fuerza bruta SSH y accesos entre VLAN, además de las de la comunidad.',
        'Umbrales por origen y tiempo para reducir el ruido.',
        'La detección se separa del bloqueo, que se aplica en pfSense.',
      ],
      en: [
        'Custom rules for port scans, SSH brute force and cross-VLAN access, on top of the community rules.',
        'Per-source, time-based thresholds to reduce noise.',
        'Detection is kept separate from blocking, which happens in pfSense.',
      ],
    },
    result: {
      es: 'En evolución. Lo siguiente: bloqueo automático o centralizar las alertas en un SIEM.',
      en: 'In progress. Next: automatic blocking or centralising alerts in a SIEM.',
    },
    image: {
      file: 'suricata-shield.svg',
      alt: {
        es: 'Esquema: Suricata observa el tráfico entre user-01 y srv-01, registra las alertas y el bloqueo se aplica en pfSense',
        en: 'Diagram: Suricata watches traffic between user-01 and srv-01, logs alerts, and blocking happens in pfSense',
      },
    },
  },
  {
    title: 'WAZUH SIEM LAB',
    category: 'seguridad',
    live: false,
    stack: ['Wazuh', 'Sysmon', 'MITRE ATT&CK'],
    description: {
      es: 'SIEM con Wazuh 4.14 para reunir los registros de Linux, Windows y red.',
      en: 'Wazuh 4.14 SIEM that brings Linux, Windows and network logs together.',
    },
    problem: {
      es: 'Con los registros repartidos por cada máquina, un ataque pasa desapercibido o se descubre tarde.',
      en: 'When logs are scattered across machines, an attack goes unnoticed or is found too late.',
    },
    role: {
      es: 'Laboratorio propio: arquitectura, configuración de agentes, reglas y documentación.',
      en: 'Personal lab: architecture, agent configuration, rules and documentation.',
    },
    decisions: {
      es: [
        'Wazuh 4.14, la versión estable, en lugar de la 5.0, que estaba en pruebas al empezar.',
        'Todo el SIEM en una sola máquina virtual, para dejar recursos a los equipos vigilados.',
        'Bloqueo temporal, de 180 segundos, ante la fuerza bruta SSH.',
      ],
      en: [
        'Wazuh 4.14, the stable release, rather than 5.0, a release candidate when I started.',
        'The whole SIEM on a single virtual machine, leaving resources for the monitored hosts.',
        'A temporary, 180-second block in response to SSH brute force.',
      ],
    },
    result: {
      es: 'En evolución. Configuración, reglas y documentación publicadas. Lo siguiente: probar los cinco escenarios de detección y guardar sus evidencias.',
      en: 'In progress. Configuration, rules and documentation published. Next: test the five detection scenarios and record the evidence.',
    },
    image: {
      file: 'wazuh-siem-lab.svg',
      alt: {
        es: 'Esquema: ubuntu-agent, windows-agent y el firewall envían registros a Wazuh, que los muestra en el dashboard y bloquea la IP del atacante',
        en: 'Diagram: ubuntu-agent, windows-agent and the firewall send logs to Wazuh, which shows them in the dashboard and blocks the attacker’s IP',
      },
    },
    repo: 'https://github.com/davidzabalaasir-create/Wazuh---Proyect',
  },
]

export const content = {
  es: {
    meta: {
      title: 'David Zabala · Técnico de sistemas y redes en Bilbao',
      description:
        'Técnico de sistemas y redes y estudiante de ASIR en Bilbao. Soporte IT, redes y seguridad: proyectos, experiencia y CV. Incorporación inmediata.',
    },
    nav: {
      perfil: 'perfil',
      proyectos: 'proyectos',
      experiencia: 'experiencia',
      stack: 'habilidades',
      certificaciones: 'certificación',
      formacion: 'formación',
      documentos: 'CV',
      contacto: 'contacto',
    },
    ui: {
      home: 'Inicio portfolio de David',
      mainNav: 'Navegación principal',
      theme: 'Cambiar tema',
      language: 'Ver en inglés',
      languageShort: 'EN',
      skip: 'saltar al contenido',
      contact: 'contactar',
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú',
      scroll: 'desplázate para explorar',
      backTop: 'volver arriba ↑',
      copy: 'copiar',
      copied: '✓ copiado',
      download: 'descargar',
      filter: 'Filtrar proyectos',
      viewDocs: 'ver documentación',
      viewDemo: 'ver web',
      viewCode: 'código',
      copiedStatus: 'Correo copiado al portapapeles',
      avatarAlt: 'Ilustración de David con sudadera negra',
    },
    hero: {
      eyebrow: 'David Zabala · técnico de sistemas y redes',
      title: ['Diseño sistemas', 'que resisten.'],
      text:
        'Reparo equipos, configuro redes y monto servidores, y documento lo que hago para que otros puedan continuar. Estudio ASIR en Bilbao y busco mi próximo puesto en soporte IT, sistemas o redes.',
      projects: 'ver proyectos',
      cv: 'descargar CV',
      console: [
        ['busco', 'soporte IT · sistemas · redes'],
        ['disponibilidad', 'incorporación inmediata'],
        ['ubicación', 'Bilbao · movilidad en España y Portugal'],
        ['idiomas', 'español · inglés B1 · euskera B1'],
      ],
    },
    profile: {
      label: 'perfil',
      kicker: '/ sobre mí',
      title: ['Infraestructura con', 'intención.'],
      paragraphs: [
        'He reparado equipos de clientes en Worten y mantenido la red de un colegio. Sé diagnosticar una avería, explicarla sin tecnicismos y dejarla resuelta.',
        'En mis laboratorios practico lo siguiente: servidores Linux, redes segmentadas, copias de seguridad y detección de intrusiones. Siempre con la misma idea: que otra persona pueda mantenerlo sin adivinar.',
      ],
      stats: [
        { value: '05', label: 'laboratorios propios' },
        { value: '02', label: 'ciclos de FP en informática' },
        { value: '02', label: 'experiencias en IT' },
      ],
    },
    education: {
      label: 'formación',
      kicker: '/ recorrido',
      title: ['Aprendiendo', 'por capas.'],
      items: [
        { period: '2025 — actualidad', title: 'Administración de Sistemas Informáticos en Red', badge: 'ASIR' },
        { period: '2023 — 2025', title: 'Sistemas Microinformáticos y Redes · Centro de Estudios Mikeldi', badge: 'SMR' },
      ],
      extraTitle: 'formación complementaria',
      extra: [
        'Hoja de cálculo Excel — 60 h, curso autorizado por Lanbide (2026)',
        'Informática y ofimática: Windows, Word, Excel, PowerPoint e Internet — Centro de Estudio Inatec',
      ],
      languagesTitle: 'idiomas',
      languages: [
        { name: 'Español', level: 'nativo' },
        { name: 'Inglés', level: 'B1' },
        { name: 'Euskera', level: 'B1' },
      ],
    },
    certification: {
      label: 'certificación',
      kicker: '/ estado de certificación',
      title: ['CCNA,', 'en progreso.'],
      name: 'CCNA',
      fullName: 'Cisco Certified Network Associate',
      exam: 'Examen 200-301 · temario v2.0',
      status: 'en progreso',
      description:
        'Preparando la certificación de redes de Cisco: fundamentos de red, acceso a la red, conectividad IP, servicios IP, seguridad y automatización. Estudio con un plan propio de 22 semanas y laboratorios en Packet Tracer.',
      topics: ['Fundamentos de red', 'Switching y VLAN', 'Routing y OSPF', 'Servicios IP', 'Seguridad', 'Automatización'],
      resourcesTitle: 'recursos de estudio que he creado',
      resources: [
        {
          name: 'Protocolos de Red',
          description: 'Explorador interactivo de 71 lecciones: cómo viajan los paquetes de 67 protocolos, decodificados byte a byte, con quiz y capturas para Wireshark.',
          meta: 'React · TypeScript · Tailwind',
          demo: 'https://protocolos-de-red-eight.vercel.app',
          repo: 'https://github.com/davidzabalaasir-create/Protocolos-de-Red',
        },
        {
          name: 'Roadmap CCNA',
          description: 'Plan de estudio de 22 semanas por fases, con el peso de cada bloque del temario, laboratorios, simulacros y progreso guardado.',
          meta: 'HTML · CSS · JavaScript',
          demo: 'https://davidzabalaasir-create.github.io/roadmap-ccna/',
          repo: 'https://github.com/davidzabalaasir-create/roadmap-ccna',
        },
      ],
    },
    experience: {
      label: 'experiencia',
      kicker: '/ en producción',
      title: ['Del laboratorio', 'al mundo real.'],
      items: [
        {
          period: 'feb 2026 — may 2026',
          role: 'Técnico informático',
          company: 'Worten · Portugal',
          tasks: [
            'Diagnóstico, reparación y mantenimiento de equipos (hardware y software).',
            'Instalación y configuración de Windows 10/11 y restauraciones de fábrica.',
            'Actualización de BIOS/UEFI y sustitución de componentes: RAM, HDD/SSD y fuentes.',
            'Resolución de incidencias: virus, controladores, actualizaciones y recuperación de datos.',
          ],
        },
        {
          period: 'mar 2022 — may 2022',
          role: 'Técnico de redes de datos (FCT)',
          company: 'Colegio Gaztelueta',
          tasks: [
            'Configuración y mantenimiento de la red LAN del centro.',
            'Instalación de switches, puntos de acceso WiFi y cableado estructurado Cat5e/Cat6.',
            'Diagnóstico de incidencias de conectividad TCP/IP, direccionamiento IP y DNS.',
            'Soporte técnico a usuarios y configuración de equipos.',
          ],
        },
      ],
    },
    projectsSection: {
      label: 'proyectos',
      kicker: '/ casos prácticos',
      title: ['Construido para', 'resolver problemas.'],
      filters: { todos: 'todos', redes: 'redes', sistemas: 'sistemas', seguridad: 'seguridad' },
      live: 'operativo',
      wip: 'en evolución',
      screenshot: 'captura',
      diagram: 'esquema',
      problem: 'problema',
      details: 'mi papel y decisiones',
      role: 'mi papel',
      decisions: 'decisiones',
      result: 'resultado',
      next: 'estado',
    },
    stack: {
      label: 'habilidades',
      kicker: '/ competencias técnicas',
      title: ['Lo que sé', 'hacer.'],
      groups: [
        { title: 'sistemas', summary: 'Instalo, configuro y mantengo equipos y servidores.', items: ['Linux', 'Windows Server', 'Windows 10/11', 'Docker', 'Virtualización'] },
        { title: 'redes & seguridad', summary: 'Segmento, protejo y diagnostico redes.', items: ['TCP/IP', 'DNS / DHCP', 'pfSense', 'VLAN', 'Suricata', 'Cableado Cat6'] },
        { title: 'soporte & hardware', summary: 'Diagnostico averías y devuelvo el equipo funcionando.', items: ['Montaje y reparación', 'BIOS / UEFI', 'Helpdesk', 'Recuperación de datos'] },
        { title: 'automatización', summary: 'Automatizo tareas repetitivas con scripts.', items: ['Bash', 'Python', 'SQL', 'Git'] },
        { title: 'desarrollo web', summary: 'Creo pequeñas herramientas y guías web.', items: ['HTML', 'CSS', 'JavaScript'] },
      ],
    },
    documents: {
      label: 'documentos',
      kicker: '/ descargas',
      title: ['Todo en', 'un archivo.'],
      items: [
        {
          file: 'CV_David_Zabala_Maira.pdf',
          title: 'Currículum vitae',
          description: 'Formación, experiencia y competencias técnicas.',
          meta: 'PDF · 178 KB · español',
        },
        {
          file: 'CV_Europass_David_Zabala_Maira.pdf',
          title: 'CV Europass',
          description: 'Formato europeo estándar, con niveles de idioma del MCER.',
          meta: 'PDF · 88 KB · español',
        },
        {
          file: 'Carta_de_Motivacion_David_Zabala.pdf',
          title: 'Carta de motivación',
          description: 'Presentación personal e intereses profesionales.',
          meta: 'PDF · 18 KB · inglés',
        },
      ],
    },
    contact: {
      label: 'contacto',
      kicker: '/ abre una conexión',
      title: ['¿Buscas un técnico?', 'Aquí estoy.'],
      text: 'Cuéntame qué necesitas: un puesto, unas prácticas o un proyecto. Estoy disponible para empezar ya.',
      write: 'escríbeme',
      subject: 'Contacto desde tu portfolio',
      location: 'Bilbao · movilidad en España y Portugal',
    },
  },

  en: {
    meta: {
      title: 'David Zabala · Systems and network technician in Bilbao',
      description:
        'Systems and network technician and ASIR student in Bilbao, Spain. IT support, networks and security: projects, experience and CV. Available now.',
    },
    nav: {
      perfil: 'profile',
      proyectos: 'projects',
      experiencia: 'experience',
      stack: 'skills',
      certificaciones: 'certification',
      formacion: 'education',
      documentos: 'CV',
      contacto: 'contact',
    },
    ui: {
      home: 'David’s portfolio home',
      mainNav: 'Main navigation',
      theme: 'Toggle theme',
      language: 'Ver en español',
      languageShort: 'ES',
      skip: 'skip to content',
      contact: 'contact me',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      scroll: 'scroll to explore',
      backTop: 'back to top ↑',
      copy: 'copy',
      copied: '✓ copied',
      download: 'download',
      filter: 'Filter projects',
      viewDocs: 'view docs',
      viewDemo: 'live site',
      viewCode: 'code',
      copiedStatus: 'Email copied to clipboard',
      avatarAlt: 'Illustration of David in a black hoodie',
    },
    hero: {
      eyebrow: 'David Zabala · systems and network technician',
      title: ['I design systems', 'that endure.'],
      text:
        'I repair computers, configure networks and set up servers, and document my work so others can pick it up. I’m studying Network Systems Administration (ASIR) in Bilbao and looking for my next role in IT support, systems or networks.',
      projects: 'see projects',
      cv: 'download CV',
      console: [
        ['looking-for', 'IT support · systems · networks'],
        ['availability', 'can start immediately'],
        ['location', 'Bilbao · open to moving in Spain and Portugal'],
        ['languages', 'Spanish · English B1 · Basque B1'],
      ],
    },
    profile: {
      label: 'profile',
      kicker: '/ about me',
      title: ['Infrastructure with', 'intent.'],
      paragraphs: [
        'I have repaired customers’ computers at Worten and maintained a school network. I can diagnose a fault, explain it in plain language and get it fixed.',
        'In my labs I practise what comes next: Linux servers, segmented networks, backups and intrusion detection. Always with the same idea: someone else should be able to maintain it without guesswork.',
      ],
      stats: [
        { value: '05', label: 'personal labs' },
        { value: '02', label: 'IT vocational programmes' },
        { value: '02', label: 'IT work experiences' },
      ],
    },
    education: {
      label: 'education',
      kicker: '/ path',
      title: ['Learning', 'layer by layer.'],
      items: [
        { period: '2025 — present', title: 'Network Computer Systems Administration', badge: 'ASIR' },
        { period: '2023 — 2025', title: 'Microcomputer Systems and Networks · Mikeldi Study Center', badge: 'SMR' },
      ],
      extraTitle: 'additional training',
      extra: [
        'Excel spreadsheets — 60 h course accredited by Lanbide (2026)',
        'IT and office software: Windows, Word, Excel, PowerPoint and Internet — Inatec Study Center',
      ],
      languagesTitle: 'languages',
      languages: [
        { name: 'Spanish', level: 'native' },
        { name: 'English', level: 'B1' },
        { name: 'Basque', level: 'B1' },
      ],
    },
    certification: {
      label: 'certification',
      kicker: '/ certification status',
      title: ['CCNA,', 'in progress.'],
      name: 'CCNA',
      fullName: 'Cisco Certified Network Associate',
      exam: 'Exam 200-301 · v2.0 blueprint',
      status: 'in progress',
      description:
        'Preparing for Cisco’s networking certification: network fundamentals, network access, IP connectivity, IP services, security and automation. Studying with my own 22-week plan and Packet Tracer labs.',
      topics: ['Network fundamentals', 'Switching & VLANs', 'Routing & OSPF', 'IP services', 'Security', 'Automation'],
      resourcesTitle: 'study resources I built',
      resources: [
        {
          name: 'Network Protocols',
          description: 'Interactive explorer with 71 lessons: how packets of 67 protocols travel, decoded byte by byte, with quizzes and Wireshark captures.',
          meta: 'React · TypeScript · Tailwind',
          demo: 'https://protocolos-de-red-eight.vercel.app',
          repo: 'https://github.com/davidzabalaasir-create/Protocolos-de-Red',
        },
        {
          name: 'CCNA Roadmap',
          description: '22-week study plan by phases, with the weight of each exam domain, labs, practice exams and saved progress.',
          meta: 'HTML · CSS · JavaScript',
          demo: 'https://davidzabalaasir-create.github.io/roadmap-ccna/',
          repo: 'https://github.com/davidzabalaasir-create/roadmap-ccna',
        },
      ],
    },
    experience: {
      label: 'experience',
      kicker: '/ in production',
      title: ['From the lab', 'to the real world.'],
      items: [
        {
          period: 'feb 2026 — may 2026',
          role: 'IT Technician',
          company: 'Worten · Portugal',
          tasks: [
            'Diagnosis, repair and maintenance of computers (hardware and software).',
            'Windows 10/11 installation, configuration and factory restores.',
            'BIOS/UEFI updates and component replacement: RAM, HDD/SSD and power supplies.',
            'Troubleshooting: malware, drivers, updates and data recovery.',
          ],
        },
        {
          period: 'mar 2022 — may 2022',
          role: 'Data Network Technician (internship)',
          company: 'Colegio Gaztelueta',
          tasks: [
            'Configuration and maintenance of the school’s LAN.',
            'Installation of switches, WiFi access points and Cat5e/Cat6 structured cabling.',
            'Troubleshooting TCP/IP connectivity, IP addressing and DNS.',
            'User support and workstation setup.',
          ],
        },
      ],
    },
    projectsSection: {
      label: 'projects',
      kicker: '/ case studies',
      title: ['Built to', 'solve problems.'],
      filters: { todos: 'all', redes: 'networks', sistemas: 'systems', seguridad: 'security' },
      live: 'running',
      wip: 'in progress',
      screenshot: 'screenshot',
      diagram: 'diagram',
      problem: 'problem',
      details: 'my role and decisions',
      role: 'my role',
      decisions: 'decisions',
      result: 'result',
      next: 'status',
    },
    stack: {
      label: 'skills',
      kicker: '/ technical skills',
      title: ['What I', 'can do.'],
      groups: [
        { title: 'systems', summary: 'I install, configure and maintain computers and servers.', items: ['Linux', 'Windows Server', 'Windows 10/11', 'Docker', 'Virtualisation'] },
        { title: 'networks & security', summary: 'I segment, protect and troubleshoot networks.', items: ['TCP/IP', 'DNS / DHCP', 'pfSense', 'VLAN', 'Suricata', 'Cat6 cabling'] },
        { title: 'support & hardware', summary: 'I diagnose faults and get machines working again.', items: ['PC build & repair', 'BIOS / UEFI', 'Helpdesk', 'Data recovery'] },
        { title: 'automation', summary: 'I automate repetitive tasks with scripts.', items: ['Bash', 'Python', 'SQL', 'Git'] },
        { title: 'web development', summary: 'I build small web tools and guides.', items: ['HTML', 'CSS', 'JavaScript'] },
      ],
    },
    documents: {
      label: 'documents',
      kicker: '/ downloads',
      title: ['All in', 'one file.'],
      items: [
        {
          file: 'CV_David_Zabala_Maira.pdf',
          title: 'Résumé (CV)',
          description: 'Education, experience and technical skills.',
          meta: 'PDF · 178 KB · Spanish',
        },
        {
          file: 'CV_Europass_David_Zabala_Maira.pdf',
          title: 'Europass CV',
          description: 'Standard European format, with CEFR language levels.',
          meta: 'PDF · 88 KB · Spanish',
        },
        {
          file: 'Carta_de_Motivacion_David_Zabala.pdf',
          title: 'Cover letter',
          description: 'Personal introduction and career interests.',
          meta: 'PDF · 18 KB · English',
        },
      ],
    },
    contact: {
      label: 'contact',
      kicker: '/ open a connection',
      title: ['Looking for a technician?', "I'm here."],
      text: 'Tell me what you need: a job, an internship or a project. I’m available to start right away.',
      write: 'email me',
      subject: 'Contact from your portfolio',
      location: 'Bilbao · open to moving in Spain and Portugal',
    },
  },
} satisfies Record<Lang, unknown>

export type Content = (typeof content)['es']
