// Mobile Menu Toggle
const toggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('.menu');

if (toggle) {
  toggle.addEventListener('click', () => {
    menu.style.display = menu.style.display === 'flex' ? 'none' : 'flex';
  });
}

// Simple scroll shadow effect
window.addEventListener('scroll', () => {
  const header = document.querySelector('.site-header');
  if (window.scrollY > 20) {
    header.style.boxShadow = '0 10px 30px rgba(0,0,0,0.4)';
  } else {
    header.style.boxShadow = 'none';
  }
});
