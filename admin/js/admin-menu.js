/* ═══════════════════════════════════════════════════════════════ */
/* ADMIN MENU JS - ម៉ឺនុយ admin ដាច់ដោយឡែក */
/* ═══════════════════════════════════════════════════════════════ */

// 📍 Initialize Admin Menu
// ────────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', function() {
  initializeAdminMenu();
  setupMenuEvents();
  updateAdminInfo();
  console.log('✅ Admin Menu JS loaded');
});

// ═══════════════════════════════════════════════════════════════
// MENU INITIALIZATION
// ═══════════════════════════════════════════════════════════════

function initializeAdminMenu() {
  const navBtns = document.querySelectorAll('.admin-nav-btn');

  navBtns.forEach(btn => {
    const section = btn.getAttribute('data-section');

    btn.addEventListener('click', function(e) {
      e.preventDefault();

      // Remove active class from all buttons
      navBtns.forEach(b => b.classList.remove('active'));

      // Add active class to clicked button
      this.classList.add('active');

      // Switch section
      showSection(section);

      // Log action
      console.log(`📍 Menu clicked: ${section}`);
    });
  });

  console.log('✅ Menu buttons initialized');
}

// ═══════════════════════════════════════════════════════════════
// SECTION SWITCHING - ប្តូរផ្នែក
// ═══════════════════════════════════════════════════════════════

function showSection(sectionName) {
  // Hide all sections
  const sections = document.querySelectorAll('.admin-section');
  sections.forEach(section => {
    section.classList.remove('active');
  });

  // Show selected section
  const targetSection = document.getElementById(sectionName + '-section');
  if (targetSection) {
    targetSection.classList.add('active');
    console.log(`✅ Section displayed: ${sectionName}`);

    // Load data when section is shown
    loadSectionData(sectionName);
  } else {
    console.error(`❌ Section not found: ${sectionName}-section`);
  }
}

function loadSectionData(sectionName) {
  switch (sectionName) {
    case 'dashboard':
      loadDashboardData();
      break;
    case 'products':
      loadProductsData();
      break;
    case 'orders':
      loadOrdersData();
      break;
    case 'users':
      loadUsersData();
      break;
    case 'settings':
      loadSettingsData();
      break;
  }
}

// ═══════════════════════════════════════════════════════════════
// ADMIN INFO DISPLAY
// ═══════════════════════════════════════════════════════════════

function updateAdminInfo() {
  const user = JSON.parse(localStorage.getItem('currentUser') || 'null');

  if (!user) {
    console.error('❌ No user found');
    return;
  }

  const adminNameEl = document.getElementById('adminName');
  if (adminNameEl) {
    const displayName = user.firstName || user.email;
    adminNameEl.textContent = `👤 ${displayName}`;
    adminNameEl.title = `Admin Level: ${user.role}`;
    console.log(`✅ Admin info updated: ${displayName}`);
  }
}

// ═══════════════════════════════════════════════════════════════
// MENU EVENT SETUP
// ═══════════════════════════════════════════════════════════════

function setupMenuEvents() {
  // Logout button
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', handleLogout);
  }

  // Set dashboard as default on load
  const dashboardBtn = document.querySelector('[data-section="dashboard"]');
  if (dashboardBtn) {
    dashboardBtn.click();
  }
}

function handleLogout() {
  // Confirm logout
  if (!confirm('Are you sure you want to logout?')) {
    return;
  }

  // Clear user session
  localStorage.removeItem('currentUser');
  console.log('🚪 User logged out');

  // Redirect to login
  setTimeout(() => {
    window.location.href = '../login.html';
  }, 500);
}

// ═══════════════════════════════════════════════════════════════
// DATA LOADING FUNCTIONS
// ═══════════════════════════════════════════════════════════════

function loadDashboardData() {
  console.log('📊 Loading dashboard data...');
  // Dashboard loading is handled by admin-dashboard.js
}

function loadProductsData() {
  console.log('📦 Loading products data...');
  const products = JSON.parse(localStorage.getItem('products') || '[]');
  console.log(`✅ Loaded ${products.length} products`);
}

function loadOrdersData() {
  console.log('🛍️ Loading orders data...');
  const orders = JSON.parse(localStorage.getItem('orders') || '[]');
  console.log(`✅ Loaded ${orders.length} orders`);
}

function loadUsersData() {
  console.log('👥 Loading users data...');
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  console.log(`✅ Loaded ${users.length} users`);
}

function loadSettingsData() {
  console.log('⚙️ Loading settings data...');
  const settings = JSON.parse(localStorage.getItem('storeSettings') || '{}');
  
  // Pre-fill settings form
  document.getElementById('storeName').value = settings.name || '';
  document.getElementById('storeEmail').value = settings.email || '';
  document.getElementById('storePhone').value = settings.phone || '';

  console.log('✅ Settings loaded');
}

// ═══════════════════════════════════════════════════════════════
// MENU STYLING & ANIMATIONS
// ═══════════════════════════════════════════════════════════════

// Add smooth transitions when switching sections
const style = document.createElement('style');
style.textContent = `
  .admin-section {
    animation: fadeIn 0.3s ease-in-out;
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .admin-nav-btn {
    position: relative;
    overflow: hidden;
  }

  .admin-nav-btn::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: rgba(255, 255, 255, 0.1);
    transition: left 0.3s ease;
  }

  .admin-nav-btn:hover::before {
    left: 100%;
  }

  .admin-logout-btn {
    position: relative;
    overflow: hidden;
  }

  .admin-logout-btn::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.2);
    transition: left 0.3s ease;
  }

  .admin-logout-btn:hover::before {
    left: 100%;
  }
`;
document.head.appendChild(style);

// ═══════════════════════════════════════════════════════════════
// UTILITY FUNCTIONS
// ═══════════════════════════════════════════════════════════════

// Get menu status
function getMenuStatus() {
  return {
    activeSection: document.querySelector('.admin-nav-btn.active')?.getAttribute('data-section'),
    user: JSON.parse(localStorage.getItem('currentUser') || 'null'),
    timestamp: new Date().toLocaleString('km-KH')
  };
}

// Log menu activity
function logMenuActivity(action) {
  const activity = {
    action,
    timestamp: new Date().toISOString(),
    user: JSON.parse(localStorage.getItem('currentUser') || 'null'),
    section: document.querySelector('.admin-section.active')?.id
  };
  console.log('📝 Menu Activity:', activity);
}

// ═══════════════════════════════════════════════════════════════
// KEYBOARD SHORTCUTS (Optional)
// ═══════════════════════════════════════════════════════════════

document.addEventListener('keydown', function(e) {
  // Alt + D: Dashboard
  if (e.altKey && e.key === 'd') {
    showSection('dashboard');
    logMenuActivity('Keyboard shortcut: Dashboard (Alt+D)');
  }
  // Alt + P: Products
  if (e.altKey && e.key === 'p') {
    showSection('products');
    logMenuActivity('Keyboard shortcut: Products (Alt+P)');
  }
  // Alt + O: Orders
  if (e.altKey && e.key === 'o') {
    showSection('orders');
    logMenuActivity('Keyboard shortcut: Orders (Alt+O)');
  }
  // Alt + U: Users
  if (e.altKey && e.key === 'u') {
    showSection('users');
    logMenuActivity('Keyboard shortcut: Users (Alt+U)');
  }
  // Alt + S: Settings
  if (e.altKey && e.key === 's') {
    showSection('settings');
    logMenuActivity('Keyboard shortcut: Settings (Alt+S)');
  }
  // Alt + L: Logout
  if (e.altKey && e.key === 'l') {
    handleLogout();
    logMenuActivity('Keyboard shortcut: Logout (Alt+L)');
  }
});

// ═══════════════════════════════════════════════════════════════
// EXPORT MENU STATUS FOR DEBUGGING
// ═══════════════════════════════════════════════════════════════

window.adminMenuStatus = getMenuStatus;
window.adminMenuActivity = logMenuActivity;

console.log('✅ Admin Menu fully initialized with all features');
