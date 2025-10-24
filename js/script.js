document.addEventListener('DOMContentLoaded', function() {
  const back = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) back.style.display = 'block';
    else back.style.display = 'none';
  });
  back.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});


// Contact form validation
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    const spam = document.getElementById('spamCheck').value;
    const feedback = document.getElementById('contactFeedback');
    if (parseInt(spam) === 5) {
      feedback.textContent = 'Message sent successfully!';
      feedback.className = 'text-success';
      contactForm.reset();
    } else {
      feedback.textContent = 'Anti-spam check failed.';
      feedback.className = 'text-danger';
    }
  });
}

// Registration validation (simple demo)
const regForm = document.getElementById('registrationForm');
if (regForm) {
  regForm.addEventListener('submit', e => {
    e.preventDefault();
    const passwords = regForm.querySelectorAll('input[type="password"]');
    const feedback = document.getElementById('registrationFeedback');
    if (passwords[0].value !== passwords[1].value) {
      feedback.textContent = 'Passwords do not match!';
      feedback.className = 'text-danger';
      return;
    }
    if (!regForm.checkValidity()) {
      feedback.textContent = 'Please fill all required fields.';
      feedback.className = 'text-danger';
      return;
    }
    feedback.textContent = 'Registration submitted successfully!';
    feedback.className = 'text-success';
    regForm.reset();
  });
}
