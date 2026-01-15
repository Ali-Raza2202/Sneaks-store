const mens = [
    { name: "Phantom Red", price: 28500, img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800" },
    { name: "Neon Volt", price: 18400, img: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800" },
    { name: "Shadow Racer", price: 24900, img: "https://images.unsplash.com/photo-1512374382149-233c42b6a83b?w=800" },
    { name: "Stealth Onyx", price: 29900, img: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=800" }
];
const womens = [
    { name: "Turbo Runner", price: 16500, img: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800" },
    { name: "Aero Glide", price: 19200, img: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=800" },
    { name: "Luna Pink", price: 22800, img: "https://i.pinimg.com/1200x/32/41/9b/32419b12b1b4db21c2e7ad12c192ce0d.jpg" }
];
let cart = [], isDisc = false, cur = 0, pendingItem = null, selectedSize = null;
const slides = document.querySelectorAll('.slide');
setInterval(() => {
    slides[cur].classList.remove('active');
    cur = (cur + 1) % slides.length;
    slides[cur].classList.add('active');
}, 5000);
function showPage(id) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById('page-' + id).classList.add('active');
    document.body.classList.toggle('no-scroll', id === 'home');
    window.scrollTo(0, 0);
}
function render(id, data) {
    document.getElementById(id).innerHTML = data.map(s => `
        <div class="card">
            <img src="${s.img}" referrerpolicy="no-referrer">
            <div class="card-overlay">
                <div style="font-family:'Bebas Neue'; font-size:3rem; margin-bottom:15px;">Rs. ${s.price.toLocaleString()}</div>
                <button class="add-btn" onclick="triggerSizeSelection('${s.name}', ${s.price})">ADD TO BAG</button>
            </div>
            <div style="padding:25px; text-align:center;"><h3 style="font-family:'Bebas Neue'; font-size:1.8rem;">${s.name}</h3></div>
        </div>`).join('');
}
function triggerSizeSelection(name, price) {
    pendingItem = { name, price };
    document.getElementById('target-item-name').innerText = name;
    document.getElementById('size-popup-bar').classList.add('active');
    document.querySelectorAll('.size-chip').forEach(c => c.classList.remove('selected'));
    document.getElementById('confirm-btn').disabled = true;
}
function selectSize(el) {
    document.querySelectorAll('.size-chip').forEach(c => c.classList.remove('selected'));
    el.classList.add('selected');
    selectedSize = el.innerText;
    document.getElementById('confirm-btn').disabled = false;
}
function closeSizeBar() {
    document.getElementById('size-popup-bar').classList.remove('active');
    pendingItem = null;
}
function confirmPurchase() {
    cart.push({ ...pendingItem, size: selectedSize });
    update();
    closeSizeBar();
    const t = document.getElementById('added-toast');
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2000);
}
function update() {
    let subtotal = cart.reduce((acc, item) => acc + item.price, 0);
    let final = isDisc ? subtotal * 0.9 : subtotal;
    document.querySelectorAll('.cart-qty').forEach(e => e.innerText = cart.length);
    document.getElementById('cartTotal').innerText = Math.round(final).toLocaleString();
    const list = document.getElementById('cart-items-list');
    list.innerHTML = cart.length === 0 ? "" : cart.map(item => `
        <div class="cart-item">
            <div class="item-info">${item.name} <span class="item-size-tag">SIZE ${item.size}</span></div>
            <div style="font-weight:900;">Rs. ${item.price.toLocaleString()}</div>
        </div>`).join('');
}
function applyPromo() {
    if (document.getElementById('promo-input').value.toUpperCase() === 'SNEAKS10') {
        isDisc = true;
        document.getElementById('discount-msg').style.display = 'block';
        update();
    }
}
function toggleCart() {
    document.getElementById('cart-sidebar').classList.toggle('open');
}
function handleFinalOrder(e) {
    e.preventDefault();
    toggleCart();
    document.getElementById('order-complete-bar').classList.add('active');
    setTimeout(() => location.reload(), 3000);
}
window.onscroll = () => {
    const nav = document.getElementById('main-nav');
    if (nav) nav.classList.toggle('sticky', window.scrollY > 100);
};
render('mensGrid', mens);
render('womensGrid', womens);