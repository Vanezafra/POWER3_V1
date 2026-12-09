document.addEventListener('DOMContentLoaded', function () {
  var carousels = document.querySelectorAll('.carousel');
  M.Carousel.init(carousels, {
    fullWidth: true,
    indicators: true
  });

  var modals = document.querySelectorAll('.modal');
  M.Modal.init(modals);

  var selects = document.querySelectorAll('select');
  M.FormSelect.init(selects);

  var sidenavs = document.querySelectorAll('.sidenav');
  M.Sidenav.init(sidenavs);

  var formRegistro = document.getElementById('formRegistro');
  if (formRegistro) {
    formRegistro.addEventListener('submit', function (event) {
      event.preventDefault();
      var clave = document.getElementById('claveRegistro').value;
      var confirma = document.getElementById('confirmaClave').value;
      var respuesta = document.getElementById('respuestaRegistro');

      if (clave !== confirma) {
        respuesta.innerHTML = '<p class="red-text">Las contraseñas no coinciden.</p>';
        return;
      }

      respuesta.innerHTML = '<p class="green-text">Registro guardado. Bienvenido a POWER3.</p>';
      formRegistro.reset();
    });
  }

  var formLogin = document.getElementById('formLogin');
  if (formLogin) {
    formLogin.addEventListener('submit', function (event) {
      event.preventDefault();
      formLogin.reset();
      var modal = M.Modal.getInstance(document.getElementById('modal-login'));
      if (modal) {
        modal.close();
      }
    });
  }

  var formContacto = document.getElementById('formContacto');
  if (formContacto) {
    formContacto.addEventListener('submit', function (event) {
      event.preventDefault();
      var respuesta = document.getElementById('respuestaContacto');
      respuesta.innerHTML = '<p class="green-text">Mensaje enviado. Te contactaremos pronto.</p>';
      formContacto.reset();
    });
  }
});
