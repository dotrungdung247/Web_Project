// Sidebar / menu admin: giữ nguyên cách hoạt động trong app.js của nhóm
function toggleUserPopup(event) {
  if (event) event.stopPropagation();
  const menu = document.getElementById('user-popup-menu');
  const btn = document.getElementById('sidebar-user-btn');
  const sidebar = document.querySelector('.sidebar');
  if (!menu || !btn) return;
  if (menu.classList.contains('show')) { closeUserPopup(); return; }
  menu.classList.add('show');
  btn.classList.add('is-open');
  if (sidebar) sidebar.classList.add('has-popup-open');
}
function closeUserPopup() {
  const menu = document.getElementById('user-popup-menu');
  const btn = document.getElementById('sidebar-user-btn');
  const sidebar = document.querySelector('.sidebar');
  if (menu) menu.classList.remove('show');
  if (btn) btn.classList.remove('is-open');
  if (sidebar) sidebar.classList.remove('has-popup-open');
}
document.addEventListener('click', function (e) {
  const w = document.getElementById('sidebar-user-wrapper');
  if (w && !w.contains(e.target)) closeUserPopup();
});
function openProfileModal(event) {
  if (event) event.stopPropagation();
  closeUserPopup();
  const m = document.getElementById('modal-account-profile');
  if (m) m.classList.add('active');
}
function openSettingsModal(event) {
  if (event) event.stopPropagation();
  closeUserPopup();
  const m = document.getElementById('modal-settings');
  if (m) m.classList.add('active');
}
function logoutAdmin(event) {
  if (event) {
    event.preventDefault();
    event.stopPropagation();
  }
  try { sessionStorage.setItem('flash', 'Đã đăng xuất thành công'); } catch (e) {}
  window.location.href = 'login.html';
}
function closeAllCustomModals(event) {
  if (event) event.stopPropagation();
  document.querySelectorAll('.custom-modal-overlay').forEach(function (m) {
    m.classList.remove('active');
    if (m.dataset.dyn) setTimeout(function () { m.remove(); }, 250);
  });
}
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') { closeUserPopup(); closeAllCustomModals(); }
});
