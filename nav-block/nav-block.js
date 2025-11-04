document.addEventListener('DOMContentLoaded', function() {
  const navIcon = document.getElementById('nav-icon2');
  const navOuter = document.getElementById('nav-outer');
  const navInner = document.querySelector('.nav-inner');

  navIcon.addEventListener('click', function() {
    this.classList.toggle('open');
    navOuter.classList.toggle('open');
  });

  document.addEventListener('click', function(event) {
    if (!navInner.contains(event.target) && !navIcon.contains(event.target)) {
      navIcon.classList.remove('open');
      navOuter.classList.remove('open');
    }
  });

  document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
      navIcon.classList.remove('open');
      navOuter.classList.remove('open');
    }
  });
});