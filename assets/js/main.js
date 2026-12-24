// Mobile toggle
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }));
}

// Dynamic year
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Dark / Light Theme switch
const root = document.documentElement;
const themeBtn = document.getElementById('themeToggle');
const darkPalette = ['#55d8ef', '#c6f36a', '#a78bfa', '#38bdf8', '#f472b6'];
const lightPalette = ['#2563eb', '#f97316', '#0d9488', '#7c3aed', '#e11d48'];
let clickPaletteIndex = 0;

function applyTheme(theme) {
  root.setAttribute('data-theme', theme);
  localStorage.setItem('guru-portfolio-theme', theme);
  if (themeBtn) {
    const icon = themeBtn.querySelector('.toggle-icon');
    const label = themeBtn.querySelector('.toggle-label');
    if (icon) icon.textContent = theme === 'light' ? '☾' : '☀';
    if (label) label.textContent = theme === 'light' ? 'DARK' : 'LIGHT';
    themeBtn.setAttribute('aria-label', theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode');
  }
}

const savedTheme = localStorage.getItem('guru-portfolio-theme');
if (savedTheme === 'light' || savedTheme === 'dark') {
  applyTheme(savedTheme);
} else {
  applyTheme('dark');
}

if (themeBtn) {
  themeBtn.addEventListener('click', (e) => {
    const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    applyTheme(next);
    spawnRipple(themeBtn, e);
  });
}

// mouse color shift effect 
function getNextAccent() {
  const palette = root.getAttribute('data-theme') === 'light' ? lightPalette : darkPalette;
  const color = palette[clickPaletteIndex % palette.length];
  clickPaletteIndex++;
  root.style.setProperty('--click-accent', color);
  return color;
}

function spawnRipple(el, event) {
  const rect = el.getBoundingClientRect();
  const ripple = document.createElement('span');
  ripple.className = 'click-ripple';
  const size = Math.max(rect.width, rect.height);
  ripple.style.width = `${size}px`;
  ripple.style.height = `${size}px`;
  ripple.style.left = `${event.clientX - rect.left}px`;
  ripple.style.top = `${event.clientY - rect.top}px`;
  el.appendChild(ripple);
  setTimeout(() => ripple.remove(), 700);
}

const clickableSelectors = '.button, .skill-card, .project-card, .chip, .cert-item, .nav a';
document.querySelectorAll(clickableSelectors).forEach(el => {
  el.addEventListener('click', (e) => {
    getNextAccent();
    spawnRipple(el, e);
    el.classList.add('color-shift-active');
    if (el.classList.contains('button')) el.classList.add('is-clicked');
    setTimeout(() => {
      el.classList.remove('color-shift-active');
      el.classList.remove('is-clicked');
    }, 520);
  });
});

// Desktop Custom Cursor Spotlight & Hover Dot
const isFinePointer = window.matchMedia('(pointer: fine)').matches;
if (isFinePointer) {
  const spotlight = document.createElement('div');
  spotlight.className = 'cursor-spotlight';
  const dot = document.createElement('div');
  dot.className = 'cursor-dot';
  document.body.appendChild(spotlight);
  document.body.appendChild(dot);

  let mouseX = -500, mouseY = -500;
  let spotX = -500, spotY = -500;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    spotlight.style.opacity = '1';
    dot.style.opacity = '1';
    dot.style.left = `${mouseX}px`;
    dot.style.top = `${mouseY}px`;
  });

  window.addEventListener('mouseleave', () => {
    spotlight.style.opacity = '0';
    dot.style.opacity = '0';
  });

  window.addEventListener('mousedown', () => dot.classList.add('is-clicking'));
  window.addEventListener('mouseup', () => dot.classList.remove('is-clicking'));

  function animateSpotlight() {
    spotX += (mouseX - spotX) * 0.14;
    spotY += (mouseY - spotY) * 0.14;
    spotlight.style.left = `${spotX}px`;
    spotlight.style.top = `${spotY}px`;
    requestAnimationFrame(animateSpotlight);
  }
  animateSpotlight();

  document.querySelectorAll('a, button, .skill-card, .project-card, .chip, .float-tag').forEach(el => {
    el.addEventListener('mouseenter', () => dot.classList.add('is-hovering'));
    el.addEventListener('mouseleave', () => dot.classList.remove('is-hovering'));
  });
}

// 3D Tilt & Radial Hover Glow on Cards + Hero Chip
document.querySelectorAll('.skill-card, .project-card, .chip').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    if (!isFinePointer) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = (x / rect.width) * 100;
    const py = (y / rect.height) * 100;
    card.style.setProperty('--mx', `${px}%`);
    card.style.setProperty('--my', `${py}%`);

    const rotateY = ((x / rect.width) - 0.5) * 10;
    const rotateX = ((y / rect.height) - 0.5) * -10;
    card.style.transform = `perspective(700px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// Scroll Reveal Animations
const revealTargets = document.querySelectorAll(
  '.section-heading, .about-grid > *, .skill-card, .project-card, .timeline-item, .cert-item, .detail-content > *, .detail-side'
);
revealTargets.forEach((el, idx) => {
  el.classList.add('reveal');
  el.style.transitionDelay = `${Math.min((idx % 4) * 70, 210)}ms`;
});

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach(el => observer.observe(el));
} else {
  revealTargets.forEach(el => el.classList.add('visible'));
}



// =====================================================================
// REVOLVING HORIZONTAL PAGES (HOME <-> ABOUT <-> SKILLS <-> PROJECTS <-> EXPERIENCE <-> CONTACT)
// Down scroll -> slide Left (next) | Up scroll -> slide Right (prev)
// =====================================================================
(function initRevolvingPages() {
  const main = document.querySelector('main');
  if (!main) return;
  // Only activate on the homepage where the main portfolio sections live
  const sections = Array.from(main.querySelectorAll(':scope > section')).filter(
    s => !s.classList.contains('ticker')
  );
  if (sections.length < 3) return;

  document.body.classList.add('revolving-enabled');
  main.classList.add('revolving-stage');

  // Create horizontal track & wrap each section in a scrollable slide
  const track = document.createElement('div');
  track.className = 'revolving-track';

  const slides = sections.map((sec, idx) => {
    const slide = document.createElement('div');
    slide.className = 'revolving-slide';
    slide.dataset.slideIndex = String(idx);
    if (sec.id) slide.dataset.sectionId = sec.id;
    else if (idx === 0) slide.dataset.sectionId = 'home';
    slide.appendChild(sec);
    track.appendChild(slide);
    return slide;
  });

  // Remove old ticker if present inside main
  const oldTicker = main.querySelector(':scope > .ticker');
  if (oldTicker) oldTicker.remove();
  main.appendChild(track);

  // Build bottom floating controls
  const labels = slides.map((s, i) => (s.dataset.sectionId || `Page ${i + 1}`).toUpperCase());
  const controls = document.createElement('div');
  controls.className = 'revolve-controls';
  controls.setAttribute('role', 'navigation');
  controls.setAttribute('aria-label', 'Page switcher');

  const prevBtn = document.createElement('button');
  prevBtn.className = 'revolve-arrow';
  prevBtn.type = 'button';
  prevBtn.innerHTML = '←';
  prevBtn.setAttribute('aria-label', 'Previous page (scroll up / swipe right)');

  const dotsWrap = document.createElement('div');
  dotsWrap.className = 'revolve-dots';
  const dots = slides.map((s, i) => {
    const d = document.createElement('button');
    d.className = 'revolve-dot';
    d.type = 'button';
    d.setAttribute('aria-label', `Go to ${labels[i]}`);
    d.addEventListener('click', () => goToSlide(i));
    dotsWrap.appendChild(d);
    return d;
  });

  const nextBtn = document.createElement('button');
  nextBtn.className = 'revolve-arrow';
  nextBtn.type = 'button';
  nextBtn.innerHTML = '→';
  nextBtn.setAttribute('aria-label', 'Next page (scroll down / swipe left)');

  controls.append(prevBtn, dotsWrap, nextBtn);
  document.body.appendChild(controls);

  const hint = document.createElement('div');
  hint.className = 'revolve-hint';
  hint.textContent = 'SCROLL ↓ LEFT  ·  ↑ RIGHT  ·  ←/→ KEYS';
  document.body.appendChild(hint);

  let currentIndex = 0;
  let wheelLock = false;

  function updateNavHighlight() {
    const activeId = slides[currentIndex].dataset.sectionId;
    document.querySelectorAll('.nav a').forEach(a => {
      const href = a.getAttribute('href') || '';
      const isHome = activeId === 'home' && (href === 'index.html' || href === '#top' || href === '#home');
      const isMatch = activeId !== 'home' && href === `#${activeId}`;
      a.classList.toggle('active', isHome || isMatch);
    });
  }

  function revealSlideContents(slide) {
    slide.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
  }

  function goToSlide(targetIdx) {
    const total = slides.length;
    currentIndex = ((targetIdx % total) + total) % total; // revolving loop
    track.style.transform = `translate3d(-${currentIndex * 100}vw, 0, 0)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === currentIndex));
    updateNavHighlight();
    revealSlideContents(slides[currentIndex]);
  }

  prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1));
  nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1));

  // Mouse wheel: Down scroll -> slide Left (next), Up scroll -> slide Right (prev)
  window.addEventListener('wheel', (e) => {
    if (wheelLock) return;
    const activeSlide = slides[currentIndex];
    const dy = e.deltaY;
    const dx = e.deltaX;

    // Horizontal trackpad swipe takes priority
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 25) {
      e.preventDefault();
      wheelLock = true;
      goToSlide(currentIndex + (dx > 0 ? 1 : -1));
      setTimeout(() => { wheelLock = false; }, 650);
      return;
    }

    if (Math.abs(dy) < 20) return;

    const atTop = activeSlide.scrollTop <= 2;
    const atBottom = activeSlide.scrollTop + activeSlide.clientHeight >= activeSlide.scrollHeight - 2;
    const hasInnerScroll = activeSlide.scrollHeight > activeSlide.clientHeight + 6;

    // Allow normal inner vertical scrolling inside tall slides until reaching top/bottom edge
    if (hasInnerScroll) {
      if (dy > 0 && !atBottom) return;
      if (dy < 0 && !atTop) return;
    }

    e.preventDefault();
    wheelLock = true;
    // Scroll down (dy > 0) -> slide left (next slide)
    // Scroll up (dy < 0) -> slide right (previous slide)
    goToSlide(currentIndex + (dy > 0 ? 1 : -1));
    setTimeout(() => { wheelLock = false; }, 650);
  }, { passive: false });

  // Touch swipe on mobile: swipe left -> next, swipe right -> prev
  let touchStartX = 0, touchStartY = 0;
  track.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].clientX;
    touchStartY = e.changedTouches[0].clientY;
  }, { passive: true });

  track.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      goToSlide(currentIndex + (dx < 0 ? 1 : -1));
    }
  }, { passive: true });

  // Keyboard arrow navigation
  window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') goToSlide(currentIndex + 1);
    else if (e.key === 'ArrowLeft') goToSlide(currentIndex - 1);
  });

  // Wire header nav links & CTA buttons to slide cleanly
  document.querySelectorAll('a[href^="#"], a[href="index.html"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href === 'index.html' || href === '#top' || href === '#home') {
        e.preventDefault();
        goToSlide(0);
        return;
      }
      const id = href.slice(1);
      const targetIndex = slides.findIndex(s => s.dataset.sectionId === id);
      if (targetIndex !== -1) {
        e.preventDefault();
        goToSlide(targetIndex);
      }
    });
  });

  // Check initial hash if arriving from a project detail page (e.g. ../index.html#projects)
  const initialHash = window.location.hash ? window.location.hash.slice(1) : '';
  const initialIndex = initialHash ? slides.findIndex(s => s.dataset.sectionId === initialHash) : 0;
  goToSlide(initialIndex !== -1 ? initialIndex : 0);
})();
