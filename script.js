

document.addEventListener('DOMContentLoaded', function () {

  const botonMenu = document.querySelector('.hamburguesa');
  const nav       = document.querySelector('.nav');
  const capa      = document.querySelector('.capa');

  function alternarMenu() {
    nav.classList.toggle('abierto');
    botonMenu.classList.toggle('activa');
    if (capa) capa.classList.toggle('visible');
    document.body.style.overflow = nav.classList.contains('abierto') ? 'hidden' : '';
  }

  function cerrarMenu() {
    nav.classList.remove('abierto');
    botonMenu.classList.remove('activa');
    if (capa) capa.classList.remove('visible');
    document.body.style.overflow = '';
  }

  if (botonMenu && nav) {
    botonMenu.addEventListener('click', alternarMenu);
    if (capa) capa.addEventListener('click', cerrarMenu);
    nav.querySelectorAll('a').forEach(function (enlace) {
      enlace.addEventListener('click', cerrarMenu);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') cerrarMenu();
    });
  }

  const carrusel = document.querySelector('.carrusel');

  if (carrusel) {
    const pista   = carrusel.querySelector('.carrusel__pista');
    const slides  = carrusel.querySelectorAll('.carrusel__slide');
    const btnPrev = carrusel.querySelector('.carrusel__btn--prev');
    const btnNext = carrusel.querySelector('.carrusel__btn--next');
    const puntos  = carrusel.querySelectorAll('.carrusel__punto');
    let indice    = 0;
    let temporizador;

    function mostrarSlide(n) {
      if (n < 0) n = slides.length - 1;
      if (n >= slides.length) n = 0;
      indice = n;
      pista.style.transform = 'translateX(-' + (indice * 100) + '%)';
      puntos.forEach(function (p, i) {
        p.classList.toggle('activo', i === indice);
      });
    }

    function iniciarAuto() {
      temporizador = setInterval(function () { mostrarSlide(indice + 1); }, 5000);
    }
    function reiniciarAuto() {
      clearInterval(temporizador);
      iniciarAuto();
    }

    if (btnNext) btnNext.addEventListener('click', function () { mostrarSlide(indice + 1); reiniciarAuto(); });
    if (btnPrev) btnPrev.addEventListener('click', function () { mostrarSlide(indice - 1); reiniciarAuto(); });

    puntos.forEach(function (punto, i) {
      punto.addEventListener('click', function () { mostrarSlide(i); reiniciarAuto(); });
    });

    let inicioX = 0;
    carrusel.addEventListener('touchstart', function (e) { inicioX = e.touches[0].clientX; }, { passive: true });
    carrusel.addEventListener('touchend', function (e) {
      const diferencia = inicioX - e.changedTouches[0].clientX;
      if (Math.abs(diferencia) > 50) {
        mostrarSlide(diferencia > 0 ? indice + 1 : indice - 1);
        reiniciarAuto();
      }
    }, { passive: true });

    mostrarSlide(0);
    iniciarAuto();
  }

  const visor       = document.querySelector('.visor');
  const visorImagen = document.querySelector('.visor img');
  const visorCerrar = document.querySelector('.visor__cerrar');

  document.querySelectorAll('.galeria__item').forEach(function (item) {
    item.addEventListener('click', function () {
      if (!visor) return;
      const img = item.querySelector('img');
      visorImagen.src = item.dataset.grande || img.src;
      visorImagen.alt = img.alt;
      visor.classList.add('abierto');
      document.body.style.overflow = 'hidden';
    });
  });

  function cerrarVisor() {
    if (!visor) return;
    visor.classList.remove('abierto');
    document.body.style.overflow = '';
  }

  if (visor) {
    visorCerrar.addEventListener('click', cerrarVisor);
    visor.addEventListener('click', function (e) {
      if (e.target === visor) cerrarVisor();   
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') cerrarVisor();
    });
  }

  const btnArriba = document.querySelector('.arriba');

  if (btnArriba) {
    window.addEventListener('scroll', function () {
      btnArriba.classList.toggle('visible', window.scrollY > 400);
    });
    btnArriba.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }


  const elementos = document.querySelectorAll('.aparece');

  if ('IntersectionObserver' in window && elementos.length) {
    const observador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          entrada.target.classList.add('visible');
          observador.unobserve(entrada.target);
        }
      });
    }, { threshold: 0.12 });

    elementos.forEach(function (el) { observador.observe(el); });
  } else {
    elementos.forEach(function (el) { el.classList.add('visible'); });
  }


  const formulario = document.querySelector('#formulario-contacto');

  if (formulario) {
    const aviso = document.querySelector('.aviso-exito');

    function marcarError(campo, mensaje) {
      campo.classList.add('error');
      const span = campo.parentElement.querySelector('.campo__error');
      if (span) {
        span.textContent = mensaje;
        span.classList.add('visible');
      }
    }

    function limpiarError(campo) {
      campo.classList.remove('error');
      const span = campo.parentElement.querySelector('.campo__error');
      if (span) span.classList.remove('visible');
    }

    function emailValido(valor) {
      return /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(valor);
    }

    formulario.querySelectorAll('input, textarea').forEach(function (campo) {
      campo.addEventListener('input', function () { limpiarError(campo); });
    });

    formulario.addEventListener('submit', function (e) {
      e.preventDefault();   

      const nombre  = formulario.nombre;
      const email   = formulario.email;
      const asunto  = formulario.asunto;
      const mensaje = formulario.mensaje;
      let valido    = true;

      if (nombre.value.trim().length < 3) {
        marcarError(nombre, 'Escribe tu nombre completo (mínimo 3 letras).');
        valido = false;
      }
      if (!emailValido(email.value.trim())) {
        marcarError(email, 'Escribe un correo válido, por ejemplo: nombre@correo.com');
        valido = false;
      }
      if (asunto.value.trim() === '') {
        marcarError(asunto, 'Indica el asunto de tu mensaje.');
        valido = false;
      }
      if (mensaje.value.trim().length < 10) {
        marcarError(mensaje, 'Tu mensaje debe tener al menos 10 caracteres.');
        valido = false;
      }

      if (!valido) {
        const primero = formulario.querySelector('.error');
        if (primero) primero.focus();
        return;
      }

      if (aviso) {
        aviso.textContent = '¡Gracias, ' + nombre.value.trim() +
          '! Tu mensaje fue enviado. Un representante te contactará pronto.';
        aviso.classList.add('visible');
        aviso.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      formulario.reset();
    });
  }


  
  const anio = document.querySelector('#anio');
  if (anio) anio.textContent = new Date().getFullYear();

});
