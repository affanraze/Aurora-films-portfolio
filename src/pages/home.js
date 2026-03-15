import { films } from '../data/films.js';

export function renderHome() {
  const heroFilm = films[0];
  
  return `
    <div class="home">
      <!-- Hero Section -->
      <section class="hero">
        <div class="hero-bg">
          <img src="${heroFilm.heroImage}" alt="${heroFilm.title}" />
        </div>
        <div class="hero-overlay"></div>
        <div class="hero-content">
          <h1 class="hero-title">
            <span class="line"><span>AURORA</span></span>
            <span class="line"><span>FILMS</span></span>
          </h1>
          <p class="hero-subtitle">Cinematic Storytelling</p>
        </div>
        <div class="hero-scroll">
          <span>Scroll to explore</span>
          <div class="scroll-line"></div>
        </div>
      </section>

      <!-- Sidebar Quick Nav -->
      <div class="sidebar-nav" id="sidebar-nav">
        ${films.map((film, i) => `
          <a href="#film-${film.id}" class="sidebar-item" data-index="${i}">${film.title}</a>
        `).join('')}
      </div>

      <!-- Film Sections -->
      <div class="film-sections">
        ${films.map((film, index) => `
          <section class="film-section" id="film-${film.id}" data-film-index="${index}">
            <div class="film-image-wrap reveal-scale">
              <img src="${film.image}" alt="${film.title}" loading="lazy" />
              <div class="film-image-overlay"></div>
            </div>
            <div class="film-info">
              <div class="film-meta reveal stagger-delay-1">
                <div class="film-meta-item">
                  <span class="film-meta-label">Year</span>
                  <span class="film-meta-value">${film.year}</span>
                </div>
                <div class="film-meta-item">
                  <span class="film-meta-label">Genre</span>
                  <span class="film-meta-value">${film.genre}</span>
                </div>
                <div class="film-meta-item">
                  <span class="film-meta-label">Director</span>
                  <span class="film-meta-value">${film.director}</span>
                </div>
              </div>
              <h2 class="film-title reveal stagger-delay-2">${film.title}</h2>
              <p class="film-description reveal stagger-delay-3">${film.description}</p>
              <blockquote class="film-quote reveal stagger-delay-4">
                ${film.quote}
                <span class="film-quote-source">${film.quoteSource}</span>
              </blockquote>
              <a href="/project/${film.id}" class="btn-explore reveal stagger-delay-5" data-link>
                Explore <span class="btn-explore-arrow">→</span>
              </a>
            </div>
          </section>
        `).join('')}
      </div>

      <!-- Footer -->
      <footer class="footer">
        <span class="footer-logo">AURORA</span>
        <div class="footer-links">
          <a href="/work" class="footer-link" data-link>Work</a>
          <a href="/about" class="footer-link" data-link>About</a>
          <a href="/contact" class="footer-link" data-link>Contact</a>
        </div>
        <span class="footer-copy">&copy; 2025 Aurora Films</span>
      </footer>
    </div>
  `;
}

export function initHome() {
  // Sidebar visibility & active state
  const sidebar = document.getElementById('sidebar-nav');
  const filmSections = document.querySelectorAll('.film-section');
  const sidebarItems = document.querySelectorAll('.sidebar-item');
  
  const handleScroll = () => {
    const scrollY = window.scrollY;
    
    // Show sidebar after hero
    if (scrollY > window.innerHeight * 0.7) {
      sidebar?.classList.add('visible');
    } else {
      sidebar?.classList.remove('visible');
    }
    
    // Update active sidebar item
    filmSections.forEach((section, i) => {
      const rect = section.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.5 && rect.bottom > window.innerHeight * 0.5) {
        sidebarItems.forEach(item => item.classList.remove('active'));
        sidebarItems[i]?.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', handleScroll);

  // Sidebar click handlers
  sidebarItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(item.getAttribute('href'));
      target?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Setup intersection observer for reveals
  setupRevealObserver();
  
  // Hero animation
  animateHero();

  return () => {
    window.removeEventListener('scroll', handleScroll);
  };
}

function animateHero() {
  const lines = document.querySelectorAll('.hero-title .line span');
  const subtitle = document.querySelector('.hero-subtitle');
  const scrollHint = document.querySelector('.hero-scroll');

  // Animate title lines
  lines.forEach((line, i) => {
    setTimeout(() => {
      line.style.transition = 'transform 1.2s cubic-bezier(0.16, 1, 0.3, 1)';
      line.style.transform = 'translateY(0)';
    }, 400 + (i * 200));
  });

  // Animate subtitle
  setTimeout(() => {
    if (subtitle) {
      subtitle.style.transition = 'opacity 1s ease';
      subtitle.style.opacity = '1';
    }
  }, 1000);

  // Animate scroll hint
  setTimeout(() => {
    if (scrollHint) {
      scrollHint.style.transition = 'opacity 1s ease';
      scrollHint.style.opacity = '1';
    }
  }, 1500);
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
