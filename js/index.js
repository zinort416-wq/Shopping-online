// ===== INDEX.HTML - HOME PAGE INITIALIZATION =====

// Initialize filter UI on page load
document.addEventListener("DOMContentLoaded", function() {
  // Create filter UI
  if (typeof createFilterUI === 'function') {
    createFilterUI();
  }

  // Mobile performance: Disable AOS on mobile devices
  const isMobile = window.innerWidth <= 768;
  
  // Initialize AOS with optimized settings
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: isMobile ? 0 : 300,
      once: true,
      offset: 50,
      disable: isMobile ? true : false
    });
  }

  // Shop Now button scroll handler
  const shopNowBtn = document.getElementById('shopNowBtn');
  if (shopNowBtn) {
    shopNowBtn.addEventListener('click', function() {
      const productList = document.getElementById('productList');
      if (productList) {
        productList.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  // Newsletter form handler
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', handleNewsletterSignup);
  }
});

// Newsletter subscription handler
function handleNewsletterSignup(event) {
  event.preventDefault();
  const email = event.target.querySelector('input[type="email"]').value;
  
  if (email) {
    // Store newsletter subscription
    let newsletter = JSON.parse(localStorage.getItem('newsletter')) || [];
    if (!newsletter.includes(email)) {
      newsletter.push(email);
      localStorage.setItem('newsletter', JSON.stringify(newsletter));
    }
    
    // Show success message
    const message = event.target.querySelector('button');
    const originalText = message.textContent;
    message.textContent = '✅ Subscribed!';
    message.disabled = true;
    
    setTimeout(() => {
      message.textContent = originalText;
      message.disabled = false;
      event.target.reset();
    }, 2000);
  }
}
