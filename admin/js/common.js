// Dùng chung cho các trang của phần Khách hàng / Đăng nhập
(function () {
  window.showToast = function (message) {
    let box = document.getElementById('toast-container');
    if (!box) {
      box = document.createElement('div');
      box.id = 'toast-container';
      box.className = 'toast-container';
      document.body.appendChild(box);
    }
    const t = document.createElement('div');
    t.className = 'toast-notification';
    t.style.borderLeftColor = '#10b981';
    t.innerHTML = '<div class="toast-icon" style="background:#ecfdf5;color:#10b981;"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg></div>' +
      '<div class="toast-content"><span class="toast-title">' + message + '</span></div>' +
      '<button type="button" class="toast-close" onclick="this.parentElement.remove()">&times;</button>';
    box.appendChild(t);
    requestAnimationFrame(function () { t.classList.add('show'); });
    setTimeout(function () { t.classList.remove('show'); setTimeout(function () { t.remove(); }, 350); }, 3500);
  };

  // Định dạng tiền VNĐ: 25000 -> "25.000 đ"
  window.formatVND = function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' đ'; };

  window.detailRow = function (k, v) { return '<div class="profile-detail-row"><span class="detail-label">' + k + ':</span><span class="detail-value">' + v + '</span></div>'; };

  // Chuyển trang kèm thông báo hiện ở trang sau
  window.go = function (url, msg) {
    try { sessionStorage.setItem('flash', msg); } catch (e) {}
    location.href = url;
  };

  // Pop up dùng đúng class của nhóm (custom-modal-*)
  window.openModal = function (title, body, foot) {
    const o = document.createElement('div');
    o.className = 'custom-modal-overlay';
    o.dataset.dyn = '1';
    o.innerHTML = '<div class="custom-modal-card"><div class="custom-modal-header"><h3>' + title + '</h3><button type="button" class="custom-modal-close" data-x>&times;</button></div>' +
      '<div class="custom-modal-body">' + body + '</div>' + (foot ? '<div class="custom-modal-footer">' + foot + '</div>' : '') + '</div>';
    o.addEventListener('click', function (e) { if (e.target === o || e.target.closest('[data-x]')) window.closeModal(o); });
    document.body.appendChild(o);
    requestAnimationFrame(function () { o.classList.add('active'); });
    return o;
  };
  window.closeModal = function (o) { o.classList.remove('active'); setTimeout(function () { o.remove(); }, 250); };

  document.addEventListener('DOMContentLoaded', function () {
    try {
      const f = sessionStorage.getItem('flash');
      if (f) { sessionStorage.removeItem('flash'); window.showToast(f); }
    } catch (e) {}
  });
})();
