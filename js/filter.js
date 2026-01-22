// ═══════════════════════════════════════════════════════════════════
// ឯកសារ: filter.js - ស្វាងរក, ធ្វើតម្រង, ស៊ីង ផលិតផល
// គោលបំណង: ដាច់ផលិតផល ដោយ ក្រុម/ស៊ីង/ស្វាងរក
// ═══════════════════════════════════════════════════════════════════

let filteredProducts = [...products];

// ═══════════════════════════════════════════════════════════════════
// ១. អនុគមន៍: filterByCategory(category)
// └─ ត្រូវលេខ: category filter buttons
// └─ ប៉ារ៉ាម៉ែត្រ: category (String) "Electronics", "Fashion", etc.
// └─ ឡើងផ្ទុក: filteredProducts array
// └─ អំណាច: filterByCategory("Electronics")
// └─ ទិន្នន័យលទ្ធផល: grid updated with category items
// ═══════════════════════════════════════════════════════════════════
function filterByCategory(category) {
  if (category === "All") {
    // បង្ហាញ ផលិតផលទាំងអស់
    filteredProducts = [...products];
  } else {
    // គណនា ផលិតផល ដែលដូច ក្រុម
    filteredProducts = products.filter(p => p.category === category);
  }
  renderFilteredProducts();
}

// ═══════════════════════════════════════════════════════════════════
// २. អនុគមន៍: searchProducts(query)
// └─ ត្រូវលេខ: search input field
// └─ ប៉ារ៉ាម៉ែត្រ: query (String) "laptop", "shirt", "ឡាប់ថូប", etc. (supports Khmer, English)
// └─ ឡើងផ្ទុក: filteredProducts array
// └─ អំណាច: searchProducts("laptop") or searchProducts("ឡាប់ថូប")
// └─ ទិន្នន័យលទ្ធផល: matching products displayed (works with Khmer!)
// └─ ស្វាងរក: name OR category match (case-insensitive, Unicode-aware)
// ═══════════════════════════════════════════════════════════════════
function searchProducts(query) {
  // រក្សាលក្ខខណ្ឌ Khmer និង English ដោយប្រើ toLocaleLowerCase ដែលគាំទុ Unicode
  query = query.trim();
  if (!query) {
    filteredProducts = products;
    renderFilteredProducts();
    return;
  }
  
  // ស្វាងរក ដោយប្រើ toLocaleLowerCase ដែលគាំទុ Unicode characters (Khmer, English, etc.)
  filteredProducts = products.filter(p => {
    // ពិនិត្យ ឈ្មោះ និង ក្រុម ដោយប្រើ toLocaleLowerCase (case-insensitive)
    const nameMatch = p.name.toLocaleLowerCase().includes(query.toLocaleLowerCase());
    const categoryMatch = p.category.toLocaleLowerCase().includes(query.toLocaleLowerCase());
    return nameMatch || categoryMatch;
  });
  renderFilteredProducts();
}

// ═══════════════════════════════════════════════════════════════════
// ३. អនុគមន៍: sortProducts(sortBy)
// └─ ត្រូវលេខ: sort dropdown selector
// └─ ប៉ារ៉ាម៉ែត្រ: sortBy (String) "price-low", "price-high", "name"
// └─ ឡើងផ្ទុក: filteredProducts array (sorted)
// └─ អំណាច: sortProducts("price-low")
// └─ ទិន្នន័យលទ្ធផល: sorted product list
// ═══════════════════════════════════════════════════════════════════
function sortProducts(sortBy) {
  if (sortBy === "price-low") {
    // តម្លៃ រसे ទាប ដល់ខ្ពស់
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-high") {
    // តម្លៃ ខ្ពស់ ដល់ ទាប
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sortBy === "name") {
    // ឈ្មោះ A-Z
    filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
  }
  renderFilteredProducts();
}

// ═══════════════════════════════════════════════════════════════════
// ४. អនុគមន៍: renderFilteredProducts()
// └─ ត្រូវលេខ: called by filterByCategory, searchProducts, sortProducts
// └─ ប៉ារ៉ាម៉ែត្រ: None
// └─ ឡើងផ្ទុក: filteredProducts array
// └─ អំណាច: renderFilteredProducts()
// └─ ទិន្នន័យលទ្ធផល: DOM updated, grid redrawn
// ═══════════════════════════════════════════════════════════════════
function renderFilteredProducts() {
  const productList = document.getElementById("productList");
  productList.innerHTML = "";

  if (filteredProducts.length === 0) {
    // បង្ហាញ "គ្មាន ផលិតផល ដែលរក" ប្រសិនបើ ទទេ
    productList.innerHTML = `
      <div class="col-12 text-center mt-5">
        <h4>No products found</h4>
        <p>Try adjusting your search or filter</p>
      </div>
    `;
    return;
  }

  filteredProducts.forEach(product => {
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
          <div class="product-specs">${specs}</div>
          <p class="product-description">${product.description || ''}</p>
          <div class="product-price">$${product.price}</div>
          <div class="product-buttons">
            <button class="btn-add-cart" onclick="addToCart(${product.id})" data-i18n="add-to-cart">
              Add to Cart
            </button>
            <button class="btn-view-details" onclick="viewProductDetail(${product.id})" data-i18n="view-details">
              View Details
            </button>
          </div>
        </div>
      </div>
    `;
  });

  // Reinitialize AOS for new elements
  if (typeof AOS !== 'undefined') {
    AOS.refresh();
  }
}

// Get unique categories
function getCategories() {
  return [...new Set(products.map(p => p.category))];
}

// Create filter UI
function createFilterUI() {
  const filterContainer = document.getElementById("filterContainer");
  if (!filterContainer) return;

  const categories = getCategories();
  let html = `
    <div class="row mb-4">
      <div class="col-md-4">
        <div class="input-group">
          <input type="text" class="form-control" id="searchInput" placeholder="Search products..." data-i18n-placeholder="search-products">
          <button class="btn btn-primary" onclick="searchProducts(document.getElementById('searchInput').value)" data-i18n="search">Search</button>
        </div>
      </div>
      <div class="col-md-4">
        <select class="form-select" id="categoryFilter" onchange="filterByCategory(this.value)">
          <option value="All" data-i18n="all-categories">All Categories</option>
  `;

  categories.forEach(cat => {
    html += `<option value="${cat}">${cat}</option>`;
  });

  html += `
        </select>
      </div>
      <div class="col-md-4">
        <select class="form-select" onchange="sortProducts(this.value)">
          <option value="">Sort By</option>
          <option value="name">Name (A-Z)</option>
          <option value="price-low">Price (Low to High)</option>
          <option value="price-high">Price (High to Low)</option>
        </select>
      </div>
    </div>
  `;

  filterContainer.innerHTML = html;
}

// Search on Enter key
document.addEventListener("DOMContentLoaded", function() {
  const searchInput = document.getElementById("searchInput");
  if (searchInput) {
    searchInput.addEventListener("keypress", function(e) {
      if (e.key === "Enter") {
        searchProducts(this.value);
      }
    });
  }
});
