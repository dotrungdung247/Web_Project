// Top khách hàng: dùng đúng khách trong danh sách Khách hàng (CUSTOMERS), số liệu tính từ đơn bên dưới
// Mỗi đơn: [mã đơn, ngày, mã sản phẩm, số lượng, trạng thái, thanh toán]
const TOP_ORDERS = {
  5: [ // Huỳnh Văn F
    ['DH121', '04/11/2026', 5, 2, 'ship', 'Thanh toán khi nhận hàng (COD)'],
    ['DH114', '28/10/2026', 4, 3, 'done', 'Chuyển khoản ngân hàng (VietQR)'],
    ['DH109', '21/10/2026', 1, 4, 'done', 'Ví điện tử (MoMo / ZaloPay)'],
    ['DH103', '12/10/2026', 6, 2, 'done', 'Thanh toán khi nhận hàng (COD)'],
    ['DH098', '03/10/2026', 2, 5, 'done', 'Chuyển khoản ngân hàng (VietQR)']
  ],
  6: [ // Vũ Văn G
    ['DH117', '01/11/2026', 6, 3, 'ship', 'Thanh toán khi nhận hàng (COD)'],
    ['DH111', '24/10/2026', 5, 2, 'done', 'Chuyển khoản ngân hàng (VietQR)'],
    ['DH104', '13/10/2026', 1, 4, 'done', 'Ví điện tử (MoMo / ZaloPay)'],
    ['DH097', '01/10/2026', 2, 2, 'done', 'Thanh toán khi nhận hàng (COD)']
  ],
  0: [ // Nguyễn Văn A
    ['DH119', '03/11/2026', 1, 3, 'ship', 'Thanh toán khi nhận hàng (COD)'],
    ['DH112', '25/10/2026', 3, 2, 'done', 'Chuyển khoản ngân hàng (VietQR)'],
    ['DH105', '15/10/2026', 4, 2, 'done', 'Thanh toán khi nhận hàng (COD)'],
    ['DH096', '30/09/2026', 2, 4, 'done', 'Ví điện tử (MoMo / ZaloPay)']
  ],
  3: [ // Phạm Thị D
    ['DH116', '03/11/2026', 3, 2, 'pending', 'Ví điện tử (MoMo / ZaloPay)'],
    ['DH110', '22/10/2026', 2, 3, 'done', 'Thanh toán khi nhận hàng (COD)'],
    ['DH102', '10/10/2026', 4, 2, 'done', 'Chuyển khoản ngân hàng (VietQR)'],
    ['DH095', '28/09/2026', 6, 2, 'done', 'Thanh toán khi nhận hàng (COD)']
  ],
  7: [ // Bùi Thị H
    ['DH113', '31/10/2026', 4, 2, 'ship', 'Ví điện tử (MoMo / ZaloPay)'],
    ['DH107', '18/10/2026', 5, 2, 'done', 'Thanh toán khi nhận hàng (COD)'],
    ['DH100', '06/10/2026', 3, 2, 'cancel', 'Chuyển khoản ngân hàng (VietQR)']
  ]
};
const spendOf = list => list.filter(o => o[4] !== 'cancel').reduce((s, o) => s + PRODUCTS.find(p => p.id === o[2]).price * o[3], 0);

// Sắp xếp theo tổng chi tiêu giảm dần
const TOP5 = Object.keys(TOP_ORDERS).map(Number).sort((a, b) => spendOf(TOP_ORDERS[b]) - spendOf(TOP_ORDERS[a]));

document.getElementById('top5-body').innerHTML = TOP5.map((ci, n) => {
  const c = CUSTOMERS[ci], list = TOP_ORDERS[ci];
  return `<tr class="row-click" data-c="${ci}">
    <td class="top5-no">${n + 1}</td>
    <td><div class="cell-user">${avatarOf(ci)}<div class="cell-user-text"><b>${c[0]}</b><span>${c[2]}</span></div></div></td>
    <td>${list.length} đơn</td>
    <td><b>${formatVND(spendOf(list))}</b></td>
    <td><button type="button" class="btn-link" data-c="${ci}">Xem đơn</button></td>
  </tr>`;
}).join('');

function showCustomerOrders(ci) {
  const c = CUSTOMERS[ci], list = TOP_ORDERS[ci];
  document.getElementById('cust-modal-avatar').innerHTML = avatarOf(ci, true);
  document.getElementById('cust-modal-name').textContent = c[0];
  document.getElementById('cust-modal-phone').textContent = c[2];
  document.getElementById('cust-modal-email').textContent = c[1];
  document.getElementById('cust-modal-address').textContent = c[3];
  document.getElementById('cust-modal-order-count').textContent = list.length + ' đơn';
  document.getElementById('cust-modal-total-spend').textContent = formatVND(spendOf(list));
  document.getElementById('cust-modal-orders-count-label').textContent = list.length;
  document.getElementById('cust-modal-orders-list').innerHTML = list.map(o => {
    const p = PRODUCTS.find(x => x.id === o[2]);
    return `<div class="cust-order-card">
      <img src="${p.image}" class="cust-order-thumb" alt="${FULLNAME[p.id]}" />
      <div class="cust-order-main">
        <div class="cust-order-top-row"><span class="cust-order-id">${o[0]}</span><span class="cust-order-date">${o[1]}</span>${badgeOf(o[4])}</div>
        <h4 class="cust-order-book-title">${FULLNAME[p.id]}</h4>
        <div class="cust-order-specs"><span class="product-meta-badge">SL: ${o[3]} cuốn</span><span class="cust-order-pay-method">${o[5]}</span></div>
      </div>
      <div class="cust-order-price-wrap"><span class="cust-order-price-label">Tổng tiền</span><span class="cust-order-price">${formatVND(p.price * o[3])}</span></div>
    </div>`;
  }).join('');
  document.getElementById('modal-customer-orders').classList.add('active');
}

document.getElementById('top5-body').addEventListener('click', e => {
  const t = e.target.closest('[data-c]');
  if (t) showCustomerOrders(+t.dataset.c);
});
