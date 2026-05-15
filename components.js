function getNav() {
  return `
  <div class="magic-bg" aria-hidden="true">
    <img src="assets/magic-background.png" alt="" class="magic-bg__img">
    <div class="magic-bg__overlay"></div>
    <div class="magic-particles" id="magicParticles"></div>
  </div>
  <header class="nav-header" id="navHeader">
    <nav class="nav" aria-label="Navigation principale">
      <a href="index.html" class="nav__logo" aria-label="GameDev Academy Accueil">
        <svg class="nav__logo-icon" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
          <rect x="2" y="8" width="28" height="18" rx="3" fill="#6b9e6b" stroke="#3d6b3f" stroke-width="1.5"/>
          <rect x="6" y="12" width="12" height="8" rx="1.5" fill="#1a2e1a"/>
          <circle cx="24" cy="14" r="2" fill="#e8c170"/>
          <circle cx="24" cy="19" r="2" fill="#a3d9a5"/>
          <rect x="8" y="14" width="3" height="4" rx="0.5" fill="#6b9e6b"/>
          <rect x="13" y="14" width="3" height="4" rx="0.5" fill="#6b9e6b"/>
        </svg>
        <span class="nav__logo-text">GameDev<span class="nav__logo-dot"> Academy</span></span>
      </a>
      <ul class="nav__links" id="navLinks">
        <li><a href="produits.html" class="nav__link">Produits <svg class="nav__chevron" viewBox="0 0 12 12" width="12" height="12"><path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round"/></svg></a></li>
        <li><a href="parcours.html" class="nav__link">Parcours <svg class="nav__chevron" viewBox="0 0 12 12" width="12" height="12"><path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round"/></svg></a></li>
        <li><a href="projets.html" class="nav__link">Projets <svg class="nav__chevron" viewBox="0 0 12 12" width="12" height="12"><path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round"/></svg></a></li>
        <li><a href="outils.html" class="nav__link">Outils</a></li>
      </ul>
      <div class="nav__search">
        <svg class="nav__search-icon" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
          <circle cx="8.5" cy="8.5" r="5.5" stroke="currentColor" stroke-width="2" fill="none"/>
          <line x1="12.5" y1="12.5" x2="17" y2="17" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </svg>
        <input type="search" class="nav__search-input" placeholder="Rechercher des cours, outils, parcours..." aria-label="Rechercher">
      </div>
      <div class="nav__actions">
        <a href="connexion.html" class="btn btn--login">Connexion</a>
        <a href="inscription.html" class="btn btn--signup">Rejoindre l'aventure !</a>
      </div>
      <button class="nav__burger" id="navBurger" aria-label="Ouvrir le menu" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>
    </nav>
  </header>`;
}

function getFooter() {
  return `
  <footer class="footer" id="footer">
    <div class="footer__container">
      <div class="footer__top">
        <div class="footer__brand">
          <a href="index.html" class="nav__logo" aria-label="GameDev Academy">
            <svg class="nav__logo-icon" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
              <rect x="2" y="8" width="28" height="18" rx="3" fill="#6b9e6b" stroke="#3d6b3f" stroke-width="1.5"/>
              <rect x="6" y="12" width="12" height="8" rx="1.5" fill="#1a2e1a"/>
              <circle cx="24" cy="14" r="2" fill="#e8c170"/>
              <circle cx="24" cy="19" r="2" fill="#a3d9a5"/>
            </svg>
            <span class="nav__logo-text">GameDev<span class="nav__logo-dot"> Academy</span></span>
          </a>
          <p class="footer__tagline">L'academie game dev la plus accueillante du web, depuis 2016.</p>
        </div>
        <div class="footer__links-group">
          <h4>Apprendre</h4>
          <ul>
            <li><a href="produits.html">Tous les cours</a></li>
            <li><a href="parcours.html">Parcours</a></li>
            <li><a href="projets.html">Projets</a></li>
            <li><a href="communaute.html">Communaute</a></li>
          </ul>
        </div>
        <div class="footer__links-group">
          <h4>Moteurs</h4>
          <ul>
            <li><a href="cours-unity.html">Unity</a></li>
            <li><a href="cours-unreal.html">Unreal Engine</a></li>
            <li><a href="cours-godot.html">Godot</a></li>
            <li><a href="produits.html">Blender</a></li>
          </ul>
        </div>
        <div class="footer__links-group">
          <h4>Entreprise</h4>
          <ul>
            <li><a href="a-propos.html">A propos</a></li>
            <li><a href="carrieres.html">Carrieres</a></li>
            <li><a href="blog.html">Blog</a></li>
            <li><a href="contact.html">Contact</a></li>
          </ul>
        </div>
      </div>
      <div class="footer__bottom">
        <p>&copy; 2026 GameDev Academy &mdash; Fait avec passion pour les createurs de jeux</p>
      </div>
    </div>
  </footer>`;
}

function getHead(title, desc) {
  return `<meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="${desc}">
  <title>${title} — GameDev Academy</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Quicksand:wght@400;500;600;700&family=Nunito:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="styles.css">`;
}

function initShared() {
  const particlesEl = document.getElementById('magicParticles');
  if (particlesEl) {
    for (let i = 0; i < 30; i++) {
      const p = document.createElement('div');
      p.classList.add('particle');
      p.style.left = Math.random() * 100 + '%';
      p.style.top = Math.random() * 100 + '%';
      p.style.animationDelay = Math.random() * 6 + 's';
      p.style.animationDuration = (4 + Math.random() * 4) + 's';
      p.style.width = p.style.height = (2 + Math.random() * 4) + 'px';
      particlesEl.appendChild(p);
    }
  }

  const navHeader = document.getElementById('navHeader');
  if (navHeader) {
    window.addEventListener('scroll', () => {
      navHeader.classList.toggle('scrolled', window.scrollY > 60);
    }, { passive: true });
  }

  const burger = document.getElementById('navBurger');
  const navLinks = document.getElementById('navLinks');
  if (burger) {
    burger.addEventListener('click', () => {
      const open = burger.getAttribute('aria-expanded') === 'true';
      burger.setAttribute('aria-expanded', !open);
      navLinks.classList.toggle('nav__links--open');
    });
  }

  const revealEls = document.querySelectorAll('.fade-in-target');
  if (revealEls.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach((el, i) => {
      el.classList.add('fade-in');
      if (i % 4 !== 0) el.classList.add('fade-in-delay-' + (i % 4));
      observer.observe(el);
    });
  }
}
