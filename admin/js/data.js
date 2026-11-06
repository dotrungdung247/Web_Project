// Dữ liệu giả lập (chỉ để hiển thị)
const PRODUCTS = [
  { id: 1, name: "One Piece", category: "Phiêu lưu", price: 25000, image: "img/onepiece.jpg" },
  { id: 2, name: "Doraemon", category: "Hài hước", price: 20000, image: "img/doraemon.jpg" },
  { id: 3, name: "Dragon Ball", category: "Hành động", price: 25000, image: "img/dragonball.jpg" },
  { id: 4, name: "Thám tử lừng danh Conan", category: "Hành động", price: 30000, image: "img/conan.jpg" },
  { id: 5, name: "Thanh gươm diệt quỷ", category: "Giả tưởng", price: 35000, image: "img/demonslayer.jpg" },
  { id: 6, name: "Kaguya-sama: Love Is War", category: "Lãng mạn", price: 32000, image: "img/loveiswar.jpg" }
];

// [tên, email, sđt, địa chỉ, đã khóa?]
const CUSTOMERS = [
  ['Nguyễn Văn A', 'nguyenvana@gmail.com', '0901234567', '12 Lê Lợi, Quận 1, TP.HCM', 0],
  ['Trần Thị B', 'tranthib@gmail.com', '0912345678', '45 Nguyễn Huệ, Quận 1, TP.HCM', 0],
  ['Lê Văn C', 'levanc@gmail.com', '0923456789', '78 Hai Bà Trưng, Quận 3, TP.HCM', 1],
  ['Phạm Thị D', 'phamthid@gmail.com', '0934567890', '22 Trần Phú, Hải Châu, Đà Nẵng', 0],
  ['Hoàng Văn E', 'hoangvane@gmail.com', '0945678901', '9 Hàng Bài, Hoàn Kiếm, Hà Nội', 1],
  ['Huỳnh Văn F', 'huynhvanf@gmail.com', '0956789012', '101 Điện Biên Phủ, Bình Thạnh, TP.HCM', 0],
  ['Vũ Văn G', 'vuvang@gmail.com', '0967890123', '35 Lý Thái Tổ, Ninh Kiều, Cần Thơ', 0],
  ['Bùi Thị H', 'buithih@gmail.com', '0978901234', '56 Pasteur, Quận 1, TP.HCM', 0],
  ['Đỗ Văn I', 'dovani@gmail.com', '0989012345', '14 Nguyễn Trãi, TP. Huế', 0],
  ['Ngô Thị K', 'ngothik@gmail.com', '0990123456', '88 Lê Duẩn, Đống Đa, Hà Nội', 1]
];

// Lịch sử mua hàng giả lập: items = [[mã sản phẩm, số lượng], ...]
const ORDERS = [
  { id: 'DH1006', date: '02/11/2026', items: [[5, 2], [6, 1]], status: 'done' },
  { id: 'DH1005', date: '28/10/2026', items: [[1, 3]], status: 'done' },
  { id: 'DH1004', date: '21/10/2026', items: [[4, 1], [2, 2]], status: 'ship' },
  { id: 'DH1003', date: '15/10/2026', items: [[3, 2]], status: 'done' },
  { id: 'DH1002', date: '09/10/2026', items: [[2, 5]], status: 'cancel' },
  { id: 'DH1001', date: '01/10/2026', items: [[1, 1], [3, 1], [6, 2]], status: 'done' }
];
// Tên đầy đủ của từng tập 1 (dùng ở lịch sử đơn hàng, đúng với ảnh bìa)
const FULLNAME = { 1: 'One Piece (Tập 1: Romance Dawn)', 2: 'Doraemon', 3: 'Dragon Ball (Tập 1)', 4: 'Thám tử lừng danh Conan (Tập 1)', 5: 'Thanh gươm diệt quỷ (Tập 1)', 6: 'Kaguya-sama: Love Is War (Tập 1)' };
const STATUS = { pending: ['badge--pending', 'Chờ xử lý'], done: ['badge--completed', 'Đã giao'], ship: ['badge--shipping', 'Đang giao'], cancel: ['badge--inactive', 'Đã hủy'] };
const orderTotal = o => o.items.reduce((s, [id, q]) => s + PRODUCTS.find(p => p.id === id).price * q, 0);

const badgeOf = k => `<span class="badge ${STATUS[k][0]}">${STATUS[k][1]}</span>`;

// Danh sách đơn hàng (mục Đơn hàng): cust = vị trí trong CUSTOMERS
const ORDER_LIST = [
  { id: 'DH001', date: '04/11/2026', cust: 0, items: [[1, 2]], status: 'ship', pay: 'Thanh toán khi nhận hàng (COD)', note: 'Giao trong giờ hành chính, gọi trước 15 phút.' },
  { id: 'DH002', date: '03/11/2026', cust: 1, items: [[2, 1]], status: 'done', pay: 'Chuyển khoản ngân hàng (VietQR)', note: 'Không có ghi chú.' },
  { id: 'DH003', date: '03/11/2026', cust: 3, items: [[3, 2], [2, 1]], status: 'pending', pay: 'Ví điện tử (MoMo / ZaloPay)', note: 'Đóng gói chống sốc giúp shop.' },
  { id: 'DH004', date: '02/11/2026', cust: 5, items: [[4, 1], [5, 2]], status: 'done', pay: 'Thanh toán khi nhận hàng (COD)', note: 'Giao buổi chiều sau 14h00.' },
  { id: 'DH005', date: '01/11/2026', cust: 6, items: [[6, 3]], status: 'pending', pay: 'Chuyển khoản ngân hàng (VietQR)', note: 'Không có ghi chú.' },
  { id: 'DH006', date: '31/10/2026', cust: 7, items: [[1, 1], [4, 1]], status: 'ship', pay: 'Ví điện tử (MoMo / ZaloPay)', note: 'Gửi bảo vệ nếu không có nhà.' },
  { id: 'DH007', date: '29/10/2026', cust: 5, items: [[2, 3]], status: 'ship', pay: 'Thanh toán khi nhận hàng (COD)', note: 'Gọi điện trước khi giao.' },
  { id: 'DH008', date: '27/10/2026', cust: 8, items: [[5, 1]], status: 'cancel', pay: 'Chuyển khoản ngân hàng (VietQR)', note: 'Khách yêu cầu hủy đơn.' }
];

// Avatar tròn theo chữ cái cuối của tên, mỗi khách một màu
const AVATAR_COLORS = ['#2563eb', '#7c3aed', '#db2777', '#ea580c', '#059669', '#0891b2', '#4f46e5', '#ca8a04', '#dc2626', '#0d9488'];
const initialOf = name => name.trim().split(/\s+/).pop().charAt(0).toUpperCase();
const avatarOf = (i, big) => `<span class="avatar-c${big ? ' avatar-c--lg' : ''}" style="background:${AVATAR_COLORS[i % AVATAR_COLORS.length]}">${initialOf(CUSTOMERS[i][0])}</span>`;
