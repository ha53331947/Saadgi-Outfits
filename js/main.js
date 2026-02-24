import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getDatabase, ref, push } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-database.js";

// Firebase Configuration
const firebaseConfig = {
    apiKey: "AIzaSyDxRGOYupkAEp2KB4YrKKrPdriJFfc196U",
    authDomain: "saadgi-outfits.firebaseapp.com",
    databaseURL: "https://saadgi-outfits-default-rtdb.firebaseio.com",
    projectId: "saadgi-outfits",
    storageBucket: "saadgi-outfits.firebasestorage.app",
    messagingSenderId: "585228169591",
    appId: "1:585228169591:web:c53361b73cd9fad73c3172"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

// --- Product Data ---
window.products = [
    { id: 1, name: 'SANA SAFINAAZ Mid Summer Collection', category: '3 Piece Suits', price: 2400, image: './WhatsApp Image 2026-02-15 at 12.56.37 PM.jpeg', sizes: ['S', 'M', 'L', 'XL', 'XXL'] },
    { id: 2, name: 'Safina Digital Printed 3 piece pure lawn collection 2026!', category: '3 Piece Suits', price: 2400, image: './safina.jpeg', sizes: ['S', 'M', 'L', 'XL', 'XXL'] },
    { id: 3, name: 'Salina Digital Printed 3 piece pure lawn collection 2026!', category: '3 Piece Suits', price: 2400, image: './salina.jpeg', sizes: ['S', 'M', 'L', 'XL', 'XXL'] },
    { id: 4, name: 'Nishat Digital Printed 3 piece pure lawn collection 2026!', category: '3 Piece Suits', price: 2300, image: './Nishat1.png', sizes: ['S', 'M', 'L', 'XL', 'XXL'] },
    { id: 5, name: 'Nishat Digital Printed 3 piece pure lawn collection 2026!', category: '3 Piece Suits', price: 2300, image: './Nishat2.png', sizes: ['One Size'] },
    { id: 6, name: 'Nishat Digital Printed 3 piece pure lawn collection 2026!', category: '3 Piece Suits', price: 2300, image: './Nishat3.png', sizes: ['S', 'M', 'L', 'XL', 'XXL'] },
    { id: 7, name: 'Nishat Digital Printed 3 piece pure lawn collection 2026!', category: '3 Piece Suits', price: 2300, image: './Nishat4.png', sizes: ['S', 'M', 'L', 'XL'] },
    { id: 8, name: 'Nishat Digital Printed 3 piece pure lawn collection 2026!', category: '3 Piece Suits', price: 2300, image: './Nishat5.png', sizes: ['S', 'M', 'L', 'XL', 'XXL'] },
    { id: 9, name: 'Nishat Digital Printed 3 piece pure lawn collection 2026!', category: '3 Piece Suits', price: 2300, image: './Nishat6.png', sizes: ['S', 'M', 'L', 'XL', 'XXL'] },
    { id: 10, name: 'Nishat Digital Printed 3 piece pure lawn collection 2026!', category: '3 Piece Suits', price: 2300, image: './Nishat7.png', sizes: ['S', 'M', 'L', 'XL', 'XXL'] },
    { id: 11, name: 'Nishat Digital Printed 3 piece pure lawn collection 2026!', category: '3 Piece Suits', price: 2300, image: './Nishat8.png', sizes: ['S', 'M', 'L', 'XL', 'XXL'] },
    { id: 12, name: 'Nishat Digital Printed 3 piece pure lawn collection 2026!', category: '3 Piece Suits', price: 2300, image: './Nishat9.png', sizes: ['S', 'M', 'L', 'XL', 'XXL'] },
    { id: 13, name: 'Nishat Digital Printed 3 piece pure lawn collection 2026!', category: '3 Piece Suits', price: 2300, image: './Nishat10.png', sizes: ['S', 'M', 'L', 'XL', 'XXL'] },
    { id: 14, name: 'Nishat Digital Printed 3 piece pure lawn collection 2026!', category: '3 Piece Suits', price: 2300, image: './Nishat11.png', sizes: ['S', 'M', 'L', 'XL', 'XXL'] }
];

// --- Cart Logic ---
window.cart = JSON.parse(localStorage.getItem('saadgiCart')) || [];

window.formatPrice = (p) => `Rs. ${Number(p).toLocaleString('en-PK')}`;

window.updateCartBadge = function() {
    const badge = document.getElementById('cartBadge');
    if(badge) {
        const count = window.cart.reduce((s, i) => s + i.quantity, 0);
        badge.innerText = count;
        badge.style.display = count > 0 ? 'inline-block' : 'none';
    }
};

// --- ADD TO CART (WITH SWEET ALERT) ---
window.addToCart = function(id, size = 'M', qty = 1) {
    const p = window.products.find(x => x.id === id);
    if (!p) return;

    const existing = window.cart.find(x => x.id === id && x.size === size);
    if(existing) {
        existing.quantity += qty;
    } else {
        window.cart.push({...p, size, quantity: qty});
    }
    
    localStorage.setItem('saadgiCart', JSON.stringify(window.cart));
    window.updateCartBadge();

    // Professional SweetAlert
    Swal.fire({
        title: 'Added to Cart!',
        text: `${p.name} (${size}) has been added.`,
        icon: 'success',
        showCancelButton: true,
        confirmButtonColor: '#c5a059',
        cancelButtonColor: '#333',
        confirmButtonText: 'Checkout Now',
        cancelButtonText: 'Continue Shopping'
    }).then((result) => {
        if (result.isConfirmed) {
            window.location.href = 'cart.html';
        }
    });
};

window.removeItem = function(id, size) {
    window.cart = window.cart.filter(i => !(i.id === id && i.size === size));
    localStorage.setItem('saadgiCart', JSON.stringify(window.cart));
    window.updateCartBadge();
    if(typeof window.renderCart === 'function') window.renderCart();
};

window.updateQty = function(id, size, newQty) {
    if(newQty < 1) return window.removeItem(id, size);
    const item = window.cart.find(i => i.id === id && i.size === size);
    if(item) item.quantity = newQty;
    localStorage.setItem('saadgiCart', JSON.stringify(window.cart));
    window.updateCartBadge();
    if(typeof window.renderCart === 'function') window.renderCart();
};

// --- PLACE ORDER (FIREBASE) ---
window.placeOrder = async function() {
    const fullName = document.getElementById('fullName').value;
    const phone = document.getElementById('phone').value;
    const address = document.getElementById('address').value;
    const city = document.getElementById('city').value;
    const email = document.getElementById('email')?.value || "No Email";

    if (!fullName || !phone || !address) {
        Swal.fire('Missing Info', 'Please fill name, phone and address.', 'warning');
        return;
    }

    if (window.cart.length === 0) {
        Swal.fire('Empty Cart', 'Your bag is empty.', 'error');
        return;
    }

    const orderData = {
        customer: { fullName, phone, address, city, email },
        items: window.cart,
        total: window.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        timestamp: new Date().toLocaleString(),
        status: 'Pending'
    };

    try {
        const ordersRef = ref(database, 'orders');
        await push(ordersRef, orderData);
        
        // Success logic
        localStorage.removeItem('saadgiCart');
        window.cart = [];
        window.updateCartBadge();
        
        Swal.fire({
            icon: 'success',
            title: 'Order Placed!',
            text: 'Thank you for shopping with Saadgi Outfits. We will contact you soon.',
            confirmButtonColor: '#c5a059'
        }).then(() => {
            window.location.href = 'index.html';
        });
    } catch (error) {
        console.error("Firebase Error:", error);
        Swal.fire('Error', 'Could not save order. Please check internet.', 'error');
    }
};

// --- DOM Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    window.updateCartBadge();
    window.dispatchEvent(new Event('productsLoaded'));
});