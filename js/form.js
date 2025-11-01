// form.js — Red Ball Pizza (Chapter 7)
(function() {
  const time = document.getElementById('time');
  const timeOut = document.getElementById('timeOut');
  const form = document.getElementById('pizzaForm');

  if (time && timeOut) {
    const sync = () => timeOut.value = time.value;
    time.addEventListener('input', sync);
    sync();
  }

  // Simple client-side validation report
  form.addEventListener('submit', (e) => {
    if (!form.checkValidity()) {
      e.preventDefault();
      form.reportValidity();
    }
  });
})();
