const menuData = {
    appetizers: [
        { name: "Fried Rice", desc: "fried rice with chicken, mixed vegs, egg and soy sauce", price: 120, img: "friedrice.jpg" },
        { name: "Dumplings (Chicken)", desc: "Steamed chicken dumplings with chutney", price: 100, img: "momos_chicken.jpeg" },
        { name: "Fried Momos (Chicken)", desc: "Fried chicken dumplings with chutney", price: 110, img: "fried_momos_chicken.jpg" },
        { name: "Noodles", desc: "Noodles with chicken, mixed vegs, egg and soy sauce", price: 100, img: "noodles.jpg" },
        { name: "Roll", desc:"Chicken roll with Chutney and Mayonnaise", price: 80, img: "roll.jpg"},
        { name: "French Fries", desc:"french fries with tomato sauce", price: 70, img: "french.jpg"}

    ],
    main: [
        { name: "Rice", desc: "Rice with Pork Bamboo Shoot", price: 250, img: "pork.jpg" },
        { name: "Onla Dao", desc: "Rice with Onla Dao", price: 280, img: "dao.jpg" },
        { name: "Narzi Oma", desc: "Rice with Narzi oma", price: 280, img: "narzi.jpg" }
    ],
    desserts: [
        { name: "Ice Cream", desc: "Vanilla scoop", price: 60, img: "ice.jpg" },
        { name: "Ice Cream", desc: "Chocolate scoop", price: 70, img: "ice_choco.webp"},
        { name: "Ice Cream", desc: "StrawBerry scoop", price: 80, img: "strawberry_icecream.jpg"}

    ],
    beverages: [
        { name: "Coffee", desc: "Hot coffee", price: 80, img: "Coffee.jpg" },
        { name: "Cold Coffee", desc: "Iced coffee with ice cream", price: 100, img: "cold_coffee.jpg" },
        { name: "Lemonade", desc: "Fresh lemon drink", price: 50, img: "lemon.jpg" },
        { name: "Pepsi", desc: "Chilled Pepsi with ice cubes", price: 40, img: "pepsi.jpg" }
    ]
};

const cart = [];
const renderItems = () => {
    for (let category in menuData) {
        const container = document.getElementById(`${category}Items`);
        container.innerHTML = "";
        menuData[category].forEach((item, index) => {
            const card = document.createElement("div");
            card.className = "col-md-4 mb-4";
            card.innerHTML = `
            <div class="card h-100">
              <img src="${item.img}" class="card-img-top" alt="${item.name}" />
              <div class="card-body">
                <h5 class="card-title">${item.name}</h5>
                <p class="card-text">${item.desc}</p>
                <p><strong>₹${item.price}</strong></p>
                <button class="btn btn-primary btn-sm" onclick="showDetails('${item.name}', '${item.desc}', '${item.img}')">Details</button>
                <button class="btn btn-success btn-sm" onclick="addToCart('${item.name}', ${item.price})">Add to Cart</button>
              </div>
            </div>`;
            container.appendChild(card);
        });
    }
};

const showDetails = (name, desc, img) => {
    document.getElementById("modalTitle").innerText = name;
    document.getElementById("modalBody").innerHTML = `<img src="${img}" class="img-fluid mb-2"/><p>${desc}</p>`;
    new bootstrap.Modal(document.getElementById("itemModal")).show();
};

const addToCart = (name, price) => {
    cart.push({ name, price });
    updateCart();
};

const updateCart = () => {
    const cartItems = document.getElementById("cartItems");
    cartItems.innerHTML = "";
    let total = 0;
    cart.forEach((item, index) => {
        total += item.price;
        cartItems.innerHTML += `
          <div class="d-flex justify-content-between align-items-center mb-2">
            <span>${item.name} - ₹${item.price}</span>
            <button class="btn btn-sm btn-danger" onclick="removeFromCart(${index})">Remove</button>
          </div>`;
    });
    document.getElementById("totalPrice").innerText = total;
    document.getElementById("cartCount").innerText = cart.length;
};

const removeFromCart = (index) => {
    cart.splice(index, 1);
    updateCart();
};

const filterMenu = () => {
    const query = document.getElementById("searchInput").value.toLowerCase();
    for (let category in menuData) {
        const container = document.getElementById(`${category}Items`);
        container.innerHTML = "";
        menuData[category].forEach((item) => {
            if (item.name.toLowerCase().includes(query)) {
                const card = document.createElement("div");
                card.className = "col-md-4 mb-4";
                card.innerHTML = `
              <div class="card h-100">
                <img src="${item.img}" class="card-img-top" alt="${item.name}" />
                <div class="card-body">
                  <h5 class="card-title">${item.name}</h5>
                  <p class="card-text">${item.desc}</p>
                  <p><strong>₹${item.price}</strong></p>
                  <button class="btn btn-primary btn-sm" onclick="showDetails('${item.name}', '${item.desc}', '${item.img}')">Details</button>
                  <button class="btn btn-success btn-sm" onclick="addToCart('${item.name}', ${item.price})">Add to Cart</button>
                </div>
              </div>`;
                container.appendChild(card);
            }
        });
    }
};

document.getElementById("searchInput").addEventListener("input", filterMenu);

const offers = [
    "🔥 Today's Special: Free dessert with every main course!",
    "🎉 Happy Hour: Buy 1 Get 1 Free on Beverages!",
    "🍰 Sweet Deal: 20% off all Desserts!",
    "🥗 Fresh Start: Free Appetizer with orders above ₹500!"
];
let offerIndex = 0;
setInterval(() => {
    offerIndex = (offerIndex + 1) % offers.length;
    document.getElementById("specialOffers").innerText = offers[offerIndex];
}, 3000);

const processOrder = () => {
    if (cart.length === 0) {
        alert('Your cart is empty! Please add items before checking out.');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    const message = `Order Summary:\n\n${cart.map(item => `${item.name} - ₹${item.price}`).join('\n')}\n\nTotal: ₹${total}\n\nThank you for your order!`;
    alert(message);
    
    cart.length = 0;
    updateCart();
    
    const cartCanvas = document.getElementById('cartCanvas');
    const bsOffcanvas = bootstrap.Offcanvas.getInstance(cartCanvas);
    bsOffcanvas.hide();
};

window.onload = renderItems;