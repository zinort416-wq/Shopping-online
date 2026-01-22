// ═══════════════════════════════════════════════════════════════════
// ឯកសារ: custom-alert.js
// គោលបំណង: បង្ហាញ alert modal ដែលទំនើប (Modern Custom Alert)
// ═══════════════════════════════════════════════════════════════════

// អនុគមន៍ៈ showCustomAlert(title, message, buttons, type)
// ពណ៌នា: បង្ហាញ alert modal ដែលមាន title, message, buttons, icon
// ប៉ារ៉ាម៉ែត្រ:
//   - title (string): ចំណងជើង (ឧ. "Warning", "Success", "Error")
//   - message (string): ខ្ទង់ (ឧ. "You must log in first!")
//   - buttons (array): ប៊ូតុង [{text: "OK", action: callback}]
//   - type (string): "warning", "error", "success", "info"
// ឧទាហរណ៍:
//   showCustomAlert("Warning", "You must log in!", [{text: "OK", action: () => {}}])
function showCustomAlert(title, message, buttons = [{text: "OK", action: () => {}}], type = "warning") {
  // Create overlay if doesn't exist
  let overlay = document.getElementById('customAlertOverlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'customAlertOverlay';
    overlay.className = 'custom-alert-overlay';
    document.body.appendChild(overlay);
  }

  // Get icon based on type
  const icons = {
    warning: '⚠️',
    error: '❌',
    success: '✅',
    info: 'ℹ️'
  };

  // Create modal HTML
  const buttonsHTML = buttons.map((btn, idx) => {
    const className = btn.className || (idx === 0 ? 'custom-alert-btn-primary' : 'custom-alert-btn-secondary');
    return `<button class="custom-alert-btn ${className}" data-index="${idx}">${btn.text}</button>`;
  }).join('');

  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  
  const modalHTML = `
    <div class="custom-alert-modal ${isDark ? 'dark' : ''}">
      <span class="custom-alert-icon">${icons[type] || '⚠️'}</span>
      <h3 class="custom-alert-title">${title}</h3>
      <p class="custom-alert-message">${message}</p>
      <div class="custom-alert-buttons">
        ${buttonsHTML}
      </div>
    </div>
  `;

  overlay.innerHTML = modalHTML;
  overlay.classList.add('show');

  // Attach click handlers to buttons
  const buttonElements = overlay.querySelectorAll('.custom-alert-btn');
  buttonElements.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      if (buttons[idx] && buttons[idx].action) {
        buttons[idx].action();
      }
      overlay.classList.remove('show');
    });
  });

  // Close on overlay click
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      overlay.classList.remove('show');
    }
  });

  // Handle dark theme changes
  const observer = new MutationObserver(() => {
    const modal = overlay.querySelector('.custom-alert-modal');
    const currentDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (currentDark) {
      modal.classList.add('dark');
    } else {
      modal.classList.remove('dark');
    }
  });

  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme']
  });
}

// Shortcut functions
function showAlert(title, message) {
  showCustomAlert(title, message, [{text: "OK", action: () => {}}], "info");
}

function showWarning(title, message) {
  showCustomAlert(title, message, [{text: "OK", action: () => {}}], "warning");
}

function showError(title, message) {
  showCustomAlert(title, message, [{text: "OK", action: () => {}}], "error");
}

function showSuccess(title, message) {
  showCustomAlert(title, message, [{text: "OK", action: () => {}}], "success");
}

// Confirm dialog
function showConfirm(title, message, onConfirm, onCancel) {
  showCustomAlert(title, message, [
    {text: "Confirm", action: onConfirm, className: "custom-alert-btn-primary"},
    {text: "Cancel", action: onCancel, className: "custom-alert-btn-secondary"}
  ], "info");
}
