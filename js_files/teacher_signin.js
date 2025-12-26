function teacherSignUp() {
    const username = document.querySelector('input[placeholder="Teacher Username"]').value;
    const email = document.querySelector('input[placeholder="Teacher Email"]').value;
    const password = document.querySelector('input[placeholder="Password"]').value;
    const confirmPassword = document.querySelector('input[placeholder="Confirm Password"]').value;

    if (username === "" || email === "" || password === "" || confirmPassword === "") {
        alert("Please fill all fields");
        return;
    }

    if (password !== confirmPassword) {
        alert("Passwords do not match");
        return;
    }

    const teacher = {
        username: username,
        email: email,
        password: password
    };

    localStorage.setItem("teacher", JSON.stringify(teacher));
    alert("Teacher account created successfully");

    window.location.href = "teacher_login.html";
}
