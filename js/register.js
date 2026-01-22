// ===== REGISTER PAGE - PASSWORD TOGGLE & STRENGTH CHECKER =====

document.addEventListener("DOMContentLoaded", function() {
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

  // Attach password strength checker
  const passwordField = document.getElementById('regPassword');
  if (passwordField) {
    passwordField.addEventListener('input', checkPasswordStrength);
  }
});

// Toggle password visibility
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

// Check password strength
function checkPasswordStrength() {
  const password = document.getElementById('regPassword').value;
  const strengthIndicator = document.getElementById('strengthIndicator');
  const strengthText = document.getElementById('strengthText');

  let strengthLevel = 'Weak';
  let strengthColor = '#ff6b6b';

  if (password.length >= 8) {
    if (/[A-Z]/.test(password) && /[0-9]/.test(password) && /[^a-zA-Z0-9]/.test(password)) {
      strengthLevel = 'Strong';
      strengthColor = '#51cf66';
    } else if (/[A-Z]/.test(password) || /[0-9]/.test(password)) {
      strengthLevel = 'Medium';
      strengthColor = '#ffa94d';
    }
  }

  if (strengthIndicator) {
    strengthIndicator.style.backgroundColor = strengthColor;
    strengthIndicator.style.width = (password.length / 15) * 100 + '%';
  }

  if (strengthText) {
    strengthText.textContent = 'Password strength: ' + strengthLevel;
}
}
