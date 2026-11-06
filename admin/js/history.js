// Trang lịch sử mua hàng: chỉ xem, mỗi sản phẩm kèm ảnh bìa đúng với tên
const valid = ORDERS.filter(o => o.status !== 'cancel');
document.getElementById('hist-count').textContent = ORDERS.length + ' đơn';
document.getElementById('hist-total').textContent = formatVND(valid.reduce((s, o) => s + orderTotal(o), 0));
document.getElementById('table-body').innerHTML = ORDERS.map(o => {
  const items = o.items.map(([id, q]) => {
    const p = PRODUCTS.find(x => x.id === id);
    return `<div class="hl"><img class="hl-img" src="${p.image}" alt="${FULLNAME[p.id]}" /><div class="hl-text"><b>${FULLNAME[p.id]}</b><span>${p.category} · ${q} × ${formatVND(p.price)}</span></div></div>`;
  }).join('');
  return `<tr><td><b>#${o.id}</b></td><td>${o.date}</td><td>${items}</td><td><b>${formatVND(orderTotal(o))}</b></td><td>${badgeOf(o.status)}</td></tr>`;
}).join('');

