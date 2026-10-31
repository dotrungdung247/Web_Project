// =================== TABLE FILTER ===================
function filterTable() {
  const query = document.getElementById('table-search-input').value.toLowerCase();
  const rows = document.querySelectorAll('#table-body tr');
  rows.forEach(row => {
    const text = row.textContent.toLowerCase();
    row.style.display = text.includes(query) ? '' : 'none';
  });
}

// =================== TABLE SORT ===================
function sortTable() {
  const val = document.getElementById('sort-select').value;
  const tbody = document.getElementById('table-body');
  const rows = Array.from(tbody.querySelectorAll('tr'));

  rows.sort((a, b) => {
    const nameA = a.cells[0].textContent.trim();
    const nameB = b.cells[0].textContent.trim();
    if (val === 'name-asc') return nameA.localeCompare(nameB);
    if (val === 'name-desc') return nameB.localeCompare(nameA);
    return 0;
  });

  rows.forEach(r => tbody.appendChild(r));
}

// =================== PAGINATION ===================
let currentPage = 1;
const totalPages = 40;

function setPage(n) {
  currentPage = n;
  document.querySelectorAll('.page-btn').forEach(btn => {
    btn.classList.remove('page-btn--active');
  });
  const target = document.getElementById('page-' + n);
  if (target) target.classList.add('page-btn--active');
}

function changePage(dir) {
  const next = currentPage + dir;
  if (next < 1 || next > totalPages) return;
  setPage(next);
}

// =================== SIDEBAR TOGGLE ===================
document.querySelectorAll('.sidebar-item--has-child').forEach(item => {
  item.addEventListener('click', e => {
    if (item.id === 'nav-products') {
      const secProducts = document.getElementById('section-products');
      if (secProducts) {
        switchSection('products', e);
      } else {
        window.location.href = 'SanPham.html';
      }
    } else if (item.id === 'nav-customers') {
      const secCustomers = document.getElementById('section-customers');
      if (secCustomers) {
        switchSection('customers', e);
      } else {
        window.location.href = 'SanPham.html#customers';
      }
    }
  });
});

// =================== SECTION SWITCHING ===================
function switchSection(section, event) {
  const navProducts = document.getElementById('nav-products');
  const navCustomers = document.getElementById('nav-customers');
  const secProducts = document.getElementById('section-products');
  const secCustomers = document.getElementById('section-customers');

  if (section === 'products') {
    if (!secProducts) {
      window.location.href = 'SanPham.html';
      return;
    }
    if (event) event.preventDefault();
    document.title = 'Manga House - Sản Phẩm';
    if (navProducts) navProducts.classList.add('sidebar-item--active');
    if (navCustomers) navCustomers.classList.remove('sidebar-item--active');
    secProducts.style.display = 'flex';
    if (secCustomers) secCustomers.style.display = 'none';
  } else if (section === 'customers') {
    if (!secCustomers) {
      window.location.href = 'SanPham.html#customers';
      return;
    }
    if (event) event.preventDefault();
    document.title = 'Manga House - Khách Hàng';
    if (navCustomers) navCustomers.classList.add('sidebar-item--active');
    if (navProducts) navProducts.classList.remove('sidebar-item--active');
    secCustomers.style.display = 'flex';
    if (secProducts) secProducts.style.display = 'none';
  }
}

// Check URL hash for direct section navigation
if (window.location.hash === '#customers') {
  switchSection('customers');
}

// =================== PRODUCT ACTIONS ===================
let pendingDeleteItemId = null;

function deleteProduct(itemId, event) {
  if (event) event.stopPropagation();
  pendingDeleteItemId = itemId;
  const modal = document.getElementById('modal-confirm-delete');
  if (modal) {
    modal.classList.add('active');
  }
}

// =================== PRODUCT DETAIL MODAL ===================
function showProductDetail(target) {
  const elem = (typeof target === 'string') ? document.getElementById(target) : target;
  if (!elem) return;

  const name = elem.getAttribute('data-name') || 'Tên sản phẩm';
  const code = elem.getAttribute('data-code') || 'SP000';
  const cover = elem.getAttribute('data-cover') || 'img/onepiece.jpg';
  const price = elem.getAttribute('data-price') || '0 đ';
  const stock = elem.getAttribute('data-stock') || '1 cuốn';
  const author = elem.getAttribute('data-author') || 'Chưa cập nhật';
  const publisher = elem.getAttribute('data-publisher') || 'Chưa cập nhật';
  const genre = elem.getAttribute('data-genre') || 'Truyện tranh';
  const status = elem.getAttribute('data-status') || 'Còn hàng';
  const statusClass = elem.getAttribute('data-status-class') || 'badge--active';
  const info = elem.getAttribute('data-info') || 'Đang cập nhật thông tin sản phẩm.';
  const desc = elem.getAttribute('data-desc') || 'Đang cập nhật mô tả sản phẩm.';

  const coverElem = document.getElementById('product-detail-cover');
  const titleElem = document.getElementById('product-detail-title');
  const codeElem = document.getElementById('product-detail-code');
  const priceElem = document.getElementById('product-detail-price');
  const authorElem = document.getElementById('product-detail-author');
  const publisherElem = document.getElementById('product-detail-publisher');
  const genreElem = document.getElementById('product-detail-genre');
  const statusElem = document.getElementById('product-detail-status');
  const stockElem = document.getElementById('product-detail-stock');
  const infoElem = document.getElementById('product-detail-info');
  const descElem = document.getElementById('product-detail-desc');

  if (coverElem) coverElem.src = cover;
  if (titleElem) titleElem.textContent = name;
  if (codeElem) codeElem.textContent = 'Mã SP: ' + code;
  if (priceElem) priceElem.textContent = price;
  if (authorElem) authorElem.textContent = author;
  if (publisherElem) publisherElem.textContent = publisher;
  if (genreElem) genreElem.textContent = genre;
  if (statusElem) {
    statusElem.textContent = status;
    statusElem.className = 'badge ' + statusClass;
  }
  if (stockElem) stockElem.textContent = stock;
  if (infoElem) infoElem.textContent = info;
  if (descElem) descElem.textContent = desc;

  const modal = document.getElementById('modal-product-detail');
  if (modal) {
    modal.classList.add('active');
  }
}

function confirmDeleteProduct() {
  pendingDeleteItemId = null;
  closeAllCustomModals();
  showToast('Xóa sản phẩm thành công!!!');
}

function updateProductStats() {
  const items = document.querySelectorAll('.product-row-item');
  const invElem = document.getElementById('stat-inventory-count');
  if (invElem) invElem.textContent = items.length;
}

let currentUploadedCover = null;

function previewBookCover(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    currentUploadedCover = e.target.result;
    const previewContainer = document.getElementById('cover-upload-preview');
    const placeholder = document.getElementById('cover-upload-placeholder');
    const previewImg = document.getElementById('cover-preview-img');
    const previewName = document.getElementById('cover-preview-name');

    if (previewImg) previewImg.src = currentUploadedCover;
    if (previewName) previewName.textContent = file.name;
    if (placeholder) placeholder.style.display = 'none';
    if (previewContainer) previewContainer.style.display = 'flex';
  };
  reader.readAsDataURL(file);
}

function removeBookCover(event) {
  if (event) event.stopPropagation();
  currentUploadedCover = null;
  const input = document.getElementById('add-product-cover');
  const previewContainer = document.getElementById('cover-upload-preview');
  const placeholder = document.getElementById('cover-upload-placeholder');
  const previewImg = document.getElementById('cover-preview-img');

  if (input) input.value = '';
  if (previewImg) previewImg.src = '';
  if (placeholder) placeholder.style.display = 'flex';
  if (previewContainer) previewContainer.style.display = 'none';
}

function openAddProductModal() {
  const modal = document.getElementById('modal-add-product');
  const nameInput = document.getElementById('add-product-name');
  const authorInput = document.getElementById('add-product-author');
  const publisherInput = document.getElementById('add-product-publisher');
  const genreInput = document.getElementById('add-product-genre');
  const statusInput = document.getElementById('add-product-status');
  const priceInput = document.getElementById('add-product-price');
  const stockInput = document.getElementById('add-product-stock');
  const infoInput = document.getElementById('add-product-info');
  const descInput = document.getElementById('add-product-desc');

  removeBookCover();
  if (nameInput) nameInput.value = '';
  if (authorInput) authorInput.value = '';
  if (publisherInput) publisherInput.value = '';
  if (genreInput) genreInput.value = '';
  if (statusInput) statusInput.value = 'Còn hàng';
  if (priceInput) priceInput.value = '';
  if (stockInput) stockInput.value = '1';
  if (infoInput) infoInput.value = '';
  if (descInput) descInput.value = '';

  if (modal) modal.classList.add('active');
  setTimeout(() => {
    if (nameInput) nameInput.focus();
  }, 100);
}

function submitAddProduct() {
  const nameInput = document.getElementById('add-product-name');
  const priceInput = document.getElementById('add-product-price');
  const authorInput = document.getElementById('add-product-author');
  const publisherInput = document.getElementById('add-product-publisher');
  const genreInput = document.getElementById('add-product-genre');

  const name = nameInput ? nameInput.value.trim() : '';
  const price = priceInput ? priceInput.value.trim() : '';
  const author = authorInput ? authorInput.value.trim() : '';
  const publisher = publisherInput ? publisherInput.value.trim() : '';
  const genre = genreInput ? genreInput.value.trim() : '';

  if (!name) {
    alert('Vui lòng nhập tên sản phẩm!');
    if (nameInput) nameInput.focus();
    return;
  }

  if (!author) {
    alert('Vui lòng nhập tác giả!');
    if (authorInput) authorInput.focus();
    return;
  }

  if (!publisher) {
    alert('Vui lòng nhập nhà xuất bản!');
    if (publisherInput) publisherInput.focus();
    return;
  }

  if (!genre) {
    alert('Vui lòng nhập thể loại sách!');
    if (genreInput) genreInput.focus();
    return;
  }

  if (!price) {
    alert('Vui lòng nhập giá sản phẩm!');
    if (priceInput) priceInput.focus();
    return;
  }

  // Close modal and show notification without actually adding to the list
  closeAllCustomModals();
  showToast('Thêm sản phẩm thành công!!!');
}

// =================== TOAST NOTIFICATION ===================
function showToast(message = 'Thêm sản phẩm thành công!!!') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast-notification';
  toast.innerHTML = `
    <div class="toast-icon">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
        <polyline points="22 4 12 14.01 9 11.01"></polyline>
      </svg>
    </div>
    <div class="toast-content">
      <span class="toast-title">${message}</span>
    </div>
    <button type="button" class="toast-close" onclick="this.parentElement.remove()">&times;</button>
  `;

  container.appendChild(toast);

  // Trigger animation
  requestAnimationFrame(() => {
    toast.classList.add('show');
  });

  // Auto remove after 3.5s
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      toast.remove();
    }, 350);
  }, 3500);
}

// =================== USER PROFILE POPUP & DARK MODE ===================
function toggleUserPopup(event) {
  if (event) event.stopPropagation();
  const menu = document.getElementById('user-popup-menu');
  const btn = document.getElementById('sidebar-user-btn');
  const sidebar = document.querySelector('.sidebar');
  if (!menu || !btn) return;

  const isOpen = menu.classList.contains('show');
  if (isOpen) {
    closeUserPopup();
  } else {
    menu.classList.add('show');
    btn.classList.add('is-open');
    if (sidebar) sidebar.classList.add('has-popup-open');
  }
}

function closeUserPopup() {
  const menu = document.getElementById('user-popup-menu');
  const btn = document.getElementById('sidebar-user-btn');
  const sidebar = document.querySelector('.sidebar');
  if (menu) menu.classList.remove('show');
  if (btn) btn.classList.remove('is-open');
  if (sidebar) sidebar.classList.remove('has-popup-open');
}

// Close popup when clicking anywhere outside
document.addEventListener('click', (e) => {
  const wrapper = document.getElementById('sidebar-user-wrapper');
  if (wrapper && !wrapper.contains(e.target)) {
    closeUserPopup();
  }
});

// Reset dark mode theme if previously saved
localStorage.removeItem('theme');
document.body.classList.remove('dark-theme');

// Profile Modal
function openProfileModal(event) {
  if (event) event.stopPropagation();
  closeUserPopup();
  const modal = document.getElementById('modal-account-profile');
  if (modal) modal.classList.add('active');
}

// Settings Modal
function openSettingsModal(event) {
  if (event) event.stopPropagation();
  closeUserPopup();
  const modal = document.getElementById('modal-settings');
  if (modal) modal.classList.add('active');
}

// Close modals
function closeAllCustomModals(event) {
  if (event) event.stopPropagation();
  pendingDeleteItemId = null;
  document.querySelectorAll('.custom-modal-overlay').forEach(m => m.classList.remove('active'));
}

// Escape key to close modals and popup
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeUserPopup();
    closeAllCustomModals();
  }
});

// =================== TOPBAR SEARCH ===================
function handleTopbarSearch() {
  const input = document.getElementById('topbar-search-input');
  if (input && input.value.trim() !== '') {
    window.location.reload();
  }
}

// =================== ORDER ACTIONS ===================
let pendingDeleteOrderId = null;

function openAddOrderModal() {
  const modal = document.getElementById('modal-add-order');
  const customerInput = document.getElementById('add-order-customer');
  const phoneInput = document.getElementById('add-order-phone');
  const productInput = document.getElementById('add-order-product');
  const totalInput = document.getElementById('add-order-total');

  if (customerInput) customerInput.value = '';
  if (phoneInput) phoneInput.value = '';
  if (productInput) productInput.value = '';
  if (totalInput) totalInput.value = '';

  if (modal) modal.classList.add('active');
  setTimeout(() => {
    if (customerInput) customerInput.focus();
  }, 100);
}

function submitAddOrder() {
  const customerInput = document.getElementById('add-order-customer');
  const phoneInput = document.getElementById('add-order-phone');
  const productInput = document.getElementById('add-order-product');
  const totalInput = document.getElementById('add-order-total');

  const customer = customerInput ? customerInput.value.trim() : '';
  const phone = phoneInput ? phoneInput.value.trim() : '';
  const product = productInput ? productInput.value.trim() : '';
  const total = totalInput ? totalInput.value.trim() : '';

  if (!customer) {
    alert('Vui lòng nhập tên khách hàng!');
    if (customerInput) customerInput.focus();
    return;
  }
  if (!phone) {
    alert('Vui lòng nhập số điện thoại người nhận!');
    if (phoneInput) phoneInput.focus();
    return;
  }
  if (!product) {
    alert('Vui lòng nhập sản phẩm / sách đặt mua!');
    if (productInput) productInput.focus();
    return;
  }
  if (!total) {
    alert('Vui lòng nhập tổng tiền đơn hàng!');
    if (totalInput) totalInput.focus();
    return;
  }

  closeAllCustomModals();
  showToast('Tạo đơn hàng thành công!!!');
}

function deleteOrder(orderId, event) {
  if (event) event.stopPropagation();
  pendingDeleteOrderId = orderId;
  const modal = document.getElementById('modal-confirm-delete-order') || document.getElementById('modal-confirm-delete');
  if (modal) {
    modal.classList.add('active');
  }
}

// =================== BUYER INFO MODAL ===================
function showBuyerInfo(target) {
  const elem = (typeof target === 'string') ? document.getElementById(target) : target;
  if (!elem) return;

  const customer = elem.getAttribute('data-customer') || 'Khách hàng';
  const phone = elem.getAttribute('data-phone') || 'Chưa cập nhật';
  const email = elem.getAttribute('data-email') || 'Chưa cập nhật';
  const company = elem.getAttribute('data-company') || 'Khách cá nhân';
  const address = elem.getAttribute('data-address') || 'Chưa cập nhật';
  const book = elem.getAttribute('data-book') || 'Sách truyện';
  const cover = elem.getAttribute('data-cover') || 'img/onepiece.jpg';
  const qty = elem.getAttribute('data-qty') || '1 cuốn';
  const price = elem.getAttribute('data-price') || '0 đ';
  const orderId = elem.getAttribute('data-id') || 'DH000';
  const statusText = elem.getAttribute('data-status-text') || 'Chờ xử lý';
  const statusClass = elem.getAttribute('data-status-class') || 'badge--pending';
  const payment = elem.getAttribute('data-payment') || 'Thanh toán khi nhận hàng (COD)';
  const note = elem.getAttribute('data-note') || 'Không có ghi chú thêm.';

  // Compute initials for avatar (e.g. Jane Cooper -> JC)
  const nameParts = customer.trim().split(/\s+/);
  let initials = 'KH';
  if (nameParts.length >= 2) {
    initials = (nameParts[0][0] + nameParts[nameParts.length - 1][0]).toUpperCase();
  } else if (nameParts.length === 1 && nameParts[0].length > 0) {
    initials = nameParts[0].substring(0, 2).toUpperCase();
  }

  // Populate modal fields
  const avatarElem = document.getElementById('buyer-modal-avatar');
  const nameElem = document.getElementById('buyer-modal-name');
  const companyElem = document.getElementById('buyer-modal-company');
  const statusBadgeElem = document.getElementById('buyer-modal-status-badge');
  const phoneElem = document.getElementById('buyer-modal-phone');
  const emailElem = document.getElementById('buyer-modal-email');
  const addressElem = document.getElementById('buyer-modal-address');
  const bookCoverElem = document.getElementById('buyer-modal-book-cover');
  const bookTitleElem = document.getElementById('buyer-modal-book-title');
  const orderIdElem = document.getElementById('buyer-modal-order-id');
  const bookQtyElem = document.getElementById('buyer-modal-book-qty');
  const bookPriceElem = document.getElementById('buyer-modal-book-price');
  const paymentElem = document.getElementById('buyer-modal-payment');
  const noteElem = document.getElementById('buyer-modal-note');

  if (avatarElem) avatarElem.textContent = initials;
  if (nameElem) nameElem.textContent = customer;
  if (companyElem) companyElem.textContent = company;
  if (statusBadgeElem) {
    statusBadgeElem.textContent = statusText;
    statusBadgeElem.className = 'badge ' + statusClass;
  }
  if (phoneElem) phoneElem.textContent = phone;
  if (emailElem) emailElem.textContent = email;
  if (addressElem) addressElem.textContent = address;
  if (bookCoverElem) bookCoverElem.src = cover;
  if (bookTitleElem) bookTitleElem.textContent = book;
  if (orderIdElem) orderIdElem.textContent = 'Mã đơn: ' + orderId;
  if (bookQtyElem) bookQtyElem.textContent = 'SL: ' + qty;
  if (bookPriceElem) bookPriceElem.textContent = price;
  if (paymentElem) paymentElem.textContent = payment;
  if (noteElem) noteElem.textContent = note;

  const modal = document.getElementById('modal-buyer-info');
  if (modal) {
    modal.classList.add('active');
  }
}

function callCustomer() {
  const phone = document.getElementById('buyer-modal-phone')?.textContent || '';
  const name = document.getElementById('buyer-modal-name')?.textContent || 'khách hàng';
  if (phone) {
    showToast(`Đang kết nối gọi điện tới ${name} (${phone})...`);
  }
}

function confirmDeleteOrder() {
  pendingDeleteOrderId = null;
  closeAllCustomModals();
  showToast('Hủy đơn hàng thành công!!!');
}

function filterOrders(status, event) {
  if (event) {
    document.querySelectorAll('.order-tab').forEach(tab => tab.classList.remove('active'));
    event.currentTarget.classList.add('active');
  }

  const items = document.querySelectorAll('.order-row-item');
  items.forEach(item => {
    if (status === 'all') {
      item.style.display = 'flex';
    } else {
      const itemStatus = item.getAttribute('data-status');
      item.style.display = (itemStatus === status) ? 'flex' : 'none';
    }
  });
}

// =================== CURRENCY INPUT FORMATTING ===================
function formatCurrencyInput(input) {
  if (!input) return;
  const originalValue = input.value;
  const cursorPosition = input.selectionStart || 0;

  // Đếm số lượng chữ số đứng trước vị trí con trỏ hiện tại
  let digitsBeforeCursor = 0;
  for (let i = 0; i < cursorPosition && i < originalValue.length; i++) {
    if (/\d/.test(originalValue[i])) {
      digitsBeforeCursor++;
    }
  }

  // Chỉ lấy chữ số và lược bỏ số 0 dư thừa ở đầu (nếu có, e.g. 05 -> 5)
  let digitsOnly = originalValue.replace(/\D/g, '');
  if (!digitsOnly) {
    input.value = '';
    return;
  }
  digitsOnly = digitsOnly.replace(/^0+(?=\d)/, '');

  // Định dạng với dấu chấm phân tách hàng nghìn (1000000 -> 1.000.000; 20000 -> 20.000)
  const formatted = digitsOnly.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  input.value = formatted;

  // Tính toán lại vị trí con trỏ để người dùng gõ liền mạch
  let newCursorPos = 0;
  let digitsCounted = 0;
  while (newCursorPos < formatted.length && digitsCounted < digitsBeforeCursor) {
    if (/\d/.test(formatted[newCursorPos])) {
      digitsCounted++;
    }
    newCursorPos++;
  }

  input.setSelectionRange(newCursorPos, newCursorPos);
}

function handleCurrencyKeydown(e) {
  if (e.key === 'Backspace') {
    const input = e.target;
    const start = input.selectionStart;
    const end = input.selectionEnd;

    // Khi con trỏ đứng ngay sau dấu chấm '.' và không bôi đen văn bản, xóa chữ số trước dấu chấm
    if (start === end && start > 1 && input.value[start - 1] === '.') {
      e.preventDefault();
      const val = input.value;
      const newVal = val.slice(0, start - 2) + val.slice(start - 1);
      input.value = newVal;
      formatCurrencyInput(input);

      const targetDigits = Math.max(0, (val.slice(0, start - 2).match(/\d/g) || []).length);
      let newPos = 0;
      let counted = 0;
      while (newPos < input.value.length && counted < targetDigits) {
        if (/\d/.test(input.value[newPos])) counted++;
        newPos++;
      }
      input.setSelectionRange(newPos, newPos);
    }
  }
}

// Tự động gán sự kiện cho các ô nhập tiền tệ
function initCurrencyInputs() {
  const currencyIds = ['add-product-price', 'add-order-total'];
  currencyIds.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.removeEventListener('input', el._currencyInputHandler);
      el.removeEventListener('keydown', handleCurrencyKeydown);

      el._currencyInputHandler = () => formatCurrencyInput(el);
      el.addEventListener('input', el._currencyInputHandler);
      el.addEventListener('keydown', handleCurrencyKeydown);
    }
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initCurrencyInputs);
} else {
  initCurrencyInputs();
}
