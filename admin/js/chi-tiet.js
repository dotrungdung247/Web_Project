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
            try { sessionStorage.setItem("flash", "Đã đăng xuất thành công"); } catch (e) {}
            window.location.href = "login.html";
        });
    }
}

// =================== SEARCH BAR ===================
function initSearchBar() {
    const searchInput = document.getElementById("searchInput");
    const searchBtn = document.getElementById("searchButton");

    function doSearch() {
        window.location.reload();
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
    initAccountMenu();
    initSearchBar();
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initApp);
} else {
    initApp();
}
