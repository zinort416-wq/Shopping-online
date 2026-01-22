// ===== CART.HTML - CART PAGE INITIALIZATION =====

// Proceed to checkout with login check
function proceedToCheckout() {
  const user = JSON.parse(localStorage.getItem('currentUser'));
  if (!user) {
    showWarning('Login Required', 'You must log in first before checkout!');
    setTimeout(() => {
      window.location.href = 'login.html';
    }, 500);
    return;
  }
  window.location.href = 'checkout.html';
}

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
});
