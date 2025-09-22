// js/sections/hero.js
function createHeroSection() {
  const section = document.createElement("section");
  section.id = "hero";
  section.className = "hero";
 
  section.innerHTML = `
    <div class="hero-content">
      <div class="hero-left">
        <h1>I'm <span class="highlight">Siya Goel</span>.</h1>
        <h1><span class="highlight">Python</span> Developer</h1>
        <p>
  Passionate about Artificial Intelligence and Machine Learning, skilled in web technologies, SQL, and problem solving, with hands-on experience from projects and hackathons like SIH.
</p>

         
        <a href="#contact" class="btn">HIRE ME <i class="fas fa-arrow-right"></i></a>
      </div>
 
      <div class="hero-right">
        <div class="hero-right-text">
          <img src="assets/images/imagex.png" alt="Hero Illustration">
        </div>
      </div>
             
      <!-- Decorative elements - using Figma exported images -->
      <div class="decorative-shapes">
        <img class="shape shape-circle-yellow" src="assets/images/Ellipse15.png" alt="">
        <img class="shape shape-circle-green" src="assets/images/Ellipse12.png" alt="">
        <img class="shape shape-circle-pink" src="assets/images/Ellipse13.png" alt="">
        <img class="shape shape-diamond-yellow" src="assets/images/Rectangle51.png" alt="">
        <img class="shape shape-diamond-blue" src="assets/images/Rectangle52.png" alt="">
        <img class="shape shape-circle-green-small" src="assets/images/Ellipse16.png" alt="">
        <img class="shape shape-triangle-red" src="assets/images/Polygon1.png" alt="">
      </div>
    </div>
  `;
 
  return section;
}

// Export function
window.createHeroSection = createHeroSection;