const loginForm = document.getElementById('signUpForm');
const submitButton = document.getElementById('submitButton');

submitButton.addEventListener('click', function (event) {
    
    event.preventDefault();

    if (loginForm.checkValidity()) {
        
        console.log("Form is valid. Simulating successful login and redirect...");

        submitButton.textContent = "Logging in...";
        submitButton.disabled = true;

        setTimeout(function() {
            window.location.href = "index3.html";
        }, 500);

    } else {
        loginForm.reportValidity();
        console.log("Form is invalid. Displaying required field errors.");
    }
});