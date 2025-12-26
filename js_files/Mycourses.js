const courses = [
    {
        title: "Web Development",
        teacher: "Dr. V Deepak",
        image: "../images/img-8.jpg" ,
    },
    {
        title: "Java Programming",
        teacher: "Prof. A Kumar",
        image: "../images/img-5.jpg"
    },
    {
        title: "English Language",
        teacher: "Ms. R Sharma",
        image: "../images/img-4.jpg"
    },
    {
        title: "Mathematics",
        teacher: "Dr. M Rao",
        image: "../images/img-6.jpg"
    },
    {
        title: "Design Thinking & Innovation",
        teacher: "Mr. S Patel",
        image: "../images/img-3.jpg"
    }
];

const container = document.getElementById("courseContainer");
const popup = document.getElementById("uploadPopup");
const popupTitle = document.getElementById("popupTitle");

// Show all courses
courses.forEach(course => {
    const div = document.createElement("div");
    div.className = "course";

    div.innerHTML = `
        <img src="${course.image}" alt="Course Image">
        <h2>${course.title}</h2>
        <p><b>Teacher:</b> ${course.teacher}</p>
        <button onclick="openPopup('${course.title}')">Submit Work</button>
    `;

    container.appendChild(div);
});

// Open popup
function openPopup(courseName) {
    popup.style.display = "flex";
    popupTitle.textContent = `Submit Work for ${courseName}`;
}

// Close popup
function closePopup() {
    popup.style.display = "none";
}
