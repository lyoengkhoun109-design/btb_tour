const loginForm = document.getElementById("loginForm");
const username = document.getElementById("E_Uname");
const password = document.getElementById("input_pass");

if (loginForm && username && password) {
    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const enteredUsername = username.value.trim();
        const enteredPassword = password.value.trim();

        if (enteredUsername === "" || enteredPassword === "") {
            alert("Please enter username and password");
            return;
        }

        window.location.href = "/";
    });
}
