// WELCOME MESSAGE

function welcomeMessage() {
    alert("Welcome to Aurelle Online Store!");
}

//BUY PRODUCT FUNCTION

function buyProduct(productName) {
    alert("Thank you for choosing " + productName + "!");
}

//REGISTER FUNCTION

let registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function(event) {
        event.preventDefault();
        let name = document.getElementById("name").value;
        let email = document.getElementById("registerEmail").value;
        let password = document.getElementById("registerPassword").value;

        if (name == "" || email == "" || password == "") {
            alert("Please fill in all the required fields.");
        } else {
            alert("User " + name + " has registered with email " + email + "!");
            registerForm.reset();
            window.location.href = "index.html";
        }
    });
}

//LOGIN FUNCTION

let loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();
        let email = document.getElementById("loginEmail").value;
        let password = document.getElementById("loginPassword").value;

        if (email == "" || password == "") {
            alert("Please fill in all the required fields.");
        } else {
            alert("User " + email + " has logged in!");
            loginForm.reset();
            window.location.href = "index.html";
        }

    });
}

