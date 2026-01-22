// ═══════════════════════════════════════════════════════════════════
// ឯកសារ: checkout.html - ការទិញពិតប្រាកដ
// គោលបំណង: បង្ហាញលម្អិត, ផ្ទៀងផ្ទាត់ user, រក្សាទុក ឯកសារបញ្ជាទិញ
// ═══════════════════════════════════════════════════════════════════

const orderSummary = document.getElementById("orderSummary");
const orderTotal = document.getElementById("orderTotal");
const form = document.getElementById("checkoutForm");

// ផ្ទុកកង្ហារពី localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

let total = 0;

// ═══════════════════════════════════════════════════════════════════
// ១. សាងសង់ រាយការណ៍ ឯកសារបញ្ជាទិញ
// ពិពណ៌នា: គណនាចំនួនក្រុម + បង្ហាញរាយការណ៍លម្អិត
// ═══════════════════════════════════════════════════════════════════
cart.forEach(item => {
  const li = document.createElement("li");
  
  // ច្បាស់លាស់ បរិមាណ (qty ឬ quantity)
  const quantity = item.quantity || item.qty || 1;
  const itemTotal = item.price * quantity;
  total += itemTotal;

  // សាងសង់ ឧបមាហេតុ ម៉ាក (ពណ៌, ទំហំ, ល.)
  let variantText = '';
  if (item.variants && Object.keys(item.variants).length > 0) {
    const selectedVariants = Object.entries(item.variants)
      .filter(([key, value]) => value)
      .map(([key, value]) => value)
      .join(', ');
    variantText = selectedVariants ? ` (${selectedVariants})` : '';
  }

  li.textContent = `${item.name}${variantText} x ${quantity} = $${itemTotal.toFixed(2)}`;
  li.style.marginBottom = '8px';
  orderSummary.appendChild(li);
});

orderTotal.textContent = "Total: $" + total.toFixed(2);

// ═══════════════════════════════════════════════════════════════════
// ២. ដំណើរការ ការបញ្ជាទិញ (Submit Form)
// ពិពណ៌នា: សរុប ទិន្នន័យ → រក្សាទុក → សម្អាត → ត្រឡប់ ទំព័រដើម
// ═══════════════════════════════════════════════════════════════════
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const order = {
    customer: {
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      address: document.getElementById("address").value
    },
    items: cart,
    total: total,
    date: new Date().toLocaleString()
  };

  // រក្សាទុក ឯកសារបញ្ជាទិញ ទៅ localStorage
  let orders = JSON.parse(localStorage.getItem("orders")) || [];
  orders.push(order);
  localStorage.setItem("orders", JSON.stringify(orders));

  // សម្អាត កង្ហារ
  localStorage.removeItem("cart");

  alert("Order placed successfully!");
  window.location.href = "index.html";
});

// ═══════════════════════════════════════════════════════════════════
// ៣. ផ្ទៀងផ្ទាត់ ឯកលក្ខណ៍ (Login Check)
// ពិពណ៌នា: ពិនិត្យលេខដែលបានចូលប្រើ មុនពេលបង្ហាញ checkout
// សុវត្ថិភាព: រាប់ឯកលក្ខណ៍ = មិនមានលេខដែលបានចូលប្រើ
// ═══════════════════════════════════════════════════════════════════
const user = JSON.parse(localStorage.getItem("currentUser"));
if (!user) {
  alert("Please login first!");
  window.location.href = "login.html";
}
