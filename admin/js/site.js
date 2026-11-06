// Dùng chung cho mọi trang quản trị: ảnh lỗi, phân trang, tìm kiếm ở trang Sản phẩm
(function () {

  // 0) Trang Sản phẩm không nạp common.js: bổ sung định dạng tiền và thông báo sau khi đăng nhập
  if (!window.formatVND) window.formatVND = function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' đ'; };
  document.addEventListener('DOMContentLoaded', function () {
    try {
      var f = sessionStorage.getItem('flash');
      if (f) { sessionStorage.removeItem('flash'); if (window.showToast) window.showToast(f); }
    } catch (e) {}
  });

  // 0b) Bôi đen chữ trong pop up rồi thả chuột ra ngoài thẻ thì KHÔNG đóng pop up:
  // chỉ đóng khi nhấn chuột xuống VÀ thả chuột đều nằm trên lớp nền tối
  var downTarget = null;
  document.addEventListener('pointerdown', function (e) { downTarget = e.target; }, true);
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (t && t.classList && t.classList.contains('custom-modal-overlay') && downTarget !== t) {
      e.stopPropagation();
    }
  }, true);

  // 1) Ảnh bị lỗi / thiếu file -> thay bằng ảnh nền nhạt, không bị icon ảnh vỡ
  var PH = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 80"><rect width="60" height="80" fill="#eef2ff"/><path d="M14 22h13a5 5 0 0 1 3 1v34a4 4 0 0 0-3-1H14zM46 22H33a5 5 0 0 0-3 1v34a4 4 0 0 1 3-1h13z" fill="none" stroke="#a5b4fc" stroke-width="3" stroke-linejoin="round"/></svg>');
  function fix(img) { if (!img.dataset.fb) { img.dataset.fb = '1'; img.src = PH; } }
  document.addEventListener('error', function (e) { if (e.target && e.target.tagName === 'IMG') fix(e.target); }, true);
  window.addEventListener('load', function () {
    document.querySelectorAll('img').forEach(function (i) { if (i.complete && i.naturalWidth === 0) fix(i); });
  });

  // 2) Lưu thông tin admin: chỉ là hình thức, luôn trả về thông tin gốc sau khi lưu / đóng
  window.saveAdminInfo = function () {
    if (window.closeAllCustomModals) window.closeAllCustomModals();
    window.showToast('Lưu thành công');
  };
  document.addEventListener('DOMContentLoaded', function () {
    var m = document.getElementById('modal-settings');
    if (!m) return;
    function restore() { m.querySelectorAll('input').forEach(function (i) { i.value = i.defaultValue; }); }
    new MutationObserver(function () { if (!m.classList.contains('active')) restore(); })
      .observe(m, { attributes: true, attributeFilter: ['class'] });
  });

  // 2b) Thanh tìm kiếm: nút "x" xóa chữ đã nhập và hủy tìm kiếm (trả lại danh sách đầy đủ)
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.topbar-search').forEach(function (box) {
      var input = box.querySelector('input');
      if (!input) return;
      var btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'topbar-search-clear'; btn.hidden = true;
      btn.setAttribute('aria-label', 'Xóa tìm kiếm'); btn.title = 'Xóa tìm kiếm'; btn.innerHTML = '&times;';
      box.appendChild(btn);
      function sync() { btn.hidden = !input.value; }
      input.addEventListener('input', sync);
      btn.addEventListener('click', function () {
        input.value = ''; sync(); input.focus();
        // Giống nhấn Enter với ô trống: mỗi trang tự trả về danh sách ban đầu
        input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
      });
    });
  });

  // 3) Phân trang: bấm trang nào cũng giữ nguyên kết quả như trang 1
  document.querySelectorAll('[data-pager]').forEach(function (el) {
    var pg = 1;
    function draw() {
      var h = '<button type="button" class="page-btn" data-p="-1">&#8249;</button>';
      for (var n = 1; n <= 5; n++) h += '<button type="button" class="page-btn' + (n === pg ? ' page-btn--active' : '') + '" data-p="' + n + '">' + n + '</button>';
      el.innerHTML = h + '<button type="button" class="page-btn" data-p="+1">&#8250;</button>';
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('[data-p]');
      if (!b) return;
      var v = b.dataset.p;
      pg = v === '-1' ? Math.max(1, pg - 1) : v === '+1' ? Math.min(5, pg + 1) : +v;
      draw();
    });
    draw();
  });

  // 4) Trang Sản phẩm: nhấn Enter mới tìm, luôn chỉ ra Doraemon
  if (document.getElementById('product-list')) {
    window.handleTopbarSearch = function () {
      var i = document.getElementById('topbar-search-input');
      var q = i ? i.value.trim() : '';
      document.querySelectorAll('#product-list .product-row-item').forEach(function (it) {
        it.style.display = (!q || it.id === 'product-item-2') ? '' : 'none';
      });
    };
  }
})();
