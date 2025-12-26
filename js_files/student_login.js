function loginStudent() {
    const enteredUser = document.getElementById("login-username").value;
    const enteredPass = document.getElementById("login-password").value;

    const storedUser = localStorage.getItem("studentUsername");
    const storedPass = localStorage.getItem("studentPassword");

    let loginMsg =
        enteredUser === "" || enteredPass === ""
        ? "Please enter username and password!"
        : enteredUser === storedUser && enteredPass === storedPass
        ? "Login successful!"
        : "Invalid username or password!";

    alert(loginMsg);

    if (loginMsg === "Login successful!") {
        window.location.href = "homepage.html";
    }
}
