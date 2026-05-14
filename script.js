// 1. CHOOSE YOUR CURRENCY SYMBOL HERE
const currency = "₹"; 

// 2. CHOOSE YOUR PHONE NUMBER (Country code + number, no spaces)
const phoneNumber = "+919305682793"; 

const products = [
    // BAKERY ITEMS
    { id: 1, name: "Chocolate pastry", price: 210, category: "Bakery", img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400" },
    { id: 2, name: "Vanilla pastry ", price: 220, category: "Bakery", img: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400" },
    { id: 3, name: "chocochip cookies", price: 170, category: "Bakery", img: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400" },
    
    // SNACKS
    { id: 4, name: "Butter Toast( with Omlette)", price: 100, category: "Snacks", img: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400" },
    { id: 5, name: "Pav Bhaji", price: 240, category: "Snacks", img: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=400" },
   

    // BEVERAGES
    { id: 7, name: "Iced Coffee", price: 150, category: "Beverages", img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400" },
    { id: 8, name: "Fresh Mint Lemonade", price: 90, category: "Beverages", img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400" },
   { id: 9, name: "Masala Chai", price: 30, category: "Beverages", img: "https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?w=400" },
   { id: 10, name: "burger and fries", price: 90, category: "Snacks", img: "https://images.pexels.com/photos/2983101/pexels-photo-2983101.jpeg?auto=compress&cs=tinysrgb&w=400"},
   { id: 11, name: "Lays and kurkure ( 1 each )", price: 40, category: "Snacks", img: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400" },
   { id: 12, name: "uncle chips and doritos ( 1 each )", price: 40, category: "Snacks", img: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400" },
   { id: 13, name: "Aloo Paratha Roll( sorry for no image but it will taste good )", price: 60, category: "Snacks"},
];


let cart = [];

function displayProducts() {
    const menu = document.getElementById('menu');
    menu.innerHTML = products.map(p => `
        <div class="product-card">
            <div class="category-tag">${p.category}</div>
            <img src="${p.img}" alt="${p.name}">
            <h3>${p.name}</h3>
            <p>${currency}${p.price}</p>
            <button class="add-btn" onclick="addToCart(${p.id})">Add to Order</button>
        </div>
    `).join('');
}

function addToCart(id) {
    const item = products.find(p => p.id === id);
    cart.push(item);
    updateCart();
}

function updateCart() {
    document.getElementById('cart-count').innerText = cart.length;
    const cartItems = document.getElementById('cart-items');
    cartItems.innerHTML = cart.map((item, index) => `
        <div class="cart-item-row">
            <span>${item.name}</span>
            <span>${currency}${item.price}</span>
            <button onclick="removeFromCart(${index})" style="background:none; border:none; color:red; cursor:pointer;">✕</button>
        </div>
    `).join('');
    
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    document.getElementById('total-price').innerText = total;
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

function toggleCart() {
    document.getElementById('cart-sidebar').classList.toggle('active');
}

function sendWhatsApp() {
    if(cart.length === 0) return alert("Your cart is empty!");
    
    let text = "*NEW ORDER FROM WEBSITE*%0aSavorStation%0a";
    cart.forEach(item => text += `• ${item.name} - ${currency}${item.price}%0a`);
    const total = document.getElementById('total-price').innerText;
    text += `--------------------------%0a*Total Amount: ${currency}${total}*%0a%0aPlease confirm my order for delivery!`;
    
    window.open(`https://wa.me/${phoneNumber}?text=${text}`, '_blank');
}

displayProducts();
function addReview() {
    const nameInput = document.getElementById('reviewer-name');
    const ratingInput = document.getElementById('review-rating');
    const textInput = document.getElementById('review-text');
    const reviewsDisplay = document.getElementById('reviews-display');

    if (nameInput.value === "" || textInput.value === "") {
        alert("Please enter both your name and a comment!");
        return;
    }

    // Convert number rating to Stars
    let stars = "";
    for (let i = 0; i < ratingInput.value; i++) {
        stars += "⭐";
    }

    // Create the new review card HTML
    const newReview = document.createElement('div');
    newReview.className = 'review-card';
    newReview.innerHTML = `
        <div class="stars">${stars}</div>
        <p>"${textInput.value}"</p>
        <h4>- ${nameInput.value}</h4>
    `;

    // Add it to the top of the list
    reviewsDisplay.prepend(newReview);

    // Clear the form for the next person
    nameInput.value = "";
    textInput.value = "";
    alert("Thank you for your review!");
}