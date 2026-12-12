
document.addEventListener("DOMContentLoaded", function () {

    // Mobile navigation
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", function () {
            navMenu.classList.toggle("show");
        });

        navMenu.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navMenu.classList.remove("show");
            });
        });
    }

    // Agricultural product search
    const searchInput = document.getElementById("productSearch");
    const searchButton = document.getElementById("searchButton");
    const productCards = document.querySelectorAll(".product-card");
    const noResults = document.getElementById("noResults");

    function searchProducts() {
        if (!searchInput) return;

        const searchValue = searchInput.value.toLowerCase().trim();
        let visibleProducts = 0;

        productCards.forEach(function (product) {
            const productName = product.dataset.name.toLowerCase();
            const productTitle = product.textContent.toLowerCase();

            if (
                productName.includes(searchValue) ||
                productTitle.includes(searchValue)
            ) {
                product.style.display = "";
                visibleProducts++;
            } else {
                product.style.display = "none";
            }
        });

        if (noResults) {
            noResults.hidden = visibleProducts !== 0;
        }
    }

    if (searchInput) {
        searchInput.addEventListener("input", searchProducts);
    }

    if (searchButton) {
        searchButton.addEventListener("click", searchProducts);
    }

    // Contact form validation
    const contactForm = document.getElementById("contactForm");
    const formMessage = document.getElementById("formMessage");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            if (!contactForm.checkValidity()) {
                contactForm.reportValidity();
                return;
            }

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();

            if (!name || !email) {
                formMessage.textContent = "Please complete all required fields.";
                formMessage.style.color = "red";
                return;
            }

            formMessage.textContent =
                "Thank you, " + name +
                "! Your message has been received in this demonstration.";

            formMessage.style.color = "#218838";

            contactForm.reset();
        });
    }

});
