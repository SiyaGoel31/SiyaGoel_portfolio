// js/sections/navbar.js
function createNavbar() {
  const navbar = document.createElement("header");
  navbar.innerHTML = `
    <nav class="navbar">
      <div class="logo">
        <img src="assets/icons/logo.png" alt="Logo">
      </div>
      <ul class="nav-links">
        <li><a href="#hero" class="active">Home</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#education">Education</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#recommendations">Recommendations</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  `;
  return navbar;
}

// Add smooth scrolling functionality
function initNavbar() {
  const navLinks = document.querySelectorAll('.nav-links a');
  
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      
      // Remove active class from all links
      navLinks.forEach(l => l.classList.remove('active'));
      
      // Add active class to clicked link
      this.classList.add('active');
      
      // Get target section
      const targetId = this.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      
      if (targetSection) {
        targetSection.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

// Export functions
window.createNavbar = createNavbar;
window.initNavbar = initNavbar;

