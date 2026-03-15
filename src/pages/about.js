import { teamMembers, awards } from '../data/films.js';

export function renderAbout() {
  return `
    <div class="about-page">
      <!-- Hero Text -->
      <div class="about-hero-text">
        <h1>
          <span class="reveal">We Tell</span><br/>
          <span class="reveal stagger-delay-1">Stories That</span><br/>
          <span class="reveal stagger-delay-2"><span class="accent">Matter</span></span>
        </h1>
      </div>

      <!-- About Section -->
      <section class="about-section">
        <div class="about-image reveal-left">
          <img src="https://images.unsplash.com/photo-1702126952821-7594583cf0fb?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Aurora Studio" loading="lazy" />
        </div>
        <div class="about-content reveal-right">
          <h2>Our Vision</h2>
          <p>Founded in 2020, Aurora Films was born out of a desire to create uncompromising cinema. We believe in the power of visual storytelling to dissect the human condition, explore uncharted emotional territories, and linger in the spaces between light and shadow.</p>
          <p>Our work spans neo-noir thrillers, psychological dramas, and avant-garde sci-fi, always anchored by award-winning cinematography and haunting soundscapes.</p>
        </div>
      </section>

      <!-- Team Section -->
      <section class="team-section">
        <h2 class="reveal">The Minds Behind The Magic</h2>
        <div class="team-grid">
          ${teamMembers.map((member, i) => `
            <div class="team-card reveal stagger-delay-${(i % 4) + 1}">
              <div class="team-card-img">
                <img src="${member.image}" alt="${member.name}" loading="lazy" />
              </div>
              <h3>${member.name}</h3>
              <span class="role">${member.role}</span>
            </div>
          `).join('')}
        </div>
      </section>

      <!-- Awards Section -->
      <section class="awards-section">
        <h2 class="reveal">Recognition</h2>
        <div class="awards-grid">
          ${awards.map((award, i) => `
            <div class="award-item reveal stagger-delay-${(i % 5) + 1}">
              <span class="award-laurel">${award.laurel}</span>
              <span class="award-name">${award.name}</span>
            </div>
          `).join('')}
        </div>
      </section>

      <!-- Footer -->
      <footer class="footer">
        <span class="footer-logo">AURORA</span>
        <div class="footer-links">
          <a href="/" class="footer-link" data-link>Home</a>
          <a href="/work" class="footer-link" data-link>Work</a>
          <a href="/contact" class="footer-link" data-link>Contact</a>
        </div>
        <span class="footer-copy">&copy; 2025 Aurora Films</span>
      </footer>
    </div>
  `;
}

export function initAbout() {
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
