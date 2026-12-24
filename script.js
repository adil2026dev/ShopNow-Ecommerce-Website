// Add to Cart Elements
const addCartButtons = document.querySelectorAll(".add-cart");
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotalPrice = document.getElementById("cartTotal");

let cartTotal = 0;
let cartProducts = [];

// Add Product to Cart
addCartButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        let productCard = button.closest(".product-card");

        let productName = productCard.querySelector("h3").textContent;
        let productImage = productCard.querySelector("img").src;
        let productPrice = productCard.querySelector(".price").textContent;

        let product = {
            name: productName,
            image: productImage,
            price: Number(productPrice.replace("$", "")),
            quantity:1
        };

        cartProducts.push(product);

        cartTotal++;
        cartCount.textContent = cartTotal;

        button.textContent = "Added ✓";
        button.style.backgroundColor = "green";

        displayCart();

    });

});
// Select Search Elements
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const productCards = document.querySelectorAll(".product-card");
// Product Search Function
function searchProducts(){
    let searchValue = searchInput.value.toLowerCase().trim();
    productCards.forEach(function(card){
        let productName = card.querySelector("h3").textContent.toLowerCase();
        if(productName.includes(searchValue)){
            card.style.display = "";
        } else {
            card.style.display = "none";
        }
    });
}
searchBtn.addEventListener("click",searchProducts);
// Search Using Enter Key
searchInput.addEventListener("keydown",function(event){
    if(event.key === "Enter"){
    searchProducts();
    }
});
// Category Filter
const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        let selectedCategory = button.getAttribute("data-category");

        productCards.forEach(function(card) {

            let productCategory = card.getAttribute("data-category");

            if (selectedCategory === "all" || selectedCategory === productCategory) {
                card.style.display = "";
            } else {
                card.style.display = "none";
            }

        });

        // Active Button
        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

    });

});
// Display Cart Products
function displayCart() {

    cartItems.innerHTML = "";

    cartProducts.forEach(function(product, index) {

    cartItems.innerHTML += `
        <div class="cart-product">

            <img src="${product.image}" width="60">

            <div>
                <h4>${product.name}</h4>
               <p>$${product.price.toFixed(2)}</p>

<div class="quantity-controls">
    <button onclick="decreaseQuantity(${index})">−</button>

    <span>${product.quantity}</span>

    <button onclick="increaseQuantity(${index})">+</button>
</div>

                <button onclick="removeProduct(${index})">
                    Remove
                </button>
            </div>

        </div>
    `;

});

    let totalPrice = 0;

    cartProducts.forEach(function(product) {
        totalPrice += product.price * product.quantity;
    });

    cartTotalPrice.textContent = totalPrice.toFixed(2);
}
// Remove Product from Cart
function removeProduct(index) {

    cartProducts.splice(index, 1);

    cartTotal--;

    cartCount.textContent = cartTotal;

    displayCart();
}
// Increase Quantity
function increaseQuantity(index) {

    cartProducts[index].quantity++;

    displayCart();
}

// Decrease Quantity
function decreaseQuantity(index) {

    if (cartProducts[index].quantity > 1) {

        cartProducts[index].quantity--;

        displayCart();
    }
}
// Shopping Cart Popup
const cart = document.querySelector(".cart");
const cartPopup = document.getElementById("cartPopup");
const closeCart = document.getElementById("closeCart");
// Open cart
cart.addEventListener("click",function(){
    cartPopup.style.display = "block";
});
// close cart
closeCart.addEventListener("click",function(){
    cartPopup.style.display = "none";
});
// Contact Form Validation

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const subject = document.getElementById("contactSubject").value.trim();
    const message = document.getElementById("contactMessage").value.trim();

    const formMessage = document.getElementById("formMessage");

    if (name === "" || email === "" || subject === "" || message === "") {

        formMessage.textContent = "Please fill in all fields!";
        formMessage.style.color = "red";

    } else {

        formMessage.textContent = "Your message has been submitted successfully!";
        formMessage.style.color = "green";

        contactForm.reset();

    }

});

