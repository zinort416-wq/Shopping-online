// ═══════════════════════════════════════════════════════════════════
// ឯកសារ: login.html - ទំព័រលេខឯកលក្ខណ៍
// គោលបំណង: ចូលប្រើប្រាស់, ពិនិត្យលេខ, រក្សាទុក user ឯកលក្ខណ៍
// ═══════════════════════════════════════════════════════════════════

// ===== LOGIN.HTML - LOGIN PAGE INITIALIZATION =====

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

  // Attach password toggle listeners
  const toggleBtns = document.querySelectorAll('.toggle-password');
  toggleBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      const fieldId = this.getAttribute('data-target');
      if (fieldId) {
        togglePasswordVisibility(fieldId);
      }
    });
  });
});

// ═══════════════════════════════════════════════════════════════════
// ១. អនុគមន៍: togglePasswordVisibility()
// ម្តងនេះ: បង្វិលលេងលុងលម្អិត/លាក់
// ពិពណ៌នា: បង្វិលចក្ខុលម្អិត ដើម្បីបង្ហាញឬលាក់លេងលុង
// ═══════════════════════════════════════════════════════════════════
function togglePasswordVisibility(fieldId) {
  const field = document.getElementById(fieldId);
  const toggle = document.querySelector(`.toggle-password[data-target="${fieldId}"]`);

  if (field.type === 'password') {
    field.type = 'text';
    if (toggle) toggle.textContent = '👁️‍🗨️';
  } else {
    field.type = 'password';
    if (toggle) toggle.textContent = '👁️';
  }
}

// ═══════════════════════════════════════════════════════════════════
// ២. អនុគមន៍: showError()
// ម្តងនេះ: បង្ហាញសារលម្អិត
// ពិពណ៌នា: បង្ហាញលម្អិតកំហុស, ចលនា, ហើយលាក់ដោយស្វ័យប្រវត្ត
// ═══════════════════════════════════════════════════════════════════
function showError(message) {
  const errorDiv = document.getElementById('errorMessage');
  if (errorDiv) {
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
    
    // Trigger shake animation
    errorDiv.classList.remove('shake');
    void errorDiv.offsetWidth; // Trigger reflow
    errorDiv.classList.add('shake');
  }
}
