// ═══════════════════════════════════════════════════════════════════
// ឯកសារ: header.js - ក្បាលលេខ + Footer + Navigation
// គោលបំណង: គ្រប់គ្រង ក្បាលលេខ, Footer, ស្វាងរក, ឯកលក្ខណ៍
// └─ ត្រូវលេខ: ទាំងអស់ HTML ឯកសារ (shared header)
// └─ ឡើងផ្ទុក: innerHTML ដាច់ផ្នែក, navigation links, search
// └─ ប្រើប្រាស់: document.addEventListener('DOMContentLoaded')
// ═══════════════════════════════════════════════════════════════════

// Header and Footer Management with SONY Theme

document.addEventListener('DOMContentLoaded', function() {
  // ✅ ត្រូវលេខ: Create header ប្រសិនបើ មិនមាន រួច
  const headerContainer = document.getElementById('headerContainer');
  
  if (headerContainer && !document.querySelector('.modern-navbar')) {
    const headerHTML = `
      <nav class="modern-navbar navbar navbar-expand-lg">
        <div class="container-fluid">
          <!-- Logo on Left -->
          <a class="navbar-brand brand-logo" href="index.html">
            <span class="brand-icon">🛍️</span>
            <span class="brand-text">Online Shopping</span>
          </a>

          <!-- Hamburger Toggle (Mobile) -->
          <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span class="navbar-toggler-icon"></span>
          </button>

          <!-- Centered Menu & Right Icons -->
          <div class="collapse navbar-collapse" id="navbarNav">
            <!-- ═════════════════════════════════════════════════════ -->
            <!-- Menu Items Centered - Navigation Links -->
            <!-- ═════════════════════════════════════════════════════ -->
            <ul class="navbar-nav nav-menu mx-auto">
              <li class="nav-item">
                <a class="nav-link nav-item-link" href="index.html" data-i18n="nav-home">Home</a>
              </li>
              <li class="nav-item">
                <a class="nav-link nav-item-link" href="about.html" data-i18n="nav-about">About</a>
              </li>
              <li class="nav-item">
                <a class="nav-link nav-item-link" href="products.html" data-i18n="nav-products">Products</a>
              </li>
              <li class="nav-item">
                <a class="nav-link nav-item-link" href="gallery.html" data-i18n="nav-gallery">Gallery</a>
              </li>
              <li class="nav-item">
                <a class="nav-link nav-item-link" href="contact.html" data-i18n="nav-contact">Contact</a>
              </li>
            </ul>

            <!-- ═════════════════════════════════════════════════════ -->
            <!-- Right Icons Section - Search, Cart, User -->
            <!-- ═════════════════════════════════════════════════════ -->
            <div class="navbar-icons ms-auto">
              <!-- ═══ Search Bar ═══ -->
              <!-- ត្រូវលេខ: products.html, search results -->
              <div class="search-container">
                <input type="text" id="searchInput" class="search-input" placeholder="Search products..." data-i18n-placeholder="search-products">
                <button id="searchBtn" class="search-btn" title="Search">🔍</button>
              </div>
              
              <!-- Dark Mode Toggle -->
              <button id="darkModeToggle" class="nav-icon dark-mode-toggle" title="Toggle Dark Mode" aria-label="Toggle Dark Mode">
                🌙
              </button>
              
              <!-- Language Select -->
              <select id="languageSelect" class="language-select" title="Select Language">
                <option value="en">English</option>
                <option value="km">ខ្មែរ</option>
              </select>
              
              <!-- Shopping Cart -->
              <a href="cart.html" class="nav-icon cart-icon" title="Shopping Cart">
                🛒
                <span class="cart-count">0</span>
              </a>
              
              <!-- Login -->
              <a href="login.html" class="nav-icon" title="Login">👤</a>
            </div>
          </div>
        </div>
      </nav>
    `;
    headerContainer.innerHTML = headerHTML;
    
    // Add active link indicator
    updateActiveLink();
    window.addEventListener('hashchange', updateActiveLink);
    
    // Reapply translations to navbar after it's created
    if (typeof applyTranslations === 'function') {
      setTimeout(() => applyTranslations(), 50);
    }
    
    // Setup language selector in navbar
    const langSelect = document.getElementById('languageSelect');
    if (langSelect) {
      const currentLang = localStorage.getItem('language') || 'en';
      langSelect.value = currentLang;
      langSelect.addEventListener('change', function() {
        if (typeof setLanguage === 'function') {
          setLanguage(this.value);
        } else {
          localStorage.setItem('language', this.value);
          location.reload();
        }
      });
    }

    // Setup dark mode toggle
    initDarkModeToggle();
    
    // Setup search bar
    initSearchBar();
  }

  // Only create footer if it doesn't already exist
  const footerContainer = document.getElementById('footerContainer');
  
  if (footerContainer && !document.querySelector('footer')) {
    const footerHTML = `
      <footer>
        <div class="footer-content">
          <div class="footer-section">
            <h3 data-i18n="footer-about">Online Shopping</h3>
            <p>Discover quality products at great prices. Your trusted online shopping destination.</p>
            <div class="social-links">
              <a href="https://instagram.com" target="_blank" title="Instagram">📷</a>
              <a href="https://facebook.com" target="_blank" title="Facebook">f</a>
              <a href="https://tiktok.com" target="_blank" title="TikTok">🎵</a>
              <a href="https://youtube.com" target="_blank" title="YouTube">▶️</a>
              <a href="https://twitter.com" target="_blank" title="Twitter">𝕏</a>
            </div>
          </div>
          
          <div class="footer-section">
            <h3 data-i18n="footer-products">Quick Links</h3>
            <a href="index.html" data-i18n="nav-home">Home</a>
            <a href="about.html" data-i18n="nav-about">About</a>
            <a href="products.html" data-i18n="nav-products">Products</a>
            <a href="gallery.html" data-i18n="nav-gallery">Gallery</a>
            <a href="contact.html" data-i18n="nav-contact">Contact</a>
          </div>
          
          <div class="footer-section">
            <h3 data-i18n="footer-support">Support</h3>
            <a href="contact.html" data-i18n="contact-us">Contact Us</a>
            <a href="#">FAQs</a>
            <a href="#">Returns</a>
            <a href="#">Shipping Info</a>
          </div>
          
          <div class="footer-section">
            <h3 data-i18n="footer-contact">Services</h3>
            <a href="#">Camera Sales</a>
            <a href="#">Maintenance</a>
            <a href="#">Workshops</a>
            <a href="#">Trade-In Program</a>
          </div>
        </div>
        
        <div class="footer-bottom">
          <p data-i18n="copyright">© 2025 Online Shopping — All Rights Reserved.</p>
        </div>
      </footer>
    `;
    footerContainer.innerHTML = footerHTML;
    
    // Reapply translations to footer after it's created
    if (typeof applyTranslations === 'function') {
      setTimeout(() => applyTranslations(), 50);
    }
  }

  // Handle scroll effects on navbar
  window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.modern-navbar');
    if (navbar) {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }
  });

  // Update cart count
  updateCartCount();
});

function updateActiveLink() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-item-link');
  
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

function updateCartCount() {
  const cartItems = JSON.parse(localStorage.getItem('cart')) || [];
  const cartCount = document.querySelector('.cart-count');
  if (cartCount) {
    cartCount.textContent = cartItems.length;
  }
}

// Listen for cart updates
window.addEventListener('cartUpdated', updateCartCount);
  const navbar = document.querySelector('.modern-navbar');
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  
  if (navbar) {
    if (scrollTop > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  
  lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;


// Add ripple effect to nav links and initialize header on page load
document.addEventListener('DOMContentLoaded', function() {
  // Only create header if not already in container (prevents duplication)
  const headerContainer = document.getElementById('headerContainer');
  if (headerContainer && headerContainer.children.length === 0) {
    const header = createHeader();
    headerContainer.appendChild(header);
  }
  
  // Create footer if footer container exists
  const footerContainer = document.getElementById('footerContainer');
  if (footerContainer && footerContainer.children.length === 0 && typeof createFooter === 'function') {
    const footer = createFooter();
    footerContainer.appendChild(footer);
  }
  
  // Nav link animations
  const navLinks = document.querySelectorAll('.nav-item-link');
  navLinks.forEach(link => {
    link.addEventListener('mouseenter', function() {
      this.classList.add('active-glow');
    });
    link.addEventListener('mouseleave', function() {
      this.classList.remove('active-glow');
    });
  });
  
  // Cart badge update on cart changes
  window.addEventListener('storage', function(e) {
    if (e.key === 'cart') {
      updateCartBadge();
    }
  });
});

// ===== DARK MODE FUNCTIONALITY =====
function initDarkModeToggle() {
  const darkModeToggle = document.getElementById('darkModeToggle');
  const isDarkMode = localStorage.getItem('darkMode') === 'true';
  
  // Apply saved dark mode preference
  if (isDarkMode) {
    document.documentElement.setAttribute('data-theme', 'dark');
    if (darkModeToggle) darkModeToggle.textContent = '☀️';
  }
  
  // Add toggle event listener
  if (darkModeToggle) {
    darkModeToggle.addEventListener('click', function(e) {
      e.preventDefault();
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('darkMode', newTheme === 'dark');
      darkModeToggle.textContent = newTheme === 'dark' ? '☀️' : '🌙';
    });
  }
}

// ===== SEARCH FUNCTIONALITY =====
function initSearchBar() {
  const searchInput = document.getElementById('searchInput');
  const searchBtn = document.getElementById('searchBtn');
  
  if (searchBtn) {
    searchBtn.addEventListener('click', performSearch);
  }
  
  if (searchInput) {
    searchInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        performSearch();
      }
    });
  }
}

function performSearch() {
  const searchInput = document.getElementById('searchInput');
  const query = searchInput ? searchInput.value.trim() : ''; // Keep original case for Khmer support
  
  if (!query) {
    alert('Please enter a search term');
    return;
  }
  
  // Store search query in localStorage (preserved for Khmer support)
  localStorage.setItem('searchQuery', query);
  
  // Redirect to products page with URL encoding (works with Khmer)
  window.location.href = 'products.html?search=' + encodeURIComponent(query);
}

