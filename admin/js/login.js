const view = id => document.querySelectorAll('.view').forEach(v => v.classList.toggle('on', v.id === id));
document.addEventListener('click', e => { const t = e.target.closest('[data-view]'); if (t) view(t.dataset.view); });
const bind = (id, fn) => document.getElementById(id).addEventListener('submit', e => { e.preventDefault(); fn(e.target); });
bind('f-login', () => go('SanPham.html', 'Đã đăng nhập thành công'));
bind('f-reg', f => { f.reset(); view('v-login'); showToast('Đã đăng ký thành công'); });
bind('f-forgot', f => { f.reset(); view('v-login'); showToast('Đã đổi mật khẩu thành công'); });
