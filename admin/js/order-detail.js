// Trang thông tin đơn hàng của khách (chỉ xem)
const id = new URLSearchParams(location.search).get('id');
const o = ORDER_LIST.find(x => x.id === id) || ORDER_LIST[0];
const c = CUSTOMERS[o.cust];
document.getElementById('od-title').textContent = 'Đơn hàng #' + o.id + ' - ' + c[0];
document.getElementById('od-cust').innerHTML = detailRow('Họ tên', c[0]) + detailRow('Email', c[1]) + detailRow('Số điện thoại', c[2]) + detailRow('Địa chỉ giao hàng', c[3]);
document.getElementById('od-info').innerHTML = detailRow('Mã đơn', '#' + o.id) + detailRow('Ngày đặt', o.date) + detailRow('Thanh toán', o.pay) + detailRow('Trạng thái', badgeOf(o.status)) + detailRow('Ghi chú', o.note);
document.getElementById('table-body').innerHTML = o.items.map(([pid, q]) => {
  const p = PRODUCTS.find(x => x.id === pid);
  return `<tr><td><b>${p.name}</b></td><td>${p.category}</td><td>${formatVND(p.price)}</td><td>${q}</td><td><b>${formatVND(p.price * q)}</b></td></tr>`;
}).join('');
document.getElementById('od-total').textContent = formatVND(orderTotal(o));
