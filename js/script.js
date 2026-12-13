
function welcomeMessage() {
    alert("Welcome to Aurelle Online Store!");
}

function buyProduct(productName) {
    alert("Thank you for choosing " + productName + "!");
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
