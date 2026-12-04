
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


/*product details*/


let quantity = 1;

function changeQuantity(number) {

    quantity = quantity + number;

    if (quantity < 1) {
        quantity = 1;
    }

    document.getElementById("quantity").innerText = quantity;
}

function toggleHeart(button) {

    if (button.innerText == "♡") {
        button.innerText = "♥";
        button.style.color = "#684735";
    } else {
        button.innerText = "♡";
    }
}

function showTab(tabName, button) {

    let contents = document.querySelectorAll(".tab-content");
    let tabs = document.querySelectorAll(".tab");

    contents.forEach(function(content) {
        content.style.display = "none";
    });

    tabs.forEach(function(tab) {
        tab.classList.remove("active");
    });

    document.getElementById(tabName).style.display = "block";

    button.classList.add("active");
}

function addToCart() {
    alert(quantity + " Dior Sauvage added to cart!");
}


function changeQuantity(number) {
    let quantity = document.getElementById("quantity");

    let currentQuantity = Number(quantity.innerText);

    currentQuantity = currentQuantity + number;

    if (currentQuantity < 1) {
        currentQuantity = 1;
    }

    quantity.innerText = currentQuantity;
}

function showTab(tabName, button) {
    let contents = document.querySelectorAll(".tab-content");
    let buttons = document.querySelectorAll(".tab");

    contents.forEach(function(content) {
        content.style.display = "none";
    });

    buttons.forEach(function(btn) {
        btn.classList.remove("active");
    });

    document.getElementById(tabName).style.display = "block";

    button.classList.add("active");
}


let products = {

    "chanel": {
        name: "Chanel No.5",
        price: "€129.00",
        brand: "Chanel",
        category: "Women's Perfume",
        image: "https://www.chanel.com/images/w_0.51%2Ch_0.51%2Cc_crop/q_auto%3Agood%2Cf_auto%2Cfl_lossy%2Cdpr_1.1/w_1920/n-5-eau-de-parfum-spray-3-4fl-oz--packshot-default-125530-9564912943134.jpg",
        description: "Chanel No.5 is an elegant and timeless fragrance with a refined floral scent."
    },

    "dior": {
        name: "Dior Sauvage",
        price: "€119.00",
        brand: "Dior",
        category: "Men's Perfume",
        image: "https://images.openai.com/static-rsc-4/uCethtotfdEuKeicg9LM9pB8Pwus08KgIXDD_YzHjzmMvQd-fiAmzf8bVqb-jfopTGqv1xHiWpRF22dkRLHrco324bM7m4k66O0XHVW6kVZlk5gwYZdRUo3kWwA6lcwjSgbNOzW_-Jo57hfkN1A5uE6jq9zJxZhV8idOUVg_8YNDYg0bQPv_6qFf3XJSraLy?purpose=fullsize",
        description: "Dior Sauvage is a fresh and powerful fragrance with woody and aromatic notes."
    },

    "lancome": {
        name: "Lancôme Idôle",
        price: "€99.00",
        brand: "Lancôme",
        category: "Women's Perfume",
        image: "https://image-optimizer-reg.production.sephora-asia.net/images/product_images/1_Product_3614272629387-Lancome-Idole-Eau-De-Parfum-75ml_d6ddb609ffc3687023c36c1abec243cd12f2a4ce_1585733592.png",
        description: "Lancôme Idôle is a modern floral fragrance with a fresh and elegant character."
    },

    "versace": {
        name: "Versace Eros",
        price: "€109.00",
        brand: "Versace",
        category: "Men's Perfume",
        image: "https://cdn.tirabeauty.com/v2/billowing-snowflake-434234/tira-p/wrkr/products/pictures/item/free/original/957312/K8pC2-dPpZ-957312_1.jpg",
        description: "Versace Eros is a bold fragrance with fresh and warm aromatic notes."
    },

    "ysl-libre": {
        name: "YSL Libre",
        price: "€109.00",
        brand: "YSL",
        category: "Women's Perfume",
        image: "https://images.openai.com/static-rsc-4/rHZaBISt7B0BT1OJDtW7D3elGY3mdsCtJIU8spznrs_BGN3oH2YBXOGEwyzNnJRflmZdabeD1YM_EzBUU6mrU9OSaAhS5hFK6u4URYHoWAmsh7iGZp9qjS0xoNNUOJ6dtWu0xQwIR6-U-rYeaZy96f8OgUnRyzOaidlQgj7nLWrkhbVpC6jmgzM2ir_nHu8u?purpose=fullsize",
        description: "YSL Libre is a sophisticated fragrance with floral and aromatic notes."
    },

    "jadore": {
        name: "Dior J'adore",
        price: "€125.00",
        brand: "Dior",
        category: "Women's Perfume",
        image: "https://images.openai.com/static-rsc-4/OGoj1yeuPWl9QALgoyWROo08Ciiu0PtXMxxbGiV-U__l3Q0KAfAxm6T9Q1V9mFG3bkObAw6b65bizaqKjzoqQdjolcpKXD1tQBVDQNw5sG-OhiFDqmfhOho2DF6LTdIxUyLLN6OjOfowFicF1gOVlfZ7_7i8ZKUbLIyweJrUBbaUisKMtqkS2m9pdkzuOkpI?purpose=fullsize",
        description: "Dior J'adore is a beautiful floral fragrance with an elegant character."
    },

    "bleu-chanel": {
        name: "Bleu de Chanel",
        price: "€139.00",
        brand: "Chanel",
        category: "Men's Perfume",
        image: "https://images.openai.com/static-rsc-4/DLk6yMNn_7QI3u5doT5qn5RcmY67ErziGjbKBHxHiE561jXVLsMIJr8n5D5BXDJC5y1S-NCDCEljl94LZJgjMVF_BgdICwXxZyED2RruZAfcFROlaBQINWEfejg-8oWVsnh94VqhM8Jjuy0IxzI6BQLpfUD3ssARkd-9k7iTkzcKuHvWaQIwnWhW6K_Soges?purpose=fullsize",
        description: "Bleu de Chanel is a refined men's fragrance with woody and aromatic notes."
    },

    "la-vie-est-belle": {
        name: "La Vie Est Belle",
        price: "€115.00",
        brand: "Lancôme",
        category: "Women's Perfume",
        image: "https://images.openai.com/static-rsc-4/dxvFEXHsnsCXt-HFMo4iHdk4CT3JFjW-HqFU79XO3l9JNXigkosurjVuk4w_JMz4QTqilBN9JWcPyX9sVpm5BPlMRqmjG2H2c64UlJesY62oJNMmCwHHXecqfwjO_NXZFR2A1FBrunCQNJjSMqOKIXSEe1Nm-spd9N7NYsqwSWZvc6F_qFfA9x_ji01dpE8B?purpose=fullsize",
        description: "La Vie Est Belle is a sweet and elegant fragrance with a floral character."
    },

    "coco-mademoiselle": {
        name: "Chanel Coco Mademoiselle",
        price: "€135.00",
        brand: "Chanel",
        category: "Women's Perfume",
        image: "https://images.openai.com/static-rsc-4/nJqrWfxZqelpFOpqzwOTUO-F7yeHzlIkqQkAfwrqdZAuetDGPdLfdPBPX9FSfyHAhGQTnNhoG87-KUBVEEIut6BW0yBBih0G_OGtd2kb24rduN2EuOgxN--T-yZ72CZJhtSl5UJVc7TXaT90sBLMt8JvNgqleleopX9wKaF9RHmNMJrY_gL2a16-dywQB_Vl?purpose=fullsize",
        description: "Coco Mademoiselle is a sophisticated and elegant floral fragrance."
    },

    "chance": {
        name: "Chanel Chance",
        price: "€125.00",
        brand: "Chanel",
        category: "Women's Perfume",
        image: "https://images.openai.com/static-rsc-4/Dsg4O_N9mOmCuEpyefhzoS81Ay4wxh7gzIHMCE2VglUGMyGouz8dsH1IU3YclsvD4CToyZ9uNrjKVvr1EzivA-KRWWW1K9--TKum2BWhgQchYD-LlmMQ3WmV0mHMVat0k-4DaQPfP62tv46Ua0uEFbxa6YiHSysFw9Rl9nLLUP6JQ9N_CynuhfPded0ouFIa?purpose=fullsize",
        description: "Chanel Chance is a fresh and playful fragrance with elegant notes."
    },

    "miss-dior": {
        name: "Dior Miss Dior",
        price: "€129.00",
        brand: "Dior",
        category: "Women's Perfume",
        image: "https://images.openai.com/static-rsc-4/EN9xs7HY2oBcFwe3hU7oWbycDfdffo5vE9CjJR_9k8VMprPSh1fRqSjc7owZpjAI4IRl54yNLsccdbuVV-6XjJoF3Ox4HH6YQsZG9ectx9wqGeR4i7roXbRKG5p_JqOuA6A0i080y9WVZm5uNMehA59quxd4HbwqwZ37Sx-3-wysJYUFQlzcr3stbYRiMQw8?purpose=fullsize",
        description: "Miss Dior is a romantic floral fragrance with a soft and elegant scent."
    },

    "dior-homme": {
        name: "Dior Homme",
        price: "€115.00",
        brand: "Dior",
        category: "Men's Perfume",
        image: "https://images.openai.com/static-rsc-4/jkHkjGHnwDvpjPewSlZe88HcestqBlGdNeIK5yLcnGavoPwyxESa8MszVyY-Qjt92KIUgflG_kMkoNXglGv0uJ9g_keODvtDndLyriJDvCoEwv72lr1Soj8-0KQG8rK2CQuTq9nnjdJt4irQIDh086_vt68-gahzqaPFE6OW9LV35fo2h0BIjOud6qQqBWir?purpose=fullsize",
        description: "Dior Homme is a modern men's fragrance with warm and woody notes."
    },

    "black-opium": {
        name: "YSL Black Opium",
        price: "€119.00",
        brand: "YSL",
        category: "Women's Perfume",
        image: "https://images.openai.com/static-rsc-4/C2pi630-GexmYzbpHzhGZEsfisiOv2a15DUQVuZBfP47mtf56MSfYado6fJ1PxPfoyyYabDrTSj2kDMClZqhqWpMjnoyPmVsRHui85FLKo8UUpq0vTFkZdo2mMHm3D0wA8G4K6yxpvN-uiwRQo8kDIxXBvSqtPcH4BOz4y693ZtIOqD394I6tXRwEsW2Dfuo?purpose=fullsize",
        description: "YSL Black Opium is a warm and captivating fragrance with sweet notes."
    },

    "ysl-y": {
        name: "YSL Y Eau de Parfum",
        price: "€125.00",
        brand: "YSL",
        category: "Men's Perfume",
        image: "https://images.openai.com/static-rsc-4/aEQklq4BRztNorx5RtcSaB4ATz1QWww7Wyg3wiAuwblR5Q70qwQy2DKToAlr8JXZ2pS8-obpieoGSoO_m_uNHTwxpFrVjzdRzfaZ-fqOLfouW0bmfhzYM9UEcl2I_xu6ku5jPMoPGG-qCD2_reUe-VX1qHvEosqwB8mFgYNJ7iBzQV0tzV0PMjoBNGvexUhs?purpose=fullsize",
        description: "YSL Y is a fresh and modern fragrance with aromatic notes."
    },

    "tresor": {
        name: "Lancôme Trésor",
        price: "€99.00",
        brand: "Lancôme",
        category: "Women's Perfume",
        image: "https://images.openai.com/static-rsc-4/nLuWQcVmIwTF0w9WuMCiBMp3QaHFH2Qn98zmu9C-T_uvsFmHf4MQC2aPLVINcAj6e3FOFh0qoJSyKPtkNb0MW7Pr1V5PODC31RpSxRr0iGf58R78DOqQ1eVV9vxK7YBRuI_7aFyxXJTgkFiXARxXdrAqlrjYCLfiecd3vPqmGHV5lINJwf2nm0P5y-2MQQQX?purpose=fullsize",
        description: "Lancôme Trésor is a warm and elegant fragrance with floral notes."
    }

};



let params = new URLSearchParams(window.location.search);

let productId = params.get("product");

let selectedProduct = products[productId];


// Shfaq të dhënat e produktit

if (selectedProduct) {

    document.getElementById("product-image").src = selectedProduct.image;

    document.getElementById("product-image").alt = selectedProduct.name;

    document.getElementById("product-name").innerText = selectedProduct.name;

    document.getElementById("product-price").innerText = selectedProduct.price;

    document.getElementById("product-description").innerText = selectedProduct.description;

    document.getElementById("description-text").innerText = selectedProduct.description;

    document.getElementById("details-text").innerHTML =
        "Brand: " + selectedProduct.brand +
        "<br>Product: " + selectedProduct.name +
        "<br>Category: " + selectedProduct.category +
        "<br>Price: " + selectedProduct.price;

    document.getElementById("reviews-text").innerText =
        "★★★★★ - Customer reviews for " + selectedProduct.name;

} else {

    document.getElementById("product-name").innerText = "Product not found";

    document.getElementById("product-description").innerText =
        "Please return to the Shop page and select a product.";

    document.getElementById("product-image").style.display = "none";

    document.getElementById("product-price").innerText = "";

}


// Quantity

function changeQuantity(number) {

    let quantity = document.getElementById("quantity");

    let currentQuantity = Number(quantity.innerText);

    currentQuantity = currentQuantity + number;

    if (currentQuantity < 1) {
        currentQuantity = 1;
    }

    quantity.innerText = currentQuantity;

}


// Tabs

function showTab(tabName, button) {

    let contents = document.querySelectorAll(".tab-content");

    let buttons = document.querySelectorAll(".tab");

    for (let i = 0; i < contents.length; i++) {
    contents[i].style.display = "none";
}
    buttons.forEach(function(tab) {
        tab.classList.remove("active");
    });

    document.getElementById(tabName).style.display = "block";

    button.classList.add("active");

}


// Favorite

function toggleFavorite(button) {

    if (button.innerText == "♡") {
        button.innerText = "♥";
    } else {
        button.innerText = "♡";
    }

}


// Add to Cart

function addProductToCart() {

    let quantity = document.getElementById("quantity").innerText;

    alert(quantity + " " + selectedProduct.name + " added to cart!");

}


// Kodi i faqes login

let password = document.getElementById("password");
let showPassword = document.getElementById("showPassword");

showPassword.addEventListener("click", function() {

    if (password.type === "password") {
        password.type = "text";
    } else {
        password.type = "password";
    }

});


// Login Form

let loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let email = document.getElementById("email").value;
    let passwordValue = password.value;

    let message = document.getElementById("message");

    if (email === "" || passwordValue === "") {

        message.innerHTML = "Please complete all fields.";

    } else {

        message.innerHTML = "Login form submitted successfully!";

    }

});

//Kodi i your cart

// Get cart elements
const cartItems = document.getElementById("cart-items");
const subtotalText = document.getElementById("subtotal");
const deliveryText = document.getElementById("delivery");
const totalText = document.getElementById("total");
const cartCount = document.getElementById("cart-count");

const cartSummary = document.getElementById("cart-summary");
const emptyCart = document.getElementById("empty-cart");

const deliveryPrice = 5;

// Calculate the prices
function updateCart() {

    const products = document.querySelectorAll(".cart-item");

    let subtotal = 0;
    let numberOfProducts = 0;

    products.forEach(function(product) {

        const price = Number(product.getAttribute("data-price"));

        const quantity = Number(
            product.querySelector(".quantity").textContent
        );

        subtotal = subtotal + (price * quantity);

        numberOfProducts = numberOfProducts + quantity;

    });

    const delivery = products.length > 0 ? deliveryPrice : 0;

    const total = subtotal + delivery;

    subtotalText.textContent = "€" + subtotal.toFixed(2);

    deliveryText.textContent = "€" + delivery.toFixed(2);

    totalText.textContent = "€" + total.toFixed(2);

    cartCount.textContent = numberOfProducts;

    // Check if the cart is empty
    if (products.length === 0) {

        cartSummary.style.display = "none";

        emptyCart.style.display = "block";

        cartCount.style.display = "none";

    } else {

        cartSummary.style.display = "block";

        emptyCart.style.display = "none";

        cartCount.style.display = "flex";

    }
}

// Change quantity and remove products
cartItems.addEventListener("click", function(event) {

    const clickedButton = event.target.closest("button");

    if (clickedButton === null) {
        return;
    }

    const cartItem = clickedButton.closest(".cart-item");

    // Increase quantity
    if (clickedButton.classList.contains("plus")) {

        const quantityElement = cartItem.querySelector(".quantity");

        let quantity = Number(quantityElement.textContent);

        quantity = quantity + 1;

        quantityElement.textContent = quantity;

    }

    // Decrease quantity
    if (clickedButton.classList.contains("minus")) {

        const quantityElement = cartItem.querySelector(".quantity");

        let quantity = Number(quantityElement.textContent);

        if (quantity > 1) {

            quantity = quantity - 1;

            quantityElement.textContent = quantity;

        }

    }

    // Remove product
    if (clickedButton.classList.contains("remove-btn")) {

        cartItem.remove();

    }

    updateCart();

});

// Checkout button
document.getElementById("checkout-btn").addEventListener("click", function() {

    const products = document.querySelectorAll(".cart-item");

    if (products.length === 0) {

        alert("Your cart is empty.");

    } else {

        window.location.href = "checkout.html";

    }

});

// Update cart when page opens
updateCart();

