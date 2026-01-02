// Data menu (edit sesuai kebutuhan)
const menu = [
    { name: "Nasi Goreng", price: 15000 },
    { name: "Ayam Bakar", price: 20000 },
    { name: "Es Teh", price: 5000 },
    { name: "Jus Jeruk", price: 10000 },
    // Tambahkan item lainnya
];

let cart = [];

// Render menu
const menuList = document.getElementById('menu-list');
menu.forEach(item => {
    const div = document.createElement('div');
    div.className = 'd-flex justify-content-between align-items-center mb-2';
    div.innerHTML = `
        <span>${item.name} - Rp ${item.price}</span>
        <div>
            <input type="number" min="1" value="1" class="form-control d-inline w-50 me-2" id="qty-${item.name}">
            <button class="btn btn-primary btn-sm" onclick="addToCart('${item.name}', ${item.price})"><i class="fas fa-plus"></i> Tambah</button>
        </div>
    `;
    menuList.appendChild(div);
});

// Fungsi tambah ke keranjang
function addToCart(name, price) {
    const qty = parseInt(document.getElementById(`qty-${name}`).value) || 1;
    const existing = cart.find(item => item.name === name);
    if (existing) {
        existing.qty += qty;
    } else {
        cart.push({ name, price, qty });
    }
    updateCart();
}

// Update keranjang dan kalkulasi
function updateCart() {
    const cartItems = document.getElementById('cart-items');
    cartItems.innerHTML = '';
    let subtotal = 0;
    cart.forEach((item, index) => {
        const li = document.createElement('li');
        li.className = 'list-group-item';
        li.innerHTML = `
            ${item.name} (x${item.qty}) - Rp ${item.price * item.qty}
            <button class="btn-remove btn-sm" onclick="removeFromCart(${index})"><i class="fas fa-trash"></i></button>
        `;
        cartItems.appendChild(li);
        subtotal += item.price * item.qty;
    });

    const discountPercent = parseFloat(document.getElementById('discount').value) || 0;
    const taxPercent = parseFloat(document.getElementById('tax').value) || 0;
    const discountAmount = (subtotal * discountPercent) / 100;
    const taxAmount = ((subtotal - discountAmount) * taxPercent) / 100;
    const total = subtotal - discountAmount + taxAmount;

    document.getElementById('subtotal').textContent = subtotal.toLocaleString();
    document.getElementById('discount-amount').textContent = discountAmount.toLocaleString();
    document.getElementById('tax-amount').textContent = taxAmount.toLocaleString();
    document.getElementById('total').textContent = total.toLocaleString();
}

// Hapus item dari keranjang
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

// Simulasi checkout dan cetak struk
document.getElementById('checkout').addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Keranjang kosong!');
        return;
    }
    const paymentMethod = document.getElementById('payment-method').value;
    const total = document.getElementById('total').textContent;

    // Buat struk sederhana untuk cetak
    const strukWindow = window.open('', '_blank');
    strukWindow.document.write(`
        <html>
        <head><title>Struk Pembelian</title><style>body{font-family:Arial,sans-serif;text-align:center;}</style></head>
        <body>
            <h2>Struk Kasir</h2>
            <p>Toko Makanan & Minuman</p>
            <ul style="list-style:none;">
                ${cart.map(item => `<li>${item.name} (x${item.qty}) - Rp ${item.price * item.qty}</li>`).join('')}
            </ul>
            <p>Metode: ${paymentMethod}</p>
            <p>Total: Rp ${total}</p>
            <p>Terima Kasih!</p>
        </body>
        </html>
    `);
    strukWindow.document.close();
    strukWindow.print(); // Cetak struk

    // Reset keranjang
    cart = [];
    updateCart();
    document.getElementById('discount').value = 0;
});