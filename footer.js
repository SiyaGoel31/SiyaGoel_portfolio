// js/sections/footer.js

// Configuration object for easy customization
const footerConfig = {
  socialLinks: {
    linkedin: "https://www.linkedin.com/in/siyagoel31/",
    instagram: "#", // Add your Instagram URL here
    facebook: "#"   // Add your Facebook URL here
  },
  ratings: [
    { logo: "assets/icons/Rectangle97.png", rating: "4.5/5", platform: "App Store" },
    { logo: "assets/icons/Rectangle99.png", rating: "9/10", platform: "Product Hunt" },
    { logo: "assets/icons/Rectangle100.png", rating: "4.5/5", platform: "Google Play" }
  ],
  partnerLogos: [
    { src: "assets/icons/Frame.png", alt: "Partner Company 1" },
    { src: "assets/icons/Frame1.png", alt: "Partner Company 2" },
    { src: "assets/icons/Frame2.png", alt: "Partner Company 3" },
    { src: "assets/icons/Frame3.png", alt: "Partner Company 4" }
  ]
};

function createFooter(config = footerConfig) {
  const footer = document.createElement("footer");
  footer.className = "footer";
  footer.setAttribute("role", "contentinfo");
  
  // Generate partner logos
  const partnerLogosHTML = config.partnerLogos.map(logo => 
    `<img src="${logo.src}" alt="${logo.alt}" loading="lazy">`
  ).join('');
  
  // Generate ratings
  const ratingsHTML = config.ratings.map(rating => 
    `<div class="rating-card">
      <img src="${rating.logo}" alt="${rating.platform} Logo" loading="lazy">
      <p>${rating.rating} Rating on ${rating.platform}</p>
    </div>`
  ).join('');
  
  footer.innerHTML = `
    <!-- Top Partner Logos Row -->
    <div class="footer-logos">
      ${partnerLogosHTML}
    </div>

    <div class="footer-main">
      <!-- Left Column (Main Logo + Ratings below it) -->
      <div class="footer-left">
        <div class="logo-wrapper">
          <img src="assets/icons/logo.png" alt="Siya Goel Portfolio Logo" class="main-logo" loading="lazy">
        </div>

        <div class="ratings" role="list" aria-label="Platform ratings">
          ${ratingsHTML}
        </div>
      </div>

      <!-- Quick Links -->
      <nav class="footer-col" aria-label="Quick navigation">
        <h4>Quick Links</h4>
        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#education">Education</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#recommendations">Recommendations</a></li>
        </ul>
      </nav>

      <!-- Portfolio -->
      <nav class="footer-col" aria-label="Portfolio categories">
        <h4>Portfolio</h4>
        <ul>
          <li><a href="#frontend">Frontend Development</a></li>
          <li><a href="#backend">Python Development</a></li>
          <li><a href="#ml">Artificial Intelligence & Machine Learning</a></li>
          <li><a href="#dsa">Problem Solving & DSA</a></li>
        </ul>
      </nav>

      <!-- Connect -->
      <nav class="footer-col" aria-label="Social media links">
        <h4>Connect</h4>
        <ul class="social-links">
          <li>
            <a href="${config.socialLinks.linkedin}" target="_blank" rel="noopener noreferrer" aria-label="Connect on LinkedIn">
              <img src="assets/icons/LinkedIn.png" alt="LinkedIn" loading="lazy">
              <span class="sr-only">LinkedIn</span>
            </a>
          </li>
          <li>
            <a href="${config.socialLinks.instagram}" target="_blank" rel="noopener noreferrer" aria-label="Follow on Instagram">
              <img src="assets/icons/Instagram.png" alt="Instagram" loading="lazy">
              <span class="sr-only">Instagram</span>
            </a>
          </li>
          <li>
            <a href="${config.socialLinks.facebook}" target="_blank" rel="noopener noreferrer" aria-label="Connect on Facebook">
              <img src="assets/icons/Facebook.png" alt="Facebook" loading="lazy">
              <span class="sr-only">Facebook</span>
            </a>
          </li>
        </ul>
      </nav>
    </div>

    <!-- Bottom -->
    <div class="footer-bottom">
      <p>&copy; ${new Date().getFullYear()} Lakshay Saini. All Rights Reserved</p>
    </div>
  `;
  
  return footer;
}

// Enhanced function to append footer to page
function initializeFooter(containerId = 'app', customConfig = null) {
  const container = document.getElementById(containerId) || document.body;
  const footer = createFooter(customConfig);
  container.appendChild(footer);
  
  // Add smooth scroll behavior for internal links
  const internalLinks = footer.querySelectorAll('a[href^="#"]');
  internalLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href').slice(1);
      const targetElement = document.getElementById(targetId);
      
      if (targetElement) {
        targetElement.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
  
  return footer;
}

// Export functions
window.createFooter = createFooter;
window.initializeFooter = initializeFooter;
window.footerConfig = footerConfig;