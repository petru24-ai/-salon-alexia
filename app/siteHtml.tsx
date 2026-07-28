type PageKey = 'home' | 'servicii' | 'galerie' | 'contact';

const heroImage = 'https://images.unsplash.com/photo-1519741497674-611481863552?w=1920&q=85';
const salonImage = 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1600&q=85';
const tableImage = 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=1400&q=85';
const pavilionImage = 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=1400&q=85';
const brandLogoImage = '/images/salon-alexia-logo.webp';
const cateringImage = '/images/catering-01.webp';
const celebrationImage = 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1400&q=85';
const alexiaExteriorImage = '/images/salon-alexia-exterior.webp';
const alexiaEventImage = '/images/salon-alexia-eveniment-compressed.webp';
const alexiaPavilionImage = '/images/salon-alexia-pavilion.webp';
const alexiaPrivateImage = '/images/salon-alexia-private-compressed.webp';
const homeGalleryGlassesImage = '/images/home-gallery-pahare-compressed.webp';
const homeGalleryCoupleExteriorImage = '/images/home-gallery-miri-exterior-compressed.webp';
const homeGalleryLobbyImage = '/images/home-gallery-lobby-compressed.webp';
const homeGalleryLogoExteriorImage = '/images/home-gallery-logo-exterior-compressed.webp';
const homeGalleryAlleyImage = '/images/home-gallery-alee-compressed.webp';
const homeGalleryCoupleSofaImage = '/images/home-gallery-miri-canapea.webp';
const homeGalleryDanceImage = '/images/home-gallery-dans-compressed.webp';
const serviciiSalonCardImage = '/images/servicii-salon-card.webp';
const serviciiCateringCardImage = '/images/servicii-catering-card.webp';
const salonPageSalonImage = '/images/salon-page-salon.webp';
const salonPagePavilionImage = '/images/salon-page-pavilion.webp';
const curtePavilionImage1 = '/images/curte-pavilion-01.webp';
const curtePavilionImage2 = '/images/curte-pavilion-02.webp';
const curtePavilionImage3 = '/images/curte-pavilion-03.webp';
const curteLeaganImage = '/images/curte-leagan.webp';
const curteLogoFloriImage = '/images/curte-logo-flori.webp';
const curteSalaTerasaImage = '/images/curte-sala-terasa.webp';
const curteBarImage = '/images/curte-bar.webp';
const nuntiImage1 = '/images/nunti-01.webp';
const nuntiImage2 = '/images/nunti-02.webp';
const nuntiImage3 = '/images/nunti-03.webp';
const nuntiImage4 = '/images/nunti-04.webp';
const nuntiImage5 = '/images/nunti-05-compressed.webp';
const nuntiImage6 = '/images/nunti-06-compressed.webp';
const nuntiImage7 = '/images/nunti-07.webp';
const nuntiImage8 = '/images/nunti-08-compressed.webp';
const nuntiImage9 = '/images/nunti-09-compressed.webp';
const nuntiImage10 = '/images/nunti-10.webp';
const nuntiImage11 = '/images/nunti-11.webp';
const nuntiImage12 = '/images/nunti-12.webp';
const nuntiImage13 = '/images/nunti-13.jpeg';
const nuntiImage14 = '/images/nunti-14.jpeg';
const nuntiImage15 = '/images/nunti-15.jpeg';
const cateringGalleryImage1 = '/images/catering-01.webp';
const cateringGalleryImage2 = '/images/catering-02.webp';
const cateringGalleryImage3 = '/images/catering-03.webp';
const cateringGalleryImage4 = '/images/catering-04.webp';
const cateringGalleryImage5 = '/images/catering-05.webp';
const cateringGalleryImage6 = '/images/catering-06-compressed.webp';
const cateringGalleryImage7 = '/images/catering-07-compressed.webp';
const cateringGalleryImage8 = '/images/catering-08.jpg';
const cateringGalleryImage9 = '/images/catering-09.webp';
const cateringGalleryImage10 = '/images/catering-10.webp';
const mapsSearchUrl = 'https://www.google.com/maps/search/?api=1&query=Salon%20Alexia%20Strada%2013%20Decembrie%2025A%20Falticeni%20Suceava';
const mapsEmbedUrl = 'https://www.google.com/maps?q=Salon%20Alexia%20Strada%2013%20Decembrie%2025A%20Falticeni%20Suceava&output=embed';
const facebookUrl = 'https://www.facebook.com/p/Salon-Alexia-100057154192862/?locale=ro_RO';
const instagramUrl = 'https://www.instagram.com/salon_alexia_falticeni/';

export function HtmlFrame({ html, title }: { html: string; title: string }) {
  return (
    <iframe
      srcDoc={html}
      title={title}
      style={{ position: 'fixed', inset: 0, width: '100vw', height: '100vh', border: 0 }}
    />
  );
}

function nav(active: PageKey) {
  const solidHeader = active === 'servicii' || active === 'galerie' || active === 'contact';
  const linkClass = (key?: PageKey) =>
    `nav-link text-sm tracking-wider font-light transition-colors duration-300 ${
      solidHeader ? 'text-ivory-800 hover:text-ivory-900' : key === active ? 'text-white' : 'text-white/90 hover:text-white'
    }`;
  const navClass = solidHeader
    ? 'fixed top-0 left-0 right-0 z-50 transition-all duration-500 bg-white/95 backdrop-blur-xl shadow-sm'
    : 'fixed top-0 left-0 right-0 z-50 transition-all duration-500';
  const logoClass = solidHeader ? 'text-ivory-900' : 'text-white';
  const contactClass = solidHeader
    ? 'ml-2 px-6 py-2.5 border border-ivory-900/40 text-ivory-900 text-sm tracking-wider font-light hover:bg-ivory-900 hover:text-white transition-all duration-400'
    : 'ml-2 px-6 py-2.5 border border-white/40 text-white text-sm tracking-wider font-light hover:bg-white hover:text-ivory-900 transition-all duration-400';
  const menuLineClass = solidHeader ? 'bg-ivory-900' : 'bg-white';
  const aboutHref = active === 'home' ? '#about' : '/#about';
  const aboutTarget = active === 'home' ? '_self' : '_parent';

  return `
  <nav id="navbar" data-solid-header="${solidHeader}" class="${navClass}">
    <div class="max-w-7xl mx-auto px-6 lg:px-10">
      <div class="flex items-center justify-between h-20 lg:h-24">
        <a href="/" target="_parent" class="brand-mark ${logoClass} transition-colors duration-500" id="navLogo">
          <img src="${brandLogoImage}" alt="" class="brand-mark-logo" aria-hidden="true">
          <span class="font-display text-2xl lg:text-3xl font-light tracking-widest">SALON ALEXIA</span>
        </a>
        <div class="hidden lg:flex items-center gap-9">
          <a href="${aboutHref}" target="${aboutTarget}" data-nav-active="false" class="${linkClass()}">Despre noi</a>
          <a href="/servicii" target="_parent" data-nav-active="${active === 'servicii'}" class="${linkClass('servicii')}">Servicii</a>
          <a href="/galerie" target="_parent" data-nav-active="${active === 'galerie'}" class="${linkClass('galerie')}">Galerie</a>
          <a href="/contact/" target="_parent" id="contactNavButton" class="${contactClass}">Contact</a>
        </div>
        <button id="menuToggle" class="lg:hidden relative w-8 h-8 flex flex-col items-center justify-center gap-1.5" aria-label="Meniu">
          <span class="block w-6 h-px ${menuLineClass} transition-all duration-300 origin-center" id="menuLine1"></span>
          <span class="block w-6 h-px ${menuLineClass} transition-all duration-300" id="menuLine2"></span>
          <span class="block w-6 h-px ${menuLineClass} transition-all duration-300 origin-center" id="menuLine3"></span>
        </button>
      </div>
    </div>
  </nav>

  <div class="mobile-menu fixed inset-0 z-40 bg-ivory-200/98 backdrop-blur-xl flex flex-col items-center justify-center gap-8" id="mobileMenu">
    <a href="${aboutHref}" target="${aboutTarget}" class="mobile-nav-link font-display text-3xl font-light text-ivory-900 tracking-wide">Despre noi</a>
    <a href="/servicii" target="_parent" class="mobile-nav-link font-display text-3xl font-light text-ivory-900 tracking-wide">Servicii</a>
    <a href="/galerie" target="_parent" class="mobile-nav-link font-display text-3xl font-light text-ivory-900 tracking-wide">Galerie</a>
    <a href="/contact/" target="_parent" class="mobile-nav-link mt-4 px-8 py-3 border border-ivory-900 text-ivory-900 text-sm tracking-wider font-light">Contact</a>
    <div class="absolute bottom-10 text-xs tracking-widest text-ivory-700 font-light">SALON ALEXIA - FALTICENI</div>
  </div>`;
}

const css = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body { background: #faf7f2; color: #3d2f2a; font-family: Inter, system-ui, sans-serif; overflow-x: hidden; -webkit-font-smoothing: antialiased; }
  ::selection { background: #e8b5a6; color: #3d2f2a; }
  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: #faf7f2; }
  ::-webkit-scrollbar-thumb { background: #d4c4ad; border-radius: 3px; }
  .font-display { font-family: 'Cormorant Garamond', 'Playfair Display', Georgia, serif; }
  .font-serif { font-family: 'Playfair Display', Georgia, serif; }
  .loader-screen { position: fixed; inset: 0; z-index: 9999; display: flex; align-items: center; justify-content: center; background: #faf7f2; transition: opacity .8s ease, visibility .8s ease; }
  .loader-screen.hidden { opacity: 0; visibility: hidden; }
  .loader-text { font-family: 'Cormorant Garamond', serif; font-size: 2rem; font-weight: 300; letter-spacing: .3em; color: #3d2f2a; animation: loaderPulse 2s ease-in-out infinite; }
  @keyframes loaderPulse { 0%,100% { opacity: .35; } 50% { opacity: 1; } }
  .progress-bar { position: fixed; top: 0; left: 0; z-index: 10000; height: 2px; background: linear-gradient(90deg, #c96e54, #d98e7a); transition: width .3s ease; }
  .grain-overlay::after { content: ''; position: absolute; inset: 0; opacity: .026; pointer-events: none; background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E"); }
  .fade-up { opacity: 0; transform: translateY(40px); transition: opacity .9s cubic-bezier(.22,1,.36,1), transform .9s cubic-bezier(.22,1,.36,1); }
  .fade-up.visible { opacity: 1; transform: translateY(0); }
  .fade-up-delay-1 { transition-delay: .1s; }
  .fade-up-delay-2 { transition-delay: .2s; }
  .fade-up-delay-3 { transition-delay: .35s; }
  .fade-up-delay-4 { transition-delay: .5s; }
  .scale-in { opacity: 0; transform: scale(.94); transition: opacity .8s cubic-bezier(.22,1,.36,1), transform .8s cubic-bezier(.22,1,.36,1); }
  .scale-in.visible { opacity: 1; transform: scale(1); }
  .stagger-children > * { opacity: 0; transform: translateY(24px); transition: opacity .7s cubic-bezier(.22,1,.36,1), transform .7s cubic-bezier(.22,1,.36,1); }
  .stagger-children.visible > *:nth-child(1) { opacity: 1; transform: translateY(0); transition-delay: .05s; }
  .stagger-children.visible > *:nth-child(2) { opacity: 1; transform: translateY(0); transition-delay: .12s; }
  .stagger-children.visible > *:nth-child(3) { opacity: 1; transform: translateY(0); transition-delay: .2s; }
  .stagger-children.visible > *:nth-child(4) { opacity: 1; transform: translateY(0); transition-delay: .3s; }
  .stagger-children.visible > *:nth-child(5) { opacity: 1; transform: translateY(0); transition-delay: .4s; }
  .nav-link { position: relative; }
  .brand-mark { display: inline-flex; align-items: center; gap: 14px; min-width: 0; }
  .brand-mark-logo { width: 34px; height: 34px; object-fit: contain; flex: 0 0 auto; display: block; }
  .footer-brand { display: inline-flex; align-items: center; gap: 16px; }
  .footer-brand-logo { width: 42px; height: 42px; object-fit: contain; flex: 0 0 auto; display: block; }
  @media (min-width: 1024px) { .brand-mark-logo { width: 38px; height: 38px; } }
  @media (max-width: 420px) { .brand-mark { gap: 10px; } .brand-mark-logo { width: 30px; height: 30px; } }
  .nav-link::after { content: ''; position: absolute; bottom: -2px; left: 0; width: 0; height: 1px; background: currentColor; transition: width .4s cubic-bezier(.22,1,.36,1); }
  .nav-link:hover::after { width: 100%; }
  .mobile-menu { transform: translateX(100%); transition: transform .5s cubic-bezier(.22,1,.36,1); }
  .mobile-menu.open { transform: translateX(0); }
  .floral-divider { display: flex; align-items: center; justify-content: center; gap: 16px; }
  .floral-divider::before, .floral-divider::after { content: ''; height: 1px; flex: 1; max-width: 80px; background: linear-gradient(90deg, transparent, #d4c4ad, transparent); }
  .text-shadow-soft { text-shadow: 0 2px 20px rgba(0,0,0,.18), 0 1px 4px rgba(0,0,0,.14); }
  .service-card, .testimonial-card { transition: transform .55s cubic-bezier(.22,1,.36,1), box-shadow .55s ease; }
  .service-card:hover, .testimonial-card:hover { transform: translateY(-6px); box-shadow: 0 25px 60px -15px rgba(61,47,42,.13); }
  .service-card img, .gallery-item img { transition: transform .9s cubic-bezier(.22,1,.36,1), filter .6s ease; }
  .service-card:hover img, .gallery-item:hover img { transform: scale(1.06); }
  .gallery-item { overflow: hidden; cursor: pointer; }
  .gallery-overlay { opacity: 0; transition: opacity .5s ease; }
  .gallery-item:hover .gallery-overlay { opacity: 1; }
  .gallery-category { overflow: hidden; cursor: pointer; text-align: left; }
  .gallery-category img, .category-gallery-image img { transition: transform .9s cubic-bezier(.22,1,.36,1), filter .6s ease; }
  .gallery-category:hover img, .category-gallery-image:hover img { transform: scale(1.05); filter: saturate(1.06); }
  .gallery-modal { position: fixed; inset: 0; z-index: 9999; display: none; overflow-y: auto; background: rgba(250,247,242,.98); color: #3d2f2a; }
  .gallery-modal.open { display: block; }
  .gallery-panel { display: none; }
  .gallery-panel.active { display: block; }
  .sticky-gallery figure { overflow: hidden; background: #f4efe6; }
  .sticky-gallery img { border-radius: 0; display: block; transition: transform .9s cubic-bezier(.22,1,.36,1), filter .6s ease; }
  .sticky-gallery figure:hover img { transform: scale(1.045); filter: saturate(1.05); }
  .faq-item summary { list-style: none; cursor: pointer; }
  .faq-item summary::-webkit-details-marker { display: none; }
  .faq-item summary::after { content: '+'; margin-left: auto; font-family: Inter, system-ui, sans-serif; font-size: 1.25rem; font-weight: 300; color: #96836d; transition: transform .3s ease; }
  .faq-item[open] summary::after { transform: rotate(45deg); }
  .btn-primary, .btn-filled { position: relative; overflow: hidden; }
  .btn-primary::before, .btn-filled::before { content: ''; position: absolute; inset: 0; z-index: -1; transform: translateY(100%); transition: transform .5s cubic-bezier(.22,1,.36,1); }
  .btn-primary::before { background: #3d2f2a; }
  .btn-filled::before { background: #faf7f2; }
  .btn-primary:hover::before, .btn-filled:hover::before { transform: translateY(0); }
  .btn-primary:hover { color: #faf7f2; border-color: #3d2f2a; }
  .btn-filled:hover { color: #3d2f2a; }
  .form-input { transition: border-color .3s ease, box-shadow .3s ease; }
  .form-input:focus { border-color: #c96e54; outline: none; box-shadow: 0 0 0 3px rgba(201,110,84,.08); }
  .floating-label { position: absolute; left: 16px; top: 50%; transform: translateY(-50%); color: #b09a82; font-size: .875rem; pointer-events: none; transition: all .25s ease; background: transparent; padding: 0; }
  .form-input:focus + .floating-label, .form-input:not(:placeholder-shown) + .floating-label { top: 0; font-size: .75rem; color: #c96e54; }
  .form-input:-webkit-autofill, .form-input:-webkit-autofill:hover, .form-input:-webkit-autofill:focus { -webkit-text-fill-color: #fff; transition: background-color 9999s ease-in-out 0s; box-shadow: 0 0 0 1000px rgba(255,255,255,.06) inset; }
  .expand-map { position: relative; height: 168px; overflow: hidden; border: 1px solid rgba(212,196,173,.75); background: #faf7f2; color: #3d2f2a; cursor: pointer; transform-style: preserve-3d; transition: height .55s cubic-bezier(.22,1,.36,1), transform .25s ease, box-shadow .45s ease; }
  .expand-map.expanded { height: 310px; box-shadow: 0 24px 70px -35px rgba(250,247,242,.42); }
  .expand-map-grid, .expand-map-roads, .expand-map-buildings, .expand-map-pin { position: absolute; inset: 0; pointer-events: none; }
  .expand-map-grid { opacity: .08; background-image: linear-gradient(rgba(61,47,42,.25) 1px, transparent 1px), linear-gradient(90deg, rgba(61,47,42,.18) 1px, transparent 1px); background-size: 24px 24px; transition: opacity .35s ease; }
  .expand-map.expanded .expand-map-grid { opacity: .02; }
  .expand-map-roads svg { width: 100%; height: 100%; opacity: 0; transition: opacity .35s ease .1s; }
  .expand-map.expanded .expand-map-roads svg { opacity: 1; }
  .expand-map-road { stroke: rgba(61,47,42,.2); stroke-width: 4; stroke-linecap: square; stroke-dasharray: 500; stroke-dashoffset: 500; }
  .expand-map.expanded .expand-map-road { animation: drawRoad .75s ease forwards; }
  .expand-map-road.thin { stroke-width: 2; stroke: rgba(61,47,42,.12); }
  @keyframes drawRoad { to { stroke-dashoffset: 0; } }
  .map-building { position: absolute; background: rgba(150,131,109,.24); border: 1px solid rgba(150,131,109,.18); opacity: 0; transform: scale(.82); transition: opacity .35s ease, transform .35s ease; }
  .expand-map.expanded .map-building { opacity: 1; transform: scale(1); }
  .expand-map-pin { display: grid; place-items: center; opacity: 0; transform: translateY(-16px) scale(.7); transition: opacity .35s ease .18s, transform .45s cubic-bezier(.22,1,.36,1) .18s; }
  .expand-map.expanded .expand-map-pin { opacity: 1; transform: translateY(0) scale(1); }
  .expand-map-content { position: relative; z-index: 2; height: 100%; display: flex; flex-direction: column; justify-content: space-between; padding: 20px; }
  .expand-map-location { transition: transform .35s cubic-bezier(.22,1,.36,1); }
  .expand-map:hover .expand-map-location { transform: translateX(4px); }
  .expand-map-coordinates { max-height: 0; opacity: 0; overflow: hidden; transition: max-height .3s ease, opacity .3s ease; }
  .expand-map.expanded .expand-map-coordinates { max-height: 40px; opacity: 1; }
  .expand-map-line { height: 1px; width: 38%; transform-origin: left; background: linear-gradient(90deg, rgba(148,116,81,.75), rgba(196,165,124,.45), transparent); transition: width .4s ease; }
  .expand-map:hover .expand-map-line, .expand-map.expanded .expand-map-line { width: 100%; }
  .toast { position: fixed; bottom: 32px; right: 32px; z-index: 9990; background: #3d2f2a; color: #faf7f2; padding: 16px 24px; border-radius: 8px; font-size: .875rem; transform: translateY(100px); opacity: 0; transition: transform .5s cubic-bezier(.22,1,.36,1), opacity .4s ease; }
  .toast.show { transform: translateY(0); opacity: 1; }
  .stat-number { font-family: 'Playfair Display', Georgia, serif; font-variant-numeric: tabular-nums; }
  .quote-mark { font-family: 'Playfair Display', serif; font-size: 5.5rem; line-height: 1; color: #e8d9c2; }
  @media (pointer:fine) {
    .cursor-dot { position: fixed; width: 8px; height: 8px; background: #c96e54; border-radius: 50%; pointer-events: none; z-index: 9998; mix-blend-mode: multiply; }
    .cursor-ring { position: fixed; width: 40px; height: 40px; border: 1px solid rgba(201,110,84,.3); border-radius: 50%; pointer-events: none; z-index: 9997; transition: width .3s ease, height .3s ease, border-color .3s ease; }
    .cursor-ring.hovering { width: 60px; height: 60px; border-color: rgba(201,110,84,.5); }
  }
`;

function pageShell(title: string, active: PageKey, content: string) {
  return `<!DOCTYPE html>
<html lang="ro">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <base target="_parent">
  <title>${title}</title>
  <link rel="stylesheet" href="/salon-tailwind.css">
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400;1,500&family=Inter:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400&display=swap" rel="stylesheet">
  <script>
    tailwind.config = { theme: { extend: { colors: {
      blush: { 50: '#fdf6f4', 100: '#f9ebe6', 200: '#f2d5cc', 300: '#e8b5a6', 400: '#d98e7a', 500: '#c96e54', 600: '#b55a42', 700: '#964838', 800: '#7d3d32', 900: '#68352d' },
      champagne: { 50: '#fdfcfa', 100: '#faf6ef', 200: '#f3eadc', 300: '#e8d9c2', 400: '#d6bf9e', 500: '#c4a57c', 600: '#b08f64', 700: '#947451', 800: '#7a6048', 900: '#65503e' },
      ivory: { 50: '#fefefe', 100: '#fdfcfa', 200: '#faf7f2', 300: '#f4efe6', 400: '#ece4d6', 500: '#e0d4c2', 600: '#d4c4ad', 700: '#c4b098', 800: '#b09a82', 900: '#96836d' }
    }, fontFamily: { serif: ['Playfair Display', 'Cormorant Garamond', 'Georgia', 'serif'], display: ['Cormorant Garamond', 'Playfair Display', 'Georgia', 'serif'], sans: ['Inter', 'system-ui', 'sans-serif'] } } } };
  </script>
  <style>${css}</style>
</head>
<body class="bg-ivory-200/50">
  <div class="loader-screen" id="loader"><p class="loader-text">SALON ALEXIA</p></div>
  <div class="progress-bar" id="progressBar" style="width:0%"></div>
  <div class="cursor-dot hidden lg:block" id="cursorDot"></div>
  <div class="cursor-ring hidden lg:block" id="cursorRing"></div>
  ${nav(active)}
  ${content}
  ${footer()}
  <div class="toast" id="toast"><span id="toastMessage">Cererea a fost trimisă.</span></div>
  <script>${clientScript()}</script>
</body>
</html>`;
}

function pageHero(kicker: string, title: string, copy: string, image: string) {
  return `
  <section class="relative min-h-[72vh] flex items-center justify-center overflow-hidden grain-overlay">
    <div class="absolute inset-0 z-0" id="heroBg" style="background-image:url('${image}');background-size:cover;background-position:center 42%;will-change:transform"></div>
    <div class="absolute inset-0 z-[1] bg-gradient-to-b from-black/30 via-black/20 to-black/60"></div>
    <div class="relative z-10 text-center px-6 max-w-5xl mx-auto pt-20">
      <div class="floral-divider mb-8 fade-up"><span class="text-white/70 text-xs tracking-[0.4em] font-light uppercase">${kicker}</span></div>
      <h1 class="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light text-white leading-[0.9] tracking-tight text-shadow-soft mb-8 fade-up fade-up-delay-1">${title}</h1>
      <p class="text-white/85 text-base sm:text-lg lg:text-xl font-light max-w-3xl mx-auto leading-relaxed fade-up fade-up-delay-2">${copy}</p>
    </div>
  </section>`;
}

function homeContent() {
  return `
  <section class="relative min-h-screen flex items-center justify-center overflow-hidden grain-overlay">
    <div class="absolute inset-0 z-0" id="heroBg" style="background-image:url('${heroImage}');background-size:cover;background-position:center 30%;will-change:transform"></div>
    <div class="absolute inset-0 z-[1] bg-gradient-to-b from-black/25 via-black/15 to-black/55"></div>
    <div class="absolute inset-0 z-[1] bg-gradient-to-r from-black/20 via-transparent to-black/20"></div>
    <div class="relative z-10 text-center px-6 max-w-5xl mx-auto pt-20">
      <div class="floral-divider mb-8 fade-up"><span class="text-white/70 text-xs tracking-[0.4em] font-light uppercase">Salon de evenimente</span></div>
      <h1 class="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-light text-white leading-[0.9] tracking-tight text-shadow-soft mb-8 fade-up fade-up-delay-1">
        Salonul unde<br><span class="italic font-normal">ziua ta</span> prinde formă
      </h1>
      <p class="text-white/85 text-base sm:text-lg lg:text-xl font-light max-w-3xl mx-auto leading-relaxed mb-12 fade-up fade-up-delay-2">Salon Alexia este cadrul elegant pentru nunți, cumătrii, botezuri, cununii în aer liber și evenimente private pregătite cu grijă până la ultimul detaliu.</p>
      <div class="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 fade-up fade-up-delay-3">
        <a href="/servicii" class="btn-filled relative z-10 px-10 py-4 bg-white/10 backdrop-blur-sm border border-white/30 text-white text-sm tracking-[0.2em] font-light uppercase">Vezi salonul</a>
        <a href="/contact/" class="btn-filled relative z-10 px-10 py-4 bg-white/10 backdrop-blur-sm border border-white/30 text-white text-sm tracking-[0.2em] font-light uppercase">Contact</a>
      </div>
    </div>
    <div class="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-white/50 text-[10px] tracking-[0.35em] uppercase">Scroll</div>
  </section>

  <section id="about" class="py-24 lg:py-36 bg-white relative overflow-hidden">
    <div class="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
      <div class="relative scale-in">
        <img src="${alexiaExteriorImage}" alt="Exterior Salon Alexia" class="w-full aspect-[4/5] object-cover">
        <div class="absolute -bottom-6 -right-6 bg-ivory-100 p-8 max-w-xs hidden md:block">
          <p class="font-display text-3xl text-ivory-900 leading-none mb-3">Până la 400 de invitați</p>
          <p class="text-sm text-ivory-700 leading-relaxed">Sală elegantă, grădină de vară, terasă, pavilion și parcare proprie.</p>
        </div>
      </div>
      <div>
        <div class="floral-divider mb-8 fade-up"><span class="text-ivory-700 text-xs tracking-[0.35em] uppercase">Povestea noastră</span></div>
        <h2 class="font-display text-5xl lg:text-6xl font-light text-ivory-900 leading-[1.05] mb-8 fade-up fade-up-delay-1">Un salon construit pentru momentele mari din familie.</h2>
        <div class="space-y-5 text-ivory-700 leading-relaxed fade-up fade-up-delay-2">
          <p>În 2015, visul Salon Alexia a devenit realitate: un spațiu versatil și rafinat, gândit pentru evenimente care se trăiesc intens și se țin minte cu drag.</p>
          <p>De la sală și terasă până la pavilionul pentru cununii în aer liber, fiecare zonă a fost creată pentru confort, eleganță și organizare fără stres.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="py-24 lg:py-32">
    <div class="max-w-7xl mx-auto px-6 lg:px-10">
      <div class="text-center max-w-3xl mx-auto mb-16">
        <div class="floral-divider mb-8 fade-up"><span class="text-ivory-700 text-xs tracking-[0.35em] uppercase">Experiența Salon Alexia</span></div>
        <h2 class="font-display text-5xl lg:text-6xl font-light text-ivory-900 leading-[1.05] mb-6 fade-up fade-up-delay-1">Tot ce ai nevoie pentru o zi organizată cap-coadă.</h2>
      </div>
      <div class="grid md:grid-cols-3 gap-6 stagger-children">
        <article class="service-card bg-white border border-ivory-300/60 overflow-hidden"><img src="${alexiaEventImage}" alt="Sală de evenimente Salon Alexia" class="w-full aspect-[4/3] object-cover"><div class="p-8"><h3 class="font-display text-3xl text-ivory-900 mb-4">Sală de evenimente</h3><p class="text-ivory-700 leading-relaxed">Capacitate până la 400 de invitați, meniu elaborat și coordonare dedicată.</p></div></article>
        <article class="service-card bg-white border border-ivory-300/60 overflow-hidden"><img src="${alexiaPavilionImage}" alt="Pavilion Salon Alexia" class="w-full aspect-[4/3] object-cover"><div class="p-8"><h3 class="font-display text-3xl text-ivory-900 mb-4">Pavilion în aer liber</h3><p class="text-ivory-700 leading-relaxed">Cadru special pentru cununii civile sau religioase sub cerul liber.</p></div></article>
        <article class="service-card bg-white border border-ivory-300/60 overflow-hidden"><img src="${alexiaPrivateImage}" alt="Eveniment privat Salon Alexia" class="w-full aspect-[4/3] object-cover"><div class="p-8"><h3 class="font-display text-3xl text-ivory-900 mb-4">Evenimente private</h3><p class="text-ivory-700 leading-relaxed">Aniversări, zile onomastice, botezuri și reuniuni de familie adaptate stilului tău.</p></div></article>
      </div>
      <div class="text-center mt-12"><a href="/servicii" class="btn-primary relative z-10 inline-block px-10 py-4 border border-ivory-900 text-ivory-900 text-sm tracking-[0.2em] uppercase">Servicii</a></div>
    </div>
  </section>

  ${miniGallery()}
  ${reviewsPreview()}
  ${faqSection()}
  ${contactSection()}
`;
}

function miniGallery() {
  return `
  <section class="sticky-gallery py-3 bg-ivory-100">
    <div class="grid gap-2 lg:hidden">
      <figure class="w-full"><img src="${alexiaEventImage}" alt="Sala de evenimente Salon Alexia" class="w-full h-80 align-bottom object-cover"></figure>
      <figure class="w-full"><img src="${alexiaPavilionImage}" alt="Pavilion Salon Alexia" class="w-full h-80 align-bottom object-cover"></figure>
      <figure class="w-full"><img src="${curtePavilionImage1}" alt="Curte Salon Alexia" class="w-full h-80 align-bottom object-cover"></figure>
      <figure class="w-full"><img src="${curteLeaganImage}" alt="Leagan in curtea Salon Alexia" class="w-full h-80 align-bottom object-cover"></figure>
      <figure class="w-full"><img src="${homeGalleryLobbyImage}" alt="Interior Salon Alexia" class="w-full h-80 align-bottom object-cover"></figure>
      <figure class="w-full"><img src="${curteLogoFloriImage}" alt="Logo in curtea Salon Alexia" class="w-full h-80 align-bottom object-cover"></figure>
      <figure class="w-full"><img src="${curteBarImage}" alt="Zona de bar Salon Alexia" class="w-full h-80 align-bottom object-cover"></figure>
    </div>
    <div class="hidden lg:grid lg:grid-cols-12 gap-2">
      <div class="grid gap-2 lg:col-span-4">
        <figure class="w-full"><img src="${alexiaEventImage}" alt="Sala de evenimente Salon Alexia" class="w-full h-80 lg:h-96 align-bottom object-cover"></figure>
        <figure class="w-full"><img src="${curtePavilionImage1}" alt="Pavilion in curtea Salon Alexia" class="w-full h-80 lg:h-96 align-bottom object-cover"></figure>
        <figure class="w-full"><img src="${homeGalleryLobbyImage}" alt="Lobby Salon Alexia" class="w-full h-80 lg:h-96 align-bottom object-cover"></figure>
        <figure class="w-full"><img src="${curteLogoFloriImage}" alt="Logo in curtea Salon Alexia" class="w-full h-80 lg:h-96 align-bottom object-cover"></figure>
        <figure class="w-full"><img src="${homeGalleryAlleyImage}" alt="Alee Salon Alexia" class="w-full h-80 lg:h-96 align-bottom object-cover"></figure>
      </div>
      <div class="grid gap-2 lg:sticky lg:top-0 lg:h-screen lg:col-span-4 lg:grid-rows-3">
        <figure class="w-full h-80 lg:h-full"><img src="${alexiaPavilionImage}" alt="Pavilion Salon Alexia" class="h-full w-full align-bottom object-cover"></figure>
        <figure class="w-full h-80 lg:h-full"><img src="${curteSalaTerasaImage}" alt="Spatiu de mese in curte" class="h-full w-full align-bottom object-cover"></figure>
        <figure class="w-full h-80 lg:h-full"><img src="${salonPageSalonImage}" alt="Decor interior Salon Alexia" class="h-full w-full align-bottom object-cover"></figure>
      </div>
      <div class="grid gap-2 lg:col-span-4">
        <figure class="w-full"><img src="${curteLeaganImage}" alt="Leagan in curtea Salon Alexia" class="w-full h-80 lg:h-96 align-bottom object-cover"></figure>
        <figure class="w-full"><img src="${curtePavilionImage2}" alt="Detaliu pavilion Salon Alexia" class="w-full h-80 lg:h-96 align-bottom object-cover"></figure>
        <figure class="w-full"><img src="${alexiaPrivateImage}" alt="Eveniment privat Salon Alexia" class="w-full h-80 lg:h-96 align-bottom object-cover"></figure>
        <figure class="w-full"><img src="${curteBarImage}" alt="Zona de bar Salon Alexia" class="w-full h-80 lg:h-96 align-bottom object-cover"></figure>
        <figure class="w-full"><img src="${alexiaExteriorImage}" alt="Exterior Salon Alexia" class="w-full h-80 lg:h-96 align-bottom object-cover"></figure>
      </div>
    </div>
  </section>`;
}
function reviewsPreview() {
  return `
  <section class="py-24 lg:py-32">
    <div class="max-w-7xl mx-auto px-6 lg:px-10">
      <div class="text-center max-w-3xl mx-auto mb-16">
        <div class="floral-divider mb-8 fade-up"><span class="text-ivory-700 text-xs tracking-[0.35em] uppercase">Recenzii</span></div>
        <h2 class="font-display text-5xl lg:text-6xl font-light text-ivory-900 leading-[1.05] fade-up fade-up-delay-1">Încrederea se simte în fiecare detaliu.</h2>
      </div>
      <div class="grid md:grid-cols-3 gap-6 stagger-children">
        ${reviewCard('Totul a fost organizat impecabil, de la meniu până la ultimul detaliu din sală.', 'Familia M.')}
        ${reviewCard('Un salon elegant, oameni calzi și o echipă care știe să țină evenimentul sub control.', 'Andreea')}
        ${reviewCard('Atmosfera a fost exact ce ne-am dorit: rafinată, relaxată și foarte bine coordonată.', 'Cristina & Paul')}
      </div>
    </div>
  </section>`;
}

function reviewCard(copy: string, name: string) {
  return `<article class="testimonial-card bg-white p-8 border border-ivory-300/60"><p class="quote-mark">“</p><p class="text-ivory-700 leading-relaxed mb-6">${copy}</p><p class="font-display text-2xl text-ivory-900">${name}</p></article>`;
}

function faqSection() {
  return `
  <section class="py-24 lg:py-32 bg-ivory-100 border-y border-ivory-300/60">
    <div class="max-w-5xl mx-auto px-6 lg:px-10">
      <div class="text-center max-w-3xl mx-auto mb-14">
        <div class="floral-divider mb-8 fade-up"><span class="text-ivory-700 text-xs tracking-[0.35em] uppercase">FAQ</span></div>
        <h2 class="font-display text-5xl lg:text-6xl font-light text-ivory-900 leading-[1.05] fade-up fade-up-delay-1">Întrebări frecvente</h2>
      </div>
      <div class="space-y-3 stagger-children">
        ${faqItem('Pentru ce tipuri de evenimente se poate rezerva salonul?', 'Salon Alexia poate găzdui nunți, cumătrii, botezuri, cununii, aniversări, zile onomastice și evenimente private, cu pachete adaptate fiecărui eveniment.')}
        ${faqItem('Care este capacitatea sălii?', 'Sala de evenimente are capacitate de până la 400 de invitați, în funcție de configurația aleasă și de tipul evenimentului.')}
        ${faqItem('Se pot organiza cununii în aer liber?', 'Da. Pavilionul este pregătit pentru cununii civile sau religioase în aer liber, cu logistică asigurată de echipa Salon Alexia.')}
        ${faqItem('Oferiți și servicii de catering?', 'Da. Serviciile de catering sunt disponibile la domiciliu, la salon sau la locația indicată, cu livrare în zona Moldovei.')}
        ${faqItem('Cum pot verifica disponibilitatea?', 'Cel mai simplu este să completezi formularul de contact sau să suni la 0746 074 130. Revenim cu detalii despre disponibilitate, pachete și programare.')}
      </div>
    </div>
  </section>`;
}

function faqItem(question: string, answer: string) {
  return `<details class="faq-item bg-white/80 border border-ivory-300/70 px-6 lg:px-8 py-5">
    <summary class="flex items-center gap-6 font-display text-2xl lg:text-3xl text-ivory-900">${question}</summary>
    <p class="pt-4 pr-8 text-ivory-700 leading-relaxed">${answer}</p>
  </details>`;
}

function contactSection() {
  return `
  <section id="contact" class="py-24 lg:py-36 relative overflow-hidden">
    <div class="absolute inset-0 z-0">
      <div class="absolute inset-0 bg-[#2f2925]"></div>
      <div class="absolute -top-24 -left-20 w-[520px] h-[520px] bg-champagne-300/25 rounded-full blur-3xl"></div>
      <div class="absolute top-1/4 right-0 w-[620px] h-[620px] bg-ivory-300/18 rounded-full blur-3xl"></div>
      <div class="absolute -bottom-32 left-1/3 w-[560px] h-[560px] bg-champagne-500/12 rounded-full blur-3xl"></div>
      <div class="absolute inset-0 bg-gradient-to-r from-[#2f2925]/96 via-[#3d342f]/88 to-[#2f2925]/94 backdrop-blur-[2px]"></div>
      <div class="absolute inset-0 opacity-[0.08]" style="background-image: linear-gradient(rgba(250,247,242,.22) 1px, transparent 1px), linear-gradient(90deg, rgba(250,247,242,.18) 1px, transparent 1px); background-size: 72px 72px;"></div>
    </div>
    <div class="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-14 items-start">
      <div>
        <div class="floral-divider mb-8 fade-up"><span class="text-white/50 text-xs tracking-[0.35em] uppercase">Contact</span></div>
        <h2 class="font-display text-5xl lg:text-6xl font-light text-white leading-[1.05] mb-6 fade-up fade-up-delay-1">Spune-ne ce eveniment pregătești.</h2>
        <p class="text-white/70 leading-relaxed mb-10 fade-up fade-up-delay-2">Aici găsești formularul și datele de contact. Revenim cu detalii pentru salon, pachete, disponibilitate sau catering.</p>
        <div class="grid sm:grid-cols-2 gap-6 stagger-children">
          <div class="border border-white/15 p-6"><p class="text-white/40 text-[10px] tracking-[0.3em] uppercase mb-3">Locație</p><p class="text-white/80 text-sm leading-relaxed">Fălticeni, Suceava<br>Acoperire catering: zona Moldovei</p></div>
          <div class="border border-white/15 p-6"><p class="text-white/40 text-[10px] tracking-[0.3em] uppercase mb-3">Telefon</p><p class="text-white/80 text-sm">0746 074 130</p></div>
          <div class="border border-white/15 p-6"><p class="text-white/40 text-[10px] tracking-[0.3em] uppercase mb-3">Email</p><p class="text-white/80 text-sm">contact@salonalexia.ro</p></div>
          <div class="border border-white/15 p-6"><p class="text-white/40 text-[10px] tracking-[0.3em] uppercase mb-3">Program</p><p class="text-white/80 text-sm">07:00 - 19:00</p></div>
        </div>
        <div class="mt-8 flex flex-col sm:flex-row items-center justify-center gap-5 fade-up fade-up-delay-3">
          <a href="${mapsSearchUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary relative z-10 inline-flex items-center justify-center px-10 py-4 border border-white/30 text-white text-sm tracking-[0.2em] font-light uppercase hover:border-white min-w-[220px]">Deschide harta</a>
          ${socialLinks('center')}
        </div>
      </div>
      <form id="contactForm" class="space-y-6 fade-up fade-up-delay-3">
        <div class="grid md:grid-cols-2 gap-6">
          <div class="relative"><input type="text" id="name" required placeholder=" " class="form-input w-full px-5 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-sm text-white placeholder-transparent text-sm font-light"><label for="name" class="floating-label text-white/50">Nume și prenume</label></div>
          <div class="relative"><input type="tel" id="phone" required placeholder=" " class="form-input w-full px-5 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-sm text-white placeholder-transparent text-sm font-light"><label for="phone" class="floating-label text-white/50">Număr de telefon</label></div>
        </div>
        <div class="relative">
          <select id="serviceChoice" required class="form-input w-full px-5 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-sm text-white/75 text-sm font-light appearance-none cursor-pointer">
            <option value="" class="text-ivory-900">Selectează serviciul</option>
            <option value="salon" class="text-ivory-900">Salon</option>
            <option value="catering" class="text-ivory-900">Catering</option>
          </select>
        </div>
        <div class="relative"><textarea id="message" rows="5" required placeholder=" " class="form-input w-full px-5 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-sm text-white placeholder-transparent text-sm font-light resize-none"></textarea><label for="message" class="floating-label text-white/50" style="top:22px">Descriere eveniment</label></div>
        <div class="text-center pt-4"><button type="submit" class="btn-filled relative z-10 inline-block px-14 py-4 bg-white/10 backdrop-blur-sm border border-white/30 text-white text-sm tracking-[0.2em] font-light uppercase">Trimite cererea</button></div>
        <div class="pt-5">
          <div id="expandMap" class="expand-map" role="button" tabindex="0" aria-label="Extinde harta Salon Alexia">
            <div class="absolute inset-0 bg-gradient-to-br from-[#faf7f2] via-[#f4efe6] to-[#e8d9c2]"></div>
            <div class="expand-map-grid"></div>
            <div class="expand-map-roads">
              <svg preserveAspectRatio="none" viewBox="0 0 360 310">
                <line class="expand-map-road" x1="0" y1="108" x2="360" y2="108"></line>
                <line class="expand-map-road" x1="0" y1="202" x2="360" y2="202"></line>
                <line class="expand-map-road" x1="108" y1="0" x2="108" y2="310"></line>
                <line class="expand-map-road" x1="252" y1="0" x2="252" y2="310"></line>
                <line class="expand-map-road thin" x1="0" y1="62" x2="360" y2="62"></line>
                <line class="expand-map-road thin" x1="0" y1="155" x2="360" y2="155"></line>
                <line class="expand-map-road thin" x1="0" y1="248" x2="360" y2="248"></line>
                <line class="expand-map-road thin" x1="54" y1="0" x2="54" y2="310"></line>
                <line class="expand-map-road thin" x1="162" y1="0" x2="162" y2="310"></line>
                <line class="expand-map-road thin" x1="306" y1="0" x2="306" y2="310"></line>
              </svg>
            </div>
            <div class="expand-map-buildings">
              <span class="map-building" style="top:40%;left:10%;width:15%;height:20%"></span>
              <span class="map-building" style="top:15%;left:35%;width:12%;height:15%"></span>
              <span class="map-building" style="top:70%;left:75%;width:18%;height:18%"></span>
              <span class="map-building" style="top:20%;right:10%;width:10%;height:25%"></span>
            </div>
            <div class="expand-map-pin">
              <svg width="38" height="38" viewBox="0 0 24 24" fill="none" style="filter:drop-shadow(0 8px 18px rgba(61,47,42,.25))">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" fill="#947451"></path>
                <circle cx="12" cy="9" r="2.5" fill="#faf7f2"></circle>
              </svg>
            </div>
            <div class="expand-map-content">
              <div class="flex items-start justify-between">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#947451" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter">
                  <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"></polygon>
                  <line x1="9" x2="9" y1="3" y2="18"></line>
                  <line x1="15" x2="15" y1="6" y2="21"></line>
                </svg>
                <div class="flex items-center gap-2 border border-ivory-600/50 bg-white/45 px-3 py-1">
                  <span class="h-1.5 w-1.5 bg-champagne-700"></span>
                  <span class="text-[10px] font-medium text-ivory-900 tracking-[0.22em] uppercase">Locație</span>
                </div>
              </div>
              <div>
                <h3 class="expand-map-location text-ivory-900 font-medium text-sm tracking-tight">Salon Alexia</h3>
                <p class="expand-map-coordinates text-ivory-800 text-xs font-mono mt-1">Strada 13 Decembrie nr. 25A, Fălticeni, Suceava</p>
                <div class="expand-map-line mt-3"></div>
              </div>
            </div>
          </div>
          <p class="mt-3 text-center text-white/40 text-[10px] tracking-[0.22em] uppercase">Apasă pe hartă pentru extindere</p>
        </div>
      </form>
    </div>
  </section>`;
}

function contactContent() {
  return `
  <section class="pt-32 lg:pt-40 pb-0 bg-ivory-100">
    <div class="max-w-5xl mx-auto px-6 lg:px-10 text-center">
      <div class="floral-divider mb-6 fade-up"><span class="text-ivory-700 text-xs tracking-[0.35em] uppercase">Contact Salon Alexia</span></div>
      <h1 class="font-display text-5xl sm:text-6xl lg:text-7xl font-light text-ivory-900 leading-[0.95] mb-5 fade-up fade-up-delay-1">Hai să vorbim despre evenimentul tău.</h1>
    </div>
  </section>
  ${contactSection()}`;
}

function serviciiContent() {
  return `
  <section class="pt-32 lg:pt-40 pb-8 bg-ivory-100">
    <div class="max-w-5xl mx-auto px-6 lg:px-10 text-center">
      <div class="floral-divider mb-6 fade-up"><span class="text-ivory-700 text-xs tracking-[0.35em] uppercase">Servicii Salon Alexia</span></div>
      <h1 class="font-display text-5xl sm:text-6xl lg:text-7xl font-light text-ivory-900 leading-[0.95] mb-5 fade-up fade-up-delay-1">Cu ce te putem ajuta?</h1>
      <p class="text-ivory-700 text-base lg:text-lg leading-relaxed max-w-3xl mx-auto fade-up fade-up-delay-2">Intră direct în zona potrivită pentru evenimentul tău: salon pentru nunți, cumătrii și petreceri sau catering pentru livrare și servicii dedicate.</p>
    </div>
  </section>
  <section class="pt-6 pb-20 lg:pt-8 lg:pb-28 bg-ivory-100 border-b border-ivory-300/50">
    <div class="max-w-7xl mx-auto px-6 lg:px-10">
      <div class="grid md:grid-cols-2 gap-8 stagger-children">
        <a href="/servicii/salon" class="service-card group block overflow-hidden bg-white border border-ivory-300/60">
          <div class="overflow-hidden bg-ivory-200">
            <img src="${serviciiSalonCardImage}" alt="Alege serviciile de salon" class="w-full aspect-[4/3] object-cover">
          </div>
          <div class="p-8 lg:p-10 bg-white">
            <p class="text-ivory-700 text-[10px] tracking-[0.35em] uppercase mb-4">Salon Alexia</p>
            <h3 class="font-display text-5xl text-ivory-900 leading-none mb-5">Salon</h3>
            <p class="text-ivory-700 leading-relaxed mb-7">Nunți, cumătrii, botezuri, cununii în aer liber, zile onomastice și evenimente private.</p>
            <span class="inline-block px-7 py-3 border border-ivory-900/40 text-ivory-900 text-xs tracking-[0.2em] uppercase group-hover:bg-ivory-900 group-hover:text-white transition-colors">Intră pe pagina Salon</span>
          </div>
        </a>
        <a href="/servicii/catering" class="service-card group block overflow-hidden bg-white border border-ivory-300/60">
          <div class="overflow-hidden bg-ivory-200">
            <img src="${serviciiCateringCardImage}" alt="Alege serviciile de catering" class="w-full aspect-[4/3] object-cover">
          </div>
          <div class="p-8 lg:p-10 bg-white">
            <p class="text-ivory-700 text-[10px] tracking-[0.35em] uppercase mb-4">Livrare și servire</p>
            <h3 class="font-display text-5xl text-ivory-900 leading-none mb-5">Catering</h3>
            <p class="text-ivory-700 leading-relaxed mb-7">Catering la domiciliu, la salon, pentru evenimente private și servicii pentru înmormântări.</p>
            <span class="inline-block px-7 py-3 border border-ivory-900/40 text-ivory-900 text-xs tracking-[0.2em] uppercase group-hover:bg-ivory-900 group-hover:text-white transition-colors">Intră pe pagina Catering</span>
          </div>
        </a>
      </div>
    </div>
  </section>
  ${contactSection()}`;
}

function salonServiceContent() {
  return `
  <section class="pt-32 lg:pt-40 pb-8 bg-ivory-100">
    <div class="max-w-5xl mx-auto px-6 lg:px-10 text-center">
      <div class="floral-divider mb-6 fade-up"><span class="text-ivory-700 text-xs tracking-[0.35em] uppercase">Salon Alexia</span></div>
      <h1 class="font-display text-5xl sm:text-6xl lg:text-7xl font-light text-ivory-900 leading-[0.95] mb-5 fade-up fade-up-delay-1">Salon pentru evenimente memorabile</h1>
    </div>
  </section>
  <section class="pt-6 pb-20 lg:pt-8 lg:pb-28 bg-ivory-100">
    <div class="max-w-7xl mx-auto px-6 lg:px-10">
      <div class="grid md:grid-cols-2 gap-8 lg:gap-10 mb-12 stagger-children">
        <article class="service-card bg-white border border-ivory-300/60 overflow-hidden">
          <img src="${salonPageSalonImage}" alt="Salon pentru nunți și cumătrii" class="w-full aspect-[4/3] object-cover">
          <div class="p-8 lg:p-10"><p class="text-[10px] tracking-[0.3em] uppercase text-blush-500 mb-4">Salon</p><h2 class="font-display text-4xl text-ivory-900 mb-5">Nunți, cumătrii, botezuri și zile onomastice</h2><p class="text-ivory-700 leading-relaxed">O sală elegantă pentru până la 400 de invitați, gândită pentru evenimente de familie trăite cu bucurie, rafinament și coordonare atentă.</p></div>
        </article>
        <article class="service-card bg-white border border-ivory-300/60 overflow-hidden">
          <img src="${salonPagePavilionImage}" alt="Pavilion pentru cununii în aer liber" class="w-full aspect-[4/3] object-cover">
          <div class="p-8 lg:p-10"><p class="text-[10px] tracking-[0.3em] uppercase text-blush-500 mb-4">Pavilion</p><h2 class="font-display text-4xl text-ivory-900 mb-5">Cununii civile și religioase în aer liber</h2><p class="text-ivory-700 leading-relaxed">Un cadru luminos și discret pentru cununii sub cerul liber, cu atmosferă naturală și logistică pregătită de echipa noastră.</p></div>
        </article>
      </div>
      <div class="text-center max-w-3xl mx-auto mb-12">
        <div class="floral-divider mb-8 fade-up"><span class="text-ivory-700 text-xs tracking-[0.35em] uppercase">Pentru cei care aleg răsfățul</span></div>
        <h2 class="font-display text-4xl lg:text-5xl font-light text-ivory-900 leading-[1.05] fade-up fade-up-delay-1">Detalii care fac evenimentul complet.</h2>
      </div>
      <div class="grid md:grid-cols-4 gap-6 stagger-children">
        <div class="bg-white/80 border border-ivory-300/60 p-8"><h3 class="font-display text-3xl text-ivory-900 mb-4">Aranjamente florale</h3><p class="text-ivory-700 leading-relaxed">Decorul mesei și al spațiului este gândit pentru o atmosferă elegantă și coerentă.</p></div>
        <div class="bg-white/80 border border-ivory-300/60 p-8"><h3 class="font-display text-3xl text-ivory-900 mb-4">Bufet rece</h3><p class="text-ivory-700 leading-relaxed">Brânzeturi, aperitive și platouri prezentate rafinat pentru primirea invitaților.</p></div>
        <div class="bg-white/80 border border-ivory-300/60 p-8"><h3 class="font-display text-3xl text-ivory-900 mb-4">Dozator de bere</h3><p class="text-ivory-700 leading-relaxed">Un plus de confort pentru invitați și servire relaxată pe durata petrecerii.</p></div>
        <div class="bg-white/80 border border-ivory-300/60 p-8"><h3 class="font-display text-3xl text-ivory-900 mb-4">Grădină de vară</h3><p class="text-ivory-700 leading-relaxed">Spațiu exterior potrivit pentru momente foto, pauze și atmosferă de sezon.</p></div>
      </div>
      <div class="text-center mt-12">
        <a href="/galerie" class="btn-primary relative z-10 inline-block px-10 py-4 border border-ivory-900 text-ivory-900 text-sm tracking-[0.2em] uppercase">Vezi galeria salonului</a>
      </div>
    </div>
  </section>
  ${contactSection()}`;
}

function cateringServiceContent() {
  return `
  <section class="pt-32 lg:pt-40 pb-8 bg-ivory-100">
    <div class="max-w-5xl mx-auto px-6 lg:px-10 text-center">
      <div class="floral-divider mb-6 fade-up"><span class="text-ivory-700 text-xs tracking-[0.35em] uppercase">Catering Salon Alexia</span></div>
      <h1 class="font-display text-5xl sm:text-6xl lg:text-7xl font-light text-ivory-900 leading-[0.95] mb-5 fade-up fade-up-delay-1">Catering pentru evenimente și livrare</h1>
    </div>
  </section>
  <section class="pt-6 pb-20 lg:pt-8 lg:pb-28 bg-ivory-100">
    <div class="max-w-7xl mx-auto px-6 lg:px-10">
      <div class="grid md:grid-cols-2 gap-8 lg:gap-10 stagger-children">
        <article class="service-card bg-white border border-ivory-300/60 p-8 lg:p-10"><p class="text-[10px] tracking-[0.3em] uppercase text-blush-500 mb-4">Catering</p><h2 class="font-display text-4xl text-ivory-900 mb-5">Catering la domiciliu și la salon</h2><p class="text-ivory-700 leading-relaxed mb-6">Din 2011, catering-ul este inima activității noastre. Deservim toată zona Moldovei cu livrare directă la domiciliu, la salon sau la orice locație indicată.</p><a href="/docs/licenta-catering.pdf" download class="btn-primary inline-flex px-8 py-3 border border-ivory-900 text-ivory-900 text-xs tracking-[0.2em] uppercase">Descarcă licența</a></article>
        <article class="service-card bg-white border border-ivory-300/60 p-8 lg:p-10"><p class="text-[10px] tracking-[0.3em] uppercase text-blush-500 mb-4">Respect</p><h2 class="font-display text-4xl text-ivory-900 mb-5">Servicii pentru înmormântare</h2><p class="text-ivory-700 leading-relaxed mb-5">În momente dificile, oferim catering pentru priveghiuri și pomeni cu discreție totală, preparate tradiționale și coordonare completă.</p><ul class="space-y-3 text-sm text-ivory-700"><li>Servire la domiciliu sau la locația indicată</li><li>Sensibilitate față de context</li><li>Coordonare completă</li></ul></article>
      </div>
      <div class="mt-10 grid md:grid-cols-2 gap-6 stagger-children">
        <div class="bg-white/80 border border-ivory-300/60 p-8"><h3 class="font-display text-3xl text-ivory-900 mb-4">Transport sigur</h3><p class="text-ivory-700 leading-relaxed">Flota proprie ne ajută să păstrăm temperatura și integritatea preparatelor până la locația stabilită.</p></div>
        <div class="bg-white/80 border border-ivory-300/60 p-8"><h3 class="font-display text-3xl text-ivory-900 mb-4">Zona Moldovei</h3><p class="text-ivory-700 leading-relaxed">Livrăm la domiciliu, la sala de evenimente sau la orice locație stabilită în zona Moldovei.</p></div>
      </div>
    </div>
  </section>
  ${contactSection()}`;
}

function galerieContent() {
  return `
  <section class="pt-32 lg:pt-40 pb-8 bg-ivory-100">
    <div class="max-w-5xl mx-auto px-6 lg:px-10 text-center">
      <div class="floral-divider mb-6 fade-up"><span class="text-ivory-700 text-xs tracking-[0.35em] uppercase">Galerie Salon Alexia</span></div>
      <h1 class="font-display text-5xl sm:text-6xl lg:text-7xl font-light text-ivory-900 leading-[0.95] mb-5 fade-up fade-up-delay-1">Spații, detalii și atmosferă</h1>
    </div>
  </section>
  <section class="pt-6 pb-20 lg:pt-8 lg:pb-28">
    <div class="max-w-7xl mx-auto px-6 lg:px-10">
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-4 stagger-children">
        ${galleryCategory('nunti', nuntiImage1, 'Decor de nunta la Salon Alexia', 'Nunti')}
        ${galleryCategory('curte', curtePavilionImage1, 'Curte Salon Alexia', 'Curte')}
        ${galleryCategory('catering', cateringImage, 'Catering Salon Alexia', 'Catering')}
      </div>
    </div>
  </section>
  <div class="gallery-modal" id="galleryModal" aria-hidden="true">
    <div class="max-w-7xl mx-auto px-6 lg:px-10 py-10 lg:py-14">
      <div class="flex items-center justify-between gap-6 mb-10">
        <div>
          <p class="text-ivory-700 text-[10px] tracking-[0.35em] uppercase mb-3">Galerie</p>
          <h2 class="font-display text-5xl lg:text-6xl text-ivory-900 font-light" id="galleryModalTitle">Nunți</h2>
        </div>
        <button type="button" id="galleryModalClose" class="w-12 h-12 border border-ivory-900/30 text-ivory-900 text-3xl leading-none hover:bg-ivory-900 hover:text-white transition-colors" aria-label="Închide galeria">&times;</button>
      </div>      ${galleryPanel('nunti', [
        [nuntiImage1, 'Decor masa nunta Salon Alexia'],
        [nuntiImage2, 'Aranjamente florale nunta Salon Alexia'],
        [nuntiImage3, 'Masa festiva nunta Salon Alexia'],
        [nuntiImage4, 'Candy bar nunta Salon Alexia'],
        [nuntiImage5, 'Pahare personalizate nunta'],
        [nuntiImage6, 'Lobby si primire nunta Salon Alexia'],
        [nuntiImage7, 'Exterior Salon Alexia pentru evenimente'],
        [nuntiImage8, 'Dansul mirilor la Salon Alexia'],
        [nuntiImage9, 'Miri la intrarea Salon Alexia'],
        [nuntiImage10, 'Sedinta foto miri Salon Alexia'],
        [nuntiImage11, 'Dans festiv cu fum greu'],
        [nuntiImage12, 'Decor floral si logo Salon Alexia'],
        [nuntiImage13, 'Moment festiv la Salon Alexia'],
        [nuntiImage14, 'Miri la Salon Alexia'],
        [nuntiImage15, 'Decor elegant pentru nunta']
      ])}      ${galleryPanel('curte', [
        [curtePavilionImage1, 'Pavilion în curtea Salon Alexia'],
        [curtePavilionImage2, 'Detaliu pavilion în curte'],
        [curtePavilionImage3, 'Pavilion și curte Salon Alexia'],
        [curteLeaganImage, 'Leagan in curtea Salon Alexia'],
        [curteLogoFloriImage, 'Logo Salon Alexia in curte'],
        [curteSalaTerasaImage, 'Spatiu de mese in curte'],
        [curteBarImage, 'Bar in zona de curte'],
        [alexiaPavilionImage, 'Pavilion Salon Alexia'],
        [homeGalleryLogoExteriorImage, 'Curte cu logo Salon Alexia'],
        [homeGalleryAlleyImage, 'Alee și curte Salon Alexia'],
        [alexiaExteriorImage, 'Exterior Salon Alexia'],
        [alexiaPrivateImage, 'Eveniment privat în curte']
      ])}
      ${galleryPanel('catering', [
        [cateringGalleryImage1, 'Platouri traditionale catering Salon Alexia'],
        [cateringGalleryImage2, 'Platou aperitive catering'],
        [cateringGalleryImage3, 'Platouri festive pentru catering'],
        [cateringGalleryImage4, 'Platou rece pregatit pentru eveniment'],
        [cateringGalleryImage5, 'Aperitive asortate pentru catering'],
        [cateringGalleryImage6, 'Flota catering Salon Alexia'],
        [cateringGalleryImage7, 'Aperitive elegante catering'],
        [cateringGalleryImage8, 'Finger food pentru evenimente'],
        [cateringGalleryImage9, 'Bufet fructe si deserturi'],
        [cateringGalleryImage10, 'Platou de fructe pentru eveniment']
      ])}
    </div>
  </div>
  ${contactSection()}`;
}

function galleryCategory(category: string, image: string, alt: string, label: string) {
  return `<button type="button" data-gallery-open="${category}" class="gallery-category relative aspect-[3/4] bg-white border border-ivory-300/60">
    <img src="${image}" alt="${alt}" class="absolute inset-0 w-full h-full object-cover">
    <div class="absolute inset-0 bg-gradient-to-t from-ivory-900/80 via-ivory-900/25 to-transparent"></div>
    <div class="absolute inset-x-0 bottom-0 p-8">
      <span class="block text-white/55 text-[10px] tracking-[0.35em] uppercase mb-4">Categorie</span>
      <span class="block font-display text-5xl text-white leading-none">${label}</span>
    </div>
  </button>`;
}

function galleryPanel(category: string, images: string[][]) {
  return `<div class="gallery-panel" data-gallery-panel="${category}">
    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      ${images.map(([image, alt]) => `<figure class="category-gallery-image aspect-[3/4] overflow-hidden bg-ivory-200"><img src="${image}" alt="${alt}" class="w-full h-full object-cover"></figure>`).join('')}
    </div>
  </div>`;
}

function galleryItem(image: string, alt: string, label: string) {
  return `<div class="gallery-item relative aspect-[3/4]"><img src="${image}" alt="${alt}" class="w-full h-full object-cover"><div class="gallery-overlay absolute inset-0 bg-ivory-900/45 flex items-end p-6"><span class="text-white text-sm tracking-[0.2em] uppercase">${label}</span></div></div>`;
}

function socialLinks(align: 'left' | 'right' | 'center' = 'left') {
  const justify = align === 'right' ? 'lg:justify-end' : align === 'center' ? 'justify-center' : '';
  return `<div class="flex items-center gap-3 ${justify}">
    <a href="${facebookUrl}" target="_blank" rel="noopener noreferrer" aria-label="Facebook Salon Alexia" class="inline-flex h-11 w-11 items-center justify-center border border-white/20 text-white/70 hover:text-white hover:border-white/45 transition-colors">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 8.5V6.75c0-.5.11-.86.34-1.08.23-.22.59-.33 1.08-.33H17V2.25A21.1 21.1 0 0 0 14.5 2c-1.25 0-2.25.37-3 1.1-.74.74-1.11 1.79-1.11 3.15V8.5H8v3.25h2.39V22h3.61V11.75h2.77l.44-3.25H14Z"/></svg>
    </a>
    <a href="${instagramUrl}" target="_blank" rel="noopener noreferrer" aria-label="Instagram Salon Alexia" class="inline-flex h-11 w-11 items-center justify-center border border-white/20 text-white/70 hover:text-white hover:border-white/45 transition-colors">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="square" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="0"></rect><circle cx="12" cy="12" r="4"></circle><path d="M17.5 6.5h.01"></path></svg>
    </a>
  </div>`;
}

function legacyFooter() {
  return `
  <footer class="bg-ivory-900 py-16 lg:py-20">
    <div class="max-w-7xl mx-auto px-6 lg:px-10">
      <div class="grid lg:grid-cols-3 gap-10 items-start">
        <div><p class="font-display text-3xl font-light text-white tracking-widest mb-3">SALON ALEXIA</p><p class="text-white/45 text-sm font-light leading-relaxed">Evenimente, salon și catering în Fălticeni, Suceava și zona Moldovei.</p></div>
        <div class="grid grid-cols-2 gap-4 text-sm">
          <a href="/#about" class="text-white/45 hover:text-white transition-colors">Despre noi</a>
          <a href="/servicii" class="text-white/45 hover:text-white transition-colors">Servicii</a>
          <a href="/galerie" class="text-white/45 hover:text-white transition-colors">Galerie</a>
          <a href="https://anpc.ro/sal/" target="_blank" rel="noreferrer" class="text-white/45 hover:text-white transition-colors">Soluționarea litigiilor ANPC</a>
          <a href="#" class="text-white/45 hover:text-white transition-colors">Termeni și condiții</a>
          <a href="#" class="text-white/45 hover:text-white transition-colors">Politica de cookies</a>
          <a href="#" class="text-white/45 hover:text-white transition-colors">Acord prelucrare date</a>
        </div>
        <div class="lg:text-right"><p class="text-white/40 text-[10px] tracking-[0.3em] uppercase mb-4">Contact</p><p class="text-white/70 text-sm leading-relaxed">Fălticeni, Suceava<br>Telefon: 0746 074 130<br>Email: contact@salonalexia.ro</p></div>
      </div>
      <div class="mt-12 pt-8 border-t border-white/10 flex flex-col lg:flex-row justify-between gap-4 text-xs text-white/30">
        <p>&copy; 2026 Salon Alexia. Toate drepturile rezervate.</p>
        <p>Legitimațiile de catering sunt disponibile pentru verificare. Lucrăm în conformitate cu normele de igienă și siguranță alimentară în vigoare.</p>
      </div>
    </div>
  </footer>`;
}

function footer() {
  return `
  <footer class="bg-ivory-900 py-16 lg:py-20">
    <div class="max-w-7xl mx-auto px-6 lg:px-10">
      <div class="grid lg:grid-cols-3 gap-10 items-start">
        <div>
          <div class="footer-brand mb-3">
            <img src="${brandLogoImage}" alt="" class="footer-brand-logo" aria-hidden="true">
            <p class="font-display text-3xl font-light text-white tracking-widest">SALON ALEXIA</p>
          </div>
          <p class="text-white/45 text-sm font-light leading-relaxed mb-5">Evenimente, salon si catering in Falticeni, Suceava si zona Moldovei.</p>
          ${socialLinks()}
        </div>
        <div class="grid grid-cols-2 gap-4 text-sm">
          <a href="/#about" class="text-white/45 hover:text-white transition-colors">Despre noi</a>
          <a href="/servicii/" class="text-white/45 hover:text-white transition-colors">Servicii</a>
          <a href="/galerie/" class="text-white/45 hover:text-white transition-colors">Galerie</a>
          <a href="https://anpc.ro/sal/" target="_blank" rel="noreferrer" class="text-white/45 hover:text-white transition-colors">Solutionarea litigiilor ANPC</a>
          <a href="/termeni-si-conditii/" class="text-white/45 hover:text-white transition-colors">Termeni si conditii</a>
          <a href="/politica-cookies/" class="text-white/45 hover:text-white transition-colors">Politica de cookies</a>
          <a href="/acord-prelucrare-date/" class="text-white/45 hover:text-white transition-colors">Acord prelucrare date</a>
        </div>
        <div class="lg:text-right">
          <p class="text-white/40 text-[10px] tracking-[0.3em] uppercase mb-4">Contact</p>
          <p class="text-white/70 text-sm leading-relaxed mb-5">Strada 13 Decembrie nr. 25A<br>Falticeni, Suceava<br>Telefon: 0746 074 130<br>Email: contact@salonalexia.ro</p>
          ${socialLinks('right')}
        </div>
      </div>
      <div class="mt-12 pt-8 border-t border-white/10 grid lg:grid-cols-2 gap-4 text-xs text-white/30">
        <p>&copy; 2026 Salon Alexia. Toate drepturile rezervate.</p>
        <p class="lg:text-right">RARES & RAZVAN SRL · CUI 16984980 · Nr. Reg. Com. J2004001222333</p>
      </div>
    </div>
  </footer>`;
}

function legalContent(title: string, intro: string, sections: string[]) {
  return `
  <section class="pt-32 lg:pt-40 pb-16 bg-ivory-100">
    <div class="max-w-5xl mx-auto px-6 lg:px-10">
      <div class="floral-divider mb-6 fade-up"><span class="text-ivory-700 text-xs tracking-[0.35em] uppercase">Salon Alexia</span></div>
      <h1 class="font-display text-5xl sm:text-6xl lg:text-7xl font-light text-ivory-900 leading-[0.95] mb-6 text-center fade-up fade-up-delay-1">${title}</h1>
      <p class="text-ivory-700 text-base lg:text-lg leading-relaxed max-w-3xl mx-auto text-center fade-up fade-up-delay-2">${intro}</p>
    </div>
  </section>
  <section class="pb-24 lg:pb-32 bg-ivory-100">
    <div class="max-w-5xl mx-auto px-6 lg:px-10 grid gap-6">
      <article class="bg-white/85 border border-ivory-300/70 p-8 lg:p-10">
        <p class="text-ivory-700 text-[10px] tracking-[0.3em] uppercase mb-4">Date de identificare</p>
        <div class="grid sm:grid-cols-2 gap-4 text-sm text-ivory-800">
          <p><strong class="text-ivory-900">Denumire:</strong> RARES & RAZVAN SRL</p>
          <p><strong class="text-ivory-900">CUI:</strong> 16984980</p>
          <p><strong class="text-ivory-900">Nr. Reg. Com.:</strong> J2004001222333</p>
          <p><strong class="text-ivory-900">EUID:</strong> ROONRC.J2004001222333</p>
          <p><strong class="text-ivory-900">Data infiintarii:</strong> 2004-11-26</p>
          <p><strong class="text-ivory-900">Adresa:</strong> Strada 13 Decembrie nr. 25A, Falticeni, Suceava</p>
        </div>
      </article>
      ${sections.map((section) => `<article class="bg-white/85 border border-ivory-300/70 p-8 lg:p-10 text-ivory-700 leading-relaxed">${section}</article>`).join('')}
      <div class="text-center pt-6">
        <a href="/contact/" class="btn-primary relative z-10 inline-block px-10 py-4 border border-ivory-900 text-ivory-900 text-sm tracking-[0.2em] uppercase">Contact</a>
      </div>
    </div>
  </section>`;
}

function termsContent() {
  return legalContent('Termeni si conditii', 'Acesti termeni stabilesc regulile generale pentru utilizarea site-ului Salon Alexia si pentru solicitarea serviciilor de salon, evenimente si catering.', [
    `<h2 class="font-display text-3xl text-ivory-900 mb-4">Operatorul site-ului</h2><p>Site-ul este administrat de RARES & RAZVAN SRL, CUI 16984980, Nr. Reg. Com. J2004001222333, cu sediul operational Salon Alexia in Strada 13 Decembrie nr. 25A, Falticeni, Suceava. Denumirea comerciala folosita pe site este Salon Alexia.</p>`,
    `<h2 class="font-display text-3xl text-ivory-900 mb-4">Scopul site-ului</h2><p>Informatiile publicate prezinta serviciile Salon Alexia: organizare evenimente la salon, nunti, botezuri, cununii, evenimente private si catering. Continutul are caracter informativ si poate fi actualizat in functie de disponibilitate, sezon, cerinte logistice si pachetele discutate cu fiecare client.</p>`,
    `<h2 class="font-display text-3xl text-ivory-900 mb-4">Solicitari, rezervari si oferte</h2><p>Transmiterea formularului de contact sau apelarea numarului de telefon nu reprezinta o rezervare ferma. O rezervare devine valida doar dupa confirmarea directa din partea echipei Salon Alexia si, dupa caz, dupa semnarea documentelor sau achitarea avansului stabilit. Ofertele, meniurile, data evenimentului, numarul de invitati si serviciile incluse se confirma individual.</p>`,
    `<h2 class="font-display text-3xl text-ivory-900 mb-4">Preturi si disponibilitate</h2><p>Preturile pot varia in functie de tipul evenimentului, numarul de persoane, data aleasa, meniul solicitat si serviciile dorite. Daca anumite imagini, descrieri sau beneficii apar pe site, acestea sunt prezentate cu rol de exemplu si nu garanteaza automat includerea lor in orice pachet, fara confirmare scrisa sau verbala din partea echipei.</p>`,
    `<h2 class="font-display text-3xl text-ivory-900 mb-4">Responsabilitatea clientului</h2><p>Clientul este responsabil sa transmita date corecte pentru contact, numarul estimat de invitati, data dorita, locatia si orice cerinta speciala. Pentru catering sau evenimente cu restrictii alimentare, alergeni ori conditii speciale, aceste detalii trebuie comunicate inainte de stabilirea ofertei finale.</p>`,
    `<h2 class="font-display text-3xl text-ivory-900 mb-4">Drepturi de autor</h2><p>Textele, fotografiile, structura vizuala si elementele de prezentare ale site-ului apartin Salon Alexia sau sunt folosite cu drept de utilizare. Copierea, republicarea sau folosirea lor in scop comercial fara acordul nostru nu este permisa.</p>`,
    `<h2 class="font-display text-3xl text-ivory-900 mb-4">Reclamatii si solutionarea litigiilor</h2><p>Pentru orice sesizare, ne poti contacta mai intai la 0746 074 130 sau la contact@salonalexia.ro, astfel incat sa putem analiza situatia rapid. Consumatorii pot consulta si informatiile ANPC privind solutionarea alternativa a litigiilor prin <a class="underline underline-offset-4 text-ivory-900" href="https://anpc.ro/sal/" target="_blank" rel="noopener">SAL</a>, platforma <a class="underline underline-offset-4 text-ivory-900" href="https://reclamatiisal.anpc.ro/" target="_blank" rel="noopener">reclamatiisal.anpc.ro</a> si pagina oficiala <a class="underline underline-offset-4 text-ivory-900" href="https://anpc.ro/" target="_blank" rel="noopener">ANPC</a>.</p>`,
    `<h2 class="font-display text-3xl text-ivory-900 mb-4">Modificarea termenilor</h2><p>Salon Alexia poate actualiza acesti termeni atunci cand apar modificari in servicii, legislatie sau modul de functionare al site-ului. Versiunea aplicabila este cea publicata pe site la momentul accesarii.</p>`
  ]);
}

function cookiesContent() {
  return legalContent('Politica de cookies', 'Aceasta politica explica ce sunt cookie-urile, ce tipuri pot fi folosite pe site-ul Salon Alexia si cum le poti controla din browser.', [
    `<h2 class="font-display text-3xl text-ivory-900 mb-4">Ce sunt cookie-urile</h2><p>Cookie-urile sunt fisiere text de mici dimensiuni salvate in browserul tau atunci cand vizitezi un site. Ele pot ajuta la functionarea paginii, la pastrarea unor preferinte tehnice sau la intelegerea modului in care este folosit site-ul.</p>`,
    `<h2 class="font-display text-3xl text-ivory-900 mb-4">Cookie-uri strict necesare</h2><p>Site-ul poate folosi cookie-uri sau stocare locala strict necesare pentru afisarea corecta a paginilor, securitate, performanta de baza si functionarea elementelor interactive. Acestea nu necesita consimtamant separat, deoarece sunt necesare pentru serviciul solicitat de utilizator.</p>`,
    `<h2 class="font-display text-3xl text-ivory-900 mb-4">Servicii externe</h2><p>Pe site pot exista linkuri sau integrari catre servicii externe, precum Google Maps, Facebook si Instagram. Cand deschizi harta sau accesezi platformele sociale, acele servicii pot plasa propriile cookie-uri, conform politicilor lor. Salon Alexia nu controleaza cookie-urile plasate direct de aceste platforme.</p>`,
    `<h2 class="font-display text-3xl text-ivory-900 mb-4">Cookie-uri de analiza si marketing</h2><p>Daca in viitor vom activa instrumente de analiza, publicitate sau remarketing, acestea vor fi folosite doar in conditiile cerute de lege, cu informare si, acolo unde este necesar, cu acordul tau. In prezent, site-ul este gandit in principal pentru prezentare, contact si acces rapid la informatii.</p>`,
    `<h2 class="font-display text-3xl text-ivory-900 mb-4">Cum poti controla cookie-urile</h2><p>Poti sterge, bloca sau limita cookie-urile din setarile browserului folosit. Majoritatea browserelor permit administrarea cookie-urilor din sectiunile Privacy, Security sau Site settings. Blocarea unor cookie-uri poate afecta afisarea sau functionarea anumitor componente, cum ar fi hartile sau continutul extern.</p>`,
    `<h2 class="font-display text-3xl text-ivory-900 mb-4">Actualizari si contact</h2><p>Aceasta politica poate fi actualizata daca site-ul isi schimba functionalitatile sau daca apar cerinte legale noi. Pentru intrebari despre cookie-uri sau datele transmise prin formular, ne poti contacta la contact@salonalexia.ro sau la 0746 074 130.</p>`
  ]);
}

function privacyContent() {
  return legalContent('Acord prelucrare date', 'Informatii despre datele trimise prin formularul de contact si modul in care sunt folosite pentru comunicarea cu clientii.', [
    '<h2 class="font-display text-3xl text-ivory-900 mb-4">Date colectate</h2><p>Prin formular putem primi numele, numarul de telefon, serviciul ales si descrierea evenimentului. Aceste date sunt folosite pentru a raspunde solicitarii tale.</p>',
    '<h2 class="font-display text-3xl text-ivory-900 mb-4">Scopul prelucrarii</h2><p>Datele sunt utilizate pentru contact, programare, ofertare si discutarea detaliilor despre salon, catering sau eveniment.</p>',
    '<h2 class="font-display text-3xl text-ivory-900 mb-4">Contact pentru date</h2><p>Pentru solicitari privind datele transmise, ne poti contacta la contact@salonalexia.ro sau la 0746 074 130.</p>'
  ]);
}

function clientScript() {
  return `
    document.addEventListener('DOMContentLoaded', function() {
      var loader = document.getElementById('loader');
      var progressBar = document.getElementById('progressBar');
      var progress = 0;
      var progressInterval = setInterval(function() {
        progress += Math.random() * 30 + 10;
        if (progress >= 100) {
          progress = 100; clearInterval(progressInterval);
          setTimeout(function() {
            loader.classList.add('hidden');
            document.querySelectorAll('.fade-up, .scale-in, .stagger-children').forEach(function(el) { el.classList.add('visible'); });
            scrollToRequestedSection();
          }, 350);
        }
        progressBar.style.width = progress + '%';
      }, 100);

      function scrollToRequestedSection() {
        var hash = window.location.hash;
        try {
          if (!hash && window.parent && window.parent.location) hash = window.parent.location.hash;
        } catch (e) {}
        if (!hash || hash === '#') return;
        var target = document.querySelector(hash);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }

      var cursorDot = document.getElementById('cursorDot');
      var cursorRing = document.getElementById('cursorRing');
      if (window.matchMedia('(pointer: fine)').matches && cursorDot && cursorRing) {
        var mouseX = 0, mouseY = 0, dotX = 0, dotY = 0, ringX = 0, ringY = 0;
        document.addEventListener('mousemove', function(e) { mouseX = e.clientX; mouseY = e.clientY; });
        function animateCursor() {
          dotX += (mouseX - dotX) * .2; dotY += (mouseY - dotY) * .2;
          ringX += (mouseX - ringX) * .1; ringY += (mouseY - ringY) * .1;
          cursorDot.style.left = dotX - 4 + 'px'; cursorDot.style.top = dotY - 4 + 'px';
          cursorRing.style.left = ringX - 20 + 'px'; cursorRing.style.top = ringY - 20 + 'px';
          requestAnimationFrame(animateCursor);
        }
        animateCursor();
        document.querySelectorAll('a, button, .service-card, .gallery-item, .testimonial-card').forEach(function(el) {
          el.addEventListener('mouseenter', function() { cursorRing.classList.add('hovering'); });
          el.addEventListener('mouseleave', function() { cursorRing.classList.remove('hovering'); });
        });
      }

      var navbar = document.getElementById('navbar');
      var navLogo = document.getElementById('navLogo');
      var navLinks = navbar.querySelectorAll('.nav-link');
      var contactNavButton = document.getElementById('contactNavButton');
      var menuLines = [document.getElementById('menuLine1'), document.getElementById('menuLine2'), document.getElementById('menuLine3')];
      function updateNavbar() {
        var solidHeader = navbar && navbar.dataset.solidHeader === 'true';
        if (solidHeader || window.scrollY > 80) {
          navbar.classList.add('bg-white/95', 'backdrop-blur-xl', 'shadow-sm');
          navLogo.classList.remove('text-white'); navLogo.classList.add('text-ivory-900');
          navLinks.forEach(function(link) { link.classList.remove('text-white', 'text-white/90', 'hover:text-white'); link.classList.add('text-ivory-800', 'hover:text-ivory-900'); });
          if (contactNavButton) {
            contactNavButton.classList.remove('text-white', 'border-white/40', 'hover:bg-white', 'hover:text-ivory-900');
            contactNavButton.classList.add('text-ivory-900', 'border-ivory-900/40', 'hover:bg-ivory-900', 'hover:text-white');
          }
          menuLines.forEach(function(line) { line.classList.remove('bg-white'); line.classList.add('bg-ivory-900'); });
        } else {
          navbar.classList.remove('bg-white/95', 'backdrop-blur-xl', 'shadow-sm');
          navLogo.classList.add('text-white'); navLogo.classList.remove('text-ivory-900');
          navLinks.forEach(function(link) {
            link.classList.remove('text-ivory-800', 'hover:text-ivory-900');
            link.classList.add('hover:text-white');
            if (link.dataset.navActive === 'true') {
              link.classList.add('text-white');
              link.classList.remove('text-white/90');
            } else {
              link.classList.add('text-white/90');
              link.classList.remove('text-white');
            }
          });
          if (contactNavButton) {
            contactNavButton.classList.add('text-white', 'border-white/40', 'hover:bg-white', 'hover:text-ivory-900');
            contactNavButton.classList.remove('text-ivory-900', 'border-ivory-900/40', 'hover:bg-ivory-900', 'hover:text-white');
          }
          menuLines.forEach(function(line) { line.classList.add('bg-white'); line.classList.remove('bg-ivory-900'); });
        }
      }
      window.addEventListener('scroll', updateNavbar, { passive: true }); updateNavbar();

      var menuToggle = document.getElementById('menuToggle');
      var mobileMenu = document.getElementById('mobileMenu');
      var menuOpen = false;
      menuToggle.addEventListener('click', function() { menuOpen = !menuOpen; mobileMenu.classList.toggle('open', menuOpen); document.body.style.overflow = menuOpen ? 'hidden' : ''; });
      document.querySelectorAll('.mobile-nav-link').forEach(function(link) { link.addEventListener('click', function() { menuOpen = false; mobileMenu.classList.remove('open'); document.body.style.overflow = ''; }); });

      var observer = new IntersectionObserver(function(entries) { entries.forEach(function(entry) { if (entry.isIntersecting) entry.target.classList.add('visible'); }); }, { threshold: .08, rootMargin: '0px 0px -60px 0px' });
      document.querySelectorAll('.fade-up, .scale-in, .stagger-children').forEach(function(el) { observer.observe(el); });

      var heroBg = document.getElementById('heroBg');
      window.addEventListener('scroll', function() { var scrolled = window.scrollY; if (heroBg && scrolled < window.innerHeight) heroBg.style.transform = 'translateY(' + scrolled * .3 + 'px)'; }, { passive: true });

      var galleryModal = document.getElementById('galleryModal');
      var galleryModalTitle = document.getElementById('galleryModalTitle');
      var galleryModalClose = document.getElementById('galleryModalClose');
      var galleryTitles = { nunti: 'Nunți', curte: 'Curte', catering: 'Catering' };
      function closeGalleryModal() {
        if (!galleryModal) return;
        galleryModal.classList.remove('open');
        galleryModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
      }
      document.querySelectorAll('[data-gallery-open]').forEach(function(button) {
        button.addEventListener('click', function() {
          var category = button.getAttribute('data-gallery-open');
          document.querySelectorAll('[data-gallery-panel]').forEach(function(panel) {
            panel.classList.toggle('active', panel.getAttribute('data-gallery-panel') === category);
          });
          if (galleryModalTitle) galleryModalTitle.textContent = galleryTitles[category] || 'Galerie';
          if (galleryModal) {
            galleryModal.classList.add('open');
            galleryModal.setAttribute('aria-hidden', 'false');
            galleryModal.scrollTop = 0;
            document.body.style.overflow = 'hidden';
          }
        });
      });
      if (galleryModalClose) galleryModalClose.addEventListener('click', closeGalleryModal);
      document.addEventListener('keydown', function(e) { if (e.key === 'Escape') closeGalleryModal(); });

      document.querySelectorAll('.gallery-item').forEach(function(item) {
        item.addEventListener('click', function() {
          var img = item.querySelector('img');
          var overlay = document.createElement('div');
          overlay.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(61,47,42,.95);display:flex;align-items:center;justify-content:center;padding:40px;cursor:pointer;opacity:0;transition:opacity .4s ease;';
          var lightboxImg = document.createElement('img');
          lightboxImg.src = img.src.replace('w=800', 'w=1500').replace('w=1400', 'w=1800').replace('w=1600', 'w=1800');
          lightboxImg.style.cssText = 'max-width:90vw;max-height:85vh;object-fit:contain;transform:scale(.95);transition:transform .5s cubic-bezier(.22,1,.36,1);';
          overlay.appendChild(lightboxImg); document.body.appendChild(overlay); document.body.style.overflow = 'hidden';
          requestAnimationFrame(function() { overlay.style.opacity = '1'; lightboxImg.style.transform = 'scale(1)'; });
          overlay.addEventListener('click', function() { overlay.style.opacity = '0'; lightboxImg.style.transform = 'scale(.95)'; setTimeout(function() { overlay.remove(); document.body.style.overflow = ''; }, 400); });
        });
      });

      var contactForm = document.getElementById('contactForm');
      var toast = document.getElementById('toast');
      var toastMessage = document.getElementById('toastMessage');
      if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
          e.preventDefault();
          var name = document.getElementById('name').value;
          toastMessage.textContent = 'Mulțumim, ' + name + '. Revenim cu un apel pentru detalii.';
          toast.classList.add('show');
          setTimeout(function() { toast.classList.remove('show'); }, 4000);
          contactForm.reset();
        });
      }

      var expandMap = document.getElementById('expandMap');
      if (expandMap) {
        var toggleExpandMap = function() { expandMap.classList.toggle('expanded'); };
        expandMap.addEventListener('click', toggleExpandMap);
        expandMap.addEventListener('keydown', function(e) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleExpandMap();
          }
        });
        expandMap.addEventListener('mousemove', function(e) {
          var rect = expandMap.getBoundingClientRect();
          var rotateY = ((e.clientX - rect.left) / rect.width - .5) * 8;
          var rotateX = (((e.clientY - rect.top) / rect.height - .5) * -8);
          expandMap.style.transform = 'perspective(1000px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg)';
        });
        expandMap.addEventListener('mouseleave', function() {
          expandMap.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
        });
      }

      try {
        if (window.parent && window.parent.location && window.parent.location.hash) {
          var hashTarget = document.querySelector(window.parent.location.hash);
          if (hashTarget) setTimeout(function() { hashTarget.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 700);
        }
      } catch (error) {}
    });`;
}

export const homeHtml = pageShell('Salon Alexia - Evenimente', 'home', homeContent());
export const serviciiHtml = pageShell('Servicii - Salon Alexia', 'servicii', serviciiContent());
export const salonServiceHtml = pageShell('Salon - Servicii Salon Alexia', 'servicii', salonServiceContent());
export const cateringServiceHtml = pageShell('Catering - Servicii Salon Alexia', 'servicii', cateringServiceContent());
export const galerieHtml = pageShell('Galerie - Salon Alexia', 'galerie', galerieContent());
export const contactHtml = pageShell('Contact - Salon Alexia', 'contact', contactContent());
export const termsHtml = pageShell('Termeni si conditii - Salon Alexia', 'contact', termsContent());
export const cookiesHtml = pageShell('Politica de cookies - Salon Alexia', 'contact', cookiesContent());
export const privacyHtml = pageShell('Acord prelucrare date - Salon Alexia', 'contact', privacyContent());

