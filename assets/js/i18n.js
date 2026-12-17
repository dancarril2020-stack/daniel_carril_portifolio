/* ═══════════════════════════════════════════════════════════════
   i18n.js — English / Spanish language switcher
   English lives in index.html itself; this file holds the Spanish
   text and swaps it in. Mark translatable content in the HTML with:
     data-i18n="key"                 → replaces the element's content
     data-i18n-attr="attr:key; ..."  → replaces attributes (aria-label, placeholder, alt)
   Choice order: saved choice → browser language → English.
═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const ES = {
    /* meta */
    'meta.title':       'Daniel Carril | Product Owner y Desarrollador Full Stack — Web, iOS y Android',
    'meta.description': 'Daniel Carril es Product Owner y desarrollador full stack freelance: sitios web, aplicaciones web y apps nativas para iOS y Android. Código limpio, gran UX y disponible para nuevos proyectos.',

    /* header */
    'header.logo':      'Daniel Carril — volver arriba',
    'nav.label':        'Navegación principal',
    'nav.home':         'Inicio',
    'nav.brands':       'Marcas',
    'nav.work':         'Proyectos',
    'nav.contact':      'Contacto',
    'lang.label':       'Idioma',
    'menu.open':        'Abrir menú de navegación',
    'header.hire':      'Contrátame',
    'header.hire.aria': 'Contratar a Daniel Carril',

    /* hero */
    'hero.eyebrow':     'Disponible para proyectos y contratación',
    'hero.heading':     'Product Owner <span class="hero-amp">&amp;</span><br>Desarrollador Full&nbsp;Stack',
    'hero.sub':         'Desarrollador potenciado por IA, especializado en Spec-Driven Development con OpenSpec y flujos de trabajo agénticos. Construyo productos web y móviles fiables y escalables, desde APIs contract-first hasta producción.',
    'hero.cta.work':    'Ver mis proyectos',
    'hero.cta.work.aria': 'Ver mis proyectos del portfolio',
    'hero.cta.contact': 'Contacto',
    'hero.cta.contact.aria': 'Ir a la sección de contacto',
    'card.aria':        'Perfil y stack tecnológico',
    'card.photo':       'Foto de perfil de Daniel Carril',
    'card.role':        'Product Owner &amp;<br>Desarrollador Full&nbsp;Stack',
    'card.available':   'Disponible',
    'card.stack':       'Stack tecnológico',
    'stack.spec':       'Spec y flujo con IA',
    'stack.agents':     'Agentes de IA',
    'stack.backend':    'Backend y CMS',
    'stack.db':         'Bases de datos',
    'stack.cicd':       'CI/CD y cloud',
    'scroll':           'bajar',

    /* brands */
    'brands.heading':   'Marcas con las que he trabajado',
    'brands.aria':      'Lista desplazable de marcas',

    /* work */
    'work.label':       'Portfolio',
    'work.heading':     'Mis proyectos',
    'work.controls':    'Controles del carrusel de proyectos',
    'work.prev':        'Proyecto anterior',
    'work.next':        'Proyecto siguiente',
    'work.carousel':    'Carrusel de proyectos',
    'work.dots':        'Diapositivas del portfolio',
    'work.dot':         'Ir al proyecto {n}',
    'link.live':        'Ver web ↗',
    'link.private':     'Repositorio privado del cliente',

    'p1.aria':   'Proyecto: web corporativa de Ixon Kron',
    'p1.thumb':  'Logotipo de Ixon Kron, grupo internacional de trading',
    'p1.status': 'En línea',
    'p1.type':   'Web corporativa',
    'p1.desc':   'Plataforma corporativa multilingüe para un grupo internacional de trading de materias primas, desarrollada con Astro para un renderizado static-first y prácticamente sin JavaScript en el cliente, y construida mediante un flujo de desarrollo impulsado por IA. Implementa enrutado i18n con prefijo de idioma en cinco lenguas (EN, ES, FR, ZH, AR), con alternativas hreflang, fallback x-default y soporte completo de diseño de derecha a izquierda para el árabe. Desplegada en la red edge de Cloudflare con una seguridad reforzada: Content Security Policy estricta basada en hashes (default-src \'none\'), HSTS, cabeceras de aislamiento cross-origin y una Permissions-Policy restrictiva. La captación de contactos pasa por una API de consultas del mismo origen, protegida con Cloudflare Turnstile y un campo honeypot. Fuentes WOFF2 autoalojadas, datos estructurados Schema.org JSON-LD y un índice de sitemaps generado automáticamente completan el rendimiento y el SEO técnico.',
    'p1.link':   'Ver la web de Ixon Kron',

    'p2.aria':   'Proyecto: automatización de accesos de Serra Nature',
    'p2.thumb':  'Logotipo del hotel boutique de lujo Serra Nature',
    'p2.status': 'En producción',
    'p2.type':   'Automatización · Backend',
    'p2.title':  'Sistema de accesos Serra Nature',
    'p2.desc':   'Automatización de accesos de misión crítica para un resort boutique de 15 villas en la Sierra Calderona. Construida con desarrollo impulsado por IA y diseñada mediante Spec-Driven Development (SDD), esquemas contract-first y ADRs. Sincroniza en tiempo real las reservas de Avirato PMS con las cerraduras inteligentes IoT de Akiles Cloud para emitir, modificar y revocar automáticamente PINs digitales y llaves Bluetooth durante todo el ciclo de vida de la reserva. Incluye un motor de notificaciones asíncrono y multicanal que entrega las credenciales de acceso por WhatsApp Cloud API y SMTP transaccional. Una caché inteligente en memoria redujo unas 100 veces las llamadas a APIs de terceros con límite de peticiones, respaldada por completas suites de pytest.',

    'p3.aria':   'Proyecto: plataforma SaaS de logística',
    'p3.thumb':  'Logotipo de la plataforma SaaS de logística',
    'p3.img':    'Plataforma de logística Tracker 365',
    'p3.status': 'En línea · Desarrollo activo',
    'p3.title':  'Plataforma SaaS',
    'p3.desc':   'Plataforma empresarial multi-tenant de logística y gestión de flotas con despacho en tiempo real, seguimiento de conductores y trazabilidad de la cadena de suministro. Construida con control de acceso basado en roles (RBAC) y paneles operativos específicos para despachadores, proveedores, conductores y clientes. Gestiona el escaneo dinámico de paquetes mediante QR, auditorías de cada hito de entrega de principio a fin y catálogos por proveedor. Migración de base de datos y autenticación sin tiempo de inactividad de Firebase a Supabase (PostgreSQL con Row-Level Security y listeners WebSocket en tiempo real), conectada a un frontend React reactivo y mobile-first. Desarrollada con un flujo impulsado por IA para entregar funcionalidades revisadas con rapidez.',
    'p3.link':   'Ver la plataforma SaaS',
    'p3.gh':     'Plataforma SaaS en GitHub',

    'p4.aria':   'Proyecto: Minister-App',
    'p4.thumb':  'Diseño del panel de Minister-App',
    'p4.img':    'Panel de Minister-App',
    'p4.status': 'En progreso · Épica 1 de 6',
    'p4.type':   'PWA · Código abierto',
    'p4.desc':   'Aplicación web progresiva (PWA) con funcionamiento offline, diseñada para agilizar la atención a la comunidad, el seguimiento de compañerismos y las labores de ministración pastoral. Ofrece directorios de miembros mobile-first, árboles de asignación de familias, historial de visitas y vistas jerárquicas por distrito. Construida con desarrollo impulsado por IA y organizada en épicas planificadas. Frontend desarrollado con React 18, TypeScript, Vite y Tailwind CSS, sobre una API serverless en Azure Functions con Azure Cosmos DB para una persistencia NoSQL escalable. La hoja de ruta incluye rutas por zonas con Leaflet/OpenStreetMap e integración con Google Gemini AI para sugerir asignaciones inteligentes y equilibradas.',
    'p4.gh':     'Minister-App en GitHub',

    'p5.aria':   'Proyecto: web de ONG',
    'p5.thumb':  'Web de Adampi Valencia',
    'p5.status': 'En línea',
    'p5.type':   'Web de ONG',
    'p5.title':  'Web de ONG',
    'p5.desc':   'Plataforma digital de divulgación y portal comunitario para la Asociación de Amputados Ibérica (ADAMPI), al servicio de personas amputadas, sus familias y profesionales sanitarios de toda España. Incluye un sistema de donaciones con Stripe que admite aportaciones puntuales y periódicas, con seguridad conforme a PCI y emisión automática de recibos. Diseñada para la accesibilidad y la participación de la comunidad, con directorios de recursos ortopédicos, calendarios de eventos de apoyo, guías de rehabilitación y optimización SEO on-page para que la ayuda esencial sea fácil de encontrar.',
    'p5.link':   'Ver la web',

    /* contact */
    'contact.label':    'Contacto',
    'contact.heading':  'Hablemos',
    'contact.tagline':  '¿Tienes un proyecto en mente o buscas a alguien para tu equipo?<br>Me encantará saber de ti. Construyamos algo genial juntos.',
    'contact.list':     'Información de contacto',
    'contact.email':    'Enviar un email a dancarril22@gmail.com',
    'contact.linkedin': 'Daniel Carril en LinkedIn (se abre en una pestaña nueva)',
    'contact.github':   'Daniel Carril en GitHub (se abre en una pestaña nueva)',
    'form.aria':        'Formulario de contacto',
    'form.name':        'Nombre',
    'form.name.ph':     'Tu nombre',
    'form.email':       'Email',
    'form.email.ph':    'tu@email.com',
    'form.message':     'Mensaje',
    'form.message.ph':  'Cuéntame sobre tu proyecto...',
    'form.send':        'Enviar mensaje',
    'form.send.aria':   'Enviar mensaje de contacto',
    'footer.copy':      '© 2026 Daniel Carril. Todos los derechos reservados.'
  };

  /* Strings set from main.js (no element to read English from) */
  const DYNAMIC = {
    en: {
      'theme.toLight': 'Switch to light theme',
      'theme.toDark':  'Switch to dark theme',
      'menu.open':     'Open navigation menu',
      'menu.close':    'Close navigation menu',
      'work.dot':      'Go to project {n}',
      'form.invalid':  'Please fill all fields correctly',
      'form.sending':  'Sending…',
      'form.sent':     'Message sent ✓',
      'form.failed':   'Failed — try again'
    },
    es: {
      'theme.toLight': 'Cambiar a tema claro',
      'theme.toDark':  'Cambiar a tema oscuro',
      'menu.open':     'Abrir menú de navegación',
      'menu.close':    'Cerrar menú de navegación',
      'work.dot':      'Ir al proyecto {n}',
      'form.invalid':  'Completa todos los campos correctamente',
      'form.sending':  'Enviando…',
      'form.sent':     'Mensaje enviado ✓',
      'form.failed':   'Error — inténtalo de nuevo'
    }
  };

  const SUPPORTED = ['en', 'es'];
  const html = document.documentElement;
  const listeners = [];
  const metaDesc = document.querySelector('meta[name="description"]');
  const english = {
    'meta.title': document.title,
    'meta.description': metaDesc ? metaDesc.content : ''
  };
  let lang = 'en';

  /* Remember the English text that is already in the page */
  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.dataset.i18nEn = el.innerHTML;
  });
  document.querySelectorAll('[data-i18n-attr]').forEach(el => {
    parseAttrs(el).forEach(([attr]) => {
      el.dataset[enAttrKey(attr)] = el.getAttribute(attr) || '';
    });
  });

  function parseAttrs(el) {
    return el.dataset.i18nAttr.split(';')
      .map(pair => pair.split(':').map(s => s.trim()))
      .filter(([attr, key]) => attr && key);
  }

  function enAttrKey(attr) {
    return 'i18nEn' + attr.replace(/-./g, m => m[1].toUpperCase()).replace(/^./, c => c.toUpperCase());
  }

  function t(key, vars) {
    let str = (DYNAMIC[lang] && DYNAMIC[lang][key]) || DYNAMIC.en[key] || key;
    if (vars) Object.keys(vars).forEach(k => { str = str.replace('{' + k + '}', vars[k]); });
    return str;
  }

  function apply(next) {
    lang = SUPPORTED.includes(next) ? next : 'en';
    const es = lang === 'es';

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      el.innerHTML = es && ES[key] !== undefined ? ES[key] : el.dataset.i18nEn;
    });
    document.querySelectorAll('[data-i18n-attr]').forEach(el => {
      parseAttrs(el).forEach(([attr, key]) => {
        el.setAttribute(attr, es && ES[key] !== undefined ? ES[key] : el.dataset[enAttrKey(attr)]);
      });
    });

    html.lang = lang;
    document.title = es ? ES['meta.title'] : english['meta.title'];
    if (metaDesc) metaDesc.content = es ? ES['meta.description'] : english['meta.description'];

    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.setAttribute('aria-pressed', btn.dataset.lang === lang ? 'true' : 'false');
    });

    listeners.forEach(fn => fn(lang));
  }

  function initialLang() {
    let saved = null;
    try { saved = localStorage.getItem('lang'); } catch (e) { /* storage blocked */ }
    if (SUPPORTED.includes(saved)) return saved;
    const browser = (navigator.languages && navigator.languages[0]) || navigator.language || 'en';
    return browser.toLowerCase().startsWith('es') ? 'es' : 'en';
  }

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.dataset.lang === lang) return;
      try { localStorage.setItem('lang', btn.dataset.lang); } catch (e) { /* storage blocked */ }
      apply(btn.dataset.lang);
    });
  });

  window.i18n = {
    t,
    get lang() { return lang; },
    onChange(fn) { listeners.push(fn); }
  };

  apply(initialLang());
}());
