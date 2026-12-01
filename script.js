let cart = JSON.parse(localStorage.getItem("cart")) || [];
function updateCartCount() {

    let totalProducts = 0;


    for (let i = 0; i < cart.length; i++) {

        totalProducts = totalProducts + cart[i].quantity;

    }


    document.getElementById("cart-count").textContent = totalProducts;

}


updateCartCount();




let cartButtons = document.querySelectorAll(".add-cart");




cartButtons.forEach(function(button) {

    button.addEventListener("click", function() {


        // Marrim emrin dhe cmimin e produktit

        let productName = button.getAttribute("data-name");

        let productPrice = Number(button.getAttribute("data-price"));


        

        let productExists = false;


        for (let i = 0; i < cart.length; i++) {

            if (cart[i].name === productName) {

                cart[i].quantity++;

                productExists = true;

            }

        }


        

        if (productExists === false) {

            cart.push({

                name: productName,

                price: productPrice,

                quantity: 1

            });

        }


        

        localStorage.setItem("cart", JSON.stringify(cart));


       

        updateCartCount();


        alert("Produkti u shtua ne shporte!");

    });

});
 
let cart = JSON.parse(localStorage.getItem("cart")) || [];



function updateCartCount() {

    let totalProducts = 0;

    for (let i = 0; i < cart.length; i++) {

        totalProducts = totalProducts + cart[i].quantity;

    }


    let cartCount = document.getElementById("cart-count");

    if (cartCount != null) {

        cartCount.textContent = totalProducts;

    }

}



let cartButtons = document.querySelectorAll(".add-cart");



cartButtons.forEach(function(button) {

    button.addEventListener("click", function() {


        let productName = button.getAttribute("data-name");

        let productPrice = Number(button.getAttribute("data-price"));


        let productExists = false;



        for (let i = 0; i < cart.length; i++) {

            if (cart[i].name === productName) {

                cart[i].quantity++;

                productExists = true;

            }

        }


        

        if (productExists === false) {

            cart.push({

                name: productName,

                price: productPrice,

                quantity: 1

            });

        }



        localStorage.setItem("cart", JSON.stringify(cart));



        updateCartCount();


        alert("Produkti u shtua ne shporte!");

    });

});


// Shfaqim numrin e produkteve

updateCartCount();