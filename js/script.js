
function welcomeMessage() {
    alert("Welcome to Aurelle Online Store!");
}

const aurelleProducts = {
    smartwatch: {
        name: "Smart Watch",
        price: 30,
        image: "../images/smartwatch.jpg",
        description: "Everyday use."
    },
    headphones: {
        name: "Headphones",
        price: 25,
        image: "../images/headphones.jpg",
        description: "Comfortable headphones."
    },
    keyboard: {
        name: "Keyboard",
        price: 30,
        image: "../images/keyboard.jpg",
        description: "Mechanical keyboard."
    },
    mouse: {
        name: "Mouse",
        price: 15,
        image: "../images/mouse.jpg",
        description: "Wireless mouse."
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

        for (const id in cart) {
            if (!aurelleProducts[id] || !Number.isInteger(cart[id]) || cart[id] < 1) {
                delete cart[id];
            }
        }

        return cart;
    } catch {
        return {};
    }
}

function saveCart(cart) {
    localStorage.setItem("aurelleCart", JSON.stringify(cart));
}

function addToCart(id) {
    if (!aurelleProducts[id]) return;

    const cart = getCart();
    cart[id] = (cart[id] || 0) + 1;

    saveCart(cart);
    renderAurelleCart();
}

function changeCartQuantity(id, amount) {
    const cart = getCart();

    if (!cart[id]) return;

    cart[id] += amount;

    if (cart[id] <= 0) {
        delete cart[id];
    }

    saveCart(cart);
    renderAurelleCart();
}

function removeFromCart(id) {
    const cart = getCart();

    delete cart[id];

    saveCart(cart);
    renderAurelleCart();
}

function renderAurelleCart() {
    const cart = getCart();

    const cartItems = document.getElementById("cartItems");
    const previewItems = document.getElementById("cartPreviewItems");

    const itemCount = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);

    const total = Object.keys(cart).reduce((sum, id) => {
        return sum + aurelleProducts[id].price * cart[id];
    }, 0);

    const cartCount = document.getElementById("cartCount");
    const cartCountNav = document.getElementById("cartCountNav");
    const cartTotal = document.getElementById("cartTotal");
    const previewTotal = document.getElementById("cartPreviewTotal");

    if (cartCount) cartCount.textContent = itemCount;
    if (cartCountNav) cartCountNav.textContent = itemCount;

    if (cartTotal) cartTotal.textContent = "€" + total.toFixed(2);
    if (previewTotal) previewTotal.textContent = "€" + total.toFixed(2);

    function createCartItem(id, compact) {
        const product = aurelleProducts[id];
        const quantity = cart[id];

        const item = document.createElement("article");
        item.className = compact ? "cart-preview-item" : "cart-item";

        const image = document.createElement("img");
        image.src = product.image;
        image.alt = product.name;

        const info = document.createElement("div");
        info.className = compact ? "cart-preview-info" : "cart-item-info";

        const name = document.createElement("h3");
        name.textContent = product.name;

        const price = document.createElement("strong");
        price.textContent = "€" + (product.price * quantity).toFixed(2);

        const quantityText = document.createElement("span");
        quantityText.textContent = "Quantity: " + quantity;

        info.append(name, price, quantityText);

        const controls = document.createElement("div");
        controls.className = "cart-controls";

        const decrease = document.createElement("button");
        decrease.type = "button";
        decrease.textContent = "−";
        decrease.setAttribute("aria-label", "Decrease quantity");
        decrease.addEventListener("click", () => changeCartQuantity(id, -1));

        const quantityDisplay = document.createElement("span");
        quantityDisplay.textContent = quantity;

        const increase = document.createElement("button");
        increase.type = "button";
        increase.textContent = "+";
        increase.setAttribute("aria-label", "Increase quantity");
        increase.addEventListener("click", () => changeCartQuantity(id, 1));

        const remove = document.createElement("button");
        remove.type = "button";
        remove.className = "remove-cart-item";
        remove.textContent = "Remove";
        remove.addEventListener("click", () => removeFromCart(id));

        controls.append(decrease, quantityDisplay, increase, remove);
        item.append(image, info, controls);

        return item;
    }

    if (cartItems) {
        cartItems.innerHTML = "";

        if (itemCount === 0) {
            cartItems.innerHTML = '<p class="empty-cart">Your shopping cart is currently empty.</p>';
        } else {
            Object.keys(cart).forEach(id => {
                cartItems.appendChild(createCartItem(id, false));
            });
        }
    }

    if (previewItems) {
        previewItems.innerHTML = "";

        if (itemCount === 0) {
            previewItems.innerHTML = '<p class="empty-cart">Your cart is empty.</p>';
        } else {
            Object.keys(cart).forEach(id => {
                previewItems.appendChild(createCartItem(id, true));
            });
        }
    }
}

function showProduct(id) {
    const product = aurelleProducts[id];
    const modal = document.getElementById("productModal");

    if (!product || !modal) return;

    document.getElementById("modalImage").src = product.image;
    document.getElementById("modalImage").alt = product.name;
    document.getElementById("modalTitle").textContent = product.name;
    document.getElementById("modalDescription").textContent = product.description;
    document.getElementById("modalPrice").textContent = "€" + product.price.toFixed(2);

    document.getElementById("modalAddButton").onclick = function() {
        addToCart(id);
        closeProduct();
    };

    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
}

function closeProduct() {
    const modal = document.getElementById("productModal");

    if (!modal) return;

    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
}

let currentDiscountCode = "";

function checkoutCart() {
    const cart = getCart();

    if (Object.keys(cart).length === 0) {
        alert("Your shopping cart is empty.");
        return;
    }

    let total = 0;

    Object.keys(cart).forEach(id => {
        total += aurelleProducts[id].price * cart[id];
    });

    const discount = total * 0.10;
    const finalTotal = total - discount;

    currentDiscountCode = "AURELLE" + Math.floor(1000 + Math.random() * 9000);

    const modal = document.getElementById("checkoutDiscountModal");

    if (!modal) {
        alert("The discount popup could not be found.");
        return;
    }

    document.getElementById("discountCouponCode").textContent = currentDiscountCode;
    document.getElementById("discountSubtotal").textContent = "€" + total.toFixed(2);
    document.getElementById("discountSavings").textContent = "-€" + discount.toFixed(2);
    document.getElementById("discountFinalTotal").textContent = "€" + finalTotal.toFixed(2);

    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
}

function closeDiscountPopup() {
    const modal = document.getElementById("checkoutDiscountModal");

    if (!modal) return;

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

    Object.keys(cart).forEach(id => {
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

    const demoUser = users.find(user => user.email === demoEmail);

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

        if (users.some(user => user.email === email)) {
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

        const user = users.find(account => {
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

document.querySelectorAll(".toggle-password").forEach(button => {
    button.addEventListener("click", function() {
        const inputId = button.getAttribute("data-target");
        const passwordInput = document.getElementById(inputId);

        if (!passwordInput) return;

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
    if (slides.length === 0) return;

    currentSlide = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
        const active = i === currentSlide;

        slide.classList.toggle("active", active);
        slide.setAttribute("aria-hidden", String(!active));
    });

    dots.forEach((dot, i) => {
        const active = i === currentSlide;

        dot.classList.toggle("active", active);

        if (active) {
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
    nextButton.addEventListener("click", () => {
        showSlide(currentSlide + 1);
    });
}

if (previousButton) {
    previousButton.addEventListener("click", () => {
        showSlide(currentSlide - 1);
    });
}

dots.forEach((dot, index) => {
    dot.addEventListener("click", () => showSlide(index));
});

const currentPage = window.location.pathname.split("/").pop() || "index.html";

document.querySelectorAll("nav a").forEach(link => {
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

    if (!cart || !reopenButton) return;

    const isClosed = cart.classList.toggle("cart-hidden");

    reopenButton.classList.toggle("visible", isClosed);
}
