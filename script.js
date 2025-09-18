document.getElementById('contactForm').addEventListener('submit', function(e){
  e.preventDefault();
  document.getElementById('formMsg').textContent = 'Thank you for your message! (Demo)';
  this.reset();
});

const toggleButton = document.getElementById('theme-toggle');

toggleButton.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');

  document.querySelectorAll('.card, .cert-card, form').forEach(el => {
    el.classList.toggle('dark-mode');
  });

  toggleButton.textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
});
