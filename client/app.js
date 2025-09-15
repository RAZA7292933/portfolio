document.addEventListener("DOMContentLoaded", async () => {
  const container = document.getElementById("projects");
  const res = await fetch("http://localhost:5000/api/projects");
  const projects = await res.json();

  projects.forEach(p => {
    container.innerHTML += `
      <div class="project-card">
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
        <a href="${p.link}" target="_blank">View</a>
      </div>
    `;
  });
});
