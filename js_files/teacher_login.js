function teacherLogin() {
    const username = document.querySelector('input[placeholder="Teacher Username"]').value;
    const password = document.querySelector('input[placeholder="Password"]').value;

    const storedTeacher = localStorage.getItem("teacher");

    if (!storedTeacher) {
        alert("No teacher account found. Please sign up first.");
        return;
    }

    const teacher = JSON.parse(storedTeacher);

    if (username === teacher.username && password === teacher.password) {
        alert("Teacher login successful");
        window.location.href = "homepage.html";
    } else {
        alert("Invalid username or password");
    }
}
