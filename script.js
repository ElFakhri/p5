const navbar = document.querySelector('.navbar');
const logo = document.getElementById("logo-img")

window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
        navbar.classList.add('scrolled');
        logo.src = "blangkon_black.png";
    } else {
        navbar.classList.remove('scrolled');
        logo.src = "blangkon_white.png";
    }
});

const sections = document.querySelectorAll('.sub-section');

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
      } else {
        entry.target.classList.remove('show');
      }
    });
  },
  { threshold: 0.3 }
);

sections.forEach(sec => observer.observe(sec));