// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const nav = document.getElementById('nav');
navToggle.addEventListener('click', ()=>{
  nav.classList.toggle('open');
});

// Set current year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Simple client-side form handling
const form = document.getElementById('contactForm');
const status = document.getElementById('formStatus');
form.addEventListener('submit', (e)=>{
  e.preventDefault();
  status.textContent = '';
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();
  if(!name || !email || !message){
    status.textContent = 'Please complete all fields.';
    return;
  }
  // Basic email pattern check
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if(!emailPattern.test(email)){
    status.textContent = 'Please enter a valid email address.';
    return;
  }
  // Simulate success (no backend)
  status.textContent = 'Thanks — your message was received (simulated).';
  form.reset();
});
