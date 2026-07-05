document.getElementById('year')?.appendChild(document.createTextNode(new Date().getFullYear()));

const themeToggle = document.getElementById('theme-toggle');
const currentTheme = localStorage.getItem('site-theme') || 'dark';
const applyTheme = theme => {
  document.body.classList.toggle('light-theme', theme === 'light');
  if (themeToggle) themeToggle.textContent = theme === 'light' ? '🌙' : '🌞';
};
applyTheme(currentTheme);
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const nextTheme = document.body.classList.contains('light-theme') ? 'dark' : 'light';
    applyTheme(nextTheme);
    localStorage.setItem('site-theme', nextTheme);
  });
}

// small enhancement: smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    const t = document.querySelector(a.getAttribute('href'));
    if(t){e.preventDefault();t.scrollIntoView({behavior:'smooth',block:'start'});}
  });
});

const galleryTrack = document.querySelector('.gallery-track');
const lightboxOverlay = document.getElementById('lightbox');
const lightboxImage = document.querySelector('.lightbox-img');
const lightboxTitle = document.querySelector('.lightbox-title');
const lightboxClose = document.querySelector('.lightbox-close');
const galleryFiles = [
  'Benin QGIS Map.png',
  'Climate on Health .png',
  'Community Cholera Assessment.png',
  'DHIS2 Connector.png',
  'Production Power BI dashboard.png',
  'Tanzania Draft Map.png',
  'Weather vs Health indicators.png',
  'Zimsec draft dashboard of schools.png'
];

const openLightbox = (src, title) => {
  if (!lightboxOverlay || !lightboxImage || !lightboxTitle) return;
  lightboxImage.src = src;
  lightboxImage.alt = title;
  lightboxTitle.textContent = title;
  lightboxOverlay.classList.add('visible');
  document.body.classList.add('lightbox-open');
};

const closeLightbox = () => {
  if (!lightboxOverlay || !lightboxImage) return;
  lightboxOverlay.classList.remove('visible');
  document.body.classList.remove('lightbox-open');
  lightboxImage.src = '';
};

if (lightboxClose) {
  lightboxClose.addEventListener('click', closeLightbox);
}
if (lightboxOverlay) {
  lightboxOverlay.addEventListener('click', e => {
    if (e.target === lightboxOverlay) closeLightbox();
  });
}

if (galleryTrack && galleryFiles.length) {
  galleryFiles.forEach(filename => {
    const title = filename.replace(/\.[^/.]+$/, '');
    const item = document.createElement('article');
    item.className = 'gallery-item';

    const img = document.createElement('img');
    img.src = encodeURI(`assets/Gallery/${filename}`);
    img.alt = title;
    img.onerror = function() { this.closest('.gallery-item')?.remove(); };
    item.appendChild(img);

    const caption = document.createElement('div');
    caption.className = 'gallery-caption';
    caption.textContent = title;
    item.appendChild(caption);

    item.addEventListener('click', () => openLightbox(img.src, title));
    galleryTrack.appendChild(item);
  });

  const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
  const scrollGalleryToItem = item => {
    if (!galleryTrack || !item) return;
    const left = item.offsetLeft - (galleryTrack.clientWidth - item.clientWidth) / 2;
    galleryTrack.scrollTo({ left, behavior: 'smooth' });
  };

  let currentIndex = 0;
  setInterval(() => {
    if (!galleryItems.length) return;
    currentIndex = (currentIndex + 1) % galleryItems.length;
    scrollGalleryToItem(galleryItems[currentIndex]);
  }, 3600);
}

// Responsive main menu toggle
const menuToggle = document.getElementById('menu-toggle');
const mainMenu = document.querySelector('.main-menu');
const menuItems = document.querySelectorAll('.main-menu .menu-items a');
if (menuToggle && mainMenu) {
  menuToggle.addEventListener('click', () => {
    const isOpen = mainMenu.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
  // close menu when a link is clicked
  menuItems.forEach(m => m.addEventListener('click', () => {
    if (mainMenu.classList.contains('open')) {
      mainMenu.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    }
  }));
}

const statCounters = document.querySelectorAll('.about-stats strong[data-target]');
const animateStats = () => {
  statCounters.forEach(counter => {
    const target = Number(counter.dataset.target) || 0;
    const duration = 1200;
    const step = Math.max(Math.floor(duration / (target || 1)), 40);
    let current = 0;
    const timer = setInterval(() => {
      current += 1;
      if (current >= target) {
        counter.textContent = `${target}+`;
        clearInterval(timer);
      } else {
        counter.textContent = `${current}+`;
      }
    }, step);
  });
};

if (statCounters.length) {
  const statsSection = document.querySelector('#about-stats');
  if ('IntersectionObserver' in window && statsSection) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateStats();
          obs.disconnect();
        }
      });
    }, { threshold: 0.4 });
    observer.observe(statsSection);
  } else {
    animateStats();
  }
}
