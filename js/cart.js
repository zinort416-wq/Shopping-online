// ═══════════════════════════════════════════════════════════════════
// ឯកសារ: cart.html - កង្ហារទិញ
// គោលបំណង: បង្ហាញ, កែប្រែ, ដកចេញ ធាតុកង្ហារ
// ═══════════════════════════════════════════════════════════════════

const cartItems = document.getElementById("cartItems");
const grandTotalEl = document.getElementById("grandTotal");
const cartContent = document.getElementById("cartContent");
const emptyCart = document.getElementById("emptyCart");

// ផ្ទុកកង្ហារពី localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ═══════════════════════════════════════════════════════════════════
// ១. អនុគមន៍: renderCart()
// ម្តងនេះ: គូរកង្ហារ (បង្ហាញរាយការណ៍ធាតុ)
// ពិពណ៌នា: បង្ហាញផលិតផល + បរិមាណ + ម៉ាកដែលបានជ្រើស + ថ្លៃដើម
// ═══════════════════════════════════════════════════════════════════
function renderCart() {
  cartItems.innerHTML = "";
  let grandTotal = 0;

  if (cart.length === 0) {
    emptyCart.style.display = "block";
    cartContent.style.display = "none";
    return;
  }

  emptyCart.style.display = "none";
  cartContent.style.display = "block";

  cart.forEach((item, index) => {
    // ច្បាស់លាស់ បរិមាណ (ចាប់យក qty ឬ quantity)
    const quantity = item.quantity || item.qty || 1;
    const total = item.price * quantity;
    grandTotal += total;

    // សាងសង់ឧបមាហេតុ ម៉ាក (ពណ៌, ទំហំ, ល.)
    let variantDisplay = '';
    if (item.variants && Object.keys(item.variants).length > 0) {
      const selectedVariants = Object.entries(item.variants)
        .filter(([key, value]) => value)
        .map(([key, value]) => `<br><small style="color: #D4AF37;">${value}</small>`)
        .join('');
      variantDisplay = selectedVariants;
    }

    cartItems.innerHTML += `
      <tr>
        <td>
          ${item.name}
          ${variantDisplay}
        </td>
        <td>$${item.price.toFixed(2)}</td>
        <td>
          <button class="btn btn-sm btn-outline-secondary" onclick="changeQty(${index}, -1)">-</button>
          <span class="mx-2">${quantity}</span>
          <button class="btn btn-sm btn-outline-secondary" onclick="changeQty(${index}, 1)">+</button>
        </td>
        <td>$${total.toFixed(2)}</td>
        <td>
          <button class="btn btn-sm btn-danger" onclick="removeItem(${index})">Remove</button>
        </td>
      </tr>
    `;
  });

  grandTotalEl.textContent = "Grand Total: $" + grandTotal.toFixed(2);
}

function changeQty(index, amount) {
  const qty = cart[index].quantity || cart[index].qty || 1;
  const newQty = qty + amount;

  if (newQty <= 0) {
    cart.splice(index, 1);
  } else {
    // Update to use new property name
    cart[index].quantity = newQty;
    delete cart[index].qty; // Remove old property if it exists
  }

  updateCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  updateCart();
}

function updateCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

// Initialize cart on page load
document.addEventListener("DOMContentLoaded", function() {
  renderCart();
});
