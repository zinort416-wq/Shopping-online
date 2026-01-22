// ═══════════════════════════════════════════════════════════════════
// ឯកសារ: products.html - ទំព័របញ្ជីផលិតផល
// គោលបំណង: បង្ហាញផលិតផល, ស្វាងរក, ស៊ីង, ធ្វើតម្រងថ្នាក់ក្រុម
// ═══════════════════════════════════════════════════════════════════

// ===== PRODUCTS.HTML - PRODUCTS PAGE INITIALIZATION =====

// ═══════════════════════════════════════════════════════════════════
// ១. អនុគមន៍: loadProductVariantsFromAdminStorage()
// ម្តងនេះ: ផ្ទុក ម៉ាក ផលិតផល ពី Admin ផ្ទុក
// ពិពណ៌នា: អ្នកប្រើប្រាស់អាច មើល/ជ្រើស ប៉ុន្តែមិនកែសម្រួល
// ═══════════════════════════════════════════════════════════════════
function loadProductVariantsFromAdminStorage() {
  const stored = localStorage.getItem('adminProductVariants');
  if (stored) {
    try {
      const storedProducts = JSON.parse(stored);
      storedProducts.forEach(storedProduct => {
        const currentProduct = products.find(p => p.id === storedProduct.id);
        if (currentProduct) {
          // ចម្លងប្រភេទ ម៉ាក (អានតែប៉ុណ្ណាក្នេង សម្រាប់អ្នកប្រើប្រាស់)
          Object.keys(storedProduct).forEach(key => {
            if (Array.isArray(storedProduct[key]) && key !== 'specs') {
              currentProduct[key] = storedProduct[key];
            }
          });
        }
      });
    } catch (e) {
      console.error('Error loading stored variants:', e);
    }
  }
}

document.addEventListener("DOMContentLoaded", function() {
  // ផ្ទុក ម៉ាក ដែលផ្តល់ដោយ Admin ជាលើក ដំបូង
  loadProductVariantsFromAdminStorage();

  // ពិនិត្យលេខ ស្វាងរក ពី URL parameter
  const params = new URLSearchParams(window.location.search);
  const searchQuery = params.get('search');
  
  if (searchQuery) {
    // ប្រើប្រាស់ ស្វាងរក ប្រសិនបើ មាន ស្វាងរក
    if (typeof searchProducts === 'function') {
      searchProducts(decodeURIComponent(searchQuery));
    }
    
    // ធ្វើឱ្យប្រាប់ផ្នែក ស្វាងរក ដែលបង្ហាញ ស្វាងរក
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
      searchInput.value = decodeURIComponent(searchQuery);
    }
    
    // ពិពណ៌នា លទ្ធផល ស្វាងរក
    const pageTitle = document.querySelector('h1');
    if (pageTitle) {
      pageTitle.textContent = `Search Results for "${decodeURIComponent(searchQuery)}"`;
    }
  } else {
    // Create filter UI if no search query
    if (typeof createFilterUI === 'function') {
      createFilterUI();
    }
  }

  // Initialize AOS with optimized settings
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 300,
      once: true,
      offset: 50,
      disable: false
    });
  }
});

