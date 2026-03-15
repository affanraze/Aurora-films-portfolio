// ============================================
// AURORA FILMS — Main Application
// SPA Router, Custom Cursor, Page Transitions
// ============================================

import './style.css';
import { renderHome, initHome } from './pages/home.js';
import { renderWork, initWork } from './pages/work.js';
import { renderAbout, initAbout } from './pages/about.js';
import { renderContact, initContact } from './pages/contact.js';
import { renderProject, initProject } from './pages/project.js';

// ============================================
// Router
// ============================================

const routes = {
  '/': { render: renderHome, init: initHome },
  '/work': { render: renderWork, init: initWork },
  '/about': { render: renderAbout, init: initAbout },
  '/contact': { render: renderContact, init: initContact },
};

let currentCleanup = null;

function getRoute(path) {
  // Check for project routes
  const projectMatch = path.match(/^\/project\/(.+)$/);
  if (projectMatch) {
    const filmId = projectMatch[1];
    return {
      render: () => renderProject(filmId),
      init: initProject
    };
  }
  return routes[path] || routes['/'];
}

async function navigateTo(url, pushState = true) {
  // Run cleanup of previous page
  if (typeof currentCleanup === 'function') {
    currentCleanup();
    currentCleanup = null;
  }

  if (pushState) {
    history.pushState(null, null, url);
  }

  // Page transition animation
  await playPageTransition();
  
  const route = getRoute(url);
  const app = document.getElementById('app');
  app.innerHTML = route.render();
  
  // Scroll to top
  window.scrollTo(0, 0);
  
  // Close navigation if open
  closeNav();
  
  // Initialize page-specific logic
  if (route.init) {
    currentCleanup = route.init();
  }

  // Re-attach link handlers
  attachLinkHandlers();
  
  // Re-attach cursor hover handlers
  attachCursorHoverHandlers();

  // Reverse transition
  await reversePageTransition();
}

function attachLinkHandlers() {
  document.querySelectorAll('[data-link]').forEach(link => {
    link.removeEventListener('click', handleLinkClick);
    link.addEventListener('click', handleLinkClick);
  });
}

function handleLinkClick(e) {
  e.preventDefault();
  const href = this.getAttribute('href');
  if (href && href !== window.location.pathname) {
    navigateTo(href);
  }
}


// ============================================
// Page Transitions
// ============================================

function playPageTransition() {
  return new Promise(resolve => {
    const slides = document.querySelectorAll('.transition-slide');
    slides[0].style.transformOrigin = 'bottom';
    slides[1].style.transformOrigin = 'bottom';
    slides[0].style.transition = 'transform 0.5s cubic-bezier(0.65, 0, 0.35, 1)';
    slides[1].style.transition = 'transform 0.5s cubic-bezier(0.65, 0, 0.35, 1) 0.1s';
    
    requestAnimationFrame(() => {
      slides[0].style.transform = 'scaleY(1)';
      slides[1].style.transform = 'scaleY(1)';
    });
    
    setTimeout(resolve, 600);
  });
}

function reversePageTransition() {
  return new Promise(resolve => {
    const slides = document.querySelectorAll('.transition-slide');
    slides[0].style.transformOrigin = 'top';
    slides[1].style.transformOrigin = 'top';
    
    requestAnimationFrame(() => {
      slides[0].style.transform = 'scaleY(0)';
      slides[1].style.transform = 'scaleY(0)';
    });
    
    setTimeout(resolve, 600);
  });
}


// ============================================
// Custom Cursor
// ============================================

function initCursor() {
  const cursor = document.getElementById('cursor');
  const dot = cursor?.querySelector('.cursor-dot');
  const circle = cursor?.querySelector('.cursor-circle');
  
  if (!cursor || !dot || !circle) return;

  let mouseX = 0, mouseY = 0;
  let dotX = 0, dotY = 0;
  let circleX = 0, circleY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  // Smooth cursor follow
  function animate() {
    // Dot follows immediately
    dotX += (mouseX - dotX) * 0.5;
    dotY += (mouseY - dotY) * 0.5;
    dot.style.left = dotX + 'px';
    dot.style.top = dotY + 'px';

    // Circle follows with lag
    circleX += (mouseX - circleX) * 0.15;
    circleY += (mouseY - circleY) * 0.15;
    circle.style.left = circleX + 'px';
    circle.style.top = circleY + 'px';

    requestAnimationFrame(animate);
  }
  animate();

  // Hover handlers
  attachCursorHoverHandlers();
}

function attachCursorHoverHandlers() {
  const cursor = document.getElementById('cursor');
  if (!cursor) return;

  const hoverElements = document.querySelectorAll('a, button, .poster-card, .more-project-card, .footage-item');
  
  hoverElements.forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hovering'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hovering'));
  });
}


// ============================================
// Navigation
// ============================================

function initNav() {
  const menuToggle = document.getElementById('menu-toggle');
  const navOverlay = document.getElementById('nav-overlay');

  menuToggle?.addEventListener('click', () => {
    const isOpen = navOverlay.classList.contains('open');
    if (isOpen) {
      closeNav();
    } else {
      openNav();
    }
  });

  // Nav link clicks
  navOverlay?.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const href = link.getAttribute('href');
      navigateTo(href);
    });
  });
}

function openNav() {
  document.getElementById('nav-overlay')?.classList.add('open');
  document.getElementById('menu-toggle')?.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeNav() {
  document.getElementById('nav-overlay')?.classList.remove('open');
  document.getElementById('menu-toggle')?.classList.remove('active');
  document.body.style.overflow = '';
}


// ============================================
// Smooth Scroll with Parallax effect on scroll
// ============================================

function initSmoothEffects() {
  // Parallax on hero image
  window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero-bg img');
    if (hero) {
      const scrollY = window.scrollY;
      hero.style.transform = `scale(1.1) translateY(${scrollY * 0.3}px)`;
    }

    // Header background on scroll
    const header = document.getElementById('header');
    if (header) {
      if (window.scrollY > 100) {
        header.style.background = 'rgba(10, 10, 10, 0.8)';
        header.style.backdropFilter = 'blur(10px)';
      } else {
        header.style.background = 'transparent';
        header.style.backdropFilter = 'none';
      }
    }
  });
}


// ============================================
// Initialize App
// ============================================

function init() {
  // Initialize cursor
  initCursor();
  
  // Initialize navigation
  initNav();
  
  // Initialize smooth effects
  initSmoothEffects();

  // Handle browser back/forward
  window.addEventListener('popstate', () => {
    navigateTo(window.location.pathname, false);
  });

  // Initial route
  navigateTo(window.location.pathname, false);
}

// Start the app
document.addEventListener('DOMContentLoaded', init);
