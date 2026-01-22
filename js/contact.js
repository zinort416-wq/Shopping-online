// ===== CONTACT.HTML - CONTACT PAGE INITIALIZATION & HANDLERS =====

document.addEventListener("DOMContentLoaded", function() {
  // Mobile performance: Disable AOS on mobile devices
  const isMobile = window.innerWidth <= 768;
  
  // Initialize AOS
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: isMobile ? 0 : 1000,
      once: true,
      disable: isMobile ? true : false
    });
  }

  // Attach form submission handler
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', handleContactSubmit);
  }
});

// Contact form submission handler
function handleContactSubmit(event) {
  event.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const subject = document.getElementById('subject').value.trim();
  const message = document.getElementById('message').value.trim();

  // Validation
  if (!name || !email || !subject || !message) {
    showError('Please fill in all required fields');
    return;
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    showError('Please enter a valid email address');
    return;
  }

  // Create contact message object
  const contactMessage = {
    name,
    email,
    phone,
    subject,
    message,
    timestamp: new Date().toISOString()
  };

  // Store in localStorage
  let contacts = JSON.parse(localStorage.getItem('contacts')) || [];
  contacts.push(contactMessage);
  localStorage.setItem('contacts', JSON.stringify(contacts));

  // Show success message
  const submitBtn = event.target.querySelector('button[type="submit"]');
  const originalText = submitBtn.textContent;
  submitBtn.textContent = '✅ Message Sent!';
  submitBtn.disabled = true;

  setTimeout(() => {
    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
    event.target.reset();
  }, 2000);
}

// Show error message
function showError(errorMessage) {
  const errorDiv = document.getElementById('errorMessage');
  if (errorDiv) {
    errorDiv.textContent = errorMessage;
    errorDiv.style.display = 'block';
    setTimeout(() => {
      errorDiv.style.display = 'none';
    }, 3000);
  }
}
