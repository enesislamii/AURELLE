function welcomeMessage() {
    alert("Welcome to Aurelle Online Store!");
}

const aurelleProducts = {
    "smartwatch": {
        name: "Smart Watch",
        price: 30,
        image: "../images/smartwatch.jpg",
        description: "A modern smartwatch for everyday use."
    },
    "headphones": {
        name: "Headphones",
        price: 25,
        image: "../images/headphones.jpg",
        description: "Comfortable headphones for music and everyday use."
    },
    "keyboard": {
        name: "Keyboard",
        price: 30,
        image: "../images/keyboard.jpg",
        description: "A mechanical keyboard for your desk setup."
    },
    "mouse": {
        name: "Mouse",
        price: 15,
        image: "../images/mouse.jpg",
        description: "A wireless mouse for work and everyday use."
    },
    "full-setup": {
        name: "Complete Aurelle Setup",
        price: 85,
        image: "../images/fullset.jpeg",
        description: "An exclusive bundle containing a desktop computer, premium monitor, wireless mouse and mechanical keyboard."
    }
};

function getCart() {
    try {
        const cart = JSON.parse(localStorage.getItem("aurelleCart")) || {};

        Object.keys(cart).forEach(function(id) {
            if (
                !aurelleProducts[id] ||
                !Number.isInteger(cart[id]) ||
                cart[id] < 1
            ) {
                delete cart[id];
            }
        });

        return cart;
    } catch {
        return {};
    }
}

function saveCart(cart) {
    localStorage.setItem("aurelleCart", JSON.stringify(cart));
}

function addToCart(productId) {
    if (!aurelleProducts[productId]) {
        return;
    }

    const cart = getCart();
    cart[productId] = (cart[productId] || 0) + 1;

    saveCart(cart);
    renderAurelleCart();
}

function changeCartQuantity(productId, amount) {
    const cart = getCart();

    if (!cart[productId]) {
        return;
    }

    cart[productId] += amount;

    if (cart[productId] <= 0) {
        delete cart[productId];
    }

    saveCart(cart);
    renderAurelleCart();
}

function removeFromCart(productId) {
    const cart = getCart();

    delete cart[productId];

    saveCart(cart);
    renderAurelleCart();
}

function renderAurelleCart() {
    const cartItems = document.getElementById("cartItems");
    const cartPreviewItems = document.getElementById("cartPreviewItems");
    const cartCount = document.getElementById("cartCount");
    const cartCountNav = document.getElementById("cartCountNav");
    const cartTotal = document.getElementById("cartTotal");
    const cartPreviewTotal = document.getElementById("cartPreviewTotal");

    const cart = getCart();

    let total = 0;
    let itemCount = 0;

    Object.keys(cart).forEach(function(id) {
        total += aurelleProducts[id].price * cart[id];
        itemCount += cart[id];
    });

    if (cartCount) {
        cartCount.textContent = itemCount;
    }

    if (cartCountNav) {
        cartCountNav.textContent = itemCount;
    }

    if (cartTotal) {
        cartTotal.textContent = "€" + total.toFixed(2);
    }

    if (cartPreviewTotal) {
        cartPreviewTotal.textContent = "€" + total.toFixed(2);
    }

    function createCartItem(id, compact) {
        const product = aurelleProducts[id];
        const quantity = cart[id];

        const item = document.createElement("article");
        item.className = compact ? "cart-preview-item" : "cart-item";

        const image = document.createElement("img");
        image.src = product.image;
        image.alt = product.name;

        const information = document.createElement("div");
        information.className = compact ? "cart-preview-info" : "cart-item-info";

        const name = document.createElement("h3");
        name.textContent = product.name;

        const subtotal = document.createElement("strong");
        subtotal.textContent = "€" + (product.price * quantity).toFixed(2);

        const quantityText = document.createElement("span");
        quantityText.textContent = "Quantity: " + quantity;

        information.append(name, subtotal, quantityText);

        const controls = document.createElement("div");
        controls.className = "cart-controls";

        const decrease = document.createElement("button");
        decrease.type = "button";
        decrease.textContent = "−";
        decrease.setAttribute("aria-label", "Decrease quantity");
        decrease.addEventListener("click", function() {
            changeCartQuantity(id, -1);
        });

        const quantityDisplay = document.createElement("span");
        quantityDisplay.textContent = quantity;

        const increase = document.createElement("button");
        increase.type = "button";
        increase.textContent = "+";
        increase.setAttribute("aria-label", "Increase quantity");
        increase.addEventListener("click", function() {
            changeCartQuantity(id, 1);
        });

        const remove = document.createElement("button");
        remove.type = "button";
        remove.className = "remove-cart-item";
        remove.textContent = "Remove";
        remove.addEventListener("click", function() {
            removeFromCart(id);
        });

        controls.append(decrease, quantityDisplay, increase, remove);
        item.append(image, information, controls);

        return item;
    }

    if (cartItems) {
        cartItems.innerHTML = "";

        if (itemCount === 0) {
            cartItems.innerHTML = '<p class="empty-cart">Your shopping cart is currently empty.</p>';
        } else {
            Object.keys(cart).forEach(function(id) {
                cartItems.appendChild(createCartItem(id, false));
            });
        }
    }

    if (cartPreviewItems) {
        cartPreviewItems.innerHTML = "";

        if (itemCount === 0) {
            cartPreviewItems.innerHTML = '<p class="empty-cart">Your cart is empty.</p>';
        } else {
            Object.keys(cart).forEach(function(id) {
                cartPreviewItems.appendChild(createCartItem(id, true));
            });
        }
    }
}

function showProduct(productId) {
    const product = aurelleProducts[productId];
    const modal = document.getElementById("productModal");

    if (!product || !modal) {
        return;
    }

    document.getElementById("modalImage").src = product.image;
    document.getElementById("modalImage").alt = product.name;
    document.getElementById("modalTitle").textContent = product.name;
    document.getElementById("modalDescription").textContent = product.description;
    document.getElementById("modalPrice").textContent = "€" + product.price.toFixed(2);

    const addButton = document.getElementById("modalAddButton");

    addButton.onclick = function() {
        addToCart(productId);
        closeProduct();
    };

    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
}

function closeProduct() {
    const modal = document.getElementById("productModal");

    if (modal) {
        modal.classList.remove("show");
        modal.setAttribute("aria-hidden", "true");
    }
}

let currentDiscountCode = "";

function checkoutCart() {
    const cart = getCart();

    if (Object.keys(cart).length === 0) {
        alert("Your shopping cart is empty.");
        return;
    }

    let total = 0;

    Object.keys(cart).forEach(function(id) {
        total += aurelleProducts[id].price * cart[id];
    });

    const discount = total * 0.10;
    const finalTotal = total - discount;

    currentDiscountCode = "AURELLE" + Math.floor(1000 + Math.random() * 9000);

    const couponElement = document.getElementById("discountCouponCode");
    const subtotalElement = document.getElementById("discountSubtotal");
    const savingsElement = document.getElementById("discountSavings");
    const finalTotalElement = document.getElementById("discountFinalTotal");
    const modal = document.getElementById("checkoutDiscountModal");

    if (!modal) {
        alert("The discount popup could not be found.");
        return;
    }

    couponElement.textContent = currentDiscountCode;
    subtotalElement.textContent = "€" + total.toFixed(2);
    savingsElement.textContent = "-€" + discount.toFixed(2);
    finalTotalElement.textContent = "€" + finalTotal.toFixed(2);

    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
}

function closeDiscountPopup() {
    const modal = document.getElementById("checkoutDiscountModal");

    if (!modal) {
        return;
    }

    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
}

function applyCheckoutDiscount() {
    finishDemoCheckout(true);
}

function continueWithoutDiscount() {
    finishDemoCheckout(false);
}

function finishDemoCheckout(discountApplied) {
    const cart = getCart();

    if (Object.keys(cart).length === 0) {
        closeDiscountPopup();
        alert("Your shopping cart is empty.");
        return;
    }

    let subtotal = 0;

    Object.keys(cart).forEach(function(id) {
        subtotal += aurelleProducts[id].price * cart[id];
    });

    const discount = discountApplied ? subtotal * 0.10 : 0;
    const total = subtotal - discount;

    const order = {
        items: cart,
        subtotal: subtotal,
        discount: discount,
        discountCode: discountApplied ? currentDiscountCode : null,
        total: total,
        date: new Date().toISOString()
    };

    localStorage.setItem("aurelleLastDemoOrder", JSON.stringify(order));

    closeDiscountPopup();

    saveCart({});
    renderAurelleCart();

    if (discountApplied) {
        alert(
            "Your 10% discount has been applied!\n\n" +
            "Original total: €" + subtotal.toFixed(2) +
            "\nDiscount: -€" + discount.toFixed(2) +
            "\nFinal total: €" + total.toFixed(2) +
            "\n\nThank you for shopping with Aurelle!"
        );
    } else {
        alert(
            "Thank you for shopping with Aurelle!\n\n" +
            "Your total is €" + total.toFixed(2) +
            "\n\nNo discount was applied. This is a demo order."
        );
    }
}

const demoEmail = "ee2@gmail.com";
const demoPassword = "Projekti12";

function getUsers() {
    try {
        return JSON.parse(localStorage.getItem("aurelleUsers")) || [];
    } catch {
        return [];
    }
}

function saveUsers(users) {
    localStorage.setItem("aurelleUsers", JSON.stringify(users));
}

function ensureDemoAccount() {
    const users = getUsers();

    const demoUser = users.find(function(user) {
        return user.email === demoEmail;
    });

    if (demoUser) {
        demoUser.name = "Demo Customer";
        demoUser.password = demoPassword;
    } else {
        users.push({
            name: "Demo Customer",
            email: demoEmail,
            password: demoPassword
        });
    }

    saveUsers(users);
}

ensureDemoAccount();

function isStrongPassword(password) {
    return password.length >= 8 &&
        /[a-z]/.test(password) &&
        /[A-Z]/.test(password) &&
        /[0-9!@#$%^&*]/.test(password);
}

const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("registerName").value.trim();
        const email = document.getElementById("registerEmail").value.trim().toLowerCase();
        const password = document.getElementById("registerPassword").value;

        if (!name || !email || !password) {
            alert("Please fill in all the required fields.");
            return;
        }

        if (!isStrongPassword(password)) {
            alert("Your password must contain at least 8 characters, one uppercase letter, one lowercase letter, and one number or special character.");
            return;
        }

        const users = getUsers();

        const existingUser = users.find(function(user) {
            return user.email === email;
        });

        if (existingUser) {
            alert("An account with this email already exists.");
            return;
        }

        users.push({
            name: name,
            email: email,
            password: password
        });

        saveUsers(users);

        alert("Welcome to Aurelle, " + name + "! Your account has been created.");

        registerForm.reset();

        window.location.href = "login.html";
    });
}

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim().toLowerCase();
        const password = document.getElementById("loginPassword").value;

        const users = getUsers();

        const user = users.find(function(account) {
            return account.email === email && account.password === password;
        });

        if (!user) {
            alert("Incorrect email or password. Please try again.");
            return;
        }

        localStorage.setItem("aurelleLoggedInUser", JSON.stringify({
            name: user.name,
            email: user.email
        }));

        alert("Welcome back, " + user.name + "!");

        loginForm.reset();

        if (user.email === demoEmail) {
            window.location.href = "orders.html";
        } else {
            window.location.href = "index.html";
        }
    });
}

const passwordButtons = document.querySelectorAll(".toggle-password");

passwordButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const inputId = button.getAttribute("data-target");
        const passwordInput = document.getElementById(inputId);

        if (!passwordInput) {
            return;
        }

        const isHidden = passwordInput.type === "password";

        passwordInput.type = isHidden ? "text" : "password";
        button.textContent = isHidden ? "Hide" : "Show";
        button.setAttribute("aria-pressed", String(isHidden));
    });
});

const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
const nextButton = document.querySelector(".slider-button.next");
const previousButton = document.querySelector(".slider-button.previous");

let currentSlide = 0;

function showSlide(index) {
    if (slides.length === 0) {
        return;
    }

    currentSlide = (index + slides.length) % slides.length;

    slides.forEach(function(slide, i) {
        const isActive = i === currentSlide;

        slide.classList.toggle("active", isActive);
        slide.setAttribute("aria-hidden", String(!isActive));
    });

    dots.forEach(function(dot, i) {
        const isActive = i === currentSlide;

        dot.classList.toggle("active", isActive);

        if (isActive) {
            dot.setAttribute("aria-current", "true");
        } else {
            dot.removeAttribute("aria-current");
        }
    });
}

if (slides.length > 0) {
    showSlide(0);
}

if (nextButton) {
    nextButton.addEventListener("click", function() {
        showSlide(currentSlide + 1);
    });
}

if (previousButton) {
    previousButton.addEventListener("click", function() {
        showSlide(currentSlide - 1);
    });
}

dots.forEach(function(dot, index) {
    dot.addEventListener("click", function() {
        showSlide(index);
    });
});

const currentPage = window.location.pathname.split("/").pop() || "index.html";

document.querySelectorAll("nav a").forEach(function(link) {
    if (link.getAttribute("href") === currentPage) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
    }
});

if (currentPage === "orders.html") {
    let loggedInUser = null;

    try {
        loggedInUser = JSON.parse(localStorage.getItem("aurelleLoggedInUser"));
    } catch {
        loggedInUser = null;
    }

    if (!loggedInUser || loggedInUser.email !== demoEmail) {
        window.location.href = "login.html";
    }
}

const logoutButton = document.getElementById("logoutButton");

if (logoutButton) {
    logoutButton.addEventListener("click", function() {
        localStorage.removeItem("aurelleLoggedInUser");
        window.location.href = "login.html";
    });
}

renderAurelleCart();

const productModal = document.getElementById("productModal");

if (productModal) {
    productModal.addEventListener("click", function(event) {
        if (event.target === productModal) {
            closeProduct();
        }
    });
}

const discountModal = document.getElementById("checkoutDiscountModal");

if (discountModal) {
    discountModal.addEventListener("click", function(event) {
        if (event.target === discountModal) {
            closeDiscountPopup();
        }
    });
}

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeProduct();
        closeDiscountPopup();
    }
});

function toggleCartSidebar() {
    const cart = document.querySelector(".cart-sidebar");
    const reopenButton = document.querySelector(".cart-reopen");

    if (!cart || !reopenButton) {
        return;
    }

    const isClosed = cart.classList.toggle("cart-hidden");

    reopenButton.classList.toggle("visible", isClosed);
}
