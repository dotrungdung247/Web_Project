// Trang lịch sử mua hàng: cùng một chi tiết đơn (từ "Xem chi tiết" bên user/history.html) cho mọi khách hàng.
// Chi tiết này khớp deliveredDetailData trong user/history.html.
const USER_ORDER_DETAIL = {
  id: 'MH-260001',
  date: '01/11/2026 09:15',
  deliveredDate: '03/11/2026 10:30',
  statusLabel: 'Đã giao',
  shippingUnit: 'Giao Hàng Nhanh (GHN Express) – Mã vận đơn: GHN8849201VN',
  payment: 'Thanh toán khi nhận hàng (COD)',
  products: [
    { name: 'One Piece', meta: 'Phiêu lưu · NXB Kim Đồng', img: 'img/onepiece.jpg', qty: 2, price: 25000 }
  ],
  productTotal: 50000,
  shippingFee: 15000,
  shippingDiscount: 15000,
  finalTotal: 50000
};

const buyerIndex = (() => {
  const n = Number(new URLSearchParams(location.search).get('buyer'));
  return Number.isInteger(n) && CUSTOMERS[n] ? n : 0;
})();
const buyer = CUSTOMERS[buyerIndex];
const isTop5History = new URLSearchParams(location.search).get('source') === 'top5';
const historyOrders = isTop5History ? ORDERS.slice(0, 2) : ORDERS;

const buyerLabel = document.getElementById('hist-buyer');
if (buyerLabel) buyerLabel.textContent = isTop5History
  ? 'Hai đơn hàng mẫu dùng chung cho tất cả khách hàng trong Top 5'
  : 'Khách hàng: ' + buyer[0];

if (isTop5History) {
  document.title = 'Manga House - Đơn hàng Top khách hàng';
  document.querySelector('.table-title').textContent = 'Đơn hàng Top khách hàng';
  const backLink = document.getElementById('hist-back-link');
  backLink.href = 'SanPham.html';
  backLink.innerHTML = '&larr; Quay lại sản phẩm';
}

const valid = historyOrders.filter(o => o.status !== 'cancel');
document.getElementById('hist-count').textContent = historyOrders.length + ' đơn';
document.getElementById('hist-total').textContent = formatVND(valid.reduce((s, o) => s + orderTotal(o), 0));
document.getElementById('table-body').innerHTML = historyOrders.map(o => {
  const items = o.items.map(([id, q]) => {
    const p = PRODUCTS.find(x => x.id === id);
    return `<div class="hl"><img class="hl-img" src="${p.image}" alt="${FULLNAME[p.id]}" /><div class="hl-text"><b>${FULLNAME[p.id]}</b><span>${p.category} · ${q} × ${formatVND(p.price)}</span></div></div>`;
  }).join('');
  return `<tr><td><b>#${o.id}</b></td><td>${o.date}</td><td>${items}</td><td><b>${formatVND(orderTotal(o))}</b></td><td>${badgeOf(o.status)}</td><td><button type="button" class="btn-link" data-detail="${o.id}">Xem chi tiết</button></td></tr>`;
}).join('');

function openSyncedDetail(order) {
  if (isTop5History && order) {
    const products = order.items.map(([id, qty]) => {
      const product = PRODUCTS.find(item => item.id === id);
      return `<div class="buyer-book-card">
        <img src="${product.image}" alt="${FULLNAME[product.id]}" class="buyer-book-cover" />
        <div class="buyer-book-meta">
          <h4 class="buyer-book-title">${FULLNAME[product.id]}</h4>
          <div class="buyer-book-specs"><span class="product-meta-badge">${product.category} · x${qty}</span></div>
          <div class="buyer-book-price-row"><span class="buyer-book-price">${formatVND(product.price * qty)}</span></div>
        </div>
      </div>`;
    }).join('');
    const modal = openModal(
      'Chi tiết đơn hàng #' + order.id,
      `<div class="profile-detail-list order-detail-sync">
         ${detailRow('Mã đơn hàng', '#' + order.id)}
         ${detailRow('Ngày đặt', order.date)}
         ${detailRow('Trạng thái', badgeOf(order.status))}
         ${detailRow('Người nhận', buyer[0])}
         ${detailRow('Số điện thoại', buyer[2])}
         ${detailRow('Email', buyer[1])}
         ${detailRow('Địa chỉ nhận hàng', buyer[3])}
         ${detailRow('Tổng thanh toán', formatVND(orderTotal(order)))}
       </div>
       <h5 class="buyer-section-title" style="margin-top:16px">Sản phẩm trong đơn</h5>
       ${products}`,
      '<button type="button" class="custom-modal-btn" data-x>Đóng</button>'
    );
    modal.querySelector('.custom-modal-card').classList.add('custom-modal-card--lg');
    return;
  }

  const d = USER_ORDER_DETAIL;
  const products = d.products.map(p =>
    `<div class="buyer-book-card">
      <img src="${p.img}" alt="${p.name}" class="buyer-book-cover" />
      <div class="buyer-book-meta">
        <h4 class="buyer-book-title">${p.name}</h4>
        <div class="buyer-book-specs"><span class="product-meta-badge">${p.meta} · x${p.qty}</span></div>
        <div class="buyer-book-price-row"><span class="buyer-book-price">${formatVND(p.price * p.qty)}</span></div>
      </div>
    </div>`
  ).join('');

  const modal = openModal(
    'Chi tiết đơn hàng #' + d.id,
    `<p style="margin:0 0 12px;font-size:13px;color:#059669;font-weight:600">Đơn hàng đã được giao thành công · Nhận lúc ${d.deliveredDate}</p>
     <div class="profile-detail-list order-detail-sync">
       ${detailRow('Mã đơn hàng', '#' + d.id)}
       ${detailRow('Đặt lúc', d.date)}
       ${detailRow('Trạng thái', d.statusLabel)}
       ${detailRow('Người nhận', buyer[0])}
       ${detailRow('Số điện thoại', buyer[2])}
       ${detailRow('Email', buyer[1])}
       ${detailRow('Địa chỉ nhận hàng', buyer[3])}
       ${detailRow('Đơn vị vận chuyển', d.shippingUnit)}
       ${detailRow('Phương thức thanh toán', d.payment)}
       ${detailRow('Tiền hàng', formatVND(d.productTotal))}
       ${detailRow('Phí vận chuyển', formatVND(d.shippingFee))}
       ${detailRow('Giảm giá vận chuyển', '-' + formatVND(d.shippingDiscount))}
       ${detailRow('Tổng thanh toán', formatVND(d.finalTotal))}
     </div>
     <h5 class="buyer-section-title" style="margin-top:16px">Sản phẩm trong đơn</h5>
     ${products}`,
    '<button type="button" class="custom-modal-btn" data-x>Đóng</button>'
  );
  modal.querySelector('.custom-modal-card').classList.add('custom-modal-card--lg');
}

document.getElementById('table-body').addEventListener('click', e => {
  const detailButton = e.target.closest('[data-detail]');
  if (detailButton) openSyncedDetail(historyOrders.find(order => order.id === detailButton.dataset.detail));
});
