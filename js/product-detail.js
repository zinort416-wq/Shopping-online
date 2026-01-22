// ═══════════════════════════════════════════════════════════════════
// ឯកសារ: product-detail.html - ពាក្យលម្អិតផលិតផល
// គោលបំណង: បង្ហាញព័ត៌មានលម្អិតផលិតផល, បង្ហាញជម្រើស, និងគ្រប់គ្រងការលក់
// ═══════════════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════════════
// ១. អនុគមន៍: loadProductVariantsFromAdminStorage()
// ម្តងនេះ: ផ្ទុកជម្រើសផលិតផលពីការផ្ទុករបស់ Admin
// ពិពណ៌នា: អ្នកប្រើប្រាស់អាចមើល/ជ្រើស ប៉ុន្តែមិនកែសម្រួល (អានតែប៉ុណ្ណាក្នេ)
// ═══════════════════════════════════════════════════════════════════
function loadProductVariantsFromAdminStorage() {
  const stored = localStorage.getItem('adminProductVariants');
  if (stored) {
    try {
      const storedProducts = JSON.parse(stored);
      storedProducts.forEach(storedProduct => {
        const currentProduct = products.find(p => p.id === storedProduct.id);
        if (currentProduct) {
          // Copy all variant properties (read-only for users)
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

document.addEventListener('DOMContentLoaded', function() {
  // Load admin-configured variants first
  loadProductVariantsFromAdminStorage();

  // Get product ID from URL parameter
  const params = new URLSearchParams(window.location.search);
  const productId = parseInt(params.get('id'));

  // Get product from data
  const product = products.find(p => p.id === productId);

  if (product) {
    displayProductDetails(product);
    displayRelatedProducts(product);
  } else {
    // Fallback: Try to get from localStorage
    const storedProduct = localStorage.getItem('selectedProduct');
    if (storedProduct) {
      const product = JSON.parse(storedProduct);
      displayProductDetails(product);
      displayRelatedProducts(product);
    }
  }

  // Initialize AOS
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 1000,
      once: true
    });
  }
});

// ═══════════════════════════════════════════════════════════════════
// ៤. អនុគមន៍: displayProductDetails(product)
// └─ ត្រូវលេខ: ដាក់ក្នុង product-detail.html
// └─ ប៉ារ៉ាម៉ែត្រ: product (Object)
// └─ ឡើងផ្ទុក: អាច, រូបភាព, ឧបរណ៍, ម៉ាក
// └─ អំណាច: displayProductDetails(currentProduct)
// └─ ទិន្នន័យលទ្ធផល: DOM updated, ទិន្នន័យផលិតផលលាក់
// ═══════════════════════════════════════════════════════════════════
function displayProductDetails(product) {
  const currentLang = getCurrentLanguage ? getCurrentLanguage() : 'en';
  const translatedCategory = typeof translateCategory === 'function' ? translateCategory(product.category) : product.category;

  // ធ្វើឱ្យប្រាប់ផ្នែក រូបភាព ផលិតផល
  document.getElementById('detailImage').src = product.image;
  document.getElementById('detailImage').alt = product.name;

  // ធ្វើឱ្យប្រាប់ផ្នែក ក្រុម ផលិតផល
  document.getElementById('detailCategory').textContent = translatedCategory;

  // ធ្វើឱ្យប្រាប់ផ្នែក ឈ្មោះ ផលិតផល
  document.getElementById('detailName').textContent = product.name;

  // ធ្វើឱ្យប្រាប់ផ្នែក តម្លៃ
  document.getElementById('detailPrice').textContent = `$${product.price}`;

  // ធ្វើឱ្យប្រាប់ផ្នែក ពិពណ៌នា
  document.getElementById('detailDescription').textContent = product.description;

  // ធ្វើឱ្យប្រាប់ផ្នែក ឧបរណ៍
  const specsContainer = document.getElementById('detailSpecs');
  specsContainer.innerHTML = '';
  if (product.specs && product.specs.length > 0) {
    product.specs.forEach(spec => {
      const specItem = document.createElement('li');
      specItem.textContent = spec;
      specsContainer.appendChild(specItem);
    });
  }

  // ធ្វើឱ្យប្រាប់ផ្នែក ម៉ាក ជម្រើស
  renderVariantOptions(product);

  // លាក់ ផលិតផល បច្ចុប្បន្ន សម្រាប់ លក់
  window.currentProduct = product;
}

// Render product variant options (sizes, colors, storage, etc.)
function renderVariantOptions(product) {
  const variantContainer = document.getElementById('variantOptions');
  variantContainer.innerHTML = '';

  const variantTypes = {
    colors: 'Color',
    sizes: 'Size',
    storage: 'Storage',
    ram: 'RAM',
    options: 'Options',
    crust: 'Crust Type',
    temperature: 'Temperature',
    dressing: 'Dressing',
    sauce: 'Sauce',
    flavors: 'Flavor',
    scoops: 'Scoops',
    length: 'Length',
    quantity: 'Package Size',
    wood: 'Wood Type',
    finish: 'Finish',
    hairType: 'Hair Type',
    skinType: 'Skin Type',
    size: 'Size',
    extras: 'Add Extras',
    fillings: 'Fillings',
    type: 'Type',
    format: 'Format',
    language: 'Language',
    brightness: 'Brightness',
    coverage: 'Coverage',
    shades: 'Shade',
    firmness: 'Firmness'
  };

  // Create HTML for each variant type that exists for this product
  Object.entries(variantTypes).forEach(([key, label]) => {
    if (product[key] && Array.isArray(product[key]) && product[key].length > 0) {
      const html = `
        <div class="variant-group">
          <label for="${key}" class="variant-label">${label}:</label>
          <select id="${key}" class="variant-select">
            <option value="">-- Select ${label} --</option>
            ${product[key].map(option => `<option value="${option}">${option}</option>`).join('')}
          </select>
        </div>
      `;
      variantContainer.innerHTML += html;
    }
  });

  // Store selected variants
  window.selectedVariants = {};
  
  // Add event listeners to all variant selects
  variantContainer.querySelectorAll('.variant-select').forEach(select => {
    select.addEventListener('change', function() {
      window.selectedVariants[this.id] = this.value;
    });
  });
}

function displayRelatedProducts(currentProduct) {
  const relatedProducts = products
    .filter(p => p.category === currentProduct.category && p.id !== currentProduct.id)
    .slice(0, 4);

  const relatedList = document.getElementById('relatedProductsList');
  relatedList.innerHTML = '';

  relatedProducts.forEach((product, index) => {
    const currentLang = getCurrentLanguage ? getCurrentLanguage() : 'en';
    const translatedCategory = typeof translateCategory === 'function' ? translateCategory(product.category) : product.category;
    const specs = product.specs ? product.specs.slice(0, 2).map(spec => `<span>${spec}</span>`).join('') : '';

    relatedList.innerHTML += `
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

  if (relatedProducts.length === 0) {
    relatedList.innerHTML = '<p>No related products found.</p>';
  }

  // Reinitialize AOS for new elements
  if (typeof AOS !== 'undefined') {
    AOS.refresh();
  }
}

// ═══════════════════════════════════════════════════════════════════
// ២. អនុគមន៍: addProductToCart()
// ម្តងនេះ: បន្ថែមផលិតផលទៅក្នុងកង្ហារ
// ពិពណ៌នា: រក្សាទុកផលិតផល + បរិមាណ + ជម្រើស (ពណ៌, ទំហំ, ល.)
// វិធានលម្អិត: មិនដែលឡើងទៅ checkout ដោយស្វ័យប្រវត្ត
// ═══════════════════════════════════════════════════════════════════
function addProductToCart() {
  const quantity = parseInt(document.getElementById('quantity').value) || 1;
  const product = window.currentProduct;

  if (!product) return;

  // ទទួលបានជម្រើសដែលបានជ្រើស (ពណ៌, ទំហំ, ល.)
  const selectedVariants = window.selectedVariants || {};

  // បង្កើតសោលេខតែមួយសម្រាប់ផលិតផល + ជម្រើស
  const variantKey = Object.entries(selectedVariants)
    .filter(([key, value]) => value)
    .map(([key, value]) => `${key}:${value}`)
    .join('|');

  // ទទួលបានកង្ហារ localStorage
  let cart = JSON.parse(localStorage.getItem('cart')) || [];

  // ពិនិត្យលេខាចូលផលិតផល + ជម្រើស ដែលមាននៅក្នុងកង្ហារ
  const existingItem = cart.find(item => 
    item.id === product.id && item.variantKey === variantKey
  );

  const cartItem = {
    ...product,
    quantity: quantity,
    variantKey: variantKey,
    variants: selectedVariants
  };

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push(cartItem);
  }

  localStorage.setItem('cart', JSON.stringify(cart));

  // សាងសង់ឧបមាហេតុ ទម្រង់ដែលបានលាក់
  const variantDisplay = Object.entries(selectedVariants)
    .filter(([key, value]) => value)
    .map(([key, value]) => `${value}`)
    .join(', ');

  // បង្ហាញសារលម្អិត
  const variantInfo = variantDisplay ? ` (${variantDisplay})` : '';
  alert(`${quantity} x ${product.name}${variantInfo} added to cart!`);

  // សូន្យ បរិមាណ
  document.getElementById('quantity').value = 1;
}

// ═══════════════════════════════════════════════════════════════════
// ៣. អនុគមន៍: buyNow()
// ម្តងនេះ: ទិញឯកលក្ខណ៍ - ឡើងទៅ Checkout ដោយឡាច
// ពិពណ៌នា: ពិនិត្យលេខដែលបានចូលប្រើ → បន្ថែមទៅក្នុងកង្ហារ → ឡើងទៅ Checkout
// សុវត្ថិភាព: អ្នកប្រើប្រាស់ត្រូវលេខឯកលក្ខណ៍មុនពេលទិញ
// ═══════════════════════════════════════════════════════════════════
function buyNow() {
  // ពិនិត្យលេខដែលបានចូលប្រើ
  const user = JSON.parse(localStorage.getItem('currentUser'));
  if (!user) {
    showWarning('Login Required', 'You must log in first before checkout!');
    setTimeout(() => {
      window.location.href = 'login.html';
    }, 500);
    return;
  }
  addProductToCart();
  window.location.href = 'checkout.html';
}

// Make viewProductDetail function global if not already
if (typeof viewProductDetail === 'undefined') {
  function viewProductDetail(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
      localStorage.setItem('selectedProduct', JSON.stringify(product));
      window.location.href = 'product-detail.html?id=' + productId;
    }
  }
}
