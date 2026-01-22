/* ═══════════════════════════════════════════════════════════════ */
/* ADMIN DASHBOARD JS - មុខងារដាច់ដោយឡែក ឯកសារ admin */
/* ═══════════════════════════════════════════════════════════════ */

// 🔐 SECURITY VERIFICATION
// ────────────────────────────────────────────────────────────────
// ពិនិត្យលេខ admin មុនពេលលេខក្រុមហ៊ុន

function verifyAdminAccess() {
  const user = JSON.parse(localStorage.getItem('currentUser') || 'null');

  // Check 1: User must be logged in
  if (!user) {
    console.error('❌ No user logged in');
    showCustomAlert(
      'Access Denied',
      'Please log in first to access the admin panel.',
      [{text: 'Go to Login', onClick: () => window.location.href = '../login.html'}],
      'error'
    );
    return false;
  }

  // Check 2: User must be admin
  if (user.role !== 'admin') {
    console.error('❌ User is not admin:', user.role);
    showCustomAlert(
      'Access Denied',
      'You do not have admin access! Redirecting to home page...',
      [{text: 'OK', onClick: () => window.location.href = '../index.html'}],
      'error'
    );
    return false;
  }

  // ✅ Access granted
  console.log('✅ Admin verified:', user.firstName || user.email);
  return user;
}

// ═══════════════════════════════════════════════════════════════
// INITIALIZATION
// ═══════════════════════════════════════════════════════════════

document.addEventListener('DOMContentLoaded', function() {
  const admin = verifyAdminAccess();
  if (!admin) return;

  // Display admin name
  const adminNameEl = document.getElementById('adminName');
  if (adminNameEl) {
    adminNameEl.textContent = `👤 ${admin.firstName || admin.email}`;
  }

  // Initialize dashboard
  initializeMenu();
  loadDashboardStats();
  loadProducts();
  loadOrders();
  loadUsers();
  setupEventListeners();
  setupFormHandlers();
});

// ═══════════════════════════════════════════════════════════════
// MENU NAVIGATION - គ្រប់គ្រងឆានលេខផ្ទាំង
// ═══════════════════════════════════════════════════════════════

function initializeMenu() {
  const navBtns = document.querySelectorAll('.admin-nav-btn');
  navBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      const section = this.getAttribute('data-section');
      switchSection(section);
    });
  });
}

function switchSection(section) {
  // Hide all sections
  document.querySelectorAll('.admin-section').forEach(sec => {
    sec.classList.remove('active');
  });

  // Remove active class from all buttons
  document.querySelectorAll('.admin-nav-btn').forEach(btn => {
    btn.classList.remove('active');
  });

  // Show selected section
  const targetSection = document.getElementById(section + '-section');
  if (targetSection) {
    targetSection.classList.add('active');
  }

  // Mark button as active
  event.target.closest('.admin-nav-btn').classList.add('active');

  console.log(`📍 Switched to section: ${section}`);
}

// ═══════════════════════════════════════════════════════════════
// DASHBOARD STATS - ស្ថិតិផ្ទាំង
// ═══════════════════════════════════════════════════════════════

function loadDashboardStats() {
  // Get all orders from localStorage
  const orders = JSON.parse(localStorage.getItem('orders') || '[]');
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  const products = JSON.parse(localStorage.getItem('products') || '[]');

  // Calculate stats
  const totalOrders = orders.length;
  const totalRevenue = orders.reduce((sum, order) => sum + (order.total || 0), 0).toFixed(2);
  const totalProducts = products.length;
  const totalUsers = users.length;

  // Update DOM
  document.getElementById('totalOrders').textContent = totalOrders;
  document.getElementById('totalRevenue').textContent = `$${totalRevenue}`;
  document.getElementById('totalProducts').textContent = totalProducts;
  document.getElementById('totalUsers').textContent = totalUsers;

  console.log('📊 Dashboard stats loaded:', {
    totalOrders,
    totalRevenue,
    totalProducts,
    totalUsers
  });

  // Load recent orders
  loadRecentOrders(orders);
}

function loadRecentOrders(orders) {
  const tbody = document.getElementById('recentOrdersBody');
  if (!tbody) return;

  // Get last 5 orders
  const recentOrders = orders.slice(-5).reverse();

  if (recentOrders.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" class="text-center">No orders yet</td></tr>';
    return;
  }

  tbody.innerHTML = recentOrders.map((order, index) => `
    <tr>
      <td>${index + 1}</td>
      <td>${order.customerEmail || 'Unknown'}</td>
      <td>${new Date(order.date).toLocaleDateString('km-KH')}</td>
      <td>$${order.total.toFixed(2)}</td>
      <td><span class="badge bg-success">${order.status || 'pending'}</span></td>
    </tr>
  `).join('');
}

// ═══════════════════════════════════════════════════════════════
// PRODUCTS MANAGEMENT - ផលិតផល គ្រប់គ្រង
// ═══════════════════════════════════════════════════════════════

function loadProducts() {
  const products = JSON.parse(localStorage.getItem('products') || '[]');
  const tbody = document.getElementById('productsTableBody');
  if (!tbody) return;

  if (products.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" class="text-center">No products</td></tr>';
    return;
  }

  tbody.innerHTML = products.map((product, index) => `
    <tr>
      <td>${index + 1}</td>
      <td>${product.name}</td>
      <td>${product.category}</td>
      <td>$${product.price.toFixed(2)}</td>
      <td>${product.stock || 0}</td>
      <td>
        <button class="btn btn-sm btn-warning" onclick="editProduct(${index})">
          <i class="fas fa-edit"></i> Edit
        </button>
        <button class="btn btn-sm btn-danger" onclick="deleteProduct(${index})">
          <i class="fas fa-trash"></i> Delete
        </button>
      </td>
    </tr>
  `).join('');

  console.log('📦 Products loaded:', products.length);
}

function editProduct(index) {
  const products = JSON.parse(localStorage.getItem('products') || '[]');
  const product = products[index];

  // Fill modal with product data
  document.getElementById('productName').value = product.name;
  document.getElementById('productCategory').value = product.category;
  document.getElementById('productPrice').value = product.price;
  document.getElementById('productStock').value = product.stock || 0;
  document.getElementById('productImage').value = product.image || '';
  document.getElementById('productDescription').value = product.description || '';

  // Store current edit index
  window.editProductIndex = index;

  // Show modal
  const modal = new bootstrap.Modal(document.getElementById('productModal'));
  modal.show();
}

function deleteProduct(index) {
  const products = JSON.parse(localStorage.getItem('products') || '[]');
  const productName = products[index].name;

  if (confirm(`Delete product "${productName}"?`)) {
    products.splice(index, 1);
    localStorage.setItem('products', JSON.stringify(products));
    loadProducts();
    showCustomAlert('Success', 'Product deleted successfully!', [{text: 'OK'}], 'success');
  }
}

// ═══════════════════════════════════════════════════════════════
// ORDERS MANAGEMENT - ដៃគូលក់ គ្រប់គ្រង
// ═══════════════════════════════════════════════════════════════

function loadOrders() {
  const orders = JSON.parse(localStorage.getItem('orders') || '[]');
  const tbody = document.getElementById('ordersTableBody');
  if (!tbody) return;

  if (orders.length === 0) {
    tbody.innerHTML = '<tr><td colspan="7" class="text-center">No orders</td></tr>';
    return;
  }

  tbody.innerHTML = orders.map((order, index) => `
    <tr>
      <td>${index + 1}</td>
      <td>#${order.id || 'N/A'}</td>
      <td>${order.customerEmail || 'Unknown'}</td>
      <td>${new Date(order.date).toLocaleDateString('km-KH')}</td>
      <td>$${order.total.toFixed(2)}</td>
      <td>
        <select onchange="updateOrderStatus(${index}, this.value)" class="form-select form-select-sm">
          <option value="pending" ${order.status === 'pending' ? 'selected' : ''}>Pending</option>
          <option value="processing" ${order.status === 'processing' ? 'selected' : ''}>Processing</option>
          <option value="shipped" ${order.status === 'shipped' ? 'selected' : ''}>Shipped</option>
          <option value="delivered" ${order.status === 'delivered' ? 'selected' : ''}>Delivered</option>
          <option value="cancelled" ${order.status === 'cancelled' ? 'selected' : ''}>Cancelled</option>
        </select>
      </td>
      <td>
        <button class="btn btn-sm btn-info" onclick="viewOrder(${index})">
          <i class="fas fa-eye"></i> View
        </button>
      </td>
    </tr>
  `).join('');

  console.log('🛍️ Orders loaded:', orders.length);
}

function updateOrderStatus(index, newStatus) {
  const orders = JSON.parse(localStorage.getItem('orders') || '[]');
  orders[index].status = newStatus;
  localStorage.setItem('orders', JSON.stringify(orders));
  showCustomAlert('Success', `Order status updated to: ${newStatus}`, [{text: 'OK'}], 'success');
}

function viewOrder(index) {
  const orders = JSON.parse(localStorage.getItem('orders') || '[]');
  const order = orders[index];
  console.log('📋 Order Details:', order);
  alert(`Order Details:\n\nID: ${order.id}\nCustomer: ${order.customerEmail}\nTotal: $${order.total.toFixed(2)}\nStatus: ${order.status}`);
}

// ═══════════════════════════════════════════════════════════════
// USERS MANAGEMENT - អ្នកប្រើប្រាស់ គ្រប់គ្រង
// ═══════════════════════════════════════════════════════════════

function loadUsers() {
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  const tbody = document.getElementById('usersTableBody');
  if (!tbody) return;

  if (users.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" class="text-center">No users</td></tr>';
    return;
  }

  tbody.innerHTML = users.map((user, index) => `
    <tr>
      <td>${index + 1}</td>
      <td>${user.firstName || user.email}</td>
      <td>${user.email}</td>
      <td><span class="badge bg-${user.role === 'admin' ? 'warning' : 'secondary'}">${user.role}</span></td>
      <td>${new Date(user.dateCreated).toLocaleDateString('km-KH')}</td>
      <td>
        <button class="btn btn-sm btn-danger" onclick="deleteUser(${index})">
          <i class="fas fa-trash"></i> Delete
        </button>
      </td>
    </tr>
  `).join('');

  console.log('👥 Users loaded:', users.length);
}

function deleteUser(index) {
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  const userName = users[index].email;

  if (confirm(`Delete user "${userName}"?`)) {
    users.splice(index, 1);
    localStorage.setItem('users', JSON.stringify(users));
    loadUsers();
    showCustomAlert('Success', 'User deleted successfully!', [{text: 'OK'}], 'success');
  }
}

// ═══════════════════════════════════════════════════════════════
// SETTINGS
// ═══════════════════════════════════════════════════════════════

function setupFormHandlers() {
  // Product form
  const productForm = document.getElementById('productForm');
  const saveProductBtn = document.getElementById('saveProductBtn');

  if (saveProductBtn) {
    saveProductBtn.addEventListener('click', function() {
      saveProduct();
    });
  }

  // Store settings
  const storeSettingsForm = document.getElementById('storeSettingsForm');
  if (storeSettingsForm) {
    storeSettingsForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const settings = {
        name: document.getElementById('storeName').value,
        email: document.getElementById('storeEmail').value,
        phone: document.getElementById('storePhone').value
      };
      localStorage.setItem('storeSettings', JSON.stringify(settings));
      showCustomAlert('Success', 'Store settings saved!', [{text: 'OK'}], 'success');
    });
  }

  // Logout button
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', function() {
      if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('currentUser');
        window.location.href = '../login.html';
      }
    });
  }

  // Add product button
  const addProductBtn = document.getElementById('addProductBtn');
  if (addProductBtn) {
    addProductBtn.addEventListener('click', function() {
      window.editProductIndex = null;
      document.getElementById('productForm').reset();
      const modal = new bootstrap.Modal(document.getElementById('productModal'));
      modal.show();
    });
  }

  // Backup button
  const backupBtn = document.getElementById('backupBtn');
  if (backupBtn) {
    backupBtn.addEventListener('click', function() {
      const backup = {
        products: localStorage.getItem('products'),
        orders: localStorage.getItem('orders'),
        users: localStorage.getItem('users'),
        date: new Date().toISOString()
      };
      console.log('💾 Backup created:', backup);
      showCustomAlert('Success', 'Backup created successfully!', [{text: 'OK'}], 'success');
    });
  }
}

function saveProduct() {
  const name = document.getElementById('productName').value.trim();
  const category = document.getElementById('productCategory').value;
  const price = parseFloat(document.getElementById('productPrice').value);
  const stock = parseInt(document.getElementById('productStock').value);
  const image = document.getElementById('productImage').value;
  const description = document.getElementById('productDescription').value;

  if (!name || !category || !price) {
    alert('Please fill in all required fields');
    return;
  }

  let products = JSON.parse(localStorage.getItem('products') || '[]');

  if (window.editProductIndex !== undefined && window.editProductIndex !== null) {
    // Update existing product
    products[window.editProductIndex] = {
      ...products[window.editProductIndex],
      name,
      category,
      price,
      stock,
      image,
      description
    };
    showCustomAlert('Success', 'Product updated!', [{text: 'OK'}], 'success');
  } else {
    // Add new product
    const newProduct = {
      id: Date.now(),
      name,
      category,
      price,
      stock,
      image,
      description,
      dateCreated: new Date().toISOString()
    };
    products.push(newProduct);
    showCustomAlert('Success', 'Product added!', [{text: 'OK'}], 'success');
  }

  localStorage.setItem('products', JSON.stringify(products));
  loadProducts();

  // Close modal
  const modal = bootstrap.Modal.getInstance(document.getElementById('productModal'));
  modal.hide();
}

// ═══════════════════════════════════════════════════════════════
// EVENT LISTENERS
// ═══════════════════════════════════════════════════════════════

function setupEventListeners() {
  // Product search and filter
  const productSearch = document.getElementById('productSearch');
  const categoryFilter = document.getElementById('categoryFilter');

  if (productSearch) {
    productSearch.addEventListener('input', filterProducts);
  }

  if (categoryFilter) {
    categoryFilter.addEventListener('change', filterProducts);
  }

  // Order status filter
  const orderStatusFilter = document.getElementById('orderStatusFilter');
  if (orderStatusFilter) {
    orderStatusFilter.addEventListener('change', filterOrders);
  }

  // User search and role filter
  const userSearch = document.getElementById('userSearch');
  const userRoleFilter = document.getElementById('userRoleFilter');

  if (userSearch) {
    userSearch.addEventListener('input', filterUsers);
  }

  if (userRoleFilter) {
    userRoleFilter.addEventListener('change', filterUsers);
  }
}

function filterProducts() {
  const searchTerm = document.getElementById('productSearch').value.toLowerCase();
  const categoryFilter = document.getElementById('categoryFilter').value.toLowerCase();

  let products = JSON.parse(localStorage.getItem('products') || '[]');

  products = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm);
    const matchesCategory = !categoryFilter || product.category.toLowerCase() === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const tbody = document.getElementById('productsTableBody');
  if (products.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" class="text-center">No products found</td></tr>';
    return;
  }

  tbody.innerHTML = products.map((product, index) => `
    <tr>
      <td>${index + 1}</td>
      <td>${product.name}</td>
      <td>${product.category}</td>
      <td>$${product.price.toFixed(2)}</td>
      <td>${product.stock || 0}</td>
      <td>
        <button class="btn btn-sm btn-warning">Edit</button>
        <button class="btn btn-sm btn-danger">Delete</button>
      </td>
    </tr>
  `).join('');
}

function filterOrders() {
  const statusFilter = document.getElementById('orderStatusFilter').value;
  let orders = JSON.parse(localStorage.getItem('orders') || '[]');

  if (statusFilter) {
    orders = orders.filter(order => order.status === statusFilter);
  }

  const tbody = document.getElementById('ordersTableBody');
  if (orders.length === 0) {
    tbody.innerHTML = '<tr><td colspan="7" class="text-center">No orders found</td></tr>';
    return;
  }

  tbody.innerHTML = orders.map((order, index) => `
    <tr>
      <td>${index + 1}</td>
      <td>#${order.id}</td>
      <td>${order.customerEmail}</td>
      <td>${new Date(order.date).toLocaleDateString('km-KH')}</td>
      <td>$${order.total.toFixed(2)}</td>
      <td>${order.status}</td>
      <td><button class="btn btn-sm btn-info">View</button></td>
    </tr>
  `).join('');
}

function filterUsers() {
  const searchTerm = document.getElementById('userSearch').value.toLowerCase();
  const roleFilter = document.getElementById('userRoleFilter').value;
  let users = JSON.parse(localStorage.getItem('users') || '[]');

  users = users.filter(user => {
    const matchesSearch = user.email.toLowerCase().includes(searchTerm) || 
                          (user.firstName && user.firstName.toLowerCase().includes(searchTerm));
    const matchesRole = !roleFilter || user.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const tbody = document.getElementById('usersTableBody');
  if (users.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" class="text-center">No users found</td></tr>';
    return;
  }

  tbody.innerHTML = users.map((user, index) => `
    <tr>
      <td>${index + 1}</td>
      <td>${user.firstName || user.email}</td>
      <td>${user.email}</td>
      <td>${user.role}</td>
      <td>${new Date(user.dateCreated).toLocaleDateString('km-KH')}</td>
      <td><button class="btn btn-sm btn-danger">Delete</button></td>
    </tr>
  `).join('');
}

console.log('✅ Admin Dashboard JS loaded');
