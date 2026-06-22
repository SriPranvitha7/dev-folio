// ============================================================
// DEV-FOLIO — script.js
// DOM Manipulation & Form Validation
// ============================================================

// ── Navbar darkens on scroll ──────────────────────────────
window.addEventListener('scroll', () => {
  const nav = document.getElementById('mainNav');
  if (window.scrollY > 60) {
    nav.style.background = 'rgba(10, 15, 30, 0.98)';
  } else {
    nav.style.background = 'rgba(10, 15, 30, 0.85)';
  }
});

// ── Close mobile nav on link click ───────────────────────
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    const navCollapse = document.getElementById('navbarNav');
    if (navCollapse.classList.contains('show')) {
      document.querySelector('.navbar-toggler').click();
    }
  });
});

// ── Skill bar animation on scroll ────────────────────────
const bars = document.querySelectorAll('.skill-bar');

bars.forEach(bar => {
  bar.dataset.width = bar.style.width; // save original width
  bar.style.width   = '0';             // start from 0
});

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.width = entry.target.dataset.width;
    }
  });
}, { threshold: 0.2 });

bars.forEach(bar => skillObserver.observe(bar));

// ── Form Validation ───────────────────────────────────────
const form       = document.getElementById('contactForm');
const nameInput  = document.getElementById('name');
const emailInput = document.getElementById('email');
const msgInput   = document.getElementById('message');
const nameError  = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const msgError   = document.getElementById('messageError');
const successMsg = document.getElementById('successMsg');

// Helper functions
function showError(input, errorEl) {
  input.classList.add('input-error');
  errorEl.classList.add('visible');
}

function clearError(input, errorEl) {
  input.classList.remove('input-error');
  errorEl.classList.remove('visible');
}

// Live validation on blur (when user leaves a field)
nameInput.addEventListener('blur', () => {
  if (nameInput.value.trim() !== '') clearError(nameInput, nameError);
});

emailInput.addEventListener('blur', () => {
  const regex = /.+@.+\..+/;
  if (emailInput.value.trim() !== '' && regex.test(emailInput.value.trim())) {
    clearError(emailInput, emailError);
  }
});

msgInput.addEventListener('blur', () => {
  if (msgInput.value.trim().length >= 10) clearError(msgInput, msgError);
});

// Submit event listener
form.addEventListener('submit', (e) => {
  e.preventDefault(); // always stop default first
  let isValid = true;
  successMsg.classList.add('d-none');

  // Check name
  if (nameInput.value.trim() === '') {
    showError(nameInput, nameError);
    isValid = false;
  } else {
    clearError(nameInput, nameError);
  }

  // Check email
  const emailRegex = /.+@.+\..+/;
  if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
    showError(emailInput, emailError);
    isValid = false;
  } else {
    clearError(emailInput, emailError);
  }

  // Check message (min 10 characters)
  if (msgInput.value.trim().length < 10) {
    showError(msgInput, msgError);
    isValid = false;
  } else {
    clearError(msgInput, msgError);
  }

  // If everything is valid
  if (isValid) {
    console.log('Form submitted successfully!');
    console.log({
      name:    nameInput.value.trim(),
      email:   emailInput.value.trim(),
      message: msgInput.value.trim(),
    });
    successMsg.classList.remove('d-none');
    form.reset();
    successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
});