/* ============================================================
   contacts.js — Contact form with error messages
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  const form        = document.getElementById('contactForm');
  const successMsg  = document.getElementById('formSuccess');

  if (!form) return;

  /* ── Custom validation messages ── */
  const messages = {
    name:    { valueMissing: "Будь ласка, введіть ваше ім'я" },
    email:   { valueMissing: 'Будь ласка, введіть email', typeMismatch: 'Введіть коректну email-адресу' },
    phone:   { patternMismatch: 'Формат: +380XXXXXXXXX (9 цифр після коду)' },
    message: { valueMissing: 'Будь ласка, опишіть ваш проект', tooShort: 'Мінімум 20 символів' },
    agree:   { valueMissing: 'Необхідно погодитись з умовами' },
  };

  function applyCustomMessages() {
    Object.entries(messages).forEach(([name, msgs]) => {
      const fields = form.querySelectorAll(`[name="${name}"]`);
      fields.forEach(field => {
        field.addEventListener('invalid', () => {
          const validity = field.validity;
          let msg = '';
          if (validity.valueMissing   && msgs.valueMissing)   msg = msgs.valueMissing;
          if (validity.typeMismatch   && msgs.typeMismatch)   msg = msgs.typeMismatch;
          if (validity.patternMismatch && msgs.patternMismatch) msg = msgs.patternMismatch;
          if (validity.tooShort       && msgs.tooShort)       msg = msgs.tooShort;
          field.setCustomValidity(msg);
        });

        // Reset custom message on input so validation re-runs correctly
        field.addEventListener('input', () => {
          field.setCustomValidity('');
        });
      });
    });
  }

  applyCustomMessages();

  /* ── Form submit handler ── */
  form.addEventListener('submit', e => {
    e.preventDefault();

    if (form.checkValidity()) {
      form.style.display = 'none';
      if (successMsg) {
        successMsg.classList.add('show');
        successMsg.focus(); // move focus to success message for screen readers
      }
    } else {
      form.reportValidity();
    }
  });
});
