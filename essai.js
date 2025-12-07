// menu toggle pour les petits écrans
const menuToggle = document.getElementById('menuToggle');
const nav = document.querySelector('.nav');
menuToggle && menuToggle.addEventListener('click', () => {
  nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
});

// année dynamique
document.getElementById('year').textContent = new Date().getFullYear();

// formulaire (simple)
document.getElementById('contactForm')?.addEventListener('submit', e => {
  e.preventDefault();
  alert('Merci ! Votre message a été envoyé (simulation).');
  e.target.reset();
  
})
 
