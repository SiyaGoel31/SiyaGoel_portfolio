// js/sections/projects.js
function createProjectsSection() {
  const section = document.createElement("section");
  section.id = "projects";
  section.className = "projects container";

  section.innerHTML = `
    <h2 class="section-title">Projects</h2>
    <p class="section-sub">Practical applications of my skills demonstrated through innovative projects, collaboration, and effective implementation of modern technologies.</p>
    <div class="projects-grid"></div>
  `;

  const grid = section.querySelector(".projects-grid");

  projects.forEach(proj => {
    const card = document.createElement("a");
    card.className = "project-card";
    card.href = proj.github;
    card.target = "_blank"; // open GitHub in new tab

    card.innerHTML = `
      <div class="project-image">
        <img src="${proj.image}" alt="${proj.title}">
      </div>
      <div class="project-content">
        <h3 class="project-title">${proj.title}</h3>
        <p class="project-desc">${proj.description}</p>
        <div class="project-tags">
          ${proj.tags.map(tag => `<span class="tag">${tag}</span>`).join("")}
        </div>
      </div>
    `;

    grid.appendChild(card);
  });

  return section;
}
