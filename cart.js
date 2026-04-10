function addToCart(name, price) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let item = {
        name: name,
        price: price,
        status: "قيد التحضير"
    };

    cart.unshift(item);

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("تمت إضافة المنتج إلى السلة 🛒");
    displayCart();
}

function displayCart() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let container = document.getElementById("cartItems");

    container.innerHTML = "";

    if (cart.length === 0) {
        container.innerHTML = "<p>السلة فارغة 🛒</p>";
        return;
    }

    cart.forEach(item => {
        container.innerHTML += `
            <div class="cart-item">
                <h3>${item.name}</h3>
                <p>${item.price} دينار</p>
                <p>${item.status}</p>
            </div>
        `;
    });
}

function updateStatus() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.forEach(item => {
        if (item.status === "قيد التحضير") {
            item.status = "في الطريق 🚚";
        } else if (item.status === "في الطريق 🚚") {
            item.status = "تم التوصيل ✅";
        }
    });

    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}

function confirmOrder() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let orders = JSON.parse(localStorage.getItem("orders")) || [];

    if (cart.length === 0) {
        alert("السلة فارغة ❌");
        return;
    }

    let newOrder = {
        items: cart,
        status: "قيد التحضير",
        time: new Date().toLocaleString()
    };

    orders.unshift(newOrder);

    localStorage.setItem("orders", JSON.stringify(orders));
    localStorage.setItem("lastOrder", JSON.stringify(newOrder));

    // ✅ تفريغ السلة الصحيح
    localStorage.setItem("cart", JSON.stringify([]));

    displayCart();

    alert("تم إرسال الطلب ✅");

    window.location.href = "Order.html";
}