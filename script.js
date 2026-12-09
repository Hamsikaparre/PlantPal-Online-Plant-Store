// Creating plant illustrations without external image links
function createPlantImage(index) {
    const colors = [
        ["#287447", "#65a875"],
        ["#315d3b", "#83b887"],
        ["#4b8c52", "#a2c77c"],
        ["#397c54", "#76aa68"],
        ["#286044", "#8bbd75"],
        ["#47865b", "#a0c98c"]
    ];
    const selected = colors[index % colors.length];
    const leaf1 = selected[0];
    const leaf2 = selected[1];

    const svg = `
    <svg xmlns="http://www.w3.org/2000/svg"
         width="500" height="350" viewBox="0 0 500 350">

        <rect width="500" height="350" fill="#e8eee9"/>

        <circle cx="250" cy="145" r="115" fill="#d5e5d8"/>

        <path d="M250 245 Q245 150 250 75"
              stroke="#397447" stroke-width="8" fill="none"/>

        <path d="M250 185 Q180 145 145 100"
              stroke="#397447" stroke-width="6" fill="none"/>

        <path d="M250 165 Q320 115 355 75"
              stroke="#397447" stroke-width="6" fill="none"/>

        <path d="M250 215 Q180 205 135 165"
              stroke="#397447" stroke-width="6" fill="none"/>

        <path d="M250 205 Q320 190 370 145"
              stroke="#397447" stroke-width="6" fill="none"/>

        <ellipse cx="205" cy="125" rx="25" ry="65"
                 transform="rotate(-45 205 125)" fill="${leaf1}"/>

        <ellipse cx="300" cy="110" rx="25" ry="65"
                 transform="rotate(45 300 110)" fill="${leaf2}"/>

        <ellipse cx="170" cy="165" rx="23" ry="55"
                 transform="rotate(-55 170 165)" fill="${leaf2}"/>

        <ellipse cx="335" cy="155" rx="23" ry="55"
                 transform="rotate(55 335 155)" fill="${leaf1}"/>

        <ellipse cx="250" cy="90" rx="25" ry="65"
                 fill="${leaf2}"/>

        <path d="M205 270 L220 335 L280 335 L295 270 Z"
              fill="#a66b45"/>

        <path d="M195 265 L305 265 L295 285 L205 285 Z"
              fill="#c48b61"/>

        <ellipse cx="250" cy="265" rx="55" ry="10"
                 fill="#8c5738"/>

        <path d="M230 280 L235 330 M270 280 L265 330"
              stroke="#b77b53" stroke-width="3"/>

        <text x="250" y="345" font-size="12"
              text-anchor="middle" fill="#397447">
              PLANTPAL
        </text>
    </svg>`;
    return "data:image/svg+xml;charset=UTF-8," +
        encodeURIComponent(svg);
}


// Product Details
const products = [
    { id: 1, name: "Money Plant", price: 199, image: createPlantImage(0) },
    { id: 2, name: "Snake Plant", price: 299, image: createPlantImage(1) },
    { id: 3, name: "Peace Lily", price: 349, image: createPlantImage(2) },
    { id: 4, name: "Aloe Vera", price: 149, image: createPlantImage(3) },
    { id: 5, name: "Rubber Plant", price: 399, image: createPlantImage(4) },
    { id: 6, name: "Indoor Plant", price: 99, image: createPlantImage(5) },
    { id: 7, name: "Monstera Plant", price: 499, image: createPlantImage(0) },
    { id: 8, name: "Areca Palm", price: 599, image: createPlantImage(1) },
    { id: 9, name: "Spider Plant", price: 249, image: createPlantImage(2) },
    { id: 10, name: "Jade Plant", price: 199, image: createPlantImage(3) },
    { id: 11, name: "Boston Fern", price: 299, image: createPlantImage(4) },
    { id: 12, name: "ZZ Plant", price: 449, image: createPlantImage(5) }
];
let cart = [];


// Display Products
function displayProducts(items) {
    const productList = document.getElementById("product-list");
    productList.innerHTML = "";
    items.forEach(product => {
        productList.innerHTML += `
            <div class="product-card">

                <img src="${product.image}"
                     alt="${product.name}">

                <h3>${product.name}</h3>

                <p>Price: ₹${product.price}</p>

                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>

            </div>
        `;
    });
}


// Add Product to Cart
function addToCart(id) {
    const product = products.find(item => item.id === id);
    const existingItem = cart.find(item => item.id === id);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    displayCart();
}


// Display Cart
function displayCart() {
    const cartItems = document.getElementById("cart-items");
    const totalElement = document.getElementById("total");
    const cartCount = document.getElementById("cart-count");
    cartItems.innerHTML = "";
    let total = 0;
    let count = 0;
    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    }
    cart.forEach(item => {
        total += item.price * item.quantity;
        count += item.quantity;
        cartItems.innerHTML += `
            <div class="cart-item">
                <span>
                    ${item.name} x ${item.quantity}
                    - ₹${item.price * item.quantity}
                </span>
                <button class="remove-btn"
                    onclick="removeFromCart(${item.id})">
                    Remove
                </button>

            </div>
        `;
    });
    totalElement.textContent = total;
    cartCount.textContent = count;
}


// Remove Product
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    displayCart();
}


// Search Products
document.getElementById("search").addEventListener("input", function() {
    const searchValue = this.value.toLowerCase();
    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchValue)
    );
    displayProducts(filteredProducts);
});

// Checkout
function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    alert("Order placed successfully! Thank you for shopping with PlantPal.");
    cart = [];
    displayCart();
}

// Initial Display
displayProducts(products);
displayCart();
