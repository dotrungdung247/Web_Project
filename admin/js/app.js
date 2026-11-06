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
    }
    // nav-customers: thẻ <a href="KhachHang.html"> tự chuyển trang, không cần xử lý thêm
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

// =================== BOOK COVER RESOLVER ===================
function resolveBookCover(bookName) {
  const name = (bookName || '').toLowerCase();
  if (name.includes('one piece') || name.includes('luffy')) return 'img/onepiece.jpg';
  if (name.includes('doraemon') || name.includes('nobita') || name.includes('đôrêmon')) return 'img/doraemon.jpg';
  if (name.includes('dragon ball') || name.includes('ngọc rồng') || name.includes('goku') || name.includes('songoku')) return 'img/dragonball.jpg';
  if (name.includes('conan') || name.includes('thám tử')) return 'img/conan.jpg';
  if (name.includes('thanh gươm') || name.includes('diệt quỷ') || name.includes('kimetsu') || name.includes('demon')) return 'img/demonslayer.jpg';
  if (name.includes('kaguya') || name.includes('love is war')) return 'img/loveiswar.jpg';
  return 'img/anime.jpg';
}

function generateCustomerEmail(name) {
  if (!name) return 'khachhang@gmail.com';
  const clean = name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9]/g, '');
  return `${clean || 'khachhang'}@gmail.com`;
}

// =================== PRODUCT ACTIONS & STORAGE ===================
let pendingDeleteItemId = null;

function getStoredProducts() {
  try {
    return JSON.parse(localStorage.getItem('manga_house_products')) || [];
  } catch (e) {
    return [];
  }
}

function saveProductToStorage(prod) {
  const list = getStoredProducts();
  list.unshift(prod);
  localStorage.setItem('manga_house_products', JSON.stringify(list));
}

function getDeletedProducts() {
  try {
    return JSON.parse(localStorage.getItem('manga_house_deleted_products')) || [];
  } catch (e) {
    return [];
  }
}

function getEditedProducts() {
  try {
    return JSON.parse(localStorage.getItem('manga_house_edited_products')) || {};
  } catch (e) {
    return {};
  }
}

function applyProductDataToElement(el, data) {
  if (!el || !data) return;
  if (data.name) el.setAttribute('data-name', data.name);
  if (data.cover) el.setAttribute('data-cover', data.cover);
  if (data.price) el.setAttribute('data-price', data.price);
  if (data.stock) el.setAttribute('data-stock', data.stock);
  if (data.author) el.setAttribute('data-author', data.author);
  if (data.publisher) el.setAttribute('data-publisher', data.publisher);
  if (data.genre) el.setAttribute('data-genre', data.genre);
  if (data.status) el.setAttribute('data-status', data.status);
  if (data.statusClass) el.setAttribute('data-status-class', data.statusClass);
  if (data.info !== undefined) el.setAttribute('data-info', data.info);
  if (data.desc !== undefined) el.setAttribute('data-desc', data.desc);

  const thumb = el.querySelector('.product-thumb');
  if (thumb && data.cover) thumb.src = data.cover;
  if (thumb && data.name) thumb.alt = data.name;

  const title = el.querySelector('.product-title');
  if (title && data.name) title.textContent = data.name;

  const subtitle = el.querySelector('.product-row-left span');
  const code = el.getAttribute('data-code') || '';
  if (subtitle && data.author) {
    subtitle.textContent = `Mã SP: ${code} • Tác giả: ${data.author}`;
  }

  const badge = el.querySelector('.product-meta-badge');
  if (badge && data.stock) {
    const qty = String(data.stock).replace(/[^0-9]/g, '') || 1;
    badge.textContent = `SL: ${qty}`;
  }

  const priceElem = el.querySelector('.product-price');
  if (priceElem && data.price) {
    priceElem.textContent = data.price;
  }
}

function getNextProductCode() {
  const elements = document.querySelectorAll('#product-list .product-row-item');
  let maxNum = 6;
  elements.forEach(el => {
    const code = el.getAttribute('data-code') || '';
    const m = code.match(/SP(\d+)/i);
    if (m) {
      const num = parseInt(m[1], 10);
      if (num > maxNum) maxNum = num;
    }
  });
  const stored = getStoredProducts();
  stored.forEach(p => {
    const m = (p.code || '').match(/SP(\d+)/i);
    if (m) {
      const num = parseInt(m[1], 10);
      if (num > maxNum) maxNum = num;
    }
  });
  const next = maxNum + 1;
  return 'SP' + String(next).padStart(3, '0');
}

function createProductElement(prod) {
  const div = document.createElement('div');
  div.className = 'product-row-item';
  div.id = prod.id;
  div.setAttribute('data-name', prod.name);
  div.setAttribute('data-code', prod.code);
  div.setAttribute('data-cover', prod.cover);
  div.setAttribute('data-price', prod.price);
  div.setAttribute('data-stock', prod.stock);
  div.setAttribute('data-author', prod.author);
  div.setAttribute('data-publisher', prod.publisher);
  div.setAttribute('data-genre', prod.genre);
  div.setAttribute('data-status', prod.status);
  div.setAttribute('data-status-class', prod.statusClass);
  div.setAttribute('data-info', prod.info);
  div.setAttribute('data-desc', prod.desc);

  div.onclick = function() {
    openProductDetailPage();
  };

  div.innerHTML = `
    <div class="product-row-left">
      <img src="${prod.cover}" alt="${prod.name}" class="product-thumb" />
      <div>
        <h4 class="product-title">${prod.name}</h4>
        <span style="font-size: 12px; color: #94a3b8;">Mã SP: ${prod.code} • Tác giả: ${prod.author}</span>
      </div>
    </div>
    <div class="product-row-right">
      <span class="product-meta-badge">SL: ${(prod.stock || '').replace(/[^0-9]/g, '') || 1}</span>
      <span class="product-price">${prod.price}</span>
      <button class="btn-edit-product" title="Chỉnh sửa sản phẩm" onclick="event.stopPropagation(); openEditProductModal('${prod.id}')">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
          <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
        </svg>
        Sửa
      </button>
      <button class="btn-delete-product" onclick="event.stopPropagation(); deleteProduct('${prod.id}', event)">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="3 6 5 6 21 6" />
          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
        </svg>
        Xoá
      </button>
    </div>
  `;
  return div;
}

function deleteProduct(itemId, event) {
  if (event) event.stopPropagation();
  pendingDeleteItemId = itemId;
  const modal = document.getElementById('modal-confirm-delete');
  if (modal) {
    modal.classList.add('active');
  }
}

// Dựng phần "Thông tin sản phẩm" cho trang chi tiết kiểu người dùng
function renderStoryDetail(name, info, desc) {
  const title = document.getElementById('story-intro-title');
  const introBody = document.getElementById('story-intro-body');
  const infoBody = document.getElementById('story-info-body');
  if (title) title.textContent = 'Giới thiệu truyện ' + name;
  if (introBody) {
    introBody.innerHTML = '';
    desc.split(/\n\s*\n/).forEach(function (para) {
      const text = para.trim();
      if (!text) return;
      const p = document.createElement('p');
      p.className = 'story-para';
      p.textContent = text;
      introBody.appendChild(p);
    });
  }
  if (infoBody) {
    infoBody.innerHTML = '';
    info.split('\n').forEach(function (line) {
      const text = line.trim();
      if (!text) return;
      const row = document.createElement('p');
      row.className = 'story-row';
      const i = text.indexOf(':');
      if (i > 0) {
        const b = document.createElement('strong');
        b.textContent = text.slice(0, i + 1);
        row.appendChild(b);
        row.appendChild(document.createTextNode(' ' + text.slice(i + 1).trim()));
      } else {
        row.textContent = text;
      }
      infoBody.appendChild(row);
    });
  }
}

// Bấm vào bất kỳ sản phẩm nào đều mở trang chi tiết ChiTietAdmin.html
function openProductDetailPage() {
  window.location.href = 'ChiTietAdmin.html';
}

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

  // Bố cục kiểu trang người dùng (Doraemon): Thông tin sản phẩm gồm Giới thiệu + Thông tin
  const isStory = elem.getAttribute('data-layout') === 'intro';
  const stdBox = document.getElementById('product-detail-standard');
  const storyBox = document.getElementById('product-detail-story');
  if (stdBox) stdBox.hidden = isStory;
  if (storyBox) storyBox.hidden = !isStory;
  if (isStory) renderStoryDetail(name, info, desc);

  const modal = document.getElementById('modal-product-detail');
  if (modal) {
    modal.classList.add('active');
  }
}

function confirmDeleteProduct() {
  pendingDeleteItemId = null;
  closeAllCustomModals();
  showToast('Xóa sản phẩm thành công!!!', 'success');
}

function updateProductStats() {
  const items = document.querySelectorAll('#product-list .product-row-item');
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
  [nameInput, authorInput, publisherInput, genreInput, priceInput, infoInput, descInput].forEach(inp => {
    if (inp) {
      inp.value = '';
      inp.style.borderColor = '';
    }
  });
  if (statusInput) statusInput.value = 'Còn hàng';
  if (stockInput) stockInput.value = '1';

  if (modal) modal.classList.add('active');
  setTimeout(() => {
    if (nameInput) nameInput.focus();
  }, 100);
}

function submitAddProduct() {
  closeAllCustomModals();
  showToast('Thêm sản phẩm thành công!!!', 'success');
}

let currentEditingItemId = null;
let currentEditUploadedCover = null;

// Nội dung "Giới thiệu" và "Thông tin chi tiết" lấy từ trang ChiTietAdmin.html,
// dùng chung cho phần Sửa của mọi sản phẩm (đổi ở ChiTietAdmin.html thì cập nhật lại ở đây).
const ADMIN_DETAIL_CONTENT = {
  desc: [
    'Doraemon là bộ truyện tranh nổi tiếng của tác giả Fujiko F. Fujio, kể về chú mèo máy Doraemon đến từ thế kỷ 22 để giúp đỡ cậu bé Nobita.',
    'Với chiếc túi thần kỳ chứa vô số bảo bối tương lai, Doraemon cùng Nobita và những người bạn trải qua nhiều cuộc phiêu lưu thú vị, hài hước và đầy ý nghĩa.',
    'Bộ truyện mang đến những câu chuyện về tình bạn, gia đình, lòng dũng cảm và những bài học cuộc sống gần gũi với độc giả ở mọi lứa tuổi.'
  ].join('\n\n'),
  info: [
    'Tên truyện: Doraemon',
    'Tác giả: Fujiko F. Fujio',
    'Nhà xuất bản: NXB Kim Đồng',
    'Thể loại: Truyện tranh thiếu nhi',
    'Khổ sách: 11.3 x 17.6 cm',
    'Số trang: 192 trang'
  ].join('\n')
};

function previewEditBookCover(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    currentEditUploadedCover = e.target.result;
    const previewImg = document.getElementById('edit-cover-img');
    const previewName = document.getElementById('edit-cover-name');

    if (previewImg) previewImg.src = currentEditUploadedCover;
    if (previewName) previewName.textContent = file.name;
  };
  reader.readAsDataURL(file);
}

function openEditProductModal(itemId) {
  currentEditingItemId = itemId;
  currentEditUploadedCover = null;

  const el = document.getElementById(itemId);
  if (!el) return;

  const name = el.getAttribute('data-name') || '';
  const author = el.getAttribute('data-author') || '';
  const publisher = el.getAttribute('data-publisher') || '';
  const genre = el.getAttribute('data-genre') || '';
  const status = el.getAttribute('data-status') || 'Còn hàng';
  const price = el.getAttribute('data-price') || '';
  const rawStock = el.getAttribute('data-stock') || '1';
  const stockNum = rawStock.replace(/[^0-9]/g, '') || '1';
  const info = ADMIN_DETAIL_CONTENT.info;
  const desc = ADMIN_DETAIL_CONTENT.desc;
  const cover = el.getAttribute('data-cover') || 'img/onepiece.jpg';

  const nameInput = document.getElementById('edit-product-name');
  const authorInput = document.getElementById('edit-product-author');
  const publisherInput = document.getElementById('edit-product-publisher');
  const genreInput = document.getElementById('edit-product-genre');
  const statusInput = document.getElementById('edit-product-status');
  const priceInput = document.getElementById('edit-product-price');
  const stockInput = document.getElementById('edit-product-stock');
  const infoInput = document.getElementById('edit-product-info');
  const descInput = document.getElementById('edit-product-desc');
  const fileInput = document.getElementById('edit-product-cover');
  const previewImg = document.getElementById('edit-cover-img');
  const previewName = document.getElementById('edit-cover-name');

  if (nameInput) nameInput.value = name;
  if (authorInput) authorInput.value = author;
  if (publisherInput) publisherInput.value = publisher;
  if (genreInput) genreInput.value = genre;
  if (statusInput) statusInput.value = status;
  if (priceInput) priceInput.value = price;
  if (stockInput) stockInput.value = stockNum;
  if (infoInput) infoInput.value = info;
  if (descInput) descInput.value = desc;

  // Doraemon: form sửa theo đúng thứ tự trang chi tiết (Giới thiệu -> Thông tin)
  const gInfo = document.getElementById('edit-group-info');
  const gDesc = document.getElementById('edit-group-desc');
  const lInfo = document.getElementById('edit-label-info');
  const lDesc = document.getElementById('edit-label-desc');
  const story = el.getAttribute('data-layout') === 'intro';
  if (gInfo && gDesc && lInfo && lDesc) {
    if (story) {
      gInfo.parentNode.insertBefore(gDesc, gInfo);
      lDesc.textContent = 'Giới thiệu truyện';
    } else {
      gInfo.parentNode.insertBefore(gDesc, gInfo.nextSibling);
      lDesc.textContent = 'Mô tả sản phẩm';
    }
  }

  if (fileInput) fileInput.value = '';
  if (previewImg) previewImg.src = cover;
  if (previewName) previewName.textContent = 'Ảnh bìa hiện tại';

  const modal = document.getElementById('modal-edit-product');
  if (modal) {
    modal.classList.add('active');
  }
}

function submitEditProduct() {
  currentEditingItemId = null;
  currentEditUploadedCover = null;
  closeAllCustomModals();
  showToast('Cập nhật thông tin sách thành công!!!', 'success');
}

function initProducts() {
  try {
    localStorage.removeItem('manga_house_products');
    localStorage.removeItem('manga_house_deleted_products');
    localStorage.removeItem('manga_house_edited_products');
  } catch (e) {}
}

// =================== TOAST NOTIFICATION ===================
function showToast(message = 'Thao tác thành công!', type = 'success') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  const isWarning = type === 'warning';
  const isDanger = type === 'danger' || type === 'error';

  let iconSvg = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
      <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>`;

  let iconBg = '#ecfdf5';
  let iconColor = '#10b981';
  let borderLeft = '#10b981';

  if (isWarning) {
    iconSvg = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="12" y1="8" x2="12" y2="12"></line>
        <line x1="12" y1="16" x2="12.01" y2="16"></line>
      </svg>`;
    iconBg = '#fffbeb';
    iconColor = '#f59e0b';
    borderLeft = '#f59e0b';
  } else if (isDanger) {
    iconSvg = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="15" y1="9" x2="9" y2="15"></line>
        <line x1="9" y1="9" x2="15" y2="15"></line>
      </svg>`;
    iconBg = '#fef2f2';
    iconColor = '#ef4444';
    borderLeft = '#ef4444';
  }

  toast.className = 'toast-notification' + (isWarning ? ' toast-notification--warning' : isDanger ? ' toast-notification--danger' : '');
  toast.style.borderLeftColor = borderLeft;
  toast.innerHTML = `
    <div class="toast-icon" style="background: ${iconBg}; color: ${iconColor};">
      ${iconSvg}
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
  pendingDeleteOrderId = null;
  currentEditingItemId = null;
  currentEditUploadedCover = null;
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
  if (!input) return;
  const q = input.value.trim().toLowerCase();

  // Search orders if on DonHang.html
  const orderItems = document.querySelectorAll('.order-row-item');
  if (orderItems.length > 0) {
    orderItems.forEach(item => {
      const book = (item.getAttribute('data-book') || '').toLowerCase();
      const cust = (item.getAttribute('data-customer') || '').toLowerCase();
      const phone = (item.getAttribute('data-phone') || '').toLowerCase();
      const code = (item.getAttribute('data-id') || '').toLowerCase();
      const text = item.textContent.toLowerCase();

      const match = !q || book.includes(q) || cust.includes(q) || phone.includes(q) || code.includes(q) || text.includes(q);
      item.style.display = match ? 'flex' : 'none';
    });
    return;
  }

  // Search products if on SanPham.html
  const productItems = document.querySelectorAll('#product-list .product-row-item');
  if (productItems.length > 0) {
    productItems.forEach(item => {
      const name = (item.getAttribute('data-name') || '').toLowerCase();
      const code = (item.getAttribute('data-code') || '').toLowerCase();
      const author = (item.getAttribute('data-author') || '').toLowerCase();
      const text = item.textContent.toLowerCase();

      const match = !q || name.includes(q) || code.includes(q) || author.includes(q) || text.includes(q);
      item.style.display = match ? 'flex' : 'none';
    });
  }
}

// =================== ORDER ACTIONS & STORAGE ===================
let pendingDeleteOrderId = null;

function getStoredOrders() {
  try {
    return JSON.parse(localStorage.getItem('manga_house_orders')) || [];
  } catch (e) {
    return [];
  }
}

function saveOrderToStorage(order) {
  const orders = getStoredOrders();
  orders.unshift(order);
  localStorage.setItem('manga_house_orders', JSON.stringify(orders));
}

function getDeletedOrders() {
  try {
    return JSON.parse(localStorage.getItem('manga_house_deleted_orders')) || [];
  } catch (e) {
    return [];
  }
}

function getNextOrderCode() {
  const elements = document.querySelectorAll('.order-row-item');
  let maxNum = 6;
  elements.forEach(el => {
    const idAttr = el.getAttribute('data-id') || '';
    const m = idAttr.match(/DH(\d+)/i);
    if (m) {
      const num = parseInt(m[1], 10);
      if (num > maxNum) maxNum = num;
    }
  });

  const stored = getStoredOrders();
  stored.forEach(o => {
    const m = (o.code || '').match(/DH(\d+)/i);
    if (m) {
      const num = parseInt(m[1], 10);
      if (num > maxNum) maxNum = num;
    }
  });

  const next = maxNum + 1;
  return 'DH' + String(next).padStart(3, '0');
}

function createOrderElement(order) {
  const div = document.createElement('div');
  div.className = 'product-row-item order-row-item';
  div.id = order.id;
  div.setAttribute('data-status', order.status || 'pending');
  div.setAttribute('data-id', order.code);
  div.setAttribute('data-customer', order.customer);
  div.setAttribute('data-phone', order.phone);
  div.setAttribute('data-email', order.email);
  div.setAttribute('data-company', order.company || 'Khách cá nhân');
  div.setAttribute('data-address', order.address);
  div.setAttribute('data-book', order.book);
  div.setAttribute('data-cover', order.cover);
  div.setAttribute('data-qty', order.qty);
  div.setAttribute('data-price', order.price);
  div.setAttribute('data-status-text', order.statusText || 'Chờ xử lý');
  div.setAttribute('data-status-class', order.statusClass || 'badge--pending');
  div.setAttribute('data-payment', order.payment);
  div.setAttribute('data-note', order.note);

  div.onclick = function() {
    showBuyerInfo(order.id);
  };

  div.innerHTML = `
    <div class="product-row-left">
      <img src="${order.cover}" alt="${order.book}" class="product-thumb" />
      <div>
        <h4 class="product-title">${order.book}</h4>
        <span style="font-size: 12px; color: #94a3b8;">Mã đơn: ${order.code} • Khách: ${order.customer} • ${order.phone}</span>
      </div>
    </div>
    <div class="product-row-right">
      <span class="product-meta-badge">SL: ${(order.qty || '').replace(/[^0-9]/g, '') || 1}</span>
      <span class="badge ${order.statusClass || 'badge--pending'}">${order.statusText || 'Chờ xử lý'}</span>
      <span class="product-price">${order.price}</span>
      <button class="btn-delete-product" onclick="event.stopPropagation(); deleteOrder('${order.id}')">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="3 6 5 6 21 6" />
          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
        </svg>
        Hủy đơn
      </button>
    </div>
  `;

  return div;
}

function updateOrderStats() {
  const statOrderElem = document.getElementById('stat-order-count');
  const statPendingElem = document.getElementById('stat-pending-count');
  if (!statOrderElem && !statPendingElem) return;

  const stored = getStoredOrders();
  const deleted = getDeletedOrders();

  const baseTotal = 48;
  const currentTotal = Math.max(0, baseTotal + stored.length - deleted.length);
  if (statOrderElem) statOrderElem.textContent = currentTotal;

  const basePending = 6;
  const customPending = stored.filter(o => o.status === 'pending').length;
  const deletedPending = deleted.filter(id => id === 'order-item-3' || id === 'order-item-5').length;
  const currentPending = Math.max(0, basePending + customPending - deletedPending);
  if (statPendingElem) statPendingElem.textContent = currentPending;
}

function initOrders() {
  try {
    localStorage.removeItem('manga_house_orders');
    localStorage.removeItem('manga_house_deleted_orders');
  } catch (e) {}
}

function openAddOrderModal() {
  const modal = document.getElementById('modal-add-order');
  const customerInput = document.getElementById('add-order-customer');
  const phoneInput = document.getElementById('add-order-phone');
  const productInput = document.getElementById('add-order-product');
  const totalInput = document.getElementById('add-order-total');
  const paymentSelect = document.getElementById('add-order-payment');

  [customerInput, phoneInput, productInput, totalInput].forEach(inp => {
    if (inp) {
      inp.value = '';
      inp.style.borderColor = '';
    }
  });
  if (paymentSelect) paymentSelect.selectedIndex = 0;

  if (modal) modal.classList.add('active');
  setTimeout(() => {
    if (customerInput) customerInput.focus();
  }, 100);
}

function submitAddOrder() {
  closeAllCustomModals();
  showToast('Tạo đơn hàng thành công!!!', 'success');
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
  showToast('Hủy đơn hàng thành công!!!', 'success');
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

  // Chỉ lấy chữ số và lược bỏ số 0 dư thừa ở đầu
  let digitsOnly = originalValue.replace(/\D/g, '');
  if (!digitsOnly) {
    input.value = '';
    return;
  }
  digitsOnly = digitsOnly.replace(/^0+(?=\d)/, '');

  // Định dạng với dấu chấm phân tách hàng nghìn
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
  const currencyIds = ['add-product-price', 'add-order-total', 'edit-product-price'];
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

// =================== TOP CUSTOMER ORDERS MODAL ===================
const TOP_CUSTOMERS_DATA = {
  teo: {
    id: 'KH012',
    name: 'Nguyễn Văn Tèo (Tèo)',
    shortName: 'Tèo',
    rank: '1',
    rankBadgeClass: 'ranking-badge--1',
    tag: 'VIP Kim Cương',
    tagClass: 'ranking-tag--vip',
    avatar: 'https://i.pravatar.cc/44?img=12',
    phone: '0903 123 456',
    email: 'teo.nguyen@gmail.com',
    address: '120 Hoàng Hoa Thám, Ba Đình, Hà Nội',
    orderCount: '12 đơn',
    totalSpend: '1.450.000 đ',
    frequency: '100%',
    orders: [
      { id: 'DH-TEO012', date: 'Hôm nay, 14:20', book: 'One Piece (Tập 1: Romance Dawn)', cover: 'img/onepiece.jpg', qty: '3 cuốn', price: '90.000 đ', status: 'Đang giao', statusClass: 'badge--shipping', payment: 'COD • Thanh toán khi nhận hàng' },
      { id: 'DH-TEO011', date: 'Hôm qua, 09:15', book: 'Thám Tử Lừng Danh Conan (Tập 1)', cover: 'img/conan.jpg', qty: '2 cuốn', price: '64.000 đ', status: 'Đã giao', statusClass: 'badge--active', payment: 'Chuyển khoản QR' },
      { id: 'DH-TEO010', date: '28/10/2024', book: 'Dragon Ball - 7 Viên Ngọc Rồng (Tập 1)', cover: 'img/dragonball.jpg', qty: '4 cuốn', price: '112.000 đ', status: 'Đã giao', statusClass: 'badge--active', payment: 'Ví điện tử Momo' },
      { id: 'DH-TEO009', date: '26/10/2024', book: 'Thanh Gươm Diệt Quỷ (Tập 1)', cover: 'img/demonslayer.jpg', qty: '3 cuốn', price: '105.000 đ', status: 'Đã giao', statusClass: 'badge--active', payment: 'COD • Thanh toán khi nhận hàng' },
      { id: 'DH-TEO008', date: '24/10/2024', book: 'Kaguya-sama: Love Is War (Tập 1)', cover: 'img/loveiswar.jpg', qty: '2 cuốn', price: '70.000 đ', status: 'Đã giao', statusClass: 'badge--active', payment: 'COD • Thanh toán khi nhận hàng' },
      { id: 'DH-TEO007', date: '22/10/2024', book: 'Doraemon (Tập 1)', cover: 'img/doraemon.jpg', qty: '5 cuốn', price: '100.000 đ', status: 'Đã giao', statusClass: 'badge--active', payment: 'Chuyển khoản QR' },
      { id: 'DH-TEO006', date: '20/10/2024', book: 'One Piece (Tập 1: Romance Dawn)', cover: 'img/onepiece.jpg', qty: '4 cuốn', price: '120.000 đ', status: 'Đã giao', statusClass: 'badge--active', payment: 'COD • Thanh toán khi nhận hàng' },
      { id: 'DH-TEO005', date: '18/10/2024', book: 'Dragon Ball - 7 Viên Ngọc Rồng (Tập 1)', cover: 'img/dragonball.jpg', qty: '5 cuốn', price: '140.000 đ', status: 'Đã giao', statusClass: 'badge--active', payment: 'Ví điện tử Momo' },
      { id: 'DH-TEO004', date: '15/10/2024', book: 'Thám Tử Lừng Danh Conan (Tập 1)', cover: 'img/conan.jpg', qty: '4 cuốn', price: '128.000 đ', status: 'Đã giao', statusClass: 'badge--active', payment: 'COD • Thanh toán khi nhận hàng' },
      { id: 'DH-TEO003', date: '12/10/2024', book: 'Thanh Gươm Diệt Quỷ (Tập 1)', cover: 'img/demonslayer.jpg', qty: '5 cuốn', price: '175.000 đ', status: 'Đã giao', statusClass: 'badge--active', payment: 'Chuyển khoản QR' },
      { id: 'DH-TEO002', date: '08/10/2024', book: 'Kaguya-sama: Love Is War (Tập 1)', cover: 'img/loveiswar.jpg', qty: '5 cuốn', price: '175.000 đ', status: 'Đã giao', statusClass: 'badge--active', payment: 'COD • Thanh toán khi nhận hàng' },
      { id: 'DH-TEO001', date: '02/10/2024', book: 'Doraemon (Tập 1)', cover: 'img/doraemon.jpg', qty: '8 cuốn', price: '160.000 đ', status: 'Đã giao', statusClass: 'badge--active', payment: 'Chuyển khoản QR' }
    ]
  },
  lan: {
    id: 'KH047',
    name: 'Trần Thị Lan (Lan)',
    shortName: 'Lan',
    rank: '2',
    rankBadgeClass: 'ranking-badge--2',
    tag: 'VIP Vàng',
    tagClass: 'ranking-tag--gold',
    avatar: 'https://i.pravatar.cc/44?img=47',
    phone: '0918 234 567',
    email: 'lan.tran@gmail.com',
    address: '45 Lê Duẩn, Quận 1, TP. Hồ Chí Minh',
    orderCount: '8 đơn',
    totalSpend: '920.000 đ',
    frequency: '67%',
    orders: [
      { id: 'DH-LAN008', date: 'Hôm nay, 11:05', book: 'Doraemon (Tập 1)', cover: 'img/doraemon.jpg', qty: '3 cuốn', price: '60.000 đ', status: 'Đang giao', statusClass: 'badge--shipping', payment: 'Chuyển khoản QR' },
      { id: 'DH-LAN007', date: '29/10/2024', book: 'Kaguya-sama: Love Is War (Tập 1)', cover: 'img/loveiswar.jpg', qty: '4 cuốn', price: '140.000 đ', status: 'Đã giao', statusClass: 'badge--active', payment: 'Ví điện tử ZaloPay' },
      { id: 'DH-LAN006', date: '27/10/2024', book: 'One Piece (Tập 1: Romance Dawn)', cover: 'img/onepiece.jpg', qty: '2 cuốn', price: '60.000 đ', status: 'Đã giao', statusClass: 'badge--active', payment: 'COD • Thanh toán khi nhận hàng' },
      { id: 'DH-LAN005', date: '25/10/2024', book: 'Thanh Gươm Diệt Quỷ (Tập 1)', cover: 'img/demonslayer.jpg', qty: '3 cuốn', price: '105.000 đ', status: 'Đã giao', statusClass: 'badge--active', payment: 'COD • Thanh toán khi nhận hàng' },
      { id: 'DH-LAN004', date: '22/10/2024', book: 'Thám Tử Lừng Danh Conan (Tập 1)', cover: 'img/conan.jpg', qty: '3 cuốn', price: '96.000 đ', status: 'Đã giao', statusClass: 'badge--active', payment: 'Chuyển khoản QR' },
      { id: 'DH-LAN003', date: '18/10/2024', book: 'Dragon Ball - 7 Viên Ngọc Rồng (Tập 1)', cover: 'img/dragonball.jpg', qty: '5 cuốn', price: '140.000 đ', status: 'Đã giao', statusClass: 'badge--active', payment: 'COD • Thanh toán khi nhận hàng' },
      { id: 'DH-LAN002', date: '12/10/2024', book: 'Doraemon (Tập 1)', cover: 'img/doraemon.jpg', qty: '7 cuốn', price: '140.000 đ', status: 'Đã giao', statusClass: 'badge--active', payment: 'Chuyển khoản QR' },
      { id: 'DH-LAN001', date: '05/10/2024', book: 'One Piece (Tập 1: Romance Dawn)', cover: 'img/onepiece.jpg', qty: '6 cuốn', price: '180.000 đ', status: 'Đã giao', statusClass: 'badge--active', payment: 'Ví điện tử ZaloPay' }
    ]
  },
  nam: {
    id: 'KH033',
    name: 'Lê Hoàng Nam (Nam)',
    shortName: 'Nam',
    rank: '3',
    rankBadgeClass: 'ranking-badge--3',
    tag: 'VIP Bạc',
    tagClass: 'ranking-tag--silver',
    avatar: 'https://i.pravatar.cc/44?img=33',
    phone: '0977 345 678',
    email: 'nam.le@gmail.com',
    address: '88 Nguyễn Văn Linh, Hải Châu, Đà Nẵng',
    orderCount: '5 đơn',
    totalSpend: '560.000 đ',
    frequency: '42%',
    orders: [
      { id: 'DH-NAM005', date: 'Hôm qua, 16:45', book: 'Dragon Ball - 7 Viên Ngọc Rồng (Tập 1)', cover: 'img/dragonball.jpg', qty: '5 cuốn', price: '140.000 đ', status: 'Đang giao', statusClass: 'badge--shipping', payment: 'Chuyển khoản QR' },
      { id: 'DH-NAM004', date: '28/10/2024', book: 'One Piece (Tập 1: Romance Dawn)', cover: 'img/onepiece.jpg', qty: '4 cuốn', price: '120.000 đ', status: 'Đã giao', statusClass: 'badge--active', payment: 'COD • Thanh toán khi nhận hàng' },
      { id: 'DH-NAM003', date: '24/10/2024', book: 'Doraemon (Tập 1)', cover: 'img/doraemon.jpg', qty: '3 cuốn', price: '60.000 đ', status: 'Đã giao', statusClass: 'badge--active', payment: 'COD • Thanh toán khi nhận hàng' },
      { id: 'DH-NAM002', date: '19/10/2024', book: 'Thanh Gươm Diệt Quỷ (Tập 1)', cover: 'img/demonslayer.jpg', qty: '2 cuốn', price: '70.000 đ', status: 'Đã giao', statusClass: 'badge--active', payment: 'Ví điện tử Momo' },
      { id: 'DH-NAM001', date: '11/10/2024', book: 'Thám Tử Lừng Danh Conan (Tập 1)', cover: 'img/conan.jpg', qty: '5 cuốn', price: '160.000 đ', status: 'Đã giao', statusClass: 'badge--active', payment: 'Chuyển khoản QR' }
    ]
  },
  hoa: {
    id: 'KH068',
    name: 'Phạm Quỳnh Hoa (Hoa)',
    shortName: 'Hoa',
    rank: '4',
    rankBadgeClass: 'ranking-badge--default',
    tag: 'Thành viên thân thiết',
    tagClass: 'ranking-tag--member',
    avatar: 'https://i.pravatar.cc/44?img=68',
    phone: '0982 456 789',
    email: 'hoa.pham@gmail.com',
    address: '12 Lạch Tray, Ngô Quyền, Hải Phòng',
    orderCount: '3 đơn',
    totalSpend: '340.000 đ',
    frequency: '25%',
    orders: [
      { id: 'DH-HOA003', date: 'Hôm nay, 08:30', book: 'Kaguya-sama: Love Is War (Tập 1)', cover: 'img/loveiswar.jpg', qty: '3 cuốn', price: '105.000 đ', status: 'Đang giao', statusClass: 'badge--shipping', payment: 'Chuyển khoản QR' },
      { id: 'DH-HOA002', date: '26/10/2024', book: 'Doraemon (Tập 1)', cover: 'img/doraemon.jpg', qty: '4 cuốn', price: '80.000 đ', status: 'Đã giao', statusClass: 'badge--active', payment: 'COD • Thanh toán khi nhận hàng' },
      { id: 'DH-HOA001', date: '17/10/2024', book: 'One Piece (Tập 1: Romance Dawn)', cover: 'img/onepiece.jpg', qty: '5 cuốn', price: '155.000 đ', status: 'Đã giao', statusClass: 'badge--active', payment: 'Ví điện tử Momo' }
    ]
  },
  tuan: {
    id: 'KH053',
    name: 'Đỗ Anh Tuấn (Tuấn)',
    shortName: 'Tuấn',
    rank: '5',
    rankBadgeClass: 'ranking-badge--default',
    tag: 'Thành viên thân thiết',
    tagClass: 'ranking-tag--member',
    avatar: 'https://i.pravatar.cc/44?img=53',
    phone: '0935 567 890',
    email: 'tuan.do@gmail.com',
    address: '24 Đại Lộ Hòa Bình, Ninh Kiều, Cần Thơ',
    orderCount: '2 đơn',
    totalSpend: '190.000 đ',
    frequency: '17%',
    orders: [
      { id: 'DH-TUAN002', date: 'Hôm qua, 15:10', book: 'Thám Tử Lừng Danh Conan (Tập 1)', cover: 'img/conan.jpg', qty: '3 cuốn', price: '96.000 đ', status: 'Đang giao', statusClass: 'badge--shipping', payment: 'COD • Thanh toán khi nhận hàng' },
      { id: 'DH-TUAN001', date: '23/10/2024', book: 'Dragon Ball - 7 Viên Ngọc Rồng (Tập 1)', cover: 'img/dragonball.jpg', qty: '3 cuốn', price: '84.000 đ', status: 'Đã giao', statusClass: 'badge--active', payment: 'Chuyển khoản QR' }
    ]
  }
};

function showCustomerOrders(key) {
  const cust = TOP_CUSTOMERS_DATA[key];
  if (!cust) return;

  const modal = document.getElementById('modal-customer-orders');
  if (!modal) return;

  const avatarElem = document.getElementById('cust-modal-avatar');
  const rankBadgeElem = document.getElementById('cust-modal-rank-badge');
  const nameElem = document.getElementById('cust-modal-name');
  const tagElem = document.getElementById('cust-modal-tag');
  const phoneElem = document.getElementById('cust-modal-phone');
  const emailElem = document.getElementById('cust-modal-email');
  const addressElem = document.getElementById('cust-modal-address');
  const orderCountElem = document.getElementById('cust-modal-order-count');
  const totalSpendElem = document.getElementById('cust-modal-total-spend');
  const countLabelElem = document.getElementById('cust-modal-orders-count-label');
  const listElem = document.getElementById('cust-modal-orders-list');

  if (avatarElem) avatarElem.src = cust.avatar;
  if (rankBadgeElem) {
    rankBadgeElem.textContent = cust.rank;
    rankBadgeElem.className = 'cust-orders-rank-badge ' + (cust.rankBadgeClass || '');
  }
  if (nameElem) nameElem.textContent = cust.name;
  if (tagElem) {
    tagElem.textContent = cust.tag;
    tagElem.className = 'ranking-tag ' + (cust.tagClass || '');
  }
  if (phoneElem) phoneElem.textContent = cust.phone;
  if (emailElem) emailElem.textContent = cust.email;
  if (addressElem) addressElem.textContent = cust.address;
  if (orderCountElem) orderCountElem.textContent = cust.orderCount;
  if (totalSpendElem) totalSpendElem.textContent = cust.totalSpend;
  if (countLabelElem) countLabelElem.textContent = cust.orders.length;

  if (listElem) {
    listElem.innerHTML = cust.orders.map(order => `
      <div class="cust-order-card">
        <img src="${order.cover}" class="cust-order-thumb" alt="${order.book}" />
        <div class="cust-order-main">
          <div class="cust-order-top-row">
            <span class="cust-order-id">${order.id}</span>
            <span class="cust-order-date">${order.date}</span>
            <span class="badge ${order.statusClass}">${order.status}</span>
          </div>
          <h4 class="cust-order-book-title">${order.book}</h4>
          <div class="cust-order-specs">
            <span class="product-meta-badge">SL: ${order.qty}</span>
            <span class="cust-order-pay-method">${order.payment}</span>
          </div>
        </div>
        <div class="cust-order-price-wrap">
          <span class="cust-order-price-label">Tổng tiền</span>
          <span class="cust-order-price">${order.price}</span>
        </div>
      </div>
    `).join('');
  }

  modal.classList.add('active');
}

function callCustomerFromRanking() {
  const phone = document.getElementById('cust-modal-phone')?.textContent || '';
  const name = document.getElementById('cust-modal-name')?.textContent || 'khách hàng';
  if (phone) {
    showToast(`Đang kết nối gọi điện tới ${name} (${phone})...`);
  }
}

// =================== APP INITIALIZATION ===================
function initApp() {
  initCurrencyInputs();
  initOrders();
  initProducts();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
