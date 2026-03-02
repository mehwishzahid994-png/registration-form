document.getElementById("registrationForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let isValid = true;

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    let gender = document.getElementById("gender").value;
    let phone = document.getElementById("phone").value.trim();

    document.querySelectorAll(".error").forEach(el => el.innerText = "");

    if (name === "") {
        document.getElementById("nameError").innerText = "Name is required";
        isValid = false;
    }

    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (email === "") {
        document.getElementById("emailError").innerText = "Email is required";
        isValid = false;
    } else if (!email.match(emailPattern)) {
        document.getElementById("emailError").innerText = "Enter valid email";
        isValid = false;
    }

    if (password === "") {
        document.getElementById("passwordError").innerText = "Password is required";
        isValid = false;
    } else if (password.length < 6) {
        document.getElementById("passwordError").innerText = "Password must be at least 6 characters";
        isValid = false;
    }

    if (gender === "") {
        document.getElementById("genderError").innerText = "Please select gender";
        isValid = false;
    }

    let phonePattern = /^[0-9]{10}$/;
    if (phone === "") {
        document.getElementById("phoneError").innerText = "Phone number is required";
        isValid = false;
    } else if (!phone.match(phonePattern)) {
        document.getElementById("phoneError").innerText = "Enter valid 10-digit phone number";
        isValid = false;
    }

    if (isValid) {
        alert("Registration Successful!");
        document.getElementById("registrationForm").reset();
    }
});