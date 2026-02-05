// Project Data as per the Brief requirements
const myProjects = [
    {
        name: "Student Portal",
        description: "Full-stack portal with course management and secure MySQL login.",
        tech: "Node.js • MySQL • Express",
        link: "#"
    },
    {
        name: "Personal Portfolio",
        description: "Aesthetic Dark Mode portfolio with responsive bento-box layouts.",
        tech: "HTML5 • CSS3 • JS",
        link: "#"
    },
    {
        name: "API Dashboard",
        description: "Real-time data visualization using open-source weather APIs.",
        tech: "Fetch API • JavaScript",
        link: "#"
    }
];

const container = document.getElementById('projects-container');

// Mapping projects to the UI
myProjects.forEach(proj => {
    container.innerHTML += `
        <div class="project-card">
            <span style="font-size: 10px; color: var(--accent); font-weight: 800; letter-spacing: 1px;">${proj.tech}</span>
            <h3 style="margin: 10px 0;">${proj.name}</h3>
            <p style="color: var(--text-dim); font-size: 14px; margin-bottom: 20px;">${proj.description}</p>
            <a href="${proj.link}" style="color: white; text-decoration: none; font-weight: 800; font-size: 12px;">EXPLORE PROJECT →</a>
        </div>
    `;
});

// Form Validation logic
document.getElementById('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert("Message Received! Chethan will get back to you soon.");
});