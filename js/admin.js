// ═══════════════════════════════════════════════════════════════════
// ឯកសារ: admin.js - Admin ឯកលក្ខណ៍, ឯកសារ, ការគ្រប់គ្រង
// គោលបំណង: ពិនិត្យលេខ Admin, រ៉ាប់ផលិតផល, ម៉ាក គ្រប់គ្រង
// └─ ត្រូវលេខ: admin.html ឯកសារ ត្រឹមត្រូវ
// └─ សុវត្ថិភាព: Admin role check, currentUser localStorage
// ═══════════════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════════════
// ១. AUTH CHECK - ពិនិត្យលេខ Admin
// └─ ត្រូវលេខ: called on admin.html load
// └─ សុវត្ថិភាព: admin.role === "admin" required
// └─ ប្រសិនបើ មិនមាន: redirect to login.html
// ═══════════════════════════════════════════════════════════════════
const admin = JSON.parse(localStorage.getItem("currentUser"));
if (!admin || admin.role !== "admin") {
  alert("Access denied!");
  window.location.href = "login.html";
}

// ═══════════════════════════════════════════════════════════════════
// २. អនុគមន៍: logout()
// └─ ត្រូវលេខ: logout button in admin page
// └─ ប៉ារ៉ាម៉ែត្រ: None
// └─ ឡើងផ្ទុក: localStorage cleared
// └─ អំណាច: logout()
// └─ ទិន្នន័យលទ្ធផល: redirect to login.html
// ═══════════════════════════════════════════════════════════════════
function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "login.html";
}

// ═══════════════════════════════════════════════════════════════════
// ३. PRODUCT MANAGEMENT - ផលិតផល ការគ្រប់គ្រង
// └─ ត្រូវលេខ: admin product list section
// └─ ឡើងផ្ទុក: localStorage ផលិតផល
// ═══════════════════════════════════════════════════════════════════

let products = JSON.parse(localStorage.getItem("products")) || [];

const productList = document.getElementById("productList");

// ═══════════════════════════════════════════════════════════════════
// ४. អនុគមន៍: renderProducts()
// └─ ត្រូវលេខ: admin page product list
// └─ ប៉ារ៉ាម៉ែត្រ: None
// └─ ឡើងផ្ទុក: products array
// └─ អំណាច: renderProducts()
// └─ ទិន្នន័យលទ្ធផល: DOM updated with product list
// ═══════════════════════════════════════════════════════════════════
function renderProducts() {
  productList.innerHTML = "";
  products.forEach((p, index) => {
    productList.innerHTML += `
      <li>
        ${p.name} - $${p.price}
        <button onclick="deleteProduct(${index})">Delete</button>
      </li>
    `;
  });
}

// ═══════════════════════════════════════════════════════════════════
// ५. អនុគមន៍: addProduct()
// └─ ត្រូវលេខ: add product form submit
// └─ ប៉ារ៉ាម៉ែត្រ: None (from input fields)
// └─ ឡើងផ្ទុក: productName, productPrice input values
// └─ អំណាច: addProduct()
// └─ ទិន្នន័យលទ្ធផល: product added to localStorage, form cleared
// └─ វិនិយោគ: ID = Date.now() unique timestamp
// ═══════════════════════════════════════════════════════════════════
function addProduct() {
  const name = productName.value;
  const price = productPrice.value;

  if (!name || !price) return alert("Fill all fields");

  products.push({
    id: Date.now(),
    name,
    price: Number(price)
  });

  localStorage.setItem("products", JSON.stringify(products));
  productName.value = "";
  productPrice.value = "";
  renderProducts();
}

// ═══════════════════════════════════════════════════════════════════
// ६. អនុគមន៍: deleteProduct(index)
// └─ ត្រូវលេខ: delete button in product list
// └─ ប៉ារ៉ាម៉ែត្រ: index (Number) product array position
// └─ ឡើងផ្ទុក: products array
// └─ អំណាច: deleteProduct(0) - delete first product
// └─ ទិន្នន័យលទ្ធផល: product removed from list
// ═══════════════════════════════════════════════════════════════════
function deleteProduct(index) {
  products.splice(index, 1);
  localStorage.setItem("products", JSON.stringify(products));
  renderProducts();
}

// ===== ORDER VIEW =====
const orderList = document.getElementById("orderList");
let orders = JSON.parse(localStorage.getItem("orders")) || [];

function renderOrders() {
  orderList.innerHTML = "";
  orders.forEach((order, i) => {
    orderList.innerHTML += `
      <div style="border:1px solid #ccc; padding:10px; margin:10px 0;">
        <p><strong>Order #${i + 1}</strong></p>
        <p>Name: ${order.customer.name}</p>
        <p>Email: ${order.customer.email}</p>
        <p>Total: $${order.total}</p>
        <p>Date: ${order.date}</p>
      </div>
    `;
  });
}

renderProducts();
renderOrders();
let users = JSON.parse(localStorage.getItem("users")) || [];
users.push({
  username: "admin",
  email: "admin@gmail.com",
  password: "1234",
  role: "admin"
});
localStorage.setItem("users", JSON.stringify(users));
