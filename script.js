function checkPassword() {
    let password = document.getElementById("password").value;
    let strengthBar = document.getElementById("strength");
    let message = document.getElementById("message");

    let strength = 0;

    // Conditions
    if (password.length >= 6) strength++;
    if (password.match(/[A-Z]/)) strength++;
    if (password.match(/[0-9]/)) strength++;
    if (password.match(/[@$!%*?&]/)) strength++;

    // Strength logic
    if (strength === 0) {
        strengthBar.style.width = "0%";
        message.innerHTML = "";
    }
    else if (strength === 1) {
        strengthBar.style.width = "25%";
        strengthBar.style.background = "red";
        message.innerHTML = "Weak Password";
    }
    else if (strength === 2) {
        strengthBar.style.width = "50%";
        strengthBar.style.background = "orange";
        message.innerHTML = "Medium Password";
    }
    else if (strength === 3) {
        strengthBar.style.width = "75%";
        strengthBar.style.background = "blue";
        message.innerHTML = "Strong Password";
    }
    else if (strength === 4) {
        strengthBar.style.width = "100%";
        strengthBar.style.background = "green";
        message.innerHTML = "Very Strong Password";
    }
}