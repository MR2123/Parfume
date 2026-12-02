
var year = new Date().getFullYear();

document.getElementById("year").innerHTML = year;

/*shop */


document.addEventListener("DOMContentLoaded", function () {


    const filterForm = document.getElementById("filter-form");

    const priceRange = document.getElementById("price-range");

    const priceValue = document.getElementById("price-value");

    const products = document.querySelectorAll(".shop-product");

    const cartCount = document.getElementById("cart-count");


    document.getElementById("year").textContent = new Date().getFullYear();


    // PRICE RANGE

    priceRange.addEventListener("input", function () {

        priceValue.textContent = "€" + priceRange.value;

    });



    filterForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const selectedCategories = document.querySelectorAll(
            'input[name="category"]:checked'
        );

        const selectedBrands = document.querySelectorAll(
            'input[name="brand"]:checked'
        );

        let categories = [];
        let brands = [];

        selectedCategories.forEach(function (item) {
            categories.push(item.value);
        });

        selectedBrands.forEach(function (item) {
            brands.push(item.value);
        });

        const maximumPrice = Number(priceRange.value);


        products.forEach(function (product) {

            const category = product.dataset.category;

            const brand = product.dataset.brand;

            const price = Number(product.dataset.price);

            let showProduct = true;


        

            if (
                categories.length > 0 &&
                !categories.includes(category)
            ) {
                showProduct = false;
            }


    

            if (
                brands.length > 0 &&
                !brands.includes(brand)
            ) {
                showProduct = false;
            }


        

            if (price > maximumPrice) {
                showProduct = false;
            }


            if (showProduct) {
                product.classList.remove("hidden");
            } else {
                product.classList.add("hidden");
            }

        });

    });



    let cartNumber = Number(localStorage.getItem("cartCount")) || 0;

    cartCount.textContent = cartNumber;


    const cartButtons = document.querySelectorAll(".add-to-cart");

    cartButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            cartNumber++;

            localStorage.setItem("cartCount", cartNumber);

            cartCount.textContent = cartNumber;

            button.textContent = "Added!";

            setTimeout(function () {

                button.textContent = "Add to Cart";

            }, 1000);

        });

    });

});
