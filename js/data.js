/* ==========================================================================
   CONTENIDO DEL PORTFOLIO
   Este es el archivo que editas para cambiar lo que se ve en la web:
   configuración, habilidades, formación y proyectos.
   La lógica (animaciones, idioma, filtros...) está en js/main.js.

   Los textos que cambian con el idioma se escriben así:
       { es: 'Texto en español', en: 'Text in English' }
   Los que son iguales en los dos idiomas, como texto normal: 'Python'
   ========================================================================== */

window.PORTFOLIO = {

  /* ---------- Configuración ---------- */
  CONFIG: {
    // ID de tu formulario de Formspree: lo que va después de /f/ en la
    // dirección https://formspree.io/f/XXXXXXXX
    // Ejemplo: formspreeId: 'xpzgkdvw'
    // Si se deja vacío, el formulario abre el programa de correo del visitante.
    formspreeId: 'xzerdokb',

    contactEmail: 'fran.m.f2005@gmail.com',

    // Ruta del CV en PDF, p. ej. 'assets/cv.pdf'. Si se deja vacío, el botón
    // «Descargar CV» de la página de inicio no se muestra.
    cvUrl: 'assets/cv.pdf'
  },

  /* ---------- Habilidades (página de inicio) ---------- */
  SKILLS: [
    {
      group: { es: 'Programación', en: 'Programming' },
      items: [
        { name: 'Python', es: 'Mi lenguaje principal: aplicaciones, automatización, tratamiento de datos e inteligencia artificial.', en: 'My main language: applications, automation, data handling and artificial intelligence.' },
        { name: 'Java', es: 'Programación orientada a objetos, estructuras de datos y algoritmos, y aplicaciones organizadas en capas.', en: 'Object-oriented programming, data structures and algorithms, and layered applications.' },
        { name: 'C', es: 'Programación de sistemas: procesos, memoria y llamadas al sistema en Sistemas Operativos.', en: 'Systems programming: processes, memory and system calls in Operating Systems.' },
        { name: 'JavaScript', es: 'Interactividad en el navegador y lógica de servidor con Node.js.', en: 'Browser interactivity and server-side logic with Node.js.' },
        { name: 'HTML', es: 'Maquetación semántica y accesible.', en: 'Semantic, accessible markup.' },
        { name: 'CSS', es: 'Diseño responsive, temas y animaciones.', en: 'Responsive layout, theming and animations.' },
        { name: 'R', es: 'Análisis estadístico: gráficos, correlaciones y regresión.', en: 'Statistical analysis: charts, correlations and regression.' },
        { name: 'Prolog', es: 'Programación lógica y sistemas expertos basados en reglas.', en: 'Logic programming and rule-based expert systems.' }
      ]
    },
    {
      group: { es: 'Desarrollo web', en: 'Web development' },
      items: [
        { name: 'Node.js', es: 'JavaScript en el servidor para montar aplicaciones web y APIs.', en: 'Server-side JavaScript for building web applications and APIs.' },
        { name: 'Express.js', es: 'Rutas, middleware, sesiones y plantillas (Pug y EJS) sobre Node.js.', en: 'Routes, middleware, sessions and templates (Pug and EJS) on top of Node.js.' },
        { name: 'FastAPI', es: 'APIs en Python, usadas en el servidor del proyecto SABOREA.', en: 'Python APIs, used for the server of the SABOREA project.' },
        { name: 'Bootstrap', es: 'Maquetación rápida con componentes y rejilla responsive.', en: 'Fast layout with components and a responsive grid.' },
        { name: 'jQuery', es: 'Manipulación del DOM y validación de formularios en el navegador.', en: 'DOM manipulation and form validation in the browser.' }
      ]
    },
    {
      group: { es: 'Datos e inteligencia artificial', en: 'Data & artificial intelligence' },
      items: [
        { name: 'SQL', es: 'Consultas, joins y diseño de modelos relacionales a partir de diagramas entidad-relación.', en: 'Queries, joins and relational model design from entity-relationship diagrams.' },
        { name: 'MySQL', es: 'Creación y administración de bases de datos, índices y optimización de la carga y de las consultas.', en: 'Building and managing databases, indexes, and optimising data loading and queries.' },
        { name: 'SQLite', es: 'Base de datos ligera embebida en la propia aplicación.', en: 'Lightweight database embedded in the application itself.' },
        { name: 'MongoDB', es: 'Bases de datos documentales con Mongoose en Node.js.', en: 'Document databases with Mongoose on Node.js.' },
        { name: 'JSON · XML', es: 'Intercambio de datos y validación con JSON Schema y XSD; consultas con XQuery.', en: 'Data exchange and validation with JSON Schema and XSD; queries with XQuery.' },
        { name: 'scikit-learn', es: 'Entrenamiento y evaluación de modelos de aprendizaje automático, junto con pandas y NumPy.', en: 'Training and evaluating machine learning models, together with pandas and NumPy.' },
        { name: 'Power BI', es: 'Cuadros de mando e informes para el seguimiento de proyectos.', en: 'Dashboards and reports for project tracking.' }
      ]
    },
    {
      group: { es: 'Sistemas, redes y cloud', en: 'Systems, networks & cloud' },
      items: [
        { name: 'Linux', es: 'Administración de Ubuntu Server y AlmaLinux: usuarios, permisos, scripts de shell y almacenamiento con RAID, LVM y NFS.', en: 'Administering Ubuntu Server and AlmaLinux: users, permissions, shell scripts and storage with RAID, LVM and NFS.' },
        { name: { es: 'Servicios de red', en: 'Network services' }, es: 'Instalación y configuración de DNS (Bind), servidor web Apache y OpenSSH con autenticación por clave pública.', en: 'Installing and configuring DNS (Bind), the Apache web server and OpenSSH with public-key authentication.' },
        { name: 'AWS', es: 'EC2, VPC y S3 gestionados desde la consola, AWS CLI y scripts en Python con Boto3.', en: 'EC2, VPC and S3 managed from the console, the AWS CLI and Python scripts with Boto3.' },
        { name: 'Ansible', es: 'Automatización de la configuración de varias máquinas Linux con comandos ad hoc y playbooks.', en: 'Automating the configuration of several Linux machines with ad hoc commands and playbooks.' },
        { name: { es: 'Redes', en: 'Networking' }, es: 'Modelo TCP/IP, direccionamiento, enrutamiento y diagnóstico de conectividad.', en: 'TCP/IP model, addressing, routing and connectivity troubleshooting.' },
        { name: 'Cisco Packet Tracer', es: 'Diseño y simulación de topologías de red.', en: 'Designing and simulating network topologies.' },
        { name: { es: 'Máquinas virtuales', en: 'Virtual machines' }, es: 'Entornos de prueba con varias máquinas virtuales para servicios, redes y almacenamiento.', en: 'Test environments with several virtual machines for services, networking and storage.' }
      ]
    },
    {
      group: { es: 'Herramientas', en: 'Tools' },
      items: [
        { name: 'Git', es: 'Control de versiones: ramas y commits con sentido.', en: 'Version control: branches and meaningful commits.' },
        { name: 'GitHub', es: 'Repositorios, trabajo en equipo, entregas con GitHub Classroom y publicación con GitHub Pages.', en: 'Repositories, teamwork, GitHub Classroom assignments and publishing with GitHub Pages.' },
        { name: 'Pytest', es: 'Pruebas automáticas en Python para validar el código antes de entregarlo.', en: 'Automated Python tests to validate code before delivering it.' },
        { name: 'n8n', es: 'Automatización de flujos conectando servicios, APIs y modelos de IA.', en: 'Workflow automation connecting services, APIs and AI models.' },
        { name: 'Conda', es: 'Gestión de entornos y dependencias de Python.', en: 'Managing Python environments and dependencies.' },
        { name: 'PyCharm', es: 'Mi entorno habitual para desarrollar en Python.', en: 'My usual environment for Python development.' },
        { name: 'Microsoft Office', es: 'Documentación, hojas de cálculo y presentaciones.', en: 'Documentation, spreadsheets and presentations.' }
      ]
    }
  ],

  /* ---------- Formación (formacion.html) ----------
     De más reciente a más antigua. Campos de cada entrada:
       title, org, date, place (opcional), text, tags, links (opcional)
     Ejemplo de enlace a certificado:
       links: [{ label: { es: 'Ver certificado', en: 'View certificate' }, url: 'assets/certificados/nombre.pdf' }]
  */
  EDUCATION: [
    {
      title: { es: 'Grado en Ingeniería de Sistemas de Información', en: 'BSc in Information Systems Engineering' },
      org: 'Universidad CEU San Pablo',
      date: { es: '2023 — actualidad', en: '2023 — present' },
      place: { es: 'Madrid, España', en: 'Madrid, Spain' },
      text: {
        es: 'Actualmente en 4.º curso. Una formación que cubre el ciclo completo de un sistema: cómo se programa, dónde se guardan sus datos, sobre qué máquinas y redes funciona y cómo se gestiona el proyecto que lo construye.',
        en: 'Currently in 4th year. A degree covering the full life cycle of a system: how it is programmed, where its data lives, which machines and networks it runs on and how the project that builds it is managed.'
      },
      tags: [
        { es: 'Programación', en: 'Programming' },
        { es: 'Sistemas Web', en: 'Web Systems' },
        { es: 'Inteligencia Artificial', en: 'Artificial Intelligence' },
        { es: 'Bases de Datos', en: 'Databases' },
        { es: 'Redes de Ordenadores', en: 'Computer Networks' },
        { es: 'Máquinas Virtuales', en: 'Virtual Machines' },
        { es: 'Ingeniería del Software', en: 'Software Engineering' },
        { es: 'Análisis y Gestión Financiera', en: 'Financial Analysis & Management' }
      ],
      links: []
    },
    {
      title: { es: 'Ingeniería de datos con Airflow y asistentes inteligentes', en: 'Data engineering with Airflow and intelligent assistants' },
      org: 'Next Digital',
      date: { es: 'Marzo — mayo 2026', en: 'March — May 2026' },
      place: { es: '16 horas · presencial', en: '16 hours · on site' },
      text: {
        es: 'Dos talleres presenciales en el aula CEU-Next Digital. En el primero trabajé los fundamentos de la ingeniería de datos y la orquestación de procesos batch con Apache Airflow. En el segundo, cómo se construye un asistente inteligente para un entorno real: RAG, embeddings, bases de datos vectoriales y arquitectura de agentes. Me permitió ver cómo se integran datos, automatización e IA en un entorno profesional.',
        en: 'Two on-site workshops in the CEU-Next Digital classroom. The first covered the fundamentals of data engineering and batch orchestration with Apache Airflow. The second, how an intelligent assistant is built for a real environment: RAG, embeddings, vector databases and agent architecture. It showed me how data, automation and AI come together in a professional setting.'
      },
      tags: ['Apache Airflow', { es: 'Ingeniería de datos', en: 'Data engineering' }, { es: 'IA generativa', en: 'Generative AI' }, 'RAG', { es: 'Agentes inteligentes', en: 'Intelligent agents' }],
      links: [
        { label: { es: 'Certificado Airflow', en: 'Airflow certificate' }, url: 'assets/certificados/next-digital-1.pdf' },
        { label: { es: 'Certificado asistentes', en: 'Assistants certificate' }, url: 'assets/certificados/next-digital-2.pdf' }
      ]
    },
    {
      title: { es: 'Capture The Flag (CTF) · Ciberseguridad', en: 'Capture The Flag (CTF) · Cybersecurity' },
      org: 'Sherpa Tribe · INCIBE Emprende',
      date: { es: 'Marzo 2026', en: 'March 2026' },
      place: { es: '2 jornadas · presencial', en: '2 days · on site' },
      text: {
        es: 'Dos días resolviendo retos prácticos de ciberseguridad en un CTF organizado en colaboración con la Universidad CEU San Pablo. Exigió investigar, razonar con lógica bajo presión y repartir el trabajo en equipo para llegar a las soluciones, y permitió conocer de primera mano a profesionales del sector.',
        en: 'Two days solving hands-on cybersecurity challenges in a CTF run in collaboration with CEU San Pablo University. It required research, logical reasoning under pressure and splitting the work as a team to reach the solutions, and offered first-hand contact with professionals in the field.'
      },
      tags: [{ es: 'Ciberseguridad', en: 'Cybersecurity' }, { es: 'Resolución de retos', en: 'Problem solving' }, { es: 'Análisis técnico', en: 'Technical analysis' }, { es: 'Trabajo en equipo', en: 'Teamwork' }],
      links: [{ label: { es: 'Ver certificado', en: 'View certificate' }, url: 'assets/certificados/capture-the-flag-incibe.pdf' }]
    },
    {
      title: { es: 'Voluntario en AgentCamp Madrid 2026', en: 'Volunteer at AgentCamp Madrid 2026' },
      org: 'Global AI Community',
      date: { es: 'Febrero 2026', en: 'February 2026' },
      place: { es: 'Madrid, España', en: 'Madrid, Spain' },
      text: {
        es: 'Formé parte del equipo de voluntarios de AgentCamp Madrid 2026, un evento dedicado a la inteligencia artificial y los agentes inteligentes celebrado en la Universidad CEU San Pablo. Colaboré en tareas de apoyo y coordinación durante la jornada para que todo saliera según lo previsto. La experiencia me permitió conocer a profesionales y estudiantes del sector, tener una visión cercana de la evolución de la IA generativa y reforzar mis habilidades de comunicación y trabajo en equipo.',
        en: 'I was part of the volunteer team at AgentCamp Madrid 2026, an event focused on artificial intelligence and intelligent agents held at CEU San Pablo University. I helped with support and coordination tasks throughout the day so everything ran as planned. It gave me the chance to meet professionals and students in the field, gain a close view of how generative AI is evolving and strengthen my communication and teamwork skills.'
      },
      tags: [
        { es: 'Voluntariado', en: 'Volunteering' },
        { es: 'Organización de eventos', en: 'Event organisation' },
        { es: 'IA generativa', en: 'Generative AI' },
        { es: 'Comunicación', en: 'Communication' },
        { es: 'Trabajo en equipo', en: 'Teamwork' }
      ],
      links: [{ label: { es: 'Ver certificado', en: 'View certificate' }, url: 'assets/certificados/agentcamp-madrid-2026.pdf' }]
    },
    {
      title: { es: 'Desarrollo de aplicaciones en tarjetas inteligentes', en: 'Application development for smart cards' },
      org: 'Grupo Diusframi · Universidad CEU San Pablo',
      date: { es: 'Octubre — diciembre 2025', en: 'October — December 2025' },
      place: { es: '12 horas · 1 ECTS', en: '12 hours · 1 ECTS' },
      text: {
        es: 'Curso sobre cómo funcionan por dentro las tarjetas inteligentes: de transporte, bancarias y documentos de identidad electrónicos, y sus variantes en pulseras o llaveros. Vimos qué tecnologías usan, en qué se diferencian y cómo han evolucionado sus mecanismos de seguridad, con prácticas de configuración de medidas de protección y programación básica de tarjetas.',
        en: 'A course on how smart cards work on the inside: transport and bank cards, electronic identity documents and their wristband or key-fob variants. We covered the technologies they use, how they differ and how their security mechanisms have evolved, with practical sessions configuring protection measures and basic card programming.'
      },
      tags: [{ es: 'Seguridad', en: 'Security' }, { es: 'Cifrado', en: 'Encryption' }, { es: 'Tarjetas inteligentes', en: 'Smart cards' }],
      links: [{ label: { es: 'Ver diploma', en: 'View diploma' }, url: 'assets/certificados/diusframi-tarjetas-inteligentes.pdf' }]
    },
    {
      title: { es: 'Iniciación a los flujos de trabajo con Inteligencia Artificial', en: 'Introduction to AI workflows' },
      org: 'BIG school · InfoJobs',
      date: { es: 'Noviembre 2025', en: 'November 2025' },
      place: { es: '6 horas', en: '6 hours' },
      text: {
        es: 'Jornadas formativas «IA Workflow» sobre cómo incorporar la inteligencia artificial al trabajo diario: encadenar herramientas y modelos en flujos que automatizan tareas repetitivas.',
        en: '"IA Workflow" training sessions on bringing artificial intelligence into day-to-day work: chaining tools and models into workflows that automate repetitive tasks.'
      },
      tags: [{ es: 'Inteligencia artificial', en: 'Artificial intelligence' }, { es: 'Automatización', en: 'Automation' }, { es: 'Flujos de trabajo', en: 'Workflows' }],
      links: [{ label: { es: 'Ver certificado', en: 'View certificate' }, url: 'assets/certificados/big-school-ia-workflow.pdf' }]
    },
    {
      title: { es: 'Mejora tu empleabilidad desarrollando tu capacidad para (intra)emprender', en: 'Improve your employability by developing your (intra)preneurship' },
      org: 'BeForGet School',
      date: { es: 'Mayo 2025', en: 'May 2025' },
      text: {
        es: 'Taller para aprender a reconocer y comunicar lo que aporto como profesional. Trabajamos cómo generar y validar ideas de negocio y cómo definir una propuesta de valor clara.',
        en: 'A workshop on recognising and communicating what I bring as a professional. We worked on generating and validating business ideas and defining a clear value proposition.'
      },
      tags: [{ es: 'Emprendimiento', en: 'Entrepreneurship' }, { es: 'Empleabilidad', en: 'Employability' }, { es: 'Intraemprendimiento', en: 'Intrapreneurship' }],
      links: [{ label: { es: 'Ver certificado', en: 'View certificate' }, url: 'assets/certificados/beforget-empleabilidad.pdf' }]
    },
    {
      title: 'Introduction to IoT',
      org: 'Cisco Networking Academy',
      date: { es: 'Diciembre 2023', en: 'December 2023' },
      text: {
        es: 'Fundamentos del Internet de las Cosas y su papel en la transformación digital: cómo se conectan los dispositivos, qué aportan la analítica de datos y la inteligencia artificial, y por qué la seguridad de la red es parte del diseño desde el principio.',
        en: 'Fundamentals of the Internet of Things and its role in digital transformation: how devices connect, what data analytics and artificial intelligence add, and why network security is part of the design from the start.'
      },
      tags: [{ es: 'Internet de las cosas (IoT)', en: 'Internet of Things (IoT)' }, { es: 'Transformación digital', en: 'Digital transformation' }, { es: 'Redes', en: 'Networking' }],
      links: [{ label: { es: 'Ver certificado', en: 'View certificate' }, url: 'assets/certificados/cisco-introduction-to-iot.pdf' }]
    },
    {
      title: { es: 'Bachillerato Tecnológico', en: 'Technology Baccalaureate' },
      org: 'Colegio Amor de Dios',
      date: '2021 — 2023',
      place: { es: 'Madrid, España', en: 'Madrid, Spain' },
      text: {
        es: 'Bachillerato de la rama científico-tecnológica, donde adquirí una base sólida en matemáticas y física y el interés por resolver problemas de forma lógica que me llevó a estudiar una ingeniería.',
        en: 'Science and technology track, where I built a solid foundation in maths and physics and the interest in solving problems logically that led me to study engineering.'
      },
      tags: [{ es: 'Matemáticas', en: 'Mathematics' }, { es: 'Física', en: 'Physics' }, { es: 'Tecnología', en: 'Technology' }, { es: 'Inglés', en: 'English' }],
      links: []
    }
  ],

  /* ---------- Proyectos (proyectos.html) ----------
     Campos de cada proyecto:
       title    Nombre del proyecto
       tagline  Qué es, en pocas palabras
       status   'done' (completado) o 'wip' (en curso)
       type     'academic' (académico) o 'personal'
       text     Descripción
       tags     Tecnologías: sirven también como filtro
       url      Enlace al repo o a la demo ('' si no hay)
       image    Opcional: captura del proyecto, p. ej. 'assets/proyectos/nombre.png'
  */
  PROJECTS: [
    {
      title: 'ISO',
      tagline: { es: 'El uno contra uno de la NBA · en desarrollo', en: 'The NBA one-on-one · in development' },
      status: 'wip',
      type: 'personal',
      text: {
        es: 'Una web para comparar a dos jugadores de la NBA cara a cara con datos reales de la temporada 2025-26: medias, percentiles, gráfico de radar, evolución partido a partido y mapas de tiro dibujados en SVG, con una crónica que resume el duelo. Los datos los descargan y validan scripts en Python y se guardan como JSON, así que la web es totalmente estática: React con TypeScript, con despliegue en GitHub Pages mediante GitHub Actions. Tiene tests de los datos y de la interfaz, modo claro y oscuro y revisión de accesibilidad.',
        en: 'A website to compare two NBA players head to head with real data from the 2025-26 season: averages, percentiles, a radar chart, game-by-game trends and SVG shot charts, plus a write-up that sums up the matchup. Python scripts download and validate the data and store it as JSON, so the site is fully static: React with TypeScript, set up to deploy to GitHub Pages with GitHub Actions. It has tests for the data and the interface, light and dark modes and an accessibility review. (Site in Spanish.)'
      },
      tags: ['React', 'TypeScript', 'Vite', 'Python', 'SVG', 'Vitest', 'Pytest', 'GitHub Actions'],
      // Pendiente de publicar. Cuando esté en GitHub Pages, pon aquí su dirección
      // (el nombre del repositorio aún es provisional).
      url: ''
    },
    {
      title: 'SABOREA',
      tagline: { es: 'Recetario online con comunidad', en: 'Online recipe book with a community' },
      status: 'done',
      type: 'academic',
      text: {
        es: 'Aplicación web de recetas desarrollada en un equipo de seis personas para Ingeniería del Software. Los usuarios pueden registrarse, explorar y filtrar recetas, y compartir, comentar e interactuar con las de otros en una sección de comunidad. El servidor está hecho en Python con FastAPI y guarda los datos en JSON; la interfaz, en HTML, CSS y JavaScript. Trabajamos con requisitos, planificación y pruebas automáticas, como en un proyecto real.',
        en: 'A recipe web application built by a team of six for Software Engineering. Users can sign up, browse and filter recipes, and share, comment on and interact with other people\'s in a community section. The server is written in Python with FastAPI and stores data as JSON; the interface uses HTML, CSS and JavaScript. We worked with requirements, planning and automated tests, as in a real project.'
      },
      tags: ['Python', 'FastAPI', 'HTML', 'CSS', 'JavaScript', 'JSON', 'Pytest', 'Conda'],
      url: 'https://github.com/victorinho09/Proyecto_Ingenieria_Software'
    },
    {
      title: 'Sistemas Web I',
      tagline: { es: 'Prácticas de desarrollo web', en: 'Web development exercises' },
      status: 'wip',
      type: 'academic',
      text: {
        es: 'Repositorio con las prácticas de la asignatura Sistemas Web I, ordenadas de forma progresiva y documentadas cada una con su propio README: maquetación semántica en HTML, un generador de contraseñas en JavaScript, un formulario interactivo con jQuery, una página responsive con Bootstrap y varios servidores en Node.js, entre ellos uno de scraping periódico y una aplicación con login hecha con Express.',
        en: 'A repository with the exercises for the Web Systems I course, arranged progressively and each documented in its own README: semantic HTML markup, a JavaScript password generator, an interactive jQuery form, a responsive Bootstrap page and several Node.js servers, including a periodic scraper and an Express application with login.'
      },
      tags: ['JavaScript', 'HTML', 'CSS', 'Node.js', 'Express', 'jQuery', 'Bootstrap', 'JSON'],
      url: 'https://github.com/Javiermartinez13/Sistemas_WebI'
    },
    {
      title: 'Paddock-DB',
      tagline: { es: 'Base de datos de Fórmula 1 · Bases de Datos I', en: 'Formula 1 database · Databases I' },
      status: 'done',
      type: 'academic',
      text: {
        es: 'Diseño e implementación en SQLite de una base de datos relacional para el Campeonato Mundial de Fórmula 1, desarrollada en pareja: pilotos, escuderías, circuitos, carreras, temporadas y resultados. Partimos de los requisitos para llegar al modelo lógico y al esquema físico de ocho tablas con claves foráneas y restricciones de unicidad, y lo probamos con datos de ejemplo y consultas con joins, agregación, subconsultas y vistas.',
        en: 'Design and implementation in SQLite of a relational database for the Formula 1 World Championship, built in a pair: drivers, teams, circuits, races, seasons and results. We went from the requirements to the logical model and an eight-table physical schema with foreign keys and uniqueness constraints, and tested it with sample data and queries using joins, aggregation, subqueries and views.'
      },
      tags: ['SQL', 'SQLite', 'Modelo E-R'],
      url: 'https://github.com/Javiermartinez13/Paddock-DB'
    },
    {
      title: { es: 'Gestor de escuderías de F1', en: 'F1 team manager' },
      tagline: { es: 'Proyecto de Programación I', en: 'Programming I project' },
      status: 'done',
      type: 'academic',
      text: {
        es: 'Aplicación de consola en Java para crear, consultar y eliminar escuderías de Fórmula 1 con sus pilotos, coches, motores y neumáticos. Fue mi primer proyecto del grado y se centra en la programación orientada a objetos: clases de dominio separadas de la interfaz, un menú interactivo y guardado de los datos en fichero para no perderlos al cerrar. Incluye un Makefile para compilar, generar el JAR y la documentación Javadoc, y diagramas UML.',
        en: 'A Java console application to create, view and delete Formula 1 teams with their drivers, cars, engines and tyres. It was my first project of the degree and focuses on object-oriented programming: domain classes separated from the interface, an interactive menu and saving data to a file so nothing is lost on exit. It includes a Makefile to compile, build the JAR and generate the Javadoc documentation, plus UML diagrams.'
      },
      tags: ['Java', 'POO', 'Makefile', 'Javadoc', 'UML'],
      url: 'https://github.com/Javiermartinez13/Gestor-Escuderias-f1'
    },
    {
      title: { es: 'F1 para novatos', en: 'F1 for beginners' },
      tagline: { es: 'Guía interactiva de Fórmula 1 · en desarrollo', en: 'Interactive Formula 1 guide · in development' },
      status: 'wip',
      type: 'personal',
      text: {
        es: 'Una web para entender la Fórmula 1 sin haber visto nunca una carrera: el fin de semana, los neumáticos, las banderas y los puntos. Se aprende jugando: un test de reflejos con el semáforo de salida, un simulador de estrategia que calcula el tiempo de carrera según cuándo paras y con qué neumático, y un quiz final. Hecha con HTML, CSS y JavaScript, sin librerías.',
        en: 'A website to understand Formula 1 without ever having watched a race: the weekend, tyres, flags and points. You learn by playing: a reaction test with the start lights, a strategy simulator that works out the race time depending on when you pit and on which tyre, and a final quiz. Built with HTML, CSS and JavaScript, no libraries. (Site in Spanish.)'
      },
      tags: ['HTML', 'CSS', 'JavaScript'],
      // Pendiente de publicar. Cuando esté en GitHub Pages, pon aquí su dirección,
      // por ejemplo: 'https://javiermartinez13.github.io/f1-para-novatos/'
      url: ''
    }
  ]
};
