// كود تحريك السلة
const cart = document.getElementById("cartIcon");

let isDragging = false;
let offsetX, offsetY;

cart.addEventListener("mousedown", (e) => {
    isDragging = true;
    offsetX = e.clientX - cart.offsetLeft;
    offsetY = e.clientY - cart.offsetTop;
});

document.addEventListener("mousemove", (e) => {
    if (isDragging) {
        cart.style.left = (e.clientX - offsetX) + "px";
        cart.style.top = (e.clientY - offsetY) + "px";
    }
});

document.addEventListener("mouseup", () => {
    isDragging = false;
});

// للموبايل
cart.addEventListener("touchstart", (e) => {
    isDragging = true;
    offsetX = e.touches[0].clientX - cart.offsetLeft;
    offsetY = e.touches[0].clientY - cart.offsetTop;
});

document.addEventListener("touchmove", (e) => {
    if (isDragging) {
        cart.style.left = (e.touches[0].clientX - offsetX) + "px";
        cart.style.top = (e.touches[0].clientY - offsetY) + "px";
    }
});

document.addEventListener("touchend", () => {
    isDragging = false;
});