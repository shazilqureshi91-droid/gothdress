// script.js — small interactions
document.getElementById('year').textContent = new Date().getFullYear();

// simple focus ring for accessibility when keyboard navigating
const cta = document.getElementById('buyBtn');
cta.addEventListener('keydown', (e) => {
  if(e.key === 'Enter' || e.key === ' ') {
    // default anchor will open; do nothing special
  }
});
