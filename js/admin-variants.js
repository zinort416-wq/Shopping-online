// ═══════════════════════════════════════════════════════════════════
// ឯកសារ: admin.html - គ្រប់គ្រងម៉ាក (ពាក្យលម្អិត)
// គោលបំណង: Admin គ្រប់គ្រងម៉ាក ផលិតផល - តែ Admin ប៉ុណ្ណាក្នេង ធ្វើបាន
// ═══════════════════════════════════════════════════════════════════

// ===== ADMIN VARIANT MANAGEMENT =====

// ═══════════════════════════════════════════════════════════════════
// ១. អនុគមន៍: populateVariantProductSelect()
// ម្តងនេះ: បង្កើតបញ្ជីផលិតផល សម្រាប់ Admin ជ្រើស
// ពិពណ៌នា: សាងសង់ option menu ដែលលាយបញ្ចូលផលិតផលទាំងអស់
// ═══════════════════════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', function() {
  populateVariantProductSelect();
});

function populateVariantProductSelect() {
  const select = document.getElementById('variantProductSelect');
  const options = products.map(p => `<option value="${p.id}">${p.name}</option>`);
  select.innerHTML = '<option value="">-- Select Product --</option>' + options.join('');
}

// ═══════════════════════════════════════════════════════════════════
// ២. អនុគមន៍: loadProductVariants()
// ម្តងនេះ: ផ្ទុកម៉ាក សម្រាប់ផលិតផលដែលបានជ្រើស
// ពិពណ៌នា: បង្ហាញម៉ាក + ឧបរណ៍កែសម្រួល ម៉ាក Admin
// ═══════════════════════════════════════════════════════════════════
function loadProductVariants() {
  const productId = parseInt(document.getElementById('variantProductSelect').value);
  
  if (!productId) {
    document.getElementById('variantEditSection').style.display = 'none';
    return;
  }

  const product = products.find(p => p.id === productId);
  if (!product) return;

  // បង្ហាញផ្នែកកែសម្រួល
  document.getElementById('variantEditSection').style.display = 'block';
  document.getElementById('variantProductName').textContent = product.name;

  // បង្ហាញប្រភេទម៉ាក បច្ចុប្បន្ន
  const container = document.getElementById('variantTypesContainer');
  container.innerHTML = '';

  const variantTypes = {
    colors: 'Colors',
    sizes: 'Sizes',
    storage: 'Storage',
    ram: 'RAM',
    options: 'Options',
    crust: 'Crust Type',
    temperature: 'Temperature',
    dressing: 'Dressing',
    sauce: 'Sauce',
    flavors: 'Flavors',
    scoops: 'Scoops',
    length: 'Length',
    quantity: 'Package Size',
    wood: 'Wood Type',
    finish: 'Finish',
    hairType: 'Hair Type',
    skinType: 'Skin Type',
    size: 'Size',
    extras: 'Extras',
    fillings: 'Fillings',
    type: 'Type',
    format: 'Format',
    language: 'Language',
    brightness: 'Brightness',
    coverage: 'Coverage',
    shades: 'Shades',
    firmness: 'Firmness',
    scents: 'Scents'
  };

  // Display existing variants for this product
  Object.entries(variantTypes).forEach(([key, label]) => {
    if (product[key] && Array.isArray(product[key]) && product[key].length > 0) {
      const html = `
        <div class="variant-type-item" style="background: #2a2a2a; padding: 15px; margin: 10px 0; border-radius: 4px; border-left: 3px solid #D4AF37;">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <div>
              <h5 style="margin: 0 0 10px 0; color: #D4AF37;">${label}:</h5>
              <div id="values-${key}" style="display: flex; flex-wrap: wrap; gap: 10px;">
                ${product[key].map(val => `
                  <span style="background: #1a1a1a; padding: 6px 12px; border-radius: 4px; border: 1px solid #D4AF37; color: #FFFFFF; display: flex; justify-content: space-between; align-items: center; gap: 10px;">
                    ${val}
                    <button onclick="removeVariantValue('${key}', '${val}')" style="background: #dc3545; color: white; border: none; border-radius: 3px; padding: 2px 8px; cursor: pointer; font-size: 0.8rem;">Remove</button>
                  </span>
                `).join('')}
              </div>
            </div>
            <button onclick="deleteVariantType('${key}')" style="background: #dc3545; color: white; border: none; padding: 8px 15px; border-radius: 4px; cursor: pointer; height: fit-content;">Delete Type</button>
          </div>
        </div>
      `;
      container.innerHTML += html;
    }
  });
}

// Add new variant type to product
function addVariantType() {
  const productId = parseInt(document.getElementById('variantProductSelect').value);
  const variantType = document.getElementById('newVariantType').value.trim().toLowerCase();
  const variantValue = document.getElementById('newVariantValue').value.trim();

  if (!productId || !variantType || !variantValue) {
    alert('Please select a product, enter variant type, and values');
    return;
  }

  const product = products.find(p => p.id === productId);
  if (!product) return;

  // Parse comma-separated values
  const values = variantValue.split(',').map(v => v.trim()).filter(v => v);

  if (values.length === 0) {
    alert('Please enter at least one variant value');
    return;
  }

  // Initialize variant type if it doesn't exist
  if (!product[variantType]) {
    product[variantType] = [];
  }

  // Add new values (avoid duplicates)
  values.forEach(val => {
    if (!product[variantType].includes(val)) {
      product[variantType].push(val);
    }
  });

  // Clear inputs
  document.getElementById('newVariantType').value = '';
  document.getElementById('newVariantValue').value = '';

  // Refresh display
  loadProductVariants();
  
  alert(`✅ Added ${values.length} variant option(s)`);
}

// Remove individual variant value
function removeVariantValue(variantType, value) {
  const productId = parseInt(document.getElementById('variantProductSelect').value);
  const product = products.find(p => p.id === productId);
  
  if (!product || !product[variantType]) return;

  const index = product[variantType].indexOf(value);
  if (index > -1) {
    product[variantType].splice(index, 1);
  }

  // If no values left, you could optionally remove the type
  if (product[variantType].length === 0) {
    // Keep the property but empty - or delete it
    // delete product[variantType];
  }

  loadProductVariants();
}

// Delete entire variant type
function deleteVariantType(variantType) {
  const productId = parseInt(document.getElementById('variantProductSelect').value);
  const product = products.find(p => p.id === productId);

  if (!product) return;

  if (confirm(`Delete all "${variantType}" variants for ${product.name}?`)) {
    delete product[variantType];
    loadProductVariants();
    alert('✅ Variant type deleted');
  }
}

// Save product variants to localStorage
function saveProductVariants() {
  const productId = parseInt(document.getElementById('variantProductSelect').value);
  const product = products.find(p => p.id === productId);

  if (!product) return;

  // Save entire products array with updated variants
  localStorage.setItem('adminProductVariants', JSON.stringify(products));
  
  alert('✅ Product variants saved successfully!');
}

// Load product variants from localStorage (for persistence across page reloads)
function loadProductVariantsFromStorage() {
  const stored = localStorage.getItem('adminProductVariants');
  if (stored) {
    try {
      const storedProducts = JSON.parse(stored);
      // Merge stored variants with current products
      storedProducts.forEach(storedProduct => {
        const currentProduct = products.find(p => p.id === storedProduct.id);
        if (currentProduct) {
          // Copy all variant properties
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

// Initialize on page load
loadProductVariantsFromStorage();
