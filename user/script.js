// Tắt tự động cuộn lại vị trí cũ của trình duyệt và đưa về đầu trang
if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}
if (window.location.hash) {
    history.replaceState(null, null, window.location.pathname);
}
window.scrollTo(0, 0);

window.addEventListener("pageshow", function () {
    window.scrollTo(0, 0);
});

// ===== DU LIEU HO SO NGUOI DUNG (GLOBAL - dung chung cho tat ca trang) =====
const defaultProfile = {
    fullName: "Đàm Vĩnh Hưng",
    email: "damvinhhung@mangahouse.vn",
    phone: "0987.654.321",
    address: "Số 12, Ngõ 45, Đường Cầu Giấy, Phường Quan Hoa, Quận Cầu Giấy, Hà Nội",
    gender: "male",
    avatar: "img/avatar.jpg"
};

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    const passwordInput = document.getElementById("password");
    const togglePassword = document.getElementById("togglePassword");
    const registerLink = document.getElementById("registerLink");

    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();
        try {
            sessionStorage.setItem("loginSuccess", "1");
        } catch (e) { }
        window.location.href = "index.html";
    });

    togglePassword.addEventListener("click", function () {
        const isPassword = passwordInput.type === "password";
        passwordInput.type = isPassword ? "text" : "password";
        togglePassword.textContent = isPassword ? "Ẩn" : "Hiện";
    });

    // Mở modal đăng ký khi click "Đăng ký"
    if (registerLink) {
        registerLink.addEventListener("click", function (event) {
            event.preventDefault();
            openRegisterModal();
        });
    }

    // Quên mật khẩu
    const forgotPasswordLink = document.getElementById("forgotPasswordLink");
    const forgotPasswordModal = document.getElementById("forgotPasswordModal");
    const closeForgotModal = document.getElementById("closeForgotModal");
    const cancelForgotModal = document.getElementById("cancelForgotModal");
    const forgotPasswordForm = document.getElementById("forgotPasswordForm");
    const forgotEmail = document.getElementById("forgotEmail");
    const usernameInput = document.getElementById("username");

    if (forgotPasswordLink && forgotPasswordModal) {
        function openForgotModal(event) {
            if (event) event.preventDefault();
            forgotPasswordModal.classList.add("show");
            if (forgotEmail && usernameInput && usernameInput.value.trim()) {
                forgotEmail.value = usernameInput.value.trim();
            }
            if (forgotEmail) forgotEmail.focus();
        }

        function closeForgot() {
            forgotPasswordModal.classList.remove("show");
            if (forgotPasswordForm) forgotPasswordForm.reset();
        }

        forgotPasswordLink.addEventListener("click", openForgotModal);
        if (closeForgotModal) closeForgotModal.addEventListener("click", closeForgot);
        if (cancelForgotModal) cancelForgotModal.addEventListener("click", closeForgot);

        window.addEventListener("click", function (event) {
            if (event.target === forgotPasswordModal) {
                closeForgot();
            }
        });

        window.addEventListener("keydown", function (event) {
            if (event.key === "Escape" && forgotPasswordModal.classList.contains("show")) {
                closeForgot();
            }
        });

        if (forgotPasswordForm) {
            forgotPasswordForm.addEventListener("submit", function (event) {
                event.preventDefault();
                const emailVal = forgotEmail ? forgotEmail.value.trim() : "";
                if (!emailVal) {
                    alert("Vui lòng nhập email hoặc tên đăng nhập!");
                    return;
                }
                // Chỉ hiển thị thông báo, không thực sự đổi mật khẩu
                closeForgot();
                showToast("Đã gửi hướng dẫn lấy lại mật khẩu tới email của bạn!");
            });
        }
    }
}

// ===== XỬ LÝ MODAL ĐĂNG KÝ TÀI KHOẢN =====
const registerModal = document.getElementById("registerModal");
const closeRegisterModalBtn = document.getElementById("closeRegisterModal");
const cancelRegisterModalBtn = document.getElementById("cancelRegisterModal");
const registerForm = document.getElementById("registerForm");
const switchToLoginBtn = document.getElementById("switchToLogin");

function openRegisterModal() {
    if (!registerModal) return;
    registerModal.classList.add("show");
    clearRegisterErrors();
    if (registerForm) registerForm.reset();
    const firstInput = document.getElementById("regFullName");
    if (firstInput) setTimeout(function () { firstInput.focus(); }, 100);
}

function closeRegisterModal() {
    if (!registerModal) return;
    registerModal.classList.remove("show");
    clearRegisterErrors();
    if (registerForm) registerForm.reset();
}

function clearRegisterErrors() {
    ["errFullName", "errEmail", "errPhone", "errPassword", "errPasswordConfirm", "errTerms"].forEach(function (id) {
        const el = document.getElementById(id);
        if (el) el.textContent = "";
    });
    ["regFullName", "regEmail", "regPhone", "regPassword", "regPasswordConfirm"].forEach(function (id) {
        const el = document.getElementById(id);
        if (el) el.classList.remove("input-error");
    });
}

function setRegisterError(fieldId, errId, msg) {
    const field = document.getElementById(fieldId);
    const err = document.getElementById(errId);
    if (field) field.classList.add("input-error");
    if (err) err.textContent = msg;
}

if (closeRegisterModalBtn) {
    closeRegisterModalBtn.addEventListener("click", closeRegisterModal);
}
if (cancelRegisterModalBtn) {
    cancelRegisterModalBtn.addEventListener("click", closeRegisterModal);
}
if (switchToLoginBtn) {
    switchToLoginBtn.addEventListener("click", function () {
        closeRegisterModal();
    });
}

if (registerModal) {
    window.addEventListener("click", function (event) {
        if (event.target === registerModal) {
            closeRegisterModal();
        }
    });

    window.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && registerModal.classList.contains("show")) {
            closeRegisterModal();
        }
    });
}

// Toggle hiện/ẩn mật khẩu trong form đăng ký
const toggleRegPassword = document.getElementById("toggleRegPassword");
const regPasswordInput = document.getElementById("regPassword");
if (toggleRegPassword && regPasswordInput) {
    toggleRegPassword.addEventListener("click", function () {
        const isPass = regPasswordInput.type === "password";
        regPasswordInput.type = isPass ? "text" : "password";
        toggleRegPassword.textContent = isPass ? "Ẩn" : "Hiện";
    });
}

const toggleRegPasswordConfirm = document.getElementById("toggleRegPasswordConfirm");
const regPasswordConfirmInput = document.getElementById("regPasswordConfirm");
if (toggleRegPasswordConfirm && regPasswordConfirmInput) {
    toggleRegPasswordConfirm.addEventListener("click", function () {
        const isPass = regPasswordConfirmInput.type === "password";
        regPasswordConfirmInput.type = isPass ? "text" : "password";
        toggleRegPasswordConfirm.textContent = isPass ? "Ẩn" : "Hiện";
    });
}

// Submit form đăng ký (không validate, để trống cũng thành công)
if (registerForm) {
    registerForm.addEventListener("submit", function (event) {
        event.preventDefault();
        // Đăng ký thành công (giả lập, không lưu thực, không bắt buộc nhập)
        closeRegisterModal();
        showToast("Đăng ký thành công! Mời bạn đăng nhập.");
    });
}

// Dữ liệu mẫu chỉ dùng để dựng giao diện
const products = [
    {
        id: 1,
        name: "One Piece",
        category: "Phiêu lưu",
        price: 25000,
        image: "img/one-piece.jpg"
    },
    {
        id: 2,
        name: "Doraemon",
        category: "Hài hước",
        price: 20000,
        image: "img/doraemon.jpg"
    },
    {
        id: 3,
        name: "Dragon Ball",
        category: "Hành động",
        price: 25000,
        image: "img/dragon-ball.jpg"
    },
    {
        id: 4,
        name: "Thám tử lừng danh Conan",
        category: "Hành động",
        price: 30000,
        image: "img/conan.jpg"
    },
    {
        id: 5,
        name: "Thanh gươm diệt quỷ",
        category: "Giả tưởng",
        price: 35000,
        image: "img/thanh-guom-diet-quy.jpg"
    },
    {
        id: 6,
        name: "Kaguya-sama: Love Is War",
        category: "Lãng mạn",
        price: 32000,
        image: "img/kaguya-sama.jpg"
    }
];

// --- THÔNG BÁO TOAST (HIỂN THỊ GÓC TRÊN BÊN PHẢI) ---
const toast = document.getElementById("toast");
let toastTimer;

function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
        toast.classList.remove("show");
    }, 2500);
}

try {
    if (sessionStorage.getItem("loginSuccess") === "1") {
        sessionStorage.removeItem("loginSuccess");
        showToast("Đăng nhập thành công!");
    }
} catch (e) { }

// Xóa dữ liệu giỏ hàng đã lưu trước đó (nếu có) để số lượng không bị tăng
try {
    localStorage.removeItem("cartQuantity");
} catch (e) { }

// Đảm bảo số lượng hiển thị trên icon giỏ hàng giữ nguyên 0
document.querySelectorAll("#cartCount").forEach(function (elem) {
    elem.textContent = "0";
});

// --- XỬ LÝ NÚT THÊM VÀO GIỎ HÀNG TRÊN TRANG CHI TIẾT ---
const detailAddCart = document.getElementById("detail-add-cart");
if (detailAddCart) {
    detailAddCart.addEventListener("click", function () {
        // Chỉ hiển thị thông báo góc trên bên phải, không tăng số lượng hàng
        showToast("Đã thêm vào giỏ hàng!");
    });
}

// --- XỬ LÝ NÚT MUA NGAY TRÊN TRANG CHI TIẾT ---
const detailBuyNow = document.getElementById("detail-buy-now");
if (detailBuyNow) {
    detailBuyNow.addEventListener("click", function () {
        window.location.href = "gio-hang.html";
    });
}

// --- DANH SÁCH SẢN PHẨM & BỘ LỌC (TRANG CHỦ) ---
const productGrid = document.getElementById("productGrid");

if (productGrid) {
    const searchInput = document.getElementById("searchInput");
    const searchButton = document.getElementById("searchButton");
    const productTotal = document.getElementById("productTotal");
    const emptyMessage = document.getElementById("emptyMessage");
    const categoryFilter = document.getElementById("filter-category");
    const minPriceInput = document.getElementById("min-price");
    const maxPriceInput = document.getElementById("max-price");

    function formatPriceInput(input) {
        if (!input) return;

        input.addEventListener("input", function () {
            const digits = input.value.replace(/\D/g, "");

            input.value = digits
                ? Number(digits).toLocaleString("de-DE")
                : "";
        });
    }

    formatPriceInput(minPriceInput);
    formatPriceInput(maxPriceInput);

    const sortSelect = document.getElementById("sort-products");
    const resetFiltersButton = document.getElementById("reset-filters");

    const advancedSearchInput = document.getElementById("advanced-search-input");
    const applyFiltersButton = document.getElementById("apply-filters");
    const paginationEl = document.getElementById("pagination");

    let selectedCategory = "all";
    let currentPage = 1;
    const ITEMS_PER_PAGE = 3;

    function renderPagination(totalPages) {
        if (!paginationEl) return;

        let html = "";
        if (currentPage > 1) {
            html += `<button class="page-link" onclick="goToPage(${currentPage - 1})">« Trước</button>`;
        }
        for (let i = 1; i <= totalPages; i++) {
            html += `<button class="page-link${i === currentPage ? " active" : ""}" onclick="goToPage(${i})">${i}</button>`;
        }
        if (currentPage < totalPages) {
            html += `<button class="page-link" onclick="goToPage(${currentPage + 1})">Tiếp »</button>`;
        }
        paginationEl.innerHTML = html;
    }

    function renderProducts() {
        const searchName = advancedSearchInput
            ? advancedSearchInput.value.trim().toLocaleLowerCase("vi")
            : "";
        const minPrice = minPriceInput
            ? Number(minPriceInput.value.replace(/\D/g, "")) || 0
            : 0;
        const maxPrice = maxPriceInput
            ? Number(maxPriceInput.value.replace(/\D/g, "")) || 0
            : 0;

        let filteredProducts = products.filter(function (product) {
            const matchesCategory =
                selectedCategory === "all" ||
                product.category === selectedCategory;
            const matchesName =
                !searchName ||
                product.name.toLocaleLowerCase("vi").includes(searchName);
            const matchesMinPrice = product.price >= minPrice;
            const matchesMaxPrice = maxPrice === 0 || product.price <= maxPrice;

            return matchesCategory &&
                matchesName &&
                matchesMinPrice &&
                matchesMaxPrice;
        });

        if (sortSelect) {
            if (sortSelect.value === "price-asc") {
                filteredProducts = filteredProducts.slice().sort(function (a, b) {
                    return a.price - b.price;
                });
            } else if (sortSelect.value === "price-desc") {
                filteredProducts = filteredProducts.slice().sort(function (a, b) {
                    return b.price - a.price;
                });
            } else if (sortSelect.value === "name-asc") {
                filteredProducts = filteredProducts.slice().sort(function (a, b) {
                    return a.name.localeCompare(b.name, "vi");
                });
            }
        }

        const totalPages = Math.max(1, Math.ceil(filteredProducts.length / ITEMS_PER_PAGE));
        if (currentPage > totalPages) currentPage = totalPages;

        const pageItems = filteredProducts.slice(
            (currentPage - 1) * ITEMS_PER_PAGE,
            currentPage * ITEMS_PER_PAGE
        );

        productGrid.innerHTML = pageItems.map(function (product) {
            return `
                <article class="product-card">
                    <a href="chi-tiet.html" class="product-detail-link">
                        <img
                            class="product-image"
                            src="${product.image}"
                            alt="${product.name}"
                        >
                    </a>

                    <div class="product-info">
                        <p class="product-category">${product.category}</p>
                        <h3 class="product-name">
                            <a href="chi-tiet.html" class="product-detail-link">
                                ${product.name}
                            </a>
                        </h3>
                        <p class="product-price">
                            ${product.price.toLocaleString("de-DE")} đ
                        </p>

                        <div class="product-buttons">
                            <button class="detail-button"
                                data-action="detail"
                                data-id="${product.id}">
                                Chi tiết
                            </button>

                            <button class="add-button"
                                data-action="add"
                                data-id="${product.id}">
                                Thêm vào giỏ
                            </button>
                        </div>
                    </div>
                </article>
            `;
        }).join("");

        if (productTotal) {
            productTotal.textContent = `${filteredProducts.length} sản phẩm`;
        }

        if (emptyMessage) {
            emptyMessage.hidden = filteredProducts.length !== 0;
        }

        // Giữ cấu trúc phân trang giống chế độ "Tất cả" trên mọi thể loại.
        const allProductsTotalPages = Math.ceil(products.length / ITEMS_PER_PAGE);
        renderPagination(allProductsTotalPages);
    }

    // Hàm chuyển trang - cần global để onclick trong innerHTML hoạt động
    window.goToPage = function (page) {
        currentPage = page;
        renderProducts();
        const productsSection = document.getElementById("products");
        if (productsSection) productsSection.scrollIntoView({ behavior: "smooth" });
    };

    document.querySelectorAll(".category-item").forEach(function (button) {
        button.addEventListener("click", function () {
            selectedCategory = button.dataset.category;

            document.querySelectorAll(".category-item").forEach(function (item) {
                item.classList.remove("active");
                item.setAttribute("aria-pressed", "false");
            });

            button.classList.add("active");
            button.setAttribute("aria-pressed", "true");

            // Đồng bộ dropdown thể loại với tab nút
            if (categoryFilter) {
                const dropdownValue = selectedCategory === "all"
                    ? ""
                    : selectedCategory;
                categoryFilter.value = dropdownValue;

                const matchingItem = document.querySelector(
                    `#dropdownCategory .hover-dropdown-item[data-value="${dropdownValue}"]`
                );
                if (matchingItem) {
                    document.querySelectorAll("#dropdownCategory .hover-dropdown-item").forEach(function (i) { i.classList.remove("active"); });
                    matchingItem.classList.add("active");
                    const catSelected = document.querySelector("#dropdownCategory .hover-dropdown-selected");
                    if (catSelected) catSelected.textContent = matchingItem.textContent;
                }
            }

            currentPage = 1;
            renderProducts();
        });
    });

    productGrid.addEventListener("click", function (event) {
        const button = event.target.closest("button");

        if (!button) return;

        const product = products.find(function (item) {
            return item.id === Number(button.dataset.id);
        });

        if (!product) return;

        if (button.dataset.action === "add") {
            // Chỉ hiển thị thông báo, không tăng số lượng hàng
            showToast("Đã thêm vào giỏ hàng!");
        }

        if (button.dataset.action === "detail") {
            window.location.href = "chi-tiet.html";
        }
    });

    renderProducts();

    // Nút Tìm kiếm trong bộ lọc nâng cao
    if (applyFiltersButton) {
        applyFiltersButton.addEventListener("click", function () {
            currentPage = 1;
            renderProducts();
        });
    }

    // Enter trong ô tìm kiếm nâng cao
    if (advancedSearchInput) {
        advancedSearchInput.addEventListener("keydown", function (e) {
            if (e.key === "Enter") { currentPage = 1; renderProducts(); }
        });
    }

    // Lọc theo thể loại trong dropdown và đồng bộ với danh mục nút
    categoryFilter.addEventListener("change", function () {
        selectedCategory = categoryFilter.value || "all";

        document.querySelectorAll(".category-item").forEach(function (item) {
            item.classList.toggle(
                "active",
                item.dataset.category === selectedCategory
            );
            item.setAttribute(
                "aria-pressed",
                item.dataset.category === selectedCategory ? "true" : "false"
            );
        });

        currentPage = 1;
        renderProducts();
    });

    // Lọc theo khoảng giá
    minPriceInput.addEventListener("input", function () { currentPage = 1; renderProducts(); });
    maxPriceInput.addEventListener("input", function () { currentPage = 1; renderProducts(); });

    // Sắp xếp sản phẩm
    sortSelect.addEventListener("change", function () { currentPage = 1; renderProducts(); });

    // Thiết lập hover dropdown tự động xổ xuống cho Thể loại và Sắp xếp
    function setupHoverDropdown(dropdownId, selectId) {
        const dropdown = document.getElementById(dropdownId);
        const select = document.getElementById(selectId);
        if (!dropdown || !select) return;

        const toggle = dropdown.querySelector(".hover-dropdown-toggle");
        const selectedText = dropdown.querySelector(".hover-dropdown-selected");
        const items = dropdown.querySelectorAll(".hover-dropdown-item");
        const parentFilterItem = dropdown.closest(".filter-dropdown-item") || dropdown;

        // Bỏ trạng thái đóng tạm khi di chuột ra ngoài
        parentFilterItem.addEventListener("mouseleave", function () {
            dropdown.classList.remove("is-closed");
        });

        // Bấm vào toggle (hỗ trợ cả click hoặc cảm ứng)
        if (toggle) {
            toggle.addEventListener("click", function (event) {
                event.stopPropagation();
                dropdown.classList.remove("is-closed");
            });
        }

        // Chọn một lựa chọn trong danh sách xổ xuống
        items.forEach(function (item) {
            item.addEventListener("click", function (event) {
                event.stopPropagation();
                const val = item.dataset.value;

                selectedText.textContent = item.textContent;

                items.forEach(function (i) {
                    i.classList.remove("active");
                });
                item.classList.add("active");

                select.value = val;
                select.dispatchEvent(new Event("change"));

                dropdown.classList.add("is-closed");
            });
        });
    }

    setupHoverDropdown("dropdownCategory", "filter-category");
    setupHoverDropdown("dropdownSort", "sort-products");

    // Xóa toàn bộ bộ lọc
    resetFiltersButton.addEventListener("click", function () {
        categoryFilter.value = "";
        minPriceInput.value = "";
        maxPriceInput.value = "";
        sortSelect.value = "default";
        if (advancedSearchInput) advancedSearchInput.value = "";

        // Đặt lại hiển thị cho hover dropdown Thể loại
        const catDefaultItem = document.querySelector("#dropdownCategory .hover-dropdown-item[data-value='']");
        if (catDefaultItem) {
            document.querySelectorAll("#dropdownCategory .hover-dropdown-item").forEach(function (i) {
                i.classList.remove("active");
            });
            catDefaultItem.classList.add("active");
            const catSelected = document.querySelector("#dropdownCategory .hover-dropdown-selected");
            if (catSelected) catSelected.textContent = catDefaultItem.textContent;
        }

        // Đặt lại hiển thị cho hover dropdown Sắp xếp
        const sortDefaultItem = document.querySelector("#dropdownSort .hover-dropdown-item[data-value='default']");
        if (sortDefaultItem) {
            document.querySelectorAll("#dropdownSort .hover-dropdown-item").forEach(function (i) {
                i.classList.remove("active");
            });
            sortDefaultItem.classList.add("active");
            const sortSelected = document.querySelector("#dropdownSort .hover-dropdown-selected");
            if (sortSelected) sortSelected.textContent = sortDefaultItem.textContent;
        }

        // Bỏ lựa chọn thể loại ở danh mục cũ
        selectedCategory = "all";

        document.querySelectorAll(".category-item").forEach(function (item) {
            item.classList.remove("active");
            item.setAttribute("aria-pressed", "false");
        });

        const firstCategory = document.querySelector(
            '.category-item[data-category="all"]'
        );

        if (firstCategory) {
            firstCategory.classList.add("active");
            firstCategory.setAttribute("aria-pressed", "true");
        }

        currentPage = 1;
        renderProducts();
    });

}

// --- XỬ LÝ TÌM KIẾM TOÀN BỘ WEBSITE (CHUYỂN HƯỚNG TỚI tim-kiem.html) ---
document.querySelectorAll(".search-box").forEach(function (box) {
    const input = box.querySelector("input");
    const button = box.querySelector("button");

    function executeSearch() {
        const query = input ? input.value.trim() : "";
        window.location.href = query ? `tim-kiem.html?q=${encodeURIComponent(query)}` : "tim-kiem.html";
    }

    if (button) {
        button.addEventListener("click", function (event) {
            event.preventDefault();
            executeSearch();
        });
    }

    if (input) {
        input.addEventListener("keydown", function (event) {
            if (event.key === "Enter") {
                event.preventDefault();
                executeSearch();
            }
        });
    }
});

// --- TRANG KẾT QUẢ TÌM KIẾM (tim-kiem.html) ---
const searchKeywordText = document.getElementById("searchKeywordText");
if (searchKeywordText) {
    const urlParams = new URLSearchParams(window.location.search);
    const q = urlParams.get("q");
    const headerSearchInput = document.querySelector(".header .search-box input");

    if (q && q.trim()) {
        const queryStr = q.trim();
        searchKeywordText.innerHTML = `Kết quả tìm kiếm cho: "<strong>${escapeHtml(queryStr)}</strong>" (1 sản phẩm)`;
        if (headerSearchInput) {
            headerSearchInput.value = queryStr;
        }
    } else {
        searchKeywordText.innerHTML = `Tất cả kết quả tìm kiếm (<strong>1</strong> sản phẩm)`;
    }
}

function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
}

const searchResultsGrid = document.getElementById("searchResultsGrid");
if (searchResultsGrid) {
    searchResultsGrid.addEventListener("click", function (event) {
        const button = event.target.closest("button");
        if (!button) return;

        if (button.dataset.action === "add") {
            showToast("Đã thêm vào giỏ hàng!");
        }

        if (button.dataset.action === "detail") {
            window.location.href = "chi-tiet.html";
        }
    });
}

// --- XỬ LÝ RELOAD VÀ CUỘN VỀ ĐẦU TRANG KHI BẤM THỂ LOẠI, TRUYỆN NỔI BẬT, LIÊN HỆ, KHÁM PHÁ NGAY ---
const reloadHomeElements = document.querySelectorAll(
    "#categories-link, #trending-link, #contact-link, .hero-button"
);

reloadHomeElements.forEach(function (elem) {
    elem.addEventListener("click", function (event) {
        event.preventDefault();
        if ('scrollRestoration' in history) {
            history.scrollRestoration = 'manual';
        }
        if (window.location.hash) {
            history.replaceState(null, null, window.location.pathname);
        }
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        window.location.href = "index.html";
        window.location.reload();
    });
});

// --- HEADER: MENU TÀI KHOẢN, GIỎ HÀNG, ĐĂNG XUẤT ---
const accountButton = document.getElementById("accountButton");
const accountMenu = document.getElementById("accountMenu");

if (accountButton && accountMenu) {
    // Mở hoặc đóng menu tài khoản
    accountButton.addEventListener("click", function (event) {
        event.stopPropagation();
        accountMenu.classList.toggle("show");
    });

    // Nhấn bên ngoài để đóng menu
    document.addEventListener("click", function (event) {
        if (!accountButton.contains(event.target) &&
            !accountMenu.contains(event.target)) {
            accountMenu.classList.remove("show");
        }
    });
}

const cartButton = document.getElementById("cartButton");
// Nút giỏ hàng chuyển thẳng đến trang gio-hang.html

const logoutButton = document.getElementById("logoutButton");
if (logoutButton) {
    logoutButton.addEventListener("click", function () {
        window.location.href = "dang-nhap.html";
    });
}


// ==========================================
// CHỨC NĂNG TRANG GIỎ HÀNG (gio-hang.html)
// ==========================================
const cartTableWrapper = document.querySelector(".cart-table-wrapper");

if (cartTableWrapper) {
    const selectAllCheckbox = document.getElementById("selectAllCheckbox");
    const bottomSelectAllCheckbox = document.getElementById("bottomSelectAllCheckbox");
    const cartItemsList = document.getElementById("cartItemsList");
    const totalItemsCountElem = document.getElementById("totalItemsCount");
    const selectedCountElem = document.getElementById("selectedCount");
    const finalTotalPriceElem = document.getElementById("finalTotalPrice");
    const cartCheckoutBar = document.getElementById("cartCheckoutBar");
    const cartEmptyState = document.getElementById("cartEmptyState");
    const deleteSelectedBtn = document.getElementById("deleteSelectedBtn");
    const btnCheckout = document.getElementById("btnCheckout");

    function formatCurrency(amount) {
        return amount.toLocaleString("de-DE") + " đ";
    }

    function updateCartTotals() {
        const rows = cartItemsList.querySelectorAll(".cart-item-row");
        let totalProducts = rows.length;
        let totalQuantity = 0;
        let selectedQuantity = 0;
        let selectedProducts = 0;
        let totalPrice = 0;

        rows.forEach(function (row) {
            const checkbox = row.querySelector(".item-checkbox");
            // Thành tiền = đơn giá của từng bộ truyện (lấy từ data-price), không phụ thuộc số lượng
            const price = Number(row.dataset.price) || 0;
            const qtyInput = row.querySelector(".qty-input");
            let qty = parseInt(qtyInput.value, 10);
            if (isNaN(qty) || qty < 1) {
                qty = 1;
                qtyInput.value = 1;
            }

            const rowTotal = price; // thành tiền = đơn giá, bất kể số lượng
            const rowTotalElem = row.querySelector(".row-total-val");
            if (rowTotalElem) {
                rowTotalElem.textContent = formatCurrency(rowTotal);
            }

            totalQuantity += qty;

            if (checkbox && checkbox.checked) {
                selectedProducts++;
                selectedQuantity += qty;
                totalPrice += rowTotal;
            }
        });

        // Cập nhật số lượng hiển thị ở thanh tổng kết
        if (totalItemsCountElem) totalItemsCountElem.textContent = totalQuantity;
        if (selectedCountElem) selectedCountElem.textContent = selectedQuantity;
        // Tổng thanh toán = tổng đơn giá các sản phẩm được chọn
        if (finalTotalPriceElem) finalTotalPriceElem.textContent = formatCurrency(totalPrice);
        // Cập nhật số lượng trên badge giỏ hàng header
        const cartCounts = document.querySelectorAll("#cartCount");
        cartCounts.forEach(function (elem) {
            elem.textContent = "0";
        });

        // Kiểm tra trạng thái checkbox chọn tất cả
        const isAllSelected = totalProducts > 0 && selectedProducts === totalProducts;
        if (selectAllCheckbox) selectAllCheckbox.checked = isAllSelected;
        if (bottomSelectAllCheckbox) bottomSelectAllCheckbox.checked = isAllSelected;

        if (totalQuantity === 0) {
            if (cartItemsList) cartItemsList.style.display = "none";
            if (cartCheckoutBar) cartCheckoutBar.style.display = "none";
            if (cartEmptyState) cartEmptyState.style.display = "block";
        } else {
            if (cartItemsList) cartItemsList.style.display = "block";
            if (cartCheckoutBar) cartCheckoutBar.style.display = "flex";
            if (cartEmptyState) cartEmptyState.style.display = "none";
        }
    }

    if (cartItemsList) {
        cartItemsList.addEventListener("click", function (event) {
            const target = event.target;
            const row = target.closest(".cart-item-row");
            if (!row) return;

            const qtyInput = row.querySelector(".qty-input");

            if (target.classList.contains("btn-minus")) {
                let currentVal = parseInt(qtyInput.value, 10) || 1;
                if (currentVal > 1) {
                    qtyInput.value = currentVal - 1;
                    updateCartTotals();
                }
            }

            if (target.classList.contains("btn-plus")) {
                let currentVal = parseInt(qtyInput.value, 10) || 1;
                if (currentVal < 99) {
                    qtyInput.value = currentVal + 1;
                    updateCartTotals();
                }
            }

            if (target.classList.contains("btn-delete-item")) {
                const itemName = row.querySelector(".cart-item-name a")?.textContent?.trim() || "sản phẩm";
                openDeleteConfirmModal(itemName);
            }
        });

        cartItemsList.addEventListener("change", function (event) {
            if (event.target.classList.contains("qty-input")) {
                let val = parseInt(event.target.value, 10);
                if (isNaN(val) || val < 1) val = 1;
                if (val > 99) val = 99;
                event.target.value = val;
                updateCartTotals();
            }

            if (event.target.classList.contains("item-checkbox")) {
                updateCartTotals();
            }
        });
    }

    function toggleSelectAll(checked) {
        const checkboxes = cartItemsList.querySelectorAll(".item-checkbox");
        checkboxes.forEach(function (cb) {
            cb.checked = checked;
        });
        if (selectAllCheckbox) selectAllCheckbox.checked = checked;
        if (bottomSelectAllCheckbox) bottomSelectAllCheckbox.checked = checked;
        updateCartTotals();
    }

    if (selectAllCheckbox) {
        selectAllCheckbox.addEventListener("change", function () {
            toggleSelectAll(this.checked);
        });
    }

    if (bottomSelectAllCheckbox) {
        bottomSelectAllCheckbox.addEventListener("change", function () {
            toggleSelectAll(this.checked);
        });
    }

    // XỬ LÝ POPUP XÁC NHẬN XÓA SẢN PHẨM TRONG GIỎ HÀNG
    const deleteConfirmModal = document.getElementById("deleteConfirmModal");
    const closeDeleteConfirmModal = document.getElementById("closeDeleteConfirmModal");
    const cancelDeleteConfirmModal = document.getElementById("cancelDeleteConfirmModal");
    const btnConfirmDelete = document.getElementById("btnConfirmDelete");
    let pendingDeleteTargetName = "";

    function openDeleteConfirmModal(name) {
        if (!deleteConfirmModal) return;
        pendingDeleteTargetName = name || "sản phẩm";
        deleteConfirmModal.classList.add("show");
    }

    function closeDeleteConfirmModalFunc() {
        if (!deleteConfirmModal) return;
        deleteConfirmModal.classList.remove("show");
        pendingDeleteTargetName = "";
    }

    if (closeDeleteConfirmModal) {
        closeDeleteConfirmModal.addEventListener("click", closeDeleteConfirmModalFunc);
    }
    if (cancelDeleteConfirmModal) {
        cancelDeleteConfirmModal.addEventListener("click", closeDeleteConfirmModalFunc);
    }

    if (btnConfirmDelete) {
        btnConfirmDelete.addEventListener("click", function () {
            closeDeleteConfirmModalFunc();
            // Giữ nguyên sản phẩm trong giỏ hàng, chỉ hiện thông báo
            const msg = pendingDeleteTargetName && pendingDeleteTargetName !== "sản phẩm"
                ? `Đã xóa "${pendingDeleteTargetName}" khỏi giỏ hàng!`
                : "Đã xóa sản phẩm khỏi giỏ hàng!";
            showToast(msg);
        });
    }

    window.addEventListener("click", function (event) {
        if (event.target === deleteConfirmModal) {
            closeDeleteConfirmModalFunc();
        }
    });

    window.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && deleteConfirmModal && deleteConfirmModal.classList.contains("show")) {
            closeDeleteConfirmModalFunc();
        }
    });

    if (deleteSelectedBtn) {
        deleteSelectedBtn.addEventListener("click", function () {
            const checkedRows = Array.from(cartItemsList.querySelectorAll(".cart-item-row")).filter(function (row) {
                const cb = row.querySelector(".item-checkbox");
                return cb && cb.checked;
            });
            if (checkedRows.length === 0) {
                alert("Vui lòng chọn ít nhất 1 sản phẩm để xóa!");
                return;
            }
            openDeleteConfirmModal("các sản phẩm đã chọn");
        });
    }

    // XỬ LÝ POPUP MUA HÀNG VÀ XÁC NHẬN ĐẶT HÀNG
    const checkoutModal = document.getElementById("checkoutModal");
    const closeCheckoutModal = document.getElementById("closeCheckoutModal");
    const cancelCheckoutModal = document.getElementById("cancelCheckoutModal");
    const checkoutForm = document.getElementById("checkoutForm");
    const modalFinalPrice = document.getElementById("modalFinalPrice");
    const checkoutName = document.getElementById("checkoutName");
    const checkoutPhone = document.getElementById("checkoutPhone");
    const checkoutAddress = document.getElementById("checkoutAddress");

    function openCheckoutModal() {
        if (!checkoutModal) return;
        const checkedBoxes = cartItemsList.querySelectorAll(".item-checkbox:checked");
        if (checkedBoxes.length === 0) {
            alert("Vui lòng tích chọn ít nhất 1 sản phẩm để mua hàng!");
            return;
        }

        // Cập nhật số tiền hiển thị trong popup
        if (modalFinalPrice && finalTotalPriceElem) {
            modalFinalPrice.textContent = finalTotalPriceElem.textContent;
        }

        // Tự điền thông tin từ hồ sơ người dùng
        if (checkoutName && typeof defaultProfile !== "undefined") {
            checkoutName.value = defaultProfile.fullName || "";
        }
        if (checkoutPhone && typeof defaultProfile !== "undefined") {
            checkoutPhone.value = defaultProfile.phone || "";
        }
        if (checkoutAddress && typeof defaultProfile !== "undefined") {
            checkoutAddress.value = defaultProfile.address || "";
        }

        checkoutModal.classList.add("show");
        if (checkoutName) checkoutName.focus();
    }

    function closeCheckout() {
        if (checkoutModal) {
            checkoutModal.classList.remove("show");
        }
    }

    if (btnCheckout) {
        btnCheckout.addEventListener("click", function (event) {
            event.preventDefault();
            openCheckoutModal();
        });
    }

    if (closeCheckoutModal) closeCheckoutModal.addEventListener("click", closeCheckout);
    if (cancelCheckoutModal) cancelCheckoutModal.addEventListener("click", closeCheckout);

    // Đóng khi click ngoài khung modal
    window.addEventListener("click", function (event) {
        if (event.target === checkoutModal) {
            closeCheckout();
        }
    });

    // Đóng khi nhấn phím Escape
    window.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && checkoutModal && checkoutModal.classList.contains("show")) {
            closeCheckout();
        }
    });

    // Xử lý xác nhận đặt hàng trong popup
    if (checkoutForm) {
        checkoutForm.addEventListener("submit", function (event) {
            event.preventDefault();

            // Đóng modal
            closeCheckout();

            // Giữ nguyên các sản phẩm trong giỏ hàng (không xóa sản phẩm)

            // Thông báo ngắn góc phải
            showToast("Đặt hàng thành công!");

            // Reset form
            checkoutForm.reset();
        });
    }

updateCartTotals();
}


// ==========================================
// CHỨC NĂNG TRANG HỒ SƠ NGƯỜI DÙNG (profile.html)
// ==========================================
const profileForm = document.getElementById("profileForm");

if (profileForm) {
    const btnToggleEdit = document.getElementById("btnToggleEdit");
    const profileActionsBar = document.getElementById("profileActionsBar");
    const btnCancelEdit = document.getElementById("btnCancelEdit");
    const btnChangeAvatar = document.getElementById("btnChangeAvatar");
    const avatarFileInput = document.getElementById("avatarFileInput");
    const avatarPreviewBox = document.getElementById("avatarPreviewBox");
    const sidebarDisplayName = document.getElementById("sidebarDisplayName");

    const inputFullName = document.getElementById("profileFullName");
    const inputEmail = document.getElementById("profileEmail");
    const inputPhone = document.getElementById("profilePhone");
    const inputAddress = document.getElementById("profileAddress");
    const genderRadios = document.querySelectorAll('input[name="gender"]');

    // Thông tin mặc định ban đầu (Chế độ mô phỏng)
    // defaultProfile duoc khai bao o global scope o dau file

    // Đưa tất cả dữ liệu về thông tin cũ cố định
    function resetToDefaultProfile() {
        if (inputFullName) inputFullName.value = defaultProfile.fullName;
        if (inputEmail) inputEmail.value = defaultProfile.email;
        if (inputPhone) inputPhone.value = defaultProfile.phone;
        if (inputAddress) inputAddress.value = defaultProfile.address;
        if (sidebarDisplayName) sidebarDisplayName.textContent = defaultProfile.fullName;

        genderRadios.forEach(function (radio) {
            radio.checked = (radio.value === defaultProfile.gender);
        });

        document.querySelectorAll(".user-avatar-sync").forEach(function (img) {
            img.src = defaultProfile.avatar;
        });

        if (avatarFileInput) avatarFileInput.value = "";
    }

    // Xóa dữ liệu lưu trước đó để luôn giữ thông tin cũ
    try {
        localStorage.removeItem("userProfile");
    } catch (e) { }

    resetToDefaultProfile();

    // Bật/tắt chế độ sửa hồ sơ
    function setEditMode(isEditing) {
        if (isEditing) {
            profileForm.classList.add("edit-mode");
            profileForm.classList.remove("view-mode");

            // Bật các ô nhập liệu
            if (inputFullName) inputFullName.disabled = false;
            if (inputEmail) inputEmail.disabled = false;
            if (inputPhone) inputPhone.disabled = false;
            if (inputAddress) inputAddress.disabled = false;
            genderRadios.forEach(r => r.disabled = false);
            if (btnChangeAvatar) btnChangeAvatar.disabled = false;

            if (profileActionsBar) profileActionsBar.style.display = "flex";
            if (btnToggleEdit) btnToggleEdit.style.display = "none";

            if (inputFullName) inputFullName.focus();
        } else {
            profileForm.classList.remove("edit-mode");
            profileForm.classList.add("view-mode");

            // Khóa lại các ô nhập liệu
            if (inputFullName) inputFullName.disabled = true;
            if (inputEmail) inputEmail.disabled = true;
            if (inputPhone) inputPhone.disabled = true;
            if (inputAddress) inputAddress.disabled = true;
            genderRadios.forEach(r => r.disabled = true);
            if (btnChangeAvatar) btnChangeAvatar.disabled = true;

            if (profileActionsBar) profileActionsBar.style.display = "none";
            if (btnToggleEdit) btnToggleEdit.style.display = "inline-flex";
        }
    }

    // Bấm nút "Sửa hồ sơ"
    if (btnToggleEdit) {
        btnToggleEdit.addEventListener("click", function () {
            setEditMode(true);
        });
    }

    // Bấm nút "Hủy" -> Hoàn nguyên về thông tin cũ
    if (btnCancelEdit) {
        btnCancelEdit.addEventListener("click", function () {
            resetToDefaultProfile();
            setEditMode(false);
        });
    }

    // Chọn ảnh đại diện mô phỏng
    function triggerAvatarUpload() {
        if (profileForm.classList.contains("edit-mode") && avatarFileInput) {
            avatarFileInput.click();
        }
    }

    if (btnChangeAvatar) btnChangeAvatar.addEventListener("click", triggerAvatarUpload);
    if (avatarPreviewBox) avatarPreviewBox.addEventListener("click", triggerAvatarUpload);

    if (avatarFileInput) {
        avatarFileInput.addEventListener("change", function () {
            const file = this.files[0];
            if (!file) return;

            const reader = new FileReader();
            reader.onload = function (e) {
                document.querySelectorAll(".user-avatar-sync").forEach(function (img) {
                    img.src = e.target.result;
                });
            };
            reader.readAsDataURL(file);
        });
    }

    // Lưu hồ sơ: CHẾ ĐỘ MÔ PHỎNG - Khi lưu lại vẫn sẽ về thông tin cũ
    profileForm.addEventListener("submit", function (event) {
        event.preventDefault();

        // Hoàn nguyên lập tức về toàn bộ thông tin cũ theo đúng yêu cầu mô phỏng
        resetToDefaultProfile();
        setEditMode(false);

        // Hiển thị thông báo lưu thành công
        showToast("Cập nhật hồ sơ thành công!");
    });
}
