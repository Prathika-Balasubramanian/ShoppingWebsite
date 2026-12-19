
let cart = [];
let total = 0;

// Add product to cart
function addToCart(name, price) {

    cart.push({
        name: name,
        price: price
    });

    total = total + price;

    updateCart();
}

// Update cart details
function updateCart() {

    let cartItems = document.getElementById("cart-items");

    cartItems.innerHTML = "";

    cart.forEach(function(item, index) {

        let li = document.createElement("li");

        li.innerHTML = item.name + " - ₹" + item.price +
        ' <button onclick="removeItem(' + index + ')">Remove</button>';

        cartItems.appendChild(li);

    });

    document.getElementById("total").innerText = total;

    document.getElementById("cart-count").innerText = cart.length;
}

// Remove product from cart
function removeItem(index) {

    total = total - cart[index].price;

    cart.splice(index, 1);

    updateCart();
}

// Clear complete cart
function clearCart() {

    cart = [];
    total = 0;

    updateCart();
}

