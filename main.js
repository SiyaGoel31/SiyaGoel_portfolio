// js/main.js
document.addEventListener("DOMContentLoaded", () => {
  const content = document.getElementById("content");
  const navbarContainer = document.getElementById("navbar-container");
  const footerContainer = document.getElementById("footer-container");

  // Add navbar
  navbarContainer.appendChild(createNavbar());

  // Add sections in order
  content.appendChild(createHeroSection());
  
  content.appendChild(createProjectsSection()); 
  content.appendChild(createRecommendationsSection());
  content.appendChild(createContactSection());
  
  // Add footer
  footerContainer.appendChild(createFooter());
  
  // Initialize navbar functionality
  initNavbar();
});
