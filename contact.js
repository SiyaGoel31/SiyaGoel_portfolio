function createContactSection() {
  const section = document.createElement("section");
  section.id = "contact";
  section.className = "contact container";
 
  section.innerHTML = `
    <div class="contact-wrapper">
      
      <!-- LEFT SIDE (Form) -->
      <div class="contact-left">
        <h2 class="section-title">Leave ME Your Info</h2>
        <div class="contact-form-box">
          <form class="contact-form">
            <label>Your Full Name ( Required )</label>
            <input type="text" name="name" required>
             
            <label>Your Email ( Required )</label>
            <input type="email" name="email" required>
             
            <label>Subject</label>
            <input type="text" name="subject">
             
            <label>Your Message</label>
            <textarea name="message" rows="6"></textarea>
             
            <button type="submit" class="btn">SEND MESSAGE</button>
          </form>
        </div>
      </div>
 
      <!-- RIGHT SIDE (Info Cards) -->
      <div class="contact-right">
        <h2 class="section-title">Contact Information</h2>
        <div class="contact-info">
          
          <!-- Location Info Card -->
          <div class="info-card">
            <div class="icon">
              <img src="assets/icons/logo1.png" alt="location">
            </div>
            <div class="info-text">
              <p><strong>Country:</strong><span>India</span></p>
              <p><strong>City:</strong><span>Yamunanagar, Haryana</span></p>
              <p><strong>Street:</strong><span>Sector 18, Near Bus Stand</span></p>
            </div>
          </div>
 
          <!-- Communication Info Card -->
          <div class="info-card">
            <div class="icon">
              <img src="assets/icons/mail.svg" alt="communication">
            </div>
            <div class="info-text">
              <p><strong>Email:</strong><span>siyagoel31@gmail.com</span></p>
              <p><strong>Skype:</strong><span>siya.goel31</span></p>
              <p><strong>Telegram:</strong><span>@siyagoel31</span></p>
            </div>
          </div>
 
          <!-- Phone Info Card -->
          <div class="info-card">
            <div class="icon">
              <img src="assets/icons/logo2.png" alt="phone">
            </div>
            <div class="info-text">
              <p><strong>Support Services:</strong><span>1800-121-987</span></p>
              <p><strong>Office:</strong><span>+91 9354140702</span></p>
              <p><strong>Personal:</strong><span>9468068702</span></p>
            </div>
          </div>
 
        </div>
      </div>
    </div>
  `;
  
  return section;
}

// Export function
window.createContactSection = createContactSection;
