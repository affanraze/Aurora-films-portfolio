import { films } from '../data/films.js';

export function renderWork() {
  return `
    <div class="work-page">
      <div class="work-header">
        <h1 class="work-title reveal">Our Work</h1>
        <div class="work-toggle reveal stagger-delay-2">
          <button class="toggle-btn" data-view="footage" id="toggle-footage">Footage</button>
          <button class="toggle-btn active" data-view="poster" id="toggle-poster">Poster</button>
        </div>
      </div>

      <!-- Footage Carousel View -->
      <div class="footage-view" id="footage-view">
        <div class="footage-track" id="footage-track">
          ${films.map(film => `
            <a href="/project/${film.id}" class="footage-item" data-link>
              <img src="${film.heroImage}" alt="${film.title}" loading="lazy" />
              <div class="footage-item-info">
                <h3 class="footage-item-title">${film.title}</h3>
                <p class="footage-item-meta">${film.year} · ${film.genre} · Dir. ${film.director}</p>
              </div>
            </a>
          `).join('')}
        </div>
        <p class="footage-drag-hint">← Hold & Drag →</p>
      </div>

      <!-- Poster Grid View -->
      <div class="poster-grid active" id="poster-grid">
        ${films.map((film, i) => `
          <a href="/project/${film.id}" class="poster-card reveal stagger-delay-${(i % 4) + 1}" data-link>
            <img src="${film.image}" alt="${film.title}" loading="lazy" />
            <div class="poster-card-info">
              <h3 class="poster-card-title">${film.title}</h3>
              <div class="poster-card-meta">
                <span>${film.year}</span>
                <span class="poster-card-tag">${film.genre}</span>
                <span>Dir. ${film.director}</span>
              </div>
            </div>
          </a>
        `).join('')}
      </div>

      <!-- Footer -->
      <footer class="footer">
        <span class="footer-logo">AURORA</span>
        <div class="footer-links">
          <a href="/" class="footer-link" data-link>Home</a>
          <a href="/about" class="footer-link" data-link>About</a>
          <a href="/contact" class="footer-link" data-link>Contact</a>
        </div>
        <span class="footer-copy">&copy; 2025 Aurora Films</span>
      </footer>
    </div>
  `;
}

export function initWork() {
  const toggleFootage = document.getElementById('toggle-footage');
  const togglePoster = document.getElementById('toggle-poster');
  const footageView = document.getElementById('footage-view');
  const posterGrid = document.getElementById('poster-grid');

  // Toggle views
  toggleFootage?.addEventListener('click', () => {
    toggleFootage.classList.add('active');
    togglePoster.classList.remove('active');
    footageView.classList.add('active');
    posterGrid.classList.remove('active');
  });

  togglePoster?.addEventListener('click', () => {
    togglePoster.classList.add('active');
    toggleFootage.classList.remove('active');
    posterGrid.classList.add('active');
    footageView.classList.remove('active');
  });

  // Footage drag scroll
  initDragScroll();

  // Reveal animations
  setupRevealObserver();
}

function initDragScroll() {
  const container = document.getElementById('footage-view');
  const track = document.getElementById('footage-track');
  if (!container || !track) return;

  let isDown = false;
  let startX;
  let scrollLeft;

  container.addEventListener('mousedown', (e) => {
    isDown = true;
    container.classList.add('grabbing');
    startX = e.pageX - container.offsetLeft;
    scrollLeft = container.scrollLeft;
    document.getElementById('cursor')?.classList.add('dragging');
  });

  container.addEventListener('mouseleave', () => {
    isDown = false;
    container.classList.remove('grabbing');
    document.getElementById('cursor')?.classList.remove('dragging');
  });

  container.addEventListener('mouseup', () => {
    isDown = false;
    container.classList.remove('grabbing');
    document.getElementById('cursor')?.classList.remove('dragging');
  });

  container.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - container.offsetLeft;
    const walk = (x - startX) * 2; // scroll-fast
    container.scrollLeft = scrollLeft - walk;
  });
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
