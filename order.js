function loadOrder() {
    let order = JSON.parse(localStorage.getItem("lastOrder"));
    let container = document.getElementById("orderDetails");

    if (!order) {
        container.innerHTML = "<p>لا يوجد طلب</p>";
        return;
    }

    let html = `
        <p><strong>الحالة:</strong> ${order.status}</p>
        <p><strong>الوقت:</strong> ${order.time}</p>
        <hr>
    `;

    order.items.forEach(item => {
        html += `
            <div>
                <h3>${item.name}</h3>
                <p>${item.price} دينار</p>
            </div>
            <hr>
        `;
    });

    container.innerHTML = html;
}

loadOrder();