let cart = JSON.parse(localStorage.getItem("cart")) || [];
function updateCartCount() {

    let totalProducts = 0;


    for (let i = 0; i < cart.length; i++) {

        totalProducts = totalProducts + cart[i].quantity;

    }


    document.getElementById("cart-count").textContent = totalProducts;

}


updateCartCount();
 