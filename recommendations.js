function createRecommendationsSection() {
  const section = document.createElement("section");
  section.id = "recommendations";
  section.className = "recommendations";
  
  section.innerHTML = `
    <div class="container">
      <h2 class="section-title">Recommendations</h2>
      <p class="section-sub">A showcase of my practical work, technical expertise through real-world projects built with HTML, CSS, JavaScript, and BootStrap.</p>
      <div class="recommendations-carousel">
        <div class="recommendations-grid"></div>
        <div class="carousel-dots"></div>
      </div>
    </div>
  `;

  const grid = section.querySelector(".recommendations-grid");
  const dotsContainer = section.querySelector(".carousel-dots");

  // Render cards - keep your original data structure
  recommendations.forEach((rec) => {
    const card = document.createElement("div");
    card.className = "recommendation-card";
    
    card.innerHTML = `
      <div class="stars">★★★★★</div>
      <h3>${rec.title || 'Good Work'}</h3>
      <p class="rec-text">${rec.text}</p>
      <div class="rec-person">
        <img src="${rec.image}" alt="${rec.name}" loading="lazy">
        <div>
          <h4>${rec.name}</h4>
          <span>${rec.role}</span>
        </div>
      </div>
    `;
    
    grid.appendChild(card);
  });

  // Wait for layout to render
  setTimeout(() => {
    const totalPages = Math.ceil(grid.scrollWidth / grid.offsetWidth);
    
    // Create dots
    for (let i = 0; i < totalPages; i++) {
      const dot = document.createElement("span");
      dot.className = "carousel-dot" + (i === 0 ? " active" : "");
      dotsContainer.appendChild(dot);

      dot.addEventListener("click", () => {
        grid.scrollTo({
          left: i * grid.offsetWidth,
          behavior: "smooth",
        });
      });
    }

    // Update active dot on scroll
    grid.addEventListener("scroll", () => {
      const pageIndex = Math.round(grid.scrollLeft / grid.offsetWidth);
      dotsContainer.querySelectorAll(".carousel-dot").forEach((dot, i) => {
        dot.classList.toggle("active", i === pageIndex);
      });
    });

  }, 100);

  return section;
}

// Export function
window.createRecommendationsSection = createRecommendationsSection;