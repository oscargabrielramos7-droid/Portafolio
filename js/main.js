/**
 * =========================================
 * PORTAFOLIO - Oscar Gabriel Ramos
 * JavaScript principal
 * =========================================
 * Contiene:
 * - Modo claro/oscuro (con localStorage)
 * - Menú móvil
 * - Header con efecto al hacer scroll
 * - Animaciones de aparición (IntersectionObserver)
 * - Renderizado de proyectos desde un array
 * - Formulario de contacto (mailto, sin backend)
 * - Botón "volver arriba" y año automático
 */

document.addEventListener('DOMContentLoaded', () => {
  inicializarTema();
  inicializarMenu();
  inicializarHeader();
  inicializarAnimaciones();
  renderizarProyectos();
  inicializarFormularioContacto();
  inicializarVolverArriba();
  actualizarAnio();
});

/* -----------------------------------------
   1. MODO CLARO / OSCURO
   - Guarda la preferencia en localStorage
   - Respeta la preferencia del sistema si no hay una guardada
----------------------------------------- */
function inicializarTema() {
  const botonTema = document.getElementById('theme-toggle');
  const raiz = document.documentElement;

  // Determinar el tema inicial
  const temaGuardado = localStorage.getItem('tema');
  const prefiereOscuro = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const temaInicial = temaGuardado || (prefiereOscuro ? 'dark' : 'light');

  aplicarTema(temaInicial);

  // Alternar tema al hacer clic
  botonTema.addEventListener('click', () => {
    const temaActual = raiz.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const nuevoTema = temaActual === 'dark' ? 'light' : 'dark';
    aplicarTema(nuevoTema);
    localStorage.setItem('tema', nuevoTema);
  });

  function aplicarTema(tema) {
    raiz.setAttribute('data-theme', tema);
    const esOscuro = tema === 'dark';
    botonTema.setAttribute('aria-label', esOscuro ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
    botonTema.setAttribute('title', esOscuro ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
  }
}

/* -----------------------------------------
   2. MENÚ MÓVIL
----------------------------------------- */
function inicializarMenu() {
  const botonMenu = document.getElementById('nav-toggle');
  const menu = document.getElementById('nav-menu');
  const enlaces = menu.querySelectorAll('.nav__link');

  // Abrir/cerrar menú
  botonMenu.addEventListener('click', () => {
    const estaAbierto = menu.classList.toggle('is-open');
    botonMenu.classList.toggle('is-open', estaAbierto);
    botonMenu.setAttribute('aria-expanded', String(estaAbierto));
    botonMenu.setAttribute('aria-label', estaAbierto ? 'Cerrar menú' : 'Abrir menú');
  });

  // Cerrar el menú al hacer clic en un enlace (útil en móvil)
  enlaces.forEach((enlace) => {
    enlace.addEventListener('click', () => {
      menu.classList.remove('is-open');
      botonMenu.classList.remove('is-open');
      botonMenu.setAttribute('aria-expanded', 'false');
      botonMenu.setAttribute('aria-label', 'Abrir menú');
    });
  });

  // Cerrar el menú si se hace clic fuera de él
  document.addEventListener('click', (evento) => {
    const clicDentro = menu.contains(evento.target) || botonMenu.contains(evento.target);
    if (!clicDentro && menu.classList.contains('is-open')) {
      menu.classList.remove('is-open');
      botonMenu.classList.remove('is-open');
      botonMenu.setAttribute('aria-expanded', 'false');
      botonMenu.setAttribute('aria-label', 'Abrir menú');
    }
  });

  // Cerrar el menú con la tecla Escape
  document.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape' && menu.classList.contains('is-open')) {
      menu.classList.remove('is-open');
      botonMenu.classList.remove('is-open');
      botonMenu.setAttribute('aria-expanded', 'false');
      botonMenu.setAttribute('aria-label', 'Abrir menú');
      botonMenu.focus();
    }
  });
}

/* -----------------------------------------
   3. HEADER: sombra al hacer scroll + enlace activo
----------------------------------------- */
function inicializarHeader() {
  const header = document.getElementById('header');
  const enlaces = document.querySelectorAll('.nav__link[href^="#"]');
  const secciones = document.querySelectorAll('section[id]');

  // Agregar sombra cuando se hace scroll
  function manejarScroll() {
    header.classList.toggle('scrolled', window.scrollY > 10);
  }

  window.addEventListener('scroll', manejarScroll, { passive: true });
  manejarScroll();

  // Resaltar el enlace de la sección visible
  function actualizarEnlaceActivo() {
    const desplazamiento = window.scrollY + 120;
    let seccionActualId = '';

    secciones.forEach((seccion) => {
      const inicio = seccion.offsetTop;
      const fin = inicio + seccion.offsetHeight;
      if (desplazamiento >= inicio && desplazamiento < fin) {
        seccionActualId = seccion.id;
      }
    });

    enlaces.forEach((enlace) => {
      const esActivo = enlace.getAttribute('href') === `#${seccionActualId}`;
      enlace.classList.toggle('active', esActivo);
    });
  }

  window.addEventListener('scroll', actualizarEnlaceActivo, { passive: true });
  actualizarEnlaceActivo();
}

/* -----------------------------------------
   4. ANIMACIONES AL HACER SCROLL
   - Usa IntersectionObserver
   - Respeta "prefers-reduced-motion"
----------------------------------------- */
function inicializarAnimaciones() {
  const elementos = document.querySelectorAll('.reveal');
  const reduceMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Si el usuario prefiere menos movimiento, mostrar todo de una vez
  if (reduceMovimiento) {
    elementos.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observador = new IntersectionObserver((entradas, obs) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('is-visible');
        obs.unobserve(entrada.target); // Animar solo una vez
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
  });

  elementos.forEach((el) => observador.observe(el));
}

/* -----------------------------------------
   5. PROYECTOS (renderizados desde un array)
   - Para agregar un proyecto: copia un objeto del array y edita sus datos.
   - Si no tienes demo o código, deja la URL como "" (cadena vacía) y se ocultará el botón.
   - Imágenes: guarda tus capturas en assets/img/ y pon la ruta aquí.
----------------------------------------- */
const proyectos = [
  {
    titulo: 'Sitio Web de Portafolio',
    descripcion: 'Portafolio personal responsivo creado con HTML, CSS y JavaScript. Incluye modo oscuro, animaciones suaves y secciones organizadas.',
    imagen: 'assets/img/proyecto-1.svg',
    imagenAlt: 'Vista previa del proyecto de portafolio web',
    tecnologias: ['HTML', 'CSS', 'JavaScript'],
    demo: '#',
    codigo: 'https://github.com/oscargabrielramos7-droid/Portafolio'
  },
  {
    titulo: 'Sistema de Registro (Ejemplo)',
    descripcion: 'Ejemplo de interfaz para registrar y organizar información. Proyecto de práctica enfocado en estructura y usabilidad.',
    imagen: 'assets/img/proyecto-2.svg',
    imagenAlt: 'Vista previa del proyecto de sistema de registro',
    tecnologias: ['HTML', 'CSS', 'JavaScript'],
    demo: '',
    codigo: ''
  },
  {
    titulo: 'Soporte y Mantenimiento (Ejemplo)',
    descripcion: 'Guía y checklist para mantenimiento preventivo de equipos. Ejemplo de documentación técnica presentada de forma clara.',
    imagen: 'assets/img/proyecto-3.svg',
    imagenAlt: 'Vista previa del proyecto de soporte y mantenimiento',
    tecnologias: ['Soporte', 'Hardware', 'Documentación'],
    demo: '',
    codigo: ''
  }
];

function renderizarProyectos() {
  const contenedor = document.getElementById('projects-grid');
  if (!contenedor) return;

  contenedor.innerHTML = proyectos.map((proyecto) => {
    // Generar etiquetas de tecnologías
    const etiquetas = proyecto.tecnologias
      .map((tech) => `<span class="tag">${escaparHTML(tech)}</span>`)
      .join('');

    // Generar enlaces (solo si tienen URL)
    const enlaceDemo = proyecto.demo
      ? `<a class="project-card__link" href="${escaparAtributo(proyecto.demo)}" target="_blank" rel="noopener noreferrer">
           <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
           Demo
         </a>`
      : `<span class="project-card__link project-card__link--disabled" aria-disabled="true">Demo no disponible</span>`;

    const enlaceCodigo = proyecto.codigo
      ? `<a class="project-card__link" href="${escaparAtributo(proyecto.codigo)}" target="_blank" rel="noopener noreferrer">
           <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
           Código
         </a>`
      : `<span class="project-card__link project-card__link--disabled" aria-disabled="true">Código no disponible</span>`;

    return `
      <article class="project-card">
        <div class="project-card__image-wrap">
          <img class="project-card__image" src="${escaparAtributo(proyecto.imagen)}" alt="${escaparAtributo(proyecto.imagenAlt)}" loading="lazy" width="640" height="360">
        </div>
        <div class="project-card__body">
          <h3 class="project-card__title">${escaparHTML(proyecto.titulo)}</h3>
          <p class="project-card__desc">${escaparHTML(proyecto.descripcion)}</p>
          <div class="project-card__tags" aria-label="Tecnologías usadas">
            ${etiquetas}
          </div>
          <div class="project-card__links">
            ${enlaceDemo}
            ${enlaceCodigo}
          </div>
        </div>
      </article>
    `;
  }).join('');
}

// Utilidades para evitar inyección de HTML al renderizar datos
function escaparHTML(texto) {
  const div = document.createElement('div');
  div.textContent = texto;
  return div.innerHTML;
}

function escaparAtributo(texto) {
  return String(texto)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/* -----------------------------------------
   6. FORMULARIO DE CONTACTO (mailto)
   - No usa backend: abre el cliente de correo del usuario
----------------------------------------- */
function inicializarFormularioContacto() {
  const formulario = document.getElementById('contact-form');
  const nota = document.getElementById('form-note');

  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();

    const nombre = document.getElementById('nombre').value.trim();
    const correo = document.getElementById('correo').value.trim();
    const mensaje = document.getElementById('mensaje').value.trim();

    // Validación simple
    if (!nombre || !correo || !mensaje) {
      mostrarNota('Por favor, completa todos los campos.', 'error');
      return;
    }

    if (!esCorreoValido(correo)) {
      mostrarNota('Por favor, ingresa un correo válido.', 'error');
      return;
    }

    // Construir el enlace mailto
    const destinatario = 'oscargabrielramos7@gmail.com';
    const asunto = encodeURIComponent(`Contacto desde el portafolio - ${nombre}`);
    const cuerpo = encodeURIComponent(
      `Hola Oscar,\n\n` +
      `Mi nombre es: ${nombre}\n` +
      `Mi correo es: ${correo}\n\n` +
      `Mensaje:\n${mensaje}\n`
    );

    // Abrir el cliente de correo
    window.location.href = `mailto:${destinatario}?subject=${asunto}&body=${cuerpo}`;

    mostrarNota('Se abrió tu cliente de correo para enviar el mensaje.', 'success');
    formulario.reset();
  });

  function mostrarNota(texto, tipo) {
    nota.textContent = texto;
    nota.className = 'form-note ' + (tipo === 'error' ? 'is-error' : 'is-success');
  }

  function esCorreoValido(correo) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);
  }
}

/* -----------------------------------------
   7. BOTÓN "VOLVER ARRIBA"
----------------------------------------- */
function inicializarVolverArriba() {
  const boton = document.getElementById('back-to-top');

  function alternarVisibilidad() {
    boton.classList.toggle('is-visible', window.scrollY > 500);
  }

  window.addEventListener('scroll', alternarVisibilidad, { passive: true });
  alternarVisibilidad();

  boton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* -----------------------------------------
   8. AÑO ACTUAL EN EL FOOTER
----------------------------------------- */
function actualizarAnio() {
  const elemento = document.getElementById('current-year');
  if (elemento) {
    elemento.textContent = new Date().getFullYear();
  }
}
