// STEP 1: Select the container where products will appear
let productBox = document.querySelector(".cards-row");

// STEP 2: Call the function automatically when page loads
loadProductsAjax();

function loadProductsAjax() {
    // show loading message
    productBox.innerHTML = "<h3 style='color:green;'>Loading products...</h3>";

    // STEP 3: Create the Ajax request object
    let product = new XMLHttpRequest();

    // STEP 4: Open a GET connection to the FakeStore API
    product.open("GET", "https://fakestoreapi.com/products");

    // STEP 5: When the response comes back
    product.onload = function () {
        if (product.status === 200) {
            // STEP 6: Convert JSON → JavaScript object
            let products = JSON.parse(product.responseText);

            // STEP 7: Prepare an empty container to store dynamic HTML
            let output = " ";

            // We only need first 20 products
            let first20 = products;

            // STEP 8: Loop through products
            for (let i = 0; i < first20.length; i++) {
                let product = first20[i];

                output += `<a href='product.html?id=${product.id}'>
                <div class="cards">
                    <img src="${product.image}" alt="${product.title}">

                    <div class="card">
                        <div class="name1price">
                            <h4>${product.title}...</h4>
                            <p class="price">₦ ${product.price}</p>
                        </div>
                    </div>

                    <div class="rating">
                        <div class="rate">
                            <p>⭐ ${product.rating.rate}</p>
                        </div>
                        <div class="count">
                            <p>${product.rating.count}</p>
                        </div>
                    </div>

                    <button>Add To Cart</button>
                </div></a>
                `;
            }

            // STEP 9: Show everything in the grid
            productBox.innerHTML = output;

        } else {
            // STEP 10: If error
            productBox.innerHTML = "<h3 style='color:red;'>Error loading products!</h3>";
        }
    };

    // STEP 11: If there is network problem
    product.onerror = function () {
        productBox.innerHTML = "<h3 style='color:red;'>Network error, try again later!</h3>";
    };

    // STEP 12: Send the request
    product.send();
}


// image swipe
const swiper = new Swiper('.swiper', {
    // Optional parameters
    direction: 'horizontal',
    loop: true,
    autoplay: {
        delay: 5000, // Wait for 5 seconds
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
    },
    speed: 1000,

    // If we need pagination
    pagination: {
        el: '.swiper-pagination',
    },

    // Navigation arrows
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },

    // And if we need scrollbar
    scrollbar: {
        el: '.swiper-scrollbar',
    },
});



const menuIcon = document.getElementById("menuIcon");
const mobileMenu = document.getElementById("mobileMenu");

menuIcon.addEventListener("click", () => {
    mobileMenu.classList.toggle("show");
});
window.addEventListener("click", (e) => {
    if (!mobileMenu.contains(e.target) && !menuIcon.contains(e.target)) {
        mobileMenu.classList.remove("show");
    }
});

