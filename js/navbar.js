/* ============================================================
   navbar.js
   Control del menú desplegable — previene cierre automático
   Mantiene el menú abierto sin límite de tiempo
============================================================ */

(function initNavbar() {
  const navMenu = document.getElementById('navMenuIDS');
  const navbarToggler = document.querySelector('.navbar-toggler');

  if (!navMenu || !navbarToggler) return;

  // Prevenir que el menú se cierre automáticamente
  const navbarCollapse = navMenu.closest('.navbar-collapse');

  if (navbarCollapse) {
    // Prevenir cierre cuando hace click en un enlace
    navMenu.querySelectorAll('.nav-link, .btn').forEach(link => {
      link.addEventListener('click', (e) => {
        // No cerrar el menú automáticamente
        // El usuario debe hacer click en el botón toggler para cerrarlo
        e.stopPropagation();
      });
    });

    // Evitar que Bootstrap cierre el menú en ciertos eventos
    document.addEventListener('click', (e) => {
      const isNavbarClick = navbarCollapse.contains(e.target);
      const isToggleClick = navbarToggler.contains(e.target);

      // Si el click es dentro del navbar o del botón, no hacer nada
      if (isNavbarClick || isToggleClick) {
        return;
      }

      // Si el click es fuera, permitir que se cierre
      if (navMenu.classList.contains('show')) {
        // No forzar el cierre, dejar que Bootstrap lo maneje
      }
    }, true);
  }
})();
