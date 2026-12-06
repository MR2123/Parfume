

/*shop */


document.addEventListener("DOMContentLoaded", function () {

    let filterForm = document.getElementById("filter-form");
    let priceRange = document.getElementById("price-range");
    let priceValue = document.getElementById("price-value");
    let products = document.querySelectorAll(".shop-product");
    let cartCount = document.getElementById("cart-count");

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    function updateCartCount() {

        let totalQuantity = 0;

        for (let i = 0; i < cart.length; i++) {
            totalQuantity += cart[i].quantity;
        }

        if (cartCount) {
            cartCount.textContent = totalQuantity;
        }
    }

    updateCartCount();

    let year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    
if (filterForm && priceRange) {

    let noResults = document.createElement("p");
    noResults.textContent = "No products found.";
    noResults.style.textAlign = "center";
    noResults.style.fontSize = "18px";
    noResults.style.color = "#41482D";
    noResults.style.margin = "30px";
    noResults.style.display = "none";

    let productGrid = document.querySelector(".product-grid");
    productGrid.appendChild(noResults);

    function filterProducts() {

        let categories = [];
        let brands = [];

        document.querySelectorAll('input[name="category"]:checked')
            .forEach(function (item) {
                categories.push(item.value);
            });

        document.querySelectorAll('input[name="brand"]:checked')
            .forEach(function (item) {
                brands.push(item.value);
            });

        let maximumPrice = Number(priceRange.value);
        let visibleProducts = 0;

        products.forEach(function (product) {

            let showProduct = true;

            if (categories.length > 0 &&
                !categories.includes(product.dataset.category)) {
                showProduct = false;
            }

            if (brands.length > 0 &&
                !brands.includes(product.dataset.brand)) {
                showProduct = false;
            }

            if (Number(product.dataset.price) > maximumPrice) {
                showProduct = false;
            }

            if (showProduct) {
                product.style.display = "";
                visibleProducts++;
            } else {
                product.style.display = "none";
            }

        });

        noResults.style.display =
            visibleProducts === 0 ? "block" : "none";
        }
        let allProductsButton = document.getElementById("all-products");

    if (allProductsButton) {
        allProductsButton.addEventListener("click", function () {

            document.querySelectorAll('input[name="category"]')
                .forEach(function (item) {
                    item.checked = false;
                });

            document.querySelectorAll('input[name="brand"]')
                .forEach(function (item) {
                    item.checked = false;
                });

            priceRange.value = 150;

            if (priceValue) {
                priceValue.textContent = "€150";
            }

            filterProducts();
        });
    }
        

    if (priceValue) {
        priceRange.addEventListener("input", function () {
            priceValue.textContent = "€" + priceRange.value;
            filterProducts();
        });
    }

    filterForm.addEventListener("change", function () {
        filterProducts();
    });

    filterForm.addEventListener("submit", function (event) {
        event.preventDefault();
        filterProducts();
    });

    filterProducts();
}


    let cartButtons = document.querySelectorAll(".add-to-cart");

    cartButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            let product = button.closest(".shop-product");

            let name = product.querySelector("h3").innerText;
            let price = Number(product.querySelector("p").innerText.replace("€", ""));
            let image = product.querySelector("img").src;
            let link = product.querySelector("a").href;
            let productId = new URL(link).searchParams.get("product");

            let found = false;

            for (let i = 0; i < cart.length; i++) {

                if (cart[i].id === productId) {
                    cart[i].quantity++;
                    found = true;
                }
            }

            if (!found) {

                cart.push({
                    id: productId,
                    name: name,
                    price: price,
                    image: image,
                    quantity: 1
                });

            }

            localStorage.setItem("cart", JSON.stringify(cart));

            updateCartCount();

            button.textContent = "Added!";

            setTimeout(function () {
                button.textContent = "Add to Cart";
            }, 1000);

        });

    });

});



/*product details*/



function toggleHeart(button) {

    if (button.innerText == "♡") {
        button.innerText = "♥";
        button.style.color = "#684735";
    } else {
        button.innerText = "♡";
    }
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

let productNameElement = document.getElementById("product-name");

if (productNameElement) {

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

        productNameElement.innerText = "Product not found";
        document.getElementById("product-description").innerText =
            "Please return to the Shop page and select a product.";

        document.getElementById("product-image").style.display = "none";
        document.getElementById("product-price").innerText = "";

    }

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

    for (let i = 0; i < contents.length; i++) {
    contents[i].style.display = "none";
}
    buttons.forEach(function(tab) {
        tab.classList.remove("active");
    });

    document.getElementById(tabName).style.display = "block";

    button.classList.add("active");

}



function addProductToCart() {

    if (!selectedProduct) {
        alert("Product not found!");
        return;
    }

    let quantity = Number(document.getElementById("quantity").innerText);

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let price = Number(selectedProduct.price.replace("€", "").trim());

    let found = false;

    for (let i = 0; i < cart.length; i++) {

        if (cart[i].id === productId) {
            cart[i].quantity += quantity;
            found = true;
        }

    }

    if (found === false) {

        let newProduct = {
            id: productId,
            name: selectedProduct.name,
            price: price,
            image: selectedProduct.image,
            quantity: quantity
        };

        cart.push(newProduct);
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Product added to cart successfully!");

}


// Kodi i faqes Login

let password = document.getElementById("password");
let showPasswordButton = document.getElementById("showPassword");

if (password && showPasswordButton) {

    showPasswordButton.addEventListener("click", function() {

        if (password.type === "password") {
            password.type = "text";
        } else {
            password.type = "password";
        }

    });

}



let loginForm = document.getElementById("loginForm");

if (loginForm) {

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

}


//Kodi i your cart


let cart = JSON.parse(localStorage.getItem("cart")) || [];

function displayCart() {

    let cartItems = document.getElementById("cart-items");

    if (!cartItems) {
        return;
    }

    let emptyCart = document.getElementById("empty-cart");
    let cartSummary = document.getElementById("cart-summary");

    cartItems.innerHTML = "";

    let totalQuantity = 0;
    let subtotal = 0;

    for (let i = 0; i < cart.length; i++) {

        let item = cart[i];

        totalQuantity += item.quantity;
        subtotal += item.price * item.quantity;

        let product = document.createElement("div");
        product.className = "cart-item";

        let info = document.createElement("div");
        info.className = "product-info";

        let image = document.createElement("img");
        image.src = item.image;
        image.alt = item.name;

        let text = document.createElement("div");
        text.className = "product-text";

        let name = document.createElement("h3");
        name.innerText = item.name;

        let price = document.createElement("p");
        price.innerText = "€" + item.price.toFixed(2);

        text.appendChild(name);
        text.appendChild(price);

        info.appendChild(image);
        info.appendChild(text);

        let actions = document.createElement("div");
        actions.className = "item-actions";

        let quantityControl = document.createElement("div");
        quantityControl.className = "quantity-control";

        let minus = document.createElement("button");
        minus.innerText = "−";
        minus.className = "quantity-btn";
        minus.onclick = function() {
            changeCartQuantity(i, -1);
        };

        let quantity = document.createElement("span");
        quantity.className = "quantity";
        quantity.innerText = item.quantity;

        let plus = document.createElement("button");
        plus.innerText = "+";
        plus.className = "quantity-btn";
        plus.onclick = function() {
            changeCartQuantity(i, 1);
        };

        quantityControl.appendChild(minus);
        quantityControl.appendChild(quantity);
        quantityControl.appendChild(plus);

        let itemTotal = document.createElement("span");
        itemTotal.className = "item-total";
        itemTotal.innerText = "€" + (item.price * item.quantity).toFixed(2);

        let remove = document.createElement("button");
        remove.className = "remove-btn";
        remove.innerText = "🗑";
        remove.onclick = function() {
            removeItem(i);
        };

        actions.appendChild(quantityControl);
        actions.appendChild(itemTotal);
        actions.appendChild(remove);

        product.appendChild(info);
        product.appendChild(actions);

        cartItems.appendChild(product);
    }

    let cartCount = document.getElementById("cart-count");

    if (cartCount) {
        cartCount.innerText = totalQuantity;
    }

    if (cart.length === 0) {
        emptyCart.style.display = "block";
        cartSummary.style.display = "none";
    } else {
        emptyCart.style.display = "none";
        cartSummary.style.display = "block";
    }

    let delivery = cart.length > 0 ? 5 : 0;
    let total = subtotal + delivery;

    document.getElementById("subtotal").innerText = "€" + subtotal.toFixed(2);
    document.getElementById("delivery").innerText = "€" + delivery.toFixed(2);
    document.getElementById("total").innerText = "€" + total.toFixed(2);
}

function changeCartQuantity(index, number) {

    cart[index].quantity += number;

    if (cart[index].quantity < 1) {
        cart[index].quantity = 1;
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();
}

function removeItem(index) {

    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();
}

function checkout() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
    } else {
        alert("Your order is ready for checkout!");
    }
}

displayCart();


function showPassword(id) {
    let password = document.getElementById(id);

    if (password.type == "password") {
        password.type = "text";
    } else {
        password.type = "password";
    }
}



/* kodi i slider*/


/* PERFUME COLLECTION SLIDER */

document.addEventListener("DOMContentLoaded", function () {

    let slides = document.querySelectorAll(".perfume-slide");
    let dots = document.querySelectorAll(".perfume-dot");

    let nextButton = document.querySelector(".perfume-next");
    let prevButton = document.querySelector(".perfume-prev");

    if (slides.length > 0) {

        let currentSlide = 0;

        function showSlide(index) {

            for (let i = 0; i < slides.length; i++) {
                slides[i].classList.remove("active");
                dots[i].classList.remove("active");
            }

            currentSlide = index;

            slides[currentSlide].classList.add("active");
            dots[currentSlide].classList.add("active");
        }

        nextButton.addEventListener("click", function () {
            currentSlide++;

            if (currentSlide >= slides.length) {
                currentSlide = 0;
            }

            showSlide(currentSlide);
        });

        prevButton.addEventListener("click", function () {
            currentSlide--;

            if (currentSlide < 0) {
                currentSlide = slides.length - 1;
            }

            showSlide(currentSlide);
        });

        for (let i = 0; i < dots.length; i++) {
            dots[i].addEventListener("click", function () {
                showSlide(i);
            });
        }

        setInterval(function () {
            currentSlide++;

            if (currentSlide >= slides.length) {
                currentSlide = 0;
            }

            showSlide(currentSlide);

        }, 5000);
    }

});
