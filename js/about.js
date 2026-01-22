// ===== ABOUT.HTML - ABOUT PAGE INITIALIZATION =====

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
