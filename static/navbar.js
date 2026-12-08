document.addEventListener('DOMContentLoaded', function () {
    // Obtener elementos del DOM
    var navbarToggler = document.getElementById('navbarToggler');
    var navbarNav = document.getElementById('navbarNav');

    // Añadir evento click al botón
    navbarToggler.addEventListener('click', function () {
        var isCollapsed = navbarNav.classList.contains('show');
        navbarNav.classList.toggle('show', !isCollapsed);
    });

    // Función para cerrar el navbar al hacer clic en un enlace
    window.cerrarNavbar = function() {
      navbarNav.classList.remove('show');
    };

    // Cerrar el navbar al hacer clic fuera de él
    document.addEventListener('click', function (event) {
      if (!navbarNav.contains(event.target) && !navbarToggler.contains(event.target)) {
        navbarNav.classList.remove('show');
      }
    });

    // Ajustar el desplazamiento al hacer clic en un enlace de anclaje
    document.querySelectorAll('a.nav-link').forEach(function(anchor) {
      anchor.addEventListener('click', function(event) {
        event.preventDefault();
        var targetId = this.getAttribute('href').substring(1);
        var targetElement = document.getElementById(targetId);
        var offset = 70; // Ajusta este valor según la altura de tu navbar

        if (targetElement) {
          var elementPosition = targetElement.getBoundingClientRect().top;
          var offsetPosition = elementPosition - offset;

          window.scrollBy({
            top: offsetPosition,
            behavior: 'smooth'
          });

          // Cerrar el navbar después del desplazamiento
          cerrarNavbar();
        }
      });
    });
});