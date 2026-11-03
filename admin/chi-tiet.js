// =========================================================
// CHI-TIET.JS - DÀNH RIÊNG CHO TRANG CHI TIẾT DORAEMON
// =========================================================

// =================== TOAST NOTIFICATION ===================
const toast = document.getElementById("toast");
let toastTimer;

function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
        toast.classList.remove("show");
    }, 2400);
}

// =================== QUANTITY STEPPER ===================
function initQuantityStepper() {
    const qtyInput = document.getElementById("quantity");
    const minusBtn = document.getElementById("qty-minus");
    const plusBtn = document.getElementById("qty-plus");

    if (!qtyInput) return;

    if (minusBtn) {
        minusBtn.addEventListener("click", function () {
            let val = parseInt(qtyInput.value, 10) || 1;
            if (val > 1) {
                qtyInput.value = val - 1;
            }
        });
    }

    if (plusBtn) {
        plusBtn.addEventListener("click", function () {
            let val = parseInt(qtyInput.value, 10) || 1;
            qtyInput.value = val + 1;
        });
    }

    qtyInput.addEventListener("change", function () {
        let val = parseInt(qtyInput.value, 10);
        if (isNaN(val) || val < 1) {
            qtyInput.value = 1;
        }
    });
}

// =================== ACTION BUTTONS ===================
function initActionButtons() {
    const addCartBtn = document.getElementById("detail-add-cart");
    if (addCartBtn) {
        addCartBtn.addEventListener("click", function () {
            showToast("Đã thêm vào giỏ hàng thành công!");
        });
    }

    const buyNowBtn = document.getElementById("detail-buy-now");
    if (buyNowBtn) {
        buyNowBtn.addEventListener("click", function () {
            showToast("Chức năng Mua ngay đang ở chế độ mô phỏng.");
        });
    }

    const cartBtn = document.getElementById("cartButton");
    if (cartBtn) {
        cartBtn.addEventListener("click", function () {
            showToast("Giỏ hàng hiện đang ở chế độ mô phỏng.");
        });
    }
}

// =================== ACCOUNT MENU ===================
function initAccountMenu() {
    const accountButton = document.getElementById("accountButton");
    const accountMenu = document.getElementById("accountMenu");

    if (accountButton && accountMenu) {
        accountButton.addEventListener("click", function (event) {
            event.stopPropagation();
            accountMenu.classList.toggle("show");
        });

        document.addEventListener("click", function (event) {
            if (!accountButton.contains(event.target) && !accountMenu.contains(event.target)) {
                accountMenu.classList.remove("show");
            }
        });
    }

    const logoutBtn = document.getElementById("logoutButton");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", function () {
            showToast("Đã đăng xuất tài khoản.");
        });
    }
}

// =================== SEARCH BAR ===================
function initSearchBar() {
    const searchInput = document.getElementById("searchInput");
    const searchBtn = document.getElementById("searchButton");

    function doSearch() {
        if (!searchInput) return;
        const q = searchInput.value.trim();
        if (!q) return;
        showToast(`Tìm kiếm "${q}"...`);
    }

    if (searchBtn) {
        searchBtn.addEventListener("click", doSearch);
    }
    if (searchInput) {
        searchInput.addEventListener("keydown", function (e) {
            if (e.key === "Enter") doSearch();
        });
    }
}

// =================== APP INITIALIZATION ===================
function initApp() {
    initQuantityStepper();
    initActionButtons();
    initAccountMenu();
    initSearchBar();
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initApp);
} else {
    initApp();
}
