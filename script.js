let currentSlide = 0;

let slides = [
    {
        image: "images/hero1.jpg",
        title: "Discover Your Signature Scent",
        description: "Explore a wide range of original perfumes for every personality."
    },
    {
        image: "images/hero2.jpg",
        title: "Find Your Perfect Fragrance",
        description: "Discover beautiful perfumes for every special moment."
    },
    {
        image: "images/hero3.jpg",
        title: "Luxury in Every Drop",
        description: "Experience elegance with our exclusive perfume collection."
    }
];

function showSlide() {

    document.getElementById("hero-photo").src =
        slides[currentSlide].image;

    document.getElementById("hero-title").textContent =
        slides[currentSlide].title;

    document.getElementById("hero-description").textContent =
        slides[currentSlide].description;
}


document.getElementById("next").addEventListener("click", function() {

    currentSlide++;

    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }

    showSlide();

});


document.getElementById("previous").addEventListener("click", function() {

    currentSlide--;

    if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }

    showSlide();

});