/* ==========================================================================
   Portfolio · Francisco Javier Martínez Fernández · LÓGICA
   El contenido (habilidades, formación, proyectos y
   configuración) está en js/data.js. Este archivo lo comparten todas las
   páginas: cada bloque solo se activa si la página tiene sus elementos.

   Índice:
     1. Textos (ES / EN)
     2. Utilidades
     3. Idioma
     4. Tema claro / oscuro
     5. Navegación, barra de progreso y animaciones de scroll
     6. Texto que se escribe solo (inicio)
     7. Fondo de telemetría (inicio)
     8. Habilidades (inicio)
     9. Formación
    10. Proyectos
    11. Formulario de contacto (Formspree)
    12. Arranque
   ========================================================================== */

(function () {
  'use strict';

  const DATA = window.PORTFOLIO || {};
  const CONFIG = DATA.CONFIG || {};

  /* ------------------------------------------------------------------------
     1. TEXTOS
     El español de los textos fijos está escrito en los .html. Aquí va su
     traducción al inglés (misma clave que el atributo data-i18n) y, en UI,
     los textos que genera JavaScript en los dos idiomas.
     ------------------------------------------------------------------------ */
  const EN = {
    'skip': 'Skip to content',
    'menu': 'Open menu',
    'theme': 'Toggle light and dark mode',
    'nav.home': 'Home',
    'nav.education': 'Education',
    'nav.projects': 'Projects',
    'nav.contact': 'Contact',
    'hero.lead': 'Fourth-year Information Systems Engineering student. I\'m interested in understanding how a system works end to end — from the code to the network — and building reliable, well-documented solutions.',
    'hero.cta.projects': 'View projects',
    'hero.cta.cv': 'Download CV',
    'hero.stat.year.k': 'Year',
    'hero.stat.year.v': '4th · BSc',
    'hero.stat.base.k': 'Base',
    'hero.stat.status.k': 'Status',
    'hero.stat.status.v': 'Open to internships',
    'about.title': 'About me',
    'about.p1': 'I\'m Javier, a fourth-year Information Systems Engineering student at CEU San Pablo University (Madrid). My degree has given me a complete view of how a system is built and maintained: programming, databases, networks, operating systems and infrastructure, together with IT project management.',
    'about.p2': 'I have built applications in Python, Java, C and JavaScript, designed and queried relational databases and administered Linux servers: services such as DNS, Apache and SSH, resources on AWS and automation with Ansible. I have also complemented my studies with courses on data engineering, AI-based assistants and cybersecurity.',
    'about.p3': 'Much of my work has been done in teams, on projects run with requirements, planning and testing, as in a professional environment. I consider myself committed, responsible and adaptable, and I make sure that what I deliver is well built and well documented.',
    'about.sheet': 'Quick facts',
    'about.k.degree': 'Degree',
    'about.v.degree': 'Information Systems Eng.',
    'about.k.uni': 'University',
    'about.k.grad': 'Class of',
    'about.k.where': 'Location',
    'about.v.where': 'Madrid, Spain',
    'about.k.langs': 'Languages',
    'about.v.langs': 'Spanish (native) · English (intermediate)',
    'about.k.focus': 'Interests',
    'about.v.focus': 'Development · AI · Systems',
    'skills.title': 'Technical skills',
    'skills.sub': 'Pick a technology to see what I use it for.',
    'explore.title': 'Keep exploring',
    'explore.edu': 'Degree, courses, certifications and activities.',
    'explore.projects': 'Academic and personal work, with the technologies behind it.',
    'explore.contact': 'Internships, projects or any enquiry.',
    'edu.title': 'Education',
    'edu.sub': 'Academic background, courses, certifications and activities, from most recent to oldest.',
    'projects.title': 'Projects',
    'projects.sub': 'Academic and personal work. Filter by type or click a technology.',
    'projects.filter.type': 'Filter by type',
    'projects.filter.tech': 'Filter by technology',
    'contact.title': 'Contact',
    'contact.sub': 'Have an internship opening, a project or an enquiry? Write to me and I\'ll get back to you as soon as possible.',
    'contact.name': 'Name',
    'contact.email': 'Email',
    'contact.message': 'Message',
    'contact.send': 'Send message',
    'contact.where.k': 'Location',
    'contact.where.v': 'Madrid, Spain'
  };

  const UI = {
    es: {
      typed: ['4.º curso · Ingeniería de Sistemas de Información', 'Universidad CEU San Pablo · Madrid', 'Python · Java · C · SQL · Linux · Redes', 'Disponible para prácticas'],
      langLabel: 'Switch to English',
      all: 'Todos',
      done: 'Completado',
      wip: 'En curso',
      academic: 'Académico',
      personal: 'Personal',
      example: 'Ejemplo',
      viewProject: 'Ver proyecto',
      count: (n) => n + (n === 1 ? ' proyecto' : ' proyectos'),
      noResults: 'Ningún proyecto con ese filtro.',
      sending: 'Enviando…',
      sent: 'Mensaje enviado. Te responderé lo antes posible.',
      sendError: 'No se ha podido enviar. Inténtalo de nuevo o escríbeme directamente por email.',
      invalid: 'Revisa los campos: faltan datos o el email no es válido.',
      mailto: 'Se ha abierto tu programa de correo para enviar el mensaje.',
      mailSubject: 'Contacto desde el portfolio'
    },
    en: {
      typed: ['4th year · Information Systems Engineering', 'CEU San Pablo University · Madrid', 'Python · Java · C · SQL · Linux · Networking', 'Open to internships'],
      langLabel: 'Cambiar a español',
      all: 'All',
      done: 'Completed',
      wip: 'In progress',
      academic: 'Academic',
      personal: 'Personal',
      example: 'Sample',
      viewProject: 'View project',
      count: (n) => n + (n === 1 ? ' project' : ' projects'),
      noResults: 'No projects match that filter.',
      sending: 'Sending…',
      sent: 'Message sent. I\'ll get back to you as soon as possible.',
      sendError: 'It could not be sent. Try again or email me directly.',
      invalid: 'Check the fields: something is missing or the email is not valid.',
      mailto: 'Your email app has been opened to send the message.',
      mailSubject: 'Contact from the portfolio'
    }
  };

  /* ------------------------------------------------------------------------
     2. UTILIDADES
     ------------------------------------------------------------------------ */
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // localStorage puede fallar (modo privado, cookies bloqueadas): nunca debe romper la web.
  const store = {
    get(key) { try { return localStorage.getItem(key); } catch (e) { return null; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch (e) { /* sin almacenamiento */ } }
  };

  // Crea un elemento con clase y texto (textContent: seguro frente a HTML ajeno).
  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  let lang = 'es';
  const t = (key) => UI[lang][key];
  // Devuelve el texto en el idioma actual: admite 'texto' o { es: '', en: '' }
  const L = (value) => (value && typeof value === 'object' ? value[lang] : value);

  /* ------------------------------------------------------------------------
     3. IDIOMA
     ------------------------------------------------------------------------ */
  const ES = {};            // se rellena leyendo el HTML original
  const langListeners = []; // funciones a ejecutar cuando cambia el idioma

  function captureSpanish() {
    $$('[data-i18n]').forEach((node) => { ES[node.dataset.i18n] = node.innerHTML; });
    $$('[data-i18n-aria]').forEach((node) => {
      if (!(node.dataset.i18nAria in ES)) ES[node.dataset.i18nAria] = node.getAttribute('aria-label');
    });
  }

  function setLang(next) {
    lang = next === 'en' ? 'en' : 'es';
    const dict = lang === 'en' ? EN : ES;
    document.documentElement.lang = lang;

    $$('[data-i18n]').forEach((node) => {
      const value = dict[node.dataset.i18n];
      if (value != null) node.innerHTML = value;
    });
    $$('[data-i18n-aria]').forEach((node) => {
      const value = dict[node.dataset.i18nAria];
      if (value != null) node.setAttribute('aria-label', value);
    });

    const btn = $('#langToggle');
    btn.textContent = lang === 'es' ? 'EN' : 'ES';
    btn.setAttribute('aria-label', t('langLabel'));

    store.set('lang', lang);
    langListeners.forEach((fn) => fn());
  }

  function initLang() {
    captureSpanish();
    $('#langToggle').addEventListener('click', () => setLang(lang === 'es' ? 'en' : 'es'));
    if (store.get('lang') === 'en') setLang('en');
  }

  /* ------------------------------------------------------------------------
     4. TEMA CLARO / OSCURO
     El tema guardado se aplica en un script del <head> para evitar parpadeos;
     aquí solo se gestiona el botón.
     ------------------------------------------------------------------------ */
  const themeListeners = [];

  function initTheme() {
    const root = document.documentElement;
    const meta = $('meta[name="theme-color"]');
    const sync = () => meta && meta.setAttribute('content', root.dataset.theme === 'light' ? '#F5F6F8' : '#0B0D10');
    sync();

    $('#themeToggle').addEventListener('click', () => {
      root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
      store.set('theme', root.dataset.theme);
      sync();
      themeListeners.forEach((fn) => fn());
    });
  }

  /* ------------------------------------------------------------------------
     5. NAVEGACIÓN, PROGRESO Y SCROLL
     ------------------------------------------------------------------------ */
  function initNav() {
    const nav = $('#nav');
    const toggle = $('#navToggle');
    const header = $('#header');
    const bar = $('#progressBar');

    const close = () => { nav.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false'); };
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });

    // Barra de progreso y borde de la cabecera (agrupado en un frame por scroll)
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(window.scrollY / max, 1) : 0) + ')';
        header.classList.toggle('is-scrolled', window.scrollY > 8);
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Aparición suave de los elementos .reveal al entrar en pantalla
  let revealObserver = null;
  function reveal(nodes) {
    if (!revealObserver) {
      revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        });
      }, { threshold: 0.1 });
    }
    nodes.forEach((node) => revealObserver.observe(node));
  }

  /* ------------------------------------------------------------------------
     6. TEXTO QUE SE ESCRIBE SOLO
     ------------------------------------------------------------------------ */
  function initTyped() {
    const target = $('#typed');
    if (!target) return;
    let timer = null;
    let phrase = 0;

    function run() {
      clearTimeout(timer);
      const phrases = t('typed');

      // Sin animaciones: se muestra la primera frase fija.
      if (reducedMotion.matches) { target.textContent = phrases[0]; return; }

      let i = 0;
      let deleting = false;
      const tick = () => {
        const text = phrases[phrase % phrases.length];
        i += deleting ? -1 : 1;
        target.textContent = text.slice(0, i);

        let delay = deleting ? 22 : 48;
        if (!deleting && i === text.length) { deleting = true; delay = 2200; }
        else if (deleting && i === 0) { deleting = false; phrase++; delay = 350; }
        timer = setTimeout(tick, delay);
      };
      tick();
    }

    langListeners.push(run);
    reducedMotion.addEventListener('change', run);
    run();
  }

  /* ------------------------------------------------------------------------
     7. FONDO DE TELEMETRÍA
     Tres trazas (como velocidad, acelerador y freno en una gráfica de datos)
     que avanzan despacio. Al mover el ratón aparece un cursor vertical con
     el punto de lectura de cada traza. Se pausa cuando el hero no se ve.
     ------------------------------------------------------------------------ */
  function initTelemetry() {
    const canvas = $('#telemetry');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const hero = canvas.parentElement;
    let w = 0, h = 0, colors = {};
    let visible = true, frame = null;
    let pointerX = null;
    let time = 0, last = 0;

    // y = posición vertical (0-1), amp = altura, speed = velocidad, phase = desfase
    const traces = [
      { key: 'accent', y: 0.72, amp: 0.09, speed: 0.10, phase: 0.0, width: 1.6 },
      { key: 'data',   y: 0.82, amp: 0.06, speed: 0.14, phase: 2.1, width: 1.2 },
      { key: 'muted',  y: 0.90, amp: 0.04, speed: 0.07, phase: 4.3, width: 1.0 }
    ];

    function readColors() {
      const css = getComputedStyle(document.documentElement);
      colors = {
        accent: css.getPropertyValue('--accent').trim(),
        data: css.getPropertyValue('--data').trim(),
        muted: css.getPropertyValue('--muted').trim(),
        line: css.getPropertyValue('--line').trim()
      };
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = hero.clientWidth;
      h = hero.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    }

    // Forma de la señal: suma de ondas recortada, para que tenga "mesetas"
    // y caídas como una traza real de acelerador/freno.
    function signal(a) {
      const v = Math.sin(a) + 0.5 * Math.sin(2.3 * a + 1) + 0.25 * Math.sin(5.1 * a);
      return Math.max(-1, Math.min(1, v * 0.85));
    }
    const traceY = (tr, x) => h * tr.y - h * tr.amp * signal(x * 0.006 + time * tr.speed * 6 + tr.phase);

    function draw() {
      ctx.clearRect(0, 0, w, h);

      // Rejilla vertical tenue que se desplaza
      ctx.strokeStyle = colors.line;
      ctx.lineWidth = 1;
      ctx.globalAlpha = 0.35;
      const gap = 80;
      const offset = (time * 14) % gap;
      ctx.beginPath();
      for (let x = -offset; x < w; x += gap) { ctx.moveTo(x, h * 0.45); ctx.lineTo(x, h); }
      ctx.stroke();

      // Trazas
      traces.forEach((tr) => {
        ctx.strokeStyle = colors[tr.key];
        ctx.lineWidth = tr.width;
        ctx.globalAlpha = tr.key === 'muted' ? 0.35 : 0.6;
        ctx.beginPath();
        for (let x = 0; x <= w + 6; x += 6) {
          const y = traceY(tr, x);
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
      });

      // Cursor de lectura bajo el ratón
      if (pointerX != null) {
        ctx.globalAlpha = 0.5;
        ctx.strokeStyle = colors.muted;
        ctx.setLineDash([4, 6]);
        ctx.beginPath();
        ctx.moveTo(pointerX, h * 0.45);
        ctx.lineTo(pointerX, h);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.globalAlpha = 1;
        traces.forEach((tr) => {
          ctx.fillStyle = colors[tr.key];
          ctx.beginPath();
          ctx.arc(pointerX, traceY(tr, pointerX), 3.5, 0, Math.PI * 2);
          ctx.fill();
        });
      }
      ctx.globalAlpha = 1;
    }

    function loop(now) {
      frame = null;
      if (!visible || document.hidden || reducedMotion.matches) return;
      time += Math.min((now - last) / 1000, 0.05);
      last = now;
      draw();
      frame = requestAnimationFrame(loop);
    }
    function start() {
      if (frame == null && visible && !document.hidden && !reducedMotion.matches) {
        last = performance.now();
        frame = requestAnimationFrame(loop);
      }
    }

    hero.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      pointerX = e.clientX - hero.getBoundingClientRect().left;
      if (reducedMotion.matches) draw();
    });
    hero.addEventListener('pointerleave', () => { pointerX = null; if (reducedMotion.matches) draw(); });

    new IntersectionObserver((entries) => { visible = entries[0].isIntersecting; start(); }).observe(hero);
    document.addEventListener('visibilitychange', start);
    reducedMotion.addEventListener('change', () => { draw(); start(); });
    window.addEventListener('resize', resize);
    themeListeners.push(() => { readColors(); draw(); });

    readColors();
    resize();
    start();
  }

  /* ------------------------------------------------------------------------
     8. HABILIDADES
     ------------------------------------------------------------------------ */
  function initSkills() {
    const groupsBox = $('#skillGroups');
    const SKILLS = DATA.SKILLS || [];
    if (!groupsBox || !SKILLS.length) return;

    const readout = $('#skillReadout');
    let selectedGroup = SKILLS[0];
    let selected = selectedGroup.items[0];

    function showReadout(animate) {
      $('#skillGroupLabel').textContent = L(selectedGroup.group);
      $('#skillName').textContent = L(selected.name);
      $('#skillDesc').textContent = selected[lang];
      if (animate) {
        readout.classList.remove('is-swapping');
        void readout.offsetWidth; // reinicia la animación CSS
        readout.classList.add('is-swapping');
      }
    }

    function render() {
      groupsBox.textContent = '';
      SKILLS.forEach((group) => {
        const box = el('div', 'skills__group');
        box.appendChild(el('h3', '', L(group.group)));
        const chips = el('div', 'skills__chips');

        group.items.forEach((item) => {
          const chip = el('button', 'chip', L(item.name));
          chip.type = 'button';
          chip.setAttribute('aria-pressed', String(item === selected));
          chip.addEventListener('click', () => {
            selected = item;
            selectedGroup = group;
            $$('.chip', groupsBox).forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
            showReadout(true);
          });
          chips.appendChild(chip);
        });

        box.appendChild(chips);
        groupsBox.appendChild(box);
      });
      showReadout(false);
    }

    langListeners.push(render);
    render();
  }

  /* ------------------------------------------------------------------------
     9. FORMACIÓN
     Lista de entradas de formacion.html.
     ------------------------------------------------------------------------ */
  function tagList(tags) {
    const list = el('ul', 'tags');
    (tags || []).forEach((tag) => list.appendChild(el('li', 'tag', L(tag))));
    return list;
  }

  function initEntries(boxId, entries) {
    const box = $('#' + boxId);
    if (!box || !entries) return;
    let first = true;

    function render() {
      box.textContent = '';
      entries.forEach((entry) => {
        // Solo se anima la primera vez; al cambiar de idioma aparece directamente
        const item = el('li', 'entry' + (first ? ' reveal' : ''));

        const meta = el('div', 'entry__meta');
        meta.appendChild(el('p', 'entry__date', L(entry.date)));
        if (entry.place) meta.appendChild(el('p', 'entry__place', L(entry.place)));
        item.appendChild(meta);

        const body = el('div', 'card entry__body');
        body.appendChild(el('h2', 'entry__title', L(entry.title)));
        body.appendChild(el('p', 'entry__org', L(entry.org)));
        body.appendChild(el('p', 'entry__text', L(entry.text)));
        if (entry.tags && entry.tags.length) body.appendChild(tagList(entry.tags));

        if (entry.links && entry.links.length) {
          const links = el('div', 'entry__links');
          entry.links.forEach((link) => {
            const a = el('a', 'btn btn--ghost btn--sm', L(link.label) + ' ↗');
            a.href = link.url;
            a.target = '_blank';
            a.rel = 'noopener';
            links.appendChild(a);
          });
          body.appendChild(links);
        }

        item.appendChild(body);
        box.appendChild(item);
      });
      if (first) reveal($$('.reveal', box));
      first = false;
    }

    langListeners.push(render);
    render();
  }

  /* ------------------------------------------------------------------------
     10. PROYECTOS
     ------------------------------------------------------------------------ */

  // Generador de números pseudoaleatorios con semilla: cada proyecto obtiene
  // siempre el mismo dibujo en su portada, distinto del de los demás.
  function seededRandom(text) {
    let h = 2166136261;
    for (let i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 16777619); }
    return function () {
      h += 0x6D2B79F5;
      let r = Math.imul(h ^ (h >>> 15), 1 | h);
      r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
      return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
    };
  }

  // Portada del proyecto: tres trazas de telemetría en SVG, únicas por título.
  function coverSvg(seed) {
    const rnd = seededRandom(seed);
    const W = 400, H = 140;
    const classes = ['cover__t cover__t--a', 'cover__t cover__t--b', 'cover__t cover__t--c'];
    let paths = '';

    classes.forEach((cls, k) => {
      const base = 50 + k * 30;
      const amp = 34 - k * 9;
      let level = rnd() * 2 - 1;
      let d = 'M0 ' + (base - amp * level).toFixed(1);
      for (let x = 20; x <= W; x += 20) {
        // La mayoría de tramos mantiene el nivel (meseta); a veces salta
        if (rnd() < 0.45) level = Math.max(-1, Math.min(1, level + (rnd() * 2 - 1) * 1.2));
        d += ' L' + (x - 8) + ' ' + (base - amp * level).toFixed(1) + ' L' + x + ' ' + (base - amp * level).toFixed(1);
      }
      paths += '<path class="' + cls + '" d="' + d + '" pathLength="1"/>';
    });

    return '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" aria-hidden="true">' + paths + '</svg>';
  }

  function initProjects() {
    const grid = $('#projects');
    const PROJECTS = DATA.PROJECTS || [];
    if (!grid) return;

    const typeBox = $('#filterType');
    const techBox = $('#filterTech');
    const count = $('#projectsCount');
    let type = null; // null = todos
    let tech = null;
    let first = true;

    function filterButton(label, active, onClick) {
      const btn = el('button', 'filter', label);
      btn.type = 'button';
      btn.setAttribute('aria-pressed', String(active));
      btn.addEventListener('click', onClick);
      return btn;
    }

    function renderFilters() {
      typeBox.textContent = '';
      [null, 'academic', 'personal'].forEach((value) => {
        typeBox.appendChild(filterButton(value ? t(value) : t('all'), type === value, () => { type = value; render(); }));
      });

      const techs = Array.from(new Set(PROJECTS.reduce((all, p) => all.concat(p.tags || []), []))).sort((a, b) => a.localeCompare(b));
      techBox.textContent = '';
      techs.forEach((value) => {
        // Pulsar la tecnología ya activa quita el filtro
        techBox.appendChild(filterButton(value, tech === value, () => { tech = tech === value ? null : value; render(); }));
      });
    }

    function card(project, index) {
      const item = el('article', 'pcard' + (first ? ' reveal' : ''));

      // Portada: captura del proyecto si existe; si no, trazas generadas
      const cover = el('div', 'pcard__cover');
      if (project.image) {
        const img = el('img');
        img.src = project.image;
        img.alt = L(project.title);
        img.loading = 'lazy';
        cover.appendChild(img);
      } else {
        cover.innerHTML = coverSvg(L(project.title) + index); // SVG generado aquí, sin datos externos
      }
      cover.appendChild(el('span', 'pcard__num', String(index + 1).padStart(2, '0')));
      if (project.example) cover.appendChild(el('span', 'pcard__example', t('example')));
      item.appendChild(cover);

      const body = el('div', 'pcard__body');

      const top = el('div', 'pcard__top');
      const status = el('span', 'status status--' + (project.status === 'wip' ? 'wip' : 'done'));
      status.appendChild(el('i'));
      status.appendChild(document.createTextNode(t(project.status === 'wip' ? 'wip' : 'done')));
      top.appendChild(status);
      top.appendChild(el('span', 'pcard__type', t(project.type === 'personal' ? 'personal' : 'academic')));
      body.appendChild(top);

      body.appendChild(el('h2', 'pcard__title', L(project.title)));
      if (project.tagline) body.appendChild(el('p', 'pcard__tagline', L(project.tagline)));
      body.appendChild(el('p', 'pcard__text', L(project.text)));

      // Las tecnologías son botones: al pulsar una se filtra por ella
      const tags = el('ul', 'tags');
      (project.tags || []).forEach((value) => {
        const li = el('li');
        const btn = el('button', 'tag tag--btn', value);
        btn.type = 'button';
        btn.setAttribute('aria-pressed', String(tech === value));
        btn.addEventListener('click', () => { tech = tech === value ? null : value; render(); });
        li.appendChild(btn);
        tags.appendChild(li);
      });
      body.appendChild(tags);

      if (project.url) {
        const link = el('a', 'pcard__link', t('viewProject'));
        link.href = project.url;
        link.target = '_blank';
        link.rel = 'noopener';
        link.appendChild(el('span', '', ' →'));
        body.appendChild(link);
      }

      item.appendChild(body);

      // Foco de luz que sigue al ratón (lo pinta el CSS con --mx / --my)
      item.addEventListener('pointermove', (e) => {
        const box = item.getBoundingClientRect();
        item.style.setProperty('--mx', (e.clientX - box.left) + 'px');
        item.style.setProperty('--my', (e.clientY - box.top) + 'px');
      });

      return item;
    }

    function render() {
      renderFilters();
      grid.textContent = '';

      const shown = PROJECTS
        .map((project, index) => ({ project: project, index: index }))
        .filter((p) => (!type || p.project.type === type) && (!tech || (p.project.tags || []).includes(tech)));

      shown.forEach((p) => grid.appendChild(card(p.project, p.index)));
      count.textContent = shown.length ? t('count')(shown.length) : t('noResults');

      if (first) reveal($$('.reveal', grid));
      first = false;
    }

    langListeners.push(render);
    render();
  }

  /* ------------------------------------------------------------------------
     11. FORMULARIO DE CONTACTO
     ------------------------------------------------------------------------ */
  function initForm() {
    const form = $('#contactForm');
    if (!form) return;
    const status = $('#formStatus');
    const submit = $('#formSubmit');

    let hideTimer = null;
    // Muestra un aviso. Los de éxito se ocultan solos a los pocos segundos.
    const say = (key, kind) => {
      clearTimeout(hideTimer);
      status.textContent = key ? t(key) : '';
      status.className = 'form__status' + (kind ? ' is-' + kind : '');
      status.dataset.key = key || '';
      if (kind === 'ok') hideTimer = setTimeout(() => say(''), 5000);
    };
    // Si se cambia de idioma con un mensaje a la vista, se traduce
    langListeners.push(() => { if (status.dataset.key) status.textContent = t(status.dataset.key); });
    // Al volver a escribir, desaparece el aviso anterior (salvo mientras se envía)
    form.addEventListener('input', () => { if (!submit.disabled) say(''); });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      if (!form.checkValidity()) {
        say('invalid', 'error');
        const firstInvalid = $(':invalid', form);
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const data = new FormData(form);
      if (data.get('_gotcha')) return; // lo ha rellenado un bot

      // Sin ID de Formspree: se abre el programa de correo del visitante
      if (!CONFIG.formspreeId) {
        const body = data.get('message') + '\n\n— ' + data.get('name') + ' (' + data.get('email') + ')';
        window.location.href = 'mailto:' + CONFIG.contactEmail +
          '?subject=' + encodeURIComponent(t('mailSubject')) +
          '&body=' + encodeURIComponent(body);
        say('mailto', 'ok');
        return;
      }

      submit.disabled = true;
      say('sending');
      // Si Formspree no responde en 15 s, se cancela para no dejar el formulario bloqueado
      const controller = new AbortController();
      const abortTimer = setTimeout(() => controller.abort(), 15000);
      try {
        const res = await fetch('https://formspree.io/f/' + CONFIG.formspreeId, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: data,
          signal: controller.signal
        });
        if (!res.ok) throw new Error('Formspree respondió ' + res.status);
        form.reset();
        say('sent', 'ok');
      } catch (err) {
        say('sendError', 'error');
      } finally {
        clearTimeout(abortTimer);
        submit.disabled = false;
      }
    });
  }

  /* ------------------------------------------------------------------------
     12. ARRANQUE
     ------------------------------------------------------------------------ */
  function init() {
    $('#year').textContent = new Date().getFullYear();

    // Botón de CV: solo aparece si CONFIG.cvUrl apunta a un archivo
    const cv = $('#cvButton');
    if (cv) {
      if (CONFIG.cvUrl) cv.href = CONFIG.cvUrl;
      else cv.remove();
    }

    initTheme();
    initNav();
    initTyped();
    initTelemetry();
    initSkills();
    initEntries('educationList', DATA.EDUCATION);
    initProjects();
    initForm();
    initLang();      // al final: si el idioma guardado es inglés, re-renderiza todo
    reveal($$('.reveal'));
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
