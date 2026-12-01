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


// Marrim butonin Apply Filter

let applyFilterButton = document.getElementById("apply-filter");


// Marrim produktet

let products = document.querySelectorAll(".shop-product");


// Marrim shiritin e cmimit

let priceRange = document.getElementById("price-range");

let priceValue = document.getElementById("price-value");


// Shfaqim cmimin kur levizim shiritin

priceRange.addEventListener("input", function() {

    priceValue.textContent = priceRange.value;

});


// Funksioni per filtrimin e produkteve

applyFilterButton.addEventListener("click", function() {


    // Marrim kategorite e zgjedhura

    let selectedCategories = [];

    let categoryCheckboxes = document.querySelectorAll(
        'input[name="category"]:checked'
    );


    for (let i = 0; i < categoryCheckboxes.length; i++) {

        selectedCategories.push(categoryCheckboxes[i].value);

    }


    // Marrim brendet e zgjedhura

    let selectedBrands = [];

    let brandCheckboxes = document.querySelectorAll(
        'input[name="brand"]:checked'
    );


    for (let i = 0; i < brandCheckboxes.length; i++) {

        selectedBrands.push(brandCheckboxes[i].value);

    }


    // Marrim cmimin maksimal

    let maximumPrice = Number(priceRange.value);


    // Kontrollojme secilin produkt

    for (let i = 0; i < products.length; i++) {


        let productCategory = products[i].getAttribute("data-category");

        let productBrand = products[i].getAttribute("data-brand");

        let productPrice = Number(
            products[i].getAttribute("data-price")
        );


        // Kontrollojme kategorine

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


        // Kontrollojme brendin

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


        // Kontrollojme cmimin

        let priceMatches = false;


        if (productPrice <= maximumPrice) {

            priceMatches = true;

        }


        // Shfaqim ose fshehim produktin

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
