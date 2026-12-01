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




let applyFilterButton = document.getElementById("apply-filter");




let products = document.querySelectorAll(".shop-product");




let priceRange = document.getElementById("price-range");

let priceValue = document.getElementById("price-value");



priceRange.addEventListener("input", function() {

    priceValue.textContent = priceRange.value;

});




applyFilterButton.addEventListener("click", function() {


    
    let selectedCategories = [];

    let categoryCheckboxes = document.querySelectorAll(
        'input[name="category"]:checked'
    );


    for (let i = 0; i < categoryCheckboxes.length; i++) {

        selectedCategories.push(categoryCheckboxes[i].value);

    }


    

    let selectedBrands = [];

    let brandCheckboxes = document.querySelectorAll(
        'input[name="brand"]:checked'
    );


    for (let i = 0; i < brandCheckboxes.length; i++) {

        selectedBrands.push(brandCheckboxes[i].value);

    }


    

    let maximumPrice = Number(priceRange.value);


    

    for (let i = 0; i < products.length; i++) {


        let productCategory = products[i].getAttribute("data-category");

        let productBrand = products[i].getAttribute("data-brand");

        let productPrice = Number(
            products[i].getAttribute("data-price")
        );


        

        let categoryMatches = false;


        if (selectedCategories.length === 0) {

            categoryMatches = true;

        } else {

            for (let j = 0; j < selectedCategories.length; j++) {

                if (productCategory === selectedCategories[j]) {

                    categoryMatches = true;

                }

            }

        }


        

        let brandMatches = false;


        if (selectedBrands.length === 0) {

            brandMatches = true;

        } else {

            for (let j = 0; j < selectedBrands.length; j++) {

                if (productBrand === selectedBrands[j]) {

                    brandMatches = true;

                }

            }

        }


        

        let priceMatches = false;


        if (productPrice <= maximumPrice) {

            priceMatches = true;

        }


        

        if (
            categoryMatches === true &&
            brandMatches === true &&
            priceMatches === true
        ) {

            products[i].style.display = "block";

        } else {

            products[i].style.display = "none";

        }

    }

});
