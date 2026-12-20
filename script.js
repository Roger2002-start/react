

// DARK AND LIGHT MODE

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
        themeBtn.textContent = "🌙";
    } else {
        themeBtn.textContent = "☀️";
    }

});


// MOBILE MENU

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    menuBtn.textContent =
        navLinks.classList.contains("active") ? "✕" : "☰";

});


// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");
        menuBtn.textContent = "☰";

    });

});


// CONTACT FORM

const contactForm = document.getElementById("contactForm");

const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const name = document.getElementById("name").value;

    formMessage.textContent =
        `Thank you ${name}! Your message has been received in this demo.`;

    contactForm.reset();

});





















let projects = [
    "Portfolio Website",
    "Student Management System",
    "Weather Application"
];

let messages = [
    { name: "John", text: "I need a website.", read: false },
    { name: "Sarah", text: "Nice portfolio!", read: false },
    { name: "David", text: "Let's work together.", read: true }
];

let blogs = [
    "Introduction to HTML",
    "Learning JavaScript",
    "Why Learn CSS?"
];

function showPage(page) {
    document.querySelectorAll(".page").forEach(section => {
        section.classList.add("hidden");
    });

    document.getElementById(page).classList.remove("hidden");

    document.getElementById("pageTitle").textContent =
        page.charAt(0).toUpperCase() + page.slice(1);

    document.querySelectorAll(".sidebar button").forEach(button => {
        button.classList.remove("active");
    });

    const activeButton = [...document.querySelectorAll(".sidebar button")]
        .find(button => button.getAttribute("onclick") === `showPage('${page}')`);

    if (activeButton) activeButton.classList.add("active");

    renderProjects();
    renderMessages();
    renderBlogs();
}

function toggleSidebar() {
    document.getElementById("sidebar").classList.toggle("open");
}

function toggleDark() {
    document.body.classList.toggle("dark");
}

function addProject() {
    const name = prompt("Enter project name:");

    if (name && name.trim()) {
        projects.push(name.trim());
        renderProjects();
    }
}

function deleteProject(index) {
    projects.splice(index, 1);
    renderProjects();
}

function renderProjects() {
    document.getElementById("projectCount").textContent = projects.length;

    document.getElementById("projectList").innerHTML =
        projects.map((project, index) => `
            <div class="project-item">
                <strong>${escapeHTML(project)}</strong>
                <button onclick="deleteProject(${index})">Delete</button>
            </div>
        `).join("");

    document.getElementById("recentProjects").innerHTML =
        projects.slice(0, 3).map(project => `
            <div class="project-item">
                ${escapeHTML(project)}
            </div>
        `).join("");
}

function renderMessages() {
    document.getElementById("messageCount").textContent = messages.length;

    document.getElementById("messageList").innerHTML =
        messages.map((message, index) => `
            <div class="message-item">
                <div>
                    <strong>${escapeHTML(message.name)}</strong>
                    <p>${escapeHTML(message.text)}</p>
                </div>
                <button onclick="markRead(${index})">
                    ${message.read ? "Read" : "Mark Read"}
                </button>
            </div>
        `).join("");
}

function markRead(index) {
    messages[index].read = true;
    renderMessages();
}

function addBlog() {
    const title = prompt("Enter blog title:");

    if (title && title.trim()) {
        blogs.push(title.trim());
        renderBlogs();
    }
}

function deleteBlog(index) {
    blogs.splice(index, 1);
    renderBlogs();
}

function renderBlogs() {
    document.getElementById("blogCount").textContent = blogs.length;

    document.getElementById("blogList").innerHTML =
        blogs.map((blog, index) => `
            <div class="blog-item">
                <strong>${escapeHTML(blog)}</strong>
                <button onclick="deleteBlog(${index})">Delete</button>
            </div>
        `).join("");
}

function saveProfile() {
    const name = document.getElementById("profileName").value;
    const email = document.getElementById("profileEmail").value;

    if (!name.trim() || !email.trim()) {
        alert("Please fill in your name and email.");
        return;
    }

    alert("Profile information saved for this session!");
}

function logout() {
    alert("Connect authentication before enabling logout.");
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

renderProjects();
renderMessages();
renderBlogs();
