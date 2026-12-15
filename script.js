
// Mobile Menu
function toggleMenu() {
    let nav = document.getElementById("navLinks");
    nav.classList.toggle("active");
}

function closeMenu() {
    let nav = document.getElementById("navLinks");
    nav.classList.remove("active");
}

// Shopping Cart
let cartCount = 0;

function addToCart(productName) {
    cartCount++;

    document.getElementById("cartCount").innerText = cartCount;

    alert(productName + " added to your cart!");
}

// Newsletter Form
let form = document.getElementById("newsletterForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    let email = document.getElementById("email").value;

    document.getElementById("message").innerText =
        "Thank you for subscribing!";

    form.reset();
});
