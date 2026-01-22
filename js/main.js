// ═══════════════════════════════════════════════════════════════════
// ឯកសារ: main.js - ផលិតផល Grid Display + Sorting + Search
// គោលបំណង: គូរផលិតផល, ស៊ីង, ស្វាងរក
// ═══════════════════════════════════════════════════════════════════

const productList = document.getElementById("productList");

// ═══════════════════════════════════════════════════════════════════
// ១. អនុគមន៍: renderProducts(productsToRender)
// └─ ត្រូវលេខ: product page, index page, search results
// └─ ប៉ារ៉ាម៉ែត្រ: productsToRender = [products] (optional)
// └─ ឡើងផ្ទុក: products sorted, filtered
// └─ អំណាច: renderProducts() ឬ renderProducts(filteredProducts)
// └─ ទិន្នន័យលទ្ធផល: DOM grid with product cards
// └─ ឧបក្រម: Sorting (price, name, newest)
// ═══════════════════════════════════════════════════════════════════
function renderProducts(productsToRender = products) {
  productList.innerHTML = '';
  const sortSelect = document.getElementById("sortSelect");
  let sortedProducts = [...productsToRender];
  
  // អនុវត្ត ស៊ីង (ឧប្បនា)
  if (sortSelect) {
    const sortValue = sortSelect.value;
    
    switch(sortValue) {
      case 'price-low':
        // តម្លៃ រसे ទាប ដល់ខ្ពស់
        sortedProducts.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        // តម្លៃ ខ្ពស់ ដល់ ទាប
        sortedProducts.sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        // ឈ្មោះ A-Z
        sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name-desc':
        // ឈ្មោះ Z-A
        sortedProducts.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case 'newest':
        // ថ្មីលម្អិត (ID ធំ)
        sortedProducts.sort((a, b) => b.id - a.id);
        break;
      case 'featured':
      default:
        sortedProducts = [...productsToRender];
    }
  }
  
  // គូរ ផលិតផល ដែលមាន SONY ប្រធាន រចនាសម្ព័ន្ធ
  sortedProducts.forEach((product, index) => {
    const currentLang = getCurrentLanguage();
    const translatedCategory = translateCategory(product.category);
    const specs = product.specs ? product.specs.slice(0, 4).map(spec => {
      const translatedSpec = typeof translateProductSpec === 'function' ? translateProductSpec(spec, currentLang) : spec;
      return `<span>${translatedSpec}</span>`;
    }).join('') : '';
    
    productList.innerHTML += `
      <div class="product-card" data-aos="zoom-in">
        <div class="product-image-container">
          <img src="${product.image}" 
               alt="${product.name}"
               loading="lazy"
               style="width:100%;height:100%;object-fit:cover;" 
               onerror="this.src='https://via.placeholder.com/300x225?text=${encodeURIComponent(product.name)}';">
        </div>
        <div class="product-info">
          <div class="product-category">${translatedCategory}</div>
          <h3 class="product-name">${product.name}</h3>
          ${specs ? `<div class="product-specs">${specs}</div>` : ''}
          ${product.description ? `<p class="product-description">${product.description}</p>` : ''}
          <div class="product-price">
            $${product.price}
          </div>
          <div class="product-buttons">
            <button class="btn-add-cart" onclick="addToCart(${product.id})" data-i18n="add-to-cart">
              Add to Cart
            </button>
            <button class="btn-view-details" onclick="window.location.href='product-detail.html?id=${product.id}'" data-i18n="view-details">
              View Details
            </button>
          </div>
        </div>
      </div>
    `;
  });
  
  // Update product count
  const productCount = document.getElementById("productCount");
  if (productCount) {
    productCount.textContent = sortedProducts.length;
  }
  
  // Apply translations to newly created elements
  if (typeof applyTranslations === 'function') {
    applyTranslations();
  }
  // Reinitialize AOS for new elements
  if (typeof AOS !== 'undefined') {
    AOS.refresh();
  }
}

// Initial render
renderProducts();

// Add sort event listener
document.addEventListener("DOMContentLoaded", function() {
  const sortSelect = document.getElementById("sortSelect");
  if (sortSelect) {
    sortSelect.addEventListener("change", () => renderProducts());
  }
});

// Add to Cart Function
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  // For products without selected variants (from product list)
  const existingItem = cart.find(item => item.id === productId && !item.variantKey);

  if (existingItem) {
    existingItem.quantity = (existingItem.quantity || existingItem.qty || 1) + 1;
    delete existingItem.qty; // Update to use new property name
  } else {
    cart.push({
      id: productId,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  
  // Show notification
  showNotification(`✅ ${product.name} added to cart!`);
  
  // Update cart badge
  if (typeof updateCartBadge === 'function') {
    updateCartBadge();
  }
}

// Enhanced notification function
function showNotification(message) {
  const notification = document.createElement('div');
  notification.className = 'alert alert-success position-fixed top-0 end-0 m-3';
  notification.style.zIndex = '9998';
  notification.style.minWidth = '300px';
  notification.style.animation = 'slideInRight 0.4s ease';
  notification.textContent = message;
  document.body.appendChild(notification);
  
  // Add animation
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideInRight {
      from { transform: translateX(400px); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOutRight {
      from { transform: translateX(0); opacity: 1; }
      to { transform: translateX(400px); opacity: 0; }
    }
  `;
  document.head.appendChild(style);
  
  setTimeout(() => {
    notification.style.animation = 'slideOutRight 0.4s ease';
    setTimeout(() => notification.remove(), 400);
  }, 2500);
}
// Image Modal Functions
function openImageModal(imageSrc, productName) {
  const modal = document.getElementById("imageModal");
  const modalImage = document.getElementById("modalImage");
  const imageInfo = document.getElementById("imageInfo");
  
  modalImage.src = imageSrc;
  imageInfo.textContent = productName;
}

// Dark Mode Toggle
function toggleDark() {
  const body = document.body;
  const darkModeIcon = document.getElementById("darkModeIcon");
  
  body.classList.toggle("dark-mode");
  
  // Update icon
  if (body.classList.contains("dark-mode")) {
    darkModeIcon.textContent = "☀️";
    localStorage.setItem("darkMode", "true");
  } else {
    darkModeIcon.textContent = "🌙";
    localStorage.setItem("darkMode", "false");
  }
}

// Load dark mode preference
document.addEventListener("DOMContentLoaded", function() {
  const darkMode = localStorage.getItem("darkMode") === "true";
  if (darkMode) {
    document.body.classList.add("dark-mode");
    const darkModeIcon = document.getElementById("darkModeIcon");
    if (darkModeIcon) {
      darkModeIcon.textContent = "☀️";
    }
  }
});

// View product details
function viewProductDetail(productId) {
  const product = products.find(p => p.id === productId);
  if (product) {
    // Store product in localStorage and navigate to detail page
    localStorage.setItem('selectedProduct', JSON.stringify(product));
    window.location.href = 'product-detail.html?id=' + productId;
  }
}

