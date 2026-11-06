const $ = s => document.querySelector(s);
let cur = CUSTOMERS;

function draw(list) {
  cur = list;
  $('#table-body').innerHTML = list.map((c, i) => `<tr>
    <td><div class="cell-user">${avatarOf(CUSTOMERS.indexOf(c))}<b class="cell-user-name">${c[0]}</b></div></td>
    <td><button type="button" class="btn-link" data-a="info" data-i="${i}">Xem chi tiết</button></td>
    <td><a class="btn-link" href="history.html">Lịch sử mua hàng</a></td>
    <td><span class="badge ${c[4] ? 'badge--inactive' : 'badge--active'}">${c[4] ? 'Đã khóa' : 'Hoạt động'}</span></td>
    <td><button type="button" class="btn-link btn-link--lock" data-a="lock" data-i="${i}">Khóa / Mở khóa</button></td>
  </tr>`).join('');
}
draw(CUSTOMERS);

const row = (k, v) => `<div class="profile-detail-row"><span class="detail-label">${k}:</span><span class="detail-value">${v}</span></div>`;
const grp = (label, ph, full) => `<div class="modal-form-group"><label class="modal-label">${label}</label><input type="text" class="modal-input" placeholder="${ph}" /></div>`;

document.addEventListener('click', e => {
  const b = e.target.closest('[data-a]');
  if (!b) return;
  const c = cur[b.dataset.i];
  if (b.dataset.a === 'info') {
    // Chỉ xem thông tin, admin không sửa được
    openModal('Thông tin chi tiết',
      `<div class="profile-detail-list">${row('Họ tên', c[0])}${row('Email', c[1])}${row('Số điện thoại', c[2])}${row('Địa chỉ', c[3])}</div>`,
      '<button type="button" class="custom-modal-btn" data-x>Đóng</button>');
  } else {
    const m = openModal('Khóa / Mở khóa tài khoản',
      `<p style="margin:0;font-size:14px;color:#475569">Khách hàng: <b>${c[0]}</b></p>`,
      '<button type="button" class="custom-modal-btn custom-modal-btn--danger" data-k="Đã khóa tài khoản thành công">Khóa</button><button type="button" class="custom-modal-btn" data-k="Đã mở khóa tài khoản thành công">Mở khóa</button>');
    m.querySelectorAll('[data-k]').forEach(k => k.onclick = () => { closeModal(m); showToast(k.dataset.k); });
  }
});

$('#add-customer').onclick = () => {
  const m = openModal('Thêm khách hàng',
    `${grp('Tên khách hàng', 'Nhập tên khách hàng')}
     <div class="modal-form-row">${grp('Email', 'Nhập email')}${grp('Số điện thoại', 'Nhập số điện thoại')}</div>
     ${grp('Địa chỉ', 'Nhập địa chỉ')}`,
    '<button type="button" class="custom-modal-btn custom-modal-btn--cancel" data-x>Hủy</button><button type="button" class="custom-modal-btn" data-ok>Thêm khách hàng</button>');
  m.querySelector('[data-ok]').onclick = () => { closeModal(m); showToast('Thêm khách hàng thành công'); };
};

// Tìm kiếm (thanh trên header): gõ xong phải nhấn Enter mới ra kết quả, luôn chỉ ra Lê Văn C
$('#topbar-search-input').addEventListener('keydown', e => {
  if (e.key === 'Enter') draw(e.target.value.trim() ? [CUSTOMERS[2]] : CUSTOMERS);
});

// Bộ lọc / sắp xếp: chỉ hiện thông báo
$('#filter-select').onchange = e => showToast('Đã áp dụng bộ lọc: ' + e.target.selectedOptions[0].text);
$('#sort-select').onchange = e => showToast('Đã sắp xếp: ' + e.target.selectedOptions[0].text);
