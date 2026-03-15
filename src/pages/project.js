import { films } from '../data/films.js';

export function renderProject(filmId) {
  const film = films.find(f => f.id === filmId);
  if (!film) {
    return `<div class="project-page"><div style="padding:10rem 6rem;text-align:center;"><h1 style="font-family:var(--font-serif);font-size:3rem;">Film Not Found</h1><a href="/work" data-link style="margin-top:2rem;display:inline-block;color:var(--red);">← Back to Work</a></div></div>`;
  }

  const otherFilms = films.filter(f => f.id !== filmId).slice(0, 3);

  return `
    <div class="project-page">
      <!-- Hero -->
      <section class="project-hero">
        <img src="${film.heroImage}" alt="${film.title}" />
        <div class="project-hero-overlay"></div>
        <div class="project-hero-content">
          <div class="project-hero-meta reveal">
            <span>${film.year}</span>
            <span>${film.genre}</span>
            <span>Dir. ${film.director}</span>
          </div>
          <h1 class="project-hero-title reveal stagger-delay-1">${film.title}</h1>
        </div>
      </section>

      <!-- Body -->
      <div class="project-body">
        <div class="project-content">
          <div class="project-description">
            <h2 class="reveal">${film.tagline}</h2>
            <p class="reveal stagger-delay-1">${film.description}</p>
            <blockquote class="film-quote reveal stagger-delay-2">
              ${film.quote}
              <span class="film-quote-source">${film.quoteSource}</span>
            </blockquote>
          </div>
          <div class="project-credits reveal stagger-delay-2">
            <h3>Credits</h3>
            ${Object.entries(film.credits).map(([role, name]) => `
              <div class="credit-item">
                <span class="credit-role">${role}</span>
                <span class="credit-name">${name}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Trailer -->
        <div class="project-trailer reveal">
          <h2>Watch Trailer</h2>
          <div class="trailer-placeholder">
            <img src="${film.heroImage}" alt="${film.title} trailer" />
            <button class="play-btn" aria-label="Play Trailer">
              <div class="play-icon"></div>
            </button>
          </div>
        </div>

        <!-- More Projects -->
        <div class="more-projects">
          <h2 class="reveal">More Projects</h2>
          <div class="more-projects-grid">
            ${otherFilms.map((f, i) => `
              <a href="/project/${f.id}" class="more-project-card reveal stagger-delay-${i + 1}" data-link>
                <img src="${f.image}" alt="${f.title}" loading="lazy" />
                <div class="more-project-card-info">
                  <h3>${f.title}</h3>
                  <span>${f.year} · ${f.genre}</span>
                </div>
              </a>
            `).join('')}
          </div>
        </div>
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

export function initProject() {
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
