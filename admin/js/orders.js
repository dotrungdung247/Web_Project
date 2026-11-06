// Trang Đơn hàng: admin chỉ xem, không tạo đơn
const $ = s => document.querySelector(s);
const SEARCH_CUST = 5; // tìm gì cũng ra khách Huỳnh Văn F
let status = 'all', searching = false;

function draw() {
  let list = ORDER_LIST.filter(o => status === 'all' || o.status === status);
  if (searching) list = list.filter(o => o.cust === SEARCH_CUST);
  $('#table-body').innerHTML = list.length ? list.map(o => `<tr>
    <td><b>#${o.id}</b></td>
    <td><div class="cell-user">${avatarOf(o.cust)}<a class="cust-link" href="ChiTietDonHang.html?id=${o.id}">${CUSTOMERS[o.cust][0]}</a></div></td>
    <td>${o.date}</td>
    <td>${formatVND(orderTotal(o))}</td>
    <td>${badgeOf(o.status)}</td></tr>`).join('')
    : '<tr><td colspan="5" style="text-align:center;color:#94a3b8;padding:28px">Không có đơn hàng nào</td></tr>';
}
draw();

$('#order-tabs').addEventListener('click', e => {
  const b = e.target.closest('[data-s]');
  if (!b) return;
  status = b.dataset.s;
  document.querySelectorAll('#order-tabs .order-tab').forEach(t => t.classList.toggle('active', t === b));
  draw();
});

// Tìm kiếm: nhấn Enter mới ra kết quả, luôn là đơn của Huỳnh Văn F kèm thông tin khách
$('#topbar-search-input').addEventListener('keydown', e => {
  if (e.key !== 'Enter') return;
  searching = !!e.target.value.trim();
  const box = $('#search-info');
  box.hidden = !searching;
  if (searching) {
    const c = CUSTOMERS[SEARCH_CUST];
    box.innerHTML = `<h3>Kết quả tìm kiếm: ${c[0]}</h3><div class="profile-detail-list">${detailRow('Email', c[1])}${detailRow('Số điện thoại', c[2])}${detailRow('Địa chỉ', c[3])}${detailRow('Số đơn hàng', ORDER_LIST.filter(o => o.cust === SEARCH_CUST).length + ' đơn')}</div>`;
  }
  draw();
});
