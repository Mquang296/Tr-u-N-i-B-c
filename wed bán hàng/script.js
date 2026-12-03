
/* =====================================
   1. DANH SÁCH SẢN PHẨM
===================================== */

const products = [
    {
        id: "trau250",
        name: "Thịt trâu gác bếp 250g",
        description: "Đặc sản Tây Bắc - Gói 250g",
        price: 350000,
        image: '<img src="baobi.jpg" style="width:100%; height:100%; object-fit:cover;">'
    },
    {
        id: "trau500",
        name: "Thịt trâu gác bếp 500g",
        description: "Đặc sản Tây Bắc - Gói 500g",
        price: 650000,
        image: '<img src="baobi.jpg" style="width:100%; height:100%; object-fit:cover;">'
    },
    {
        id: "trau1000",
        name: "Thịt trâu gác bếp 1kg",
        description: "Đặc sản Tây Bắc - Gói 1kg",
        price: 1200000,
        image: '<img src="baobi.jpg" style="width:100%; height:100%; object-fit:cover;">'
    },
    {
        id: "combo",
        name: "Combo đặc sản Tây Bắc",
        description: "Combo quà tặng đặc sản",
        price: 750000,
        image: '<img src="baobi.jpg" style="width:100%; height:100%; object-fit:cover;">'
    }
];

const SHIPPING_FEE = 30000;


/* =====================================
   2. CÁC HÀM CƠ BẢN
===================================== */

// Định dạng tiền Việt Nam
function formatMoney(number) {
    return number.toLocaleString("vi-VN") + "đ";
}

// Lấy giỏ hàng từ trình duyệt
function getCart() {
    try {
        return JSON.parse(localStorage.getItem("cart")) || {};
    } catch {
        return {};
    }
}

// Lưu giỏ hàng
function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// Tìm sản phẩm theo mã
function findProduct(id) {
    return products.find(product => product.id === id);
}

// Chống chèn mã HTML từ thông tin nhập vào
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[char];
    });
}


/* =====================================
   3. HIỂN THỊ SẢN PHẨM
===================================== */

function renderProducts(keyword = "") {
    const container = document.getElementById("product-list");

    const filtered = products.filter(product =>
        product.name.toLowerCase().includes(keyword.toLowerCase())
    );

    if (filtered.length === 0) {
        container.innerHTML = "<p>Không tìm thấy sản phẩm!</p>";
        return;
    }

    container.innerHTML = filtered.map(product => `
        <div class="product">
            <div class="product-image">
                ${product.image}
            </div>

            <div class="product-info">
                <h3>${product.name}</h3>

                <p>${product.description}</p>

                <div class="product-price">
                    ${formatMoney(product.price)}
                </div>

                <button class="add-button"
                    onclick="addToCart('${product.id}')">
                    🛒 Thêm vào giỏ hàng
                </button>
            </div>
        </div>
    `).join("");
}


/* =====================================
   4. THÊM SẢN PHẨM VÀO GIỎ HÀNG
===================================== */

function addToCart(id) {
    const product = findProduct(id);

    if (!product) return;

    const cart = getCart();

    cart[id] = (cart[id] || 0) + 1;

    saveCart(cart);

    updateCartCount();

    alert("Đã thêm " + product.name + " vào giỏ hàng!");
}


/* =====================================
   5. CẬP NHẬT SỐ LƯỢNG GIỎ HÀNG
===================================== */

function updateCartCount() {
    const cart = getCart();

    let count = 0;

    for (const id in cart) {
        if (findProduct(id)) {
            count += cart[id];
        }
    }

    document.getElementById("cart-count").innerText = count;
}


/* =====================================
   6. TÍNH TỔNG TIỀN
===================================== */

function getSubtotal() {
    const cart = getCart();

    let total = 0;

    for (const id in cart) {
        const product = findProduct(id);

        if (product) {
            total += product.price * cart[id];
        }
    }

    return total;
}


/* =====================================
   7. HIỂN THỊ GIỎ HÀNG
===================================== */

function renderCart() {
    const container = document.getElementById("cart-items");

    const cart = getCart();

    let html = "";

    for (const id in cart) {
        const product = findProduct(id);

        if (!product || !Number.isInteger(cart[id]) || cart[id] < 1) {
            continue;
        }

        const quantity = cart[id];
        const total = product.price * quantity;

        html += `
            <div class="cart-item">

                <div>
                    <h3>${product.name}</h3>

                    <p>${formatMoney(product.price)}</p>

                    <div class="cart-actions">
                        <button onclick="changeQuantity('${id}', -1)">−</button>

                        <strong>${quantity}</strong>

                        <button onclick="changeQuantity('${id}', 1)">+</button>

                        <button class="delete"
                            onclick="removeProduct('${id}')">
                            Xóa
                        </button>
                    </div>
                </div>

                <strong>${formatMoney(total)}</strong>

            </div>
        `;
    }

    if (html === "") {
        html = "<p>Giỏ hàng của bạn đang trống!</p>";
    }

    container.innerHTML = html;

    document.getElementById("cart-total").innerText =
        formatMoney(getSubtotal());
}


/* =====================================
   8. THAY ĐỔI SỐ LƯỢNG
===================================== */

function changeQuantity(id, amount) {
    const cart = getCart();

    if (!cart[id]) return;

    cart[id] += amount;

    if (cart[id] <= 0) {
        delete cart[id];
    }

    saveCart(cart);

    renderCart();

    updateCartCount();
}


/* =====================================
   9. XÓA SẢN PHẨM
===================================== */

function removeProduct(id) {
    const cart = getCart();

    delete cart[id];

    saveCart(cart);

    renderCart();

    updateCartCount();
}


/* =====================================
   10. MỞ VÀ ĐÓNG GIỎ HÀNG
===================================== */

function openCart() {
    renderCart();

    document.getElementById("overlay").classList.add("show");

    document.getElementById("cart-panel").classList.add("show");
}

function closeAll() {
    document.getElementById("overlay").classList.remove("show");

    document.getElementById("cart-panel").classList.remove("show");

    document.getElementById("checkout-panel").classList.remove("show");

    document.getElementById("success-panel").classList.remove("show");
}


/* =====================================
   11. CHUYỂN SANG ĐẶT HÀNG
===================================== */

function goCheckout() {
    if (Object.keys(getCart()).length === 0) {
        alert("Bạn chưa có sản phẩm trong giỏ hàng!");
        return;
    }

    renderCheckout();

    document.getElementById("cart-panel").classList.remove("show");

    document.getElementById("checkout-panel").classList.add("show");
}


/* =====================================
   12. HIỂN THỊ ĐƠN HÀNG THANH TOÁN
===================================== */

function renderCheckout() {
    const cart = getCart();

    let html = "";

    for (const id in cart) {
        const product = findProduct(id);

        if (!product) continue;

        html += `
            <p>
                ${product.name} × ${cart[id]}
                — ${formatMoney(product.price * cart[id])}
            </p>
        `;
    }

    document.getElementById("checkout-items").innerHTML = html;

    const subtotal = getSubtotal();
    const grandTotal = subtotal + SHIPPING_FEE;

    document.getElementById("subtotal").innerText =
        formatMoney(subtotal);

    document.getElementById("shipping").innerText =
        formatMoney(SHIPPING_FEE);

    document.getElementById("grand-total").innerText =
        formatMoney(grandTotal);
}


/* =====================================
   13. XÁC NHẬN ĐẶT HÀNG
===================================== */

function submitOrder(event) {
    event.preventDefault();

    const cart = getCart();

    if (Object.keys(cart).length === 0) {
        alert("Giỏ hàng đang trống!");
        closeAll();
        return;
    }

    const fullname = document.getElementById("fullname").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const province = document.getElementById("province").value.trim();
    const district = document.getElementById("district").value.trim();
    const address = document.getElementById("address").value.trim();
    const note = document.getElementById("note").value.trim();
    const payment = document.getElementById("payment").value;

    if (!fullname || !phone || !province || !district || !address) {
        alert("Vui lòng điền đầy đủ thông tin!");
        return;
    }

    if (!/^[0-9]{10,11}$/.test(phone)) {
        alert("Số điện thoại phải có 10 hoặc 11 chữ số!");
        return;
    }

    const subtotal = getSubtotal();

    const order = {
        id: "TNB" + Date.now(),
        fullname: fullname,
        phone: phone,
        province: province,
        district: district,
        address: address,
        note: note,
        payment: payment,
        products: cart,
        subtotal: subtotal,
        shipping: SHIPPING_FEE,
        total: subtotal + SHIPPING_FEE,
        date: new Date().toLocaleString("vi-VN")
    };

    // Lưu đơn hàng vào trình duyệt
    let orders = JSON.parse(localStorage.getItem("orders") || "[]");

    orders.push(order);

    localStorage.setItem("orders", JSON.stringify(orders));

    // Hiển thị thông báo thành công
    document.getElementById("order-info").innerHTML = `
        <p><strong>Mã đơn:</strong> ${escapeHTML(order.id)}</p>
        <p><strong>Người nhận:</strong> ${escapeHTML(fullname)}</p>
        <p><strong>Điện thoại:</strong> ${escapeHTML(phone)}</p>
        <p><strong>Địa chỉ:</strong>
            ${escapeHTML(address)}, 
            ${escapeHTML(district)}, 
            ${escapeHTML(province)}
        </p>
        <p><strong>Ghi chú:</strong> ${escapeHTML(note || "Không có")}</p>
        <p><strong>Thanh toán:</strong>
            ${payment === "COD" ? "Khi nhận hàng" : "Chuyển khoản"}
        </p>
        <p><strong>Tiền hàng:</strong> ${formatMoney(order.subtotal)}</p>
        <p><strong>Phí giao hàng:</strong> ${formatMoney(order.shipping)}</p>
        <h3>Tổng tiền: ${formatMoney(order.total)}</h3>
    `;

    // Xóa giỏ hàng sau khi xác nhận
    localStorage.removeItem("cart");

    updateCartCount();

    document.getElementById("checkout-panel").classList.remove("show");

    document.getElementById("success-panel").classList.add("show");
}


/* =====================================
   14. HOÀN THÀNH ĐƠN HÀNG
===================================== */

function finishOrder() {
    closeAll();

    document.getElementById("checkout-form").reset();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* =====================================
   15. TÌM KIẾM SẢN PHẨM
===================================== */

document.getElementById("search-input").addEventListener("input", function() {
    renderProducts(this.value.trim());
});


/* =====================================
   16. KHỞI ĐỘNG WEBSITE
===================================== */

document.addEventListener("DOMContentLoaded", function() {

    renderProducts();

    renderCart();

    updateCartCount();

    document.getElementById("checkout-form")
        .addEventListener("submit", submitOrder);

});
