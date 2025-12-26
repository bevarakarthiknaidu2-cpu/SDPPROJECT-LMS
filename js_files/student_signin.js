function signupStudent() {
    const username = document.getElementById("signup-username").value;
    const email = document.getElementById("signup-email").value;
    const password = document.getElementById("signup-password").value;
    const confirm = document.getElementById("signup-confirm").value;

    let message =
        username === "" || email === "" || password === "" || confirm === ""
        ? "Please fill all fields!"
        : password !== confirm
        ? "Passwords do not match!"
        : "Signup successful!";

    if (message !== "Signup successful!") {
        alert(message);
        return;
    }

    localStorage.setItem("studentUsername", username);
    localStorage.setItem("studentPassword", password);

    alert(message);
    window.location.href = "student_login.html";
}
