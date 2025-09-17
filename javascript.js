// Form validation and submission
    (() => {
      'use strict';

      const form = document.getElementById('contactForm');
      const alertBox = document.getElementById('formAlert');

      form.addEventListener(
        'submit',
        function (event) {
          event.preventDefault();
          event.stopPropagation();

          if (!form.checkValidity()) {
            form.classList.add('was-validated');
            alertBox.innerHTML = '';
            return;
          }

          // Simulate form submission (replace with actual backend integration)
          alertBox.innerHTML =
            '<div class="alert alert-info">Sending your message...</div>';

          setTimeout(() => {
            alertBox.innerHTML =
              '<div class="alert alert-success">Thank you! Your message has been sent.</div>';
            form.reset();
            form.classList.remove('was-validated');
          }, 1500);
        },
        false
      );
    })();