export function renderContact() {
  return `
    <div class="contact-page">
      <div class="contact-wrapper">
        <h1 class="contact-title reveal">Get In Touch</h1>
        <div class="contact-grid">
          <div class="contact-info">
            <div class="contact-block reveal stagger-delay-1">
              <h3>Email</h3>
              <a href="mailto:hello@aurorafilms.com" class="contact-email">hello@aurorafilms.com</a>
            </div>
            <div class="contact-block reveal stagger-delay-2">
              <h3>Address</h3>
              <p>42 Curtain Road<br/>Shoreditch, London<br/>EC2A 3NH, United Kingdom</p>
            </div>
            <div class="contact-block reveal stagger-delay-3">
              <h3>Phone</h3>
              <p>+44 (0) 20 7946 0958</p>
            </div>
            <div class="contact-block reveal stagger-delay-4">
              <h3>Follow Us</h3>
              <div class="contact-socials">
                <a href="#" class="contact-social-link">Instagram</a>
                <a href="#" class="contact-social-link">Facebook</a>
                <a href="#" class="contact-social-link">LinkedIn</a>
                <a href="#" class="contact-social-link">Vimeo</a>
              </div>
            </div>
          </div>

          <form class="contact-form reveal stagger-delay-2" id="contact-form">
            <div class="form-group">
              <input type="text" id="name" placeholder=" " required />
              <label for="name">Name</label>
            </div>
            <div class="form-group">
              <input type="email" id="email" placeholder=" " required />
              <label for="email">Email</label>
            </div>
            <div class="form-group">
              <input type="text" id="subject" placeholder=" " />
              <label for="subject">Subject</label>
            </div>
            <div class="form-group">
              <textarea id="message" placeholder=" " required></textarea>
              <label for="message">Message</label>
            </div>
            <button type="submit" class="btn-submit">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  `;
}

export function initContact() {
  // Form submission
  const form = document.getElementById('contact-form');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    // Visual feedback
    const btn = form.querySelector('.btn-submit');
    btn.textContent = 'Message Sent ✓';
    btn.style.background = '#2a6d3e';
    setTimeout(() => {
      btn.textContent = 'Send Message';
      btn.style.background = '';
      form.reset();
    }, 3000);
  });

  setupRevealObserver();
}

function setupRevealObserver() {
  const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  reveals.forEach(el => observer.observe(el));
}
