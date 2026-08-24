const navLinks = ['Studio', 'Philosophy', 'Work', 'Services'];
const echoLayers = ['layer-one', 'layer-two', 'layer-three', 'layer-four'];
const showcase = [
  ['showcase-card large', 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1400&q=80', 'Spatial Index'],
  ['showcase-card vertical pill-showcase', 'https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&w=900&q=80', 'Material Study'],
  ['showcase-card circle', 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80', 'Light Field'],
  ['showcase-card wide', 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1300&q=80', 'Quiet System'],
];
const principles = [
  ['01 / Reduction', 'We strip interfaces down to hierarchy, rhythm, and exacting contrast so every decision carries measurable visual weight.'],
  ['02 / Tension', 'Asymmetrical grids, oversized letterforms, and disciplined negative space create a composed sense of editorial momentum.'],
  ['03 / Precision', 'Motion and interaction remain quiet but decisive, revealing imagery through clean geometric masks and restrained transitions.'],
];
const services = [
  ['Identity Systems', 'Typographic marks, launch palettes, and rulesets for brands that need a stark point of view.'],
  ['Digital Direction', 'High-contrast websites, product surfaces, and modular UI systems with luxury-brutalist restraint.'],
  ['Campaign Worlds', 'Editorial art direction, image systems, and immersive grids built for cultural campaigns.'],
];

const arrow = '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';
const icon = (path) => `<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">${path}</svg>`;

function echoStack() {
  return `<div class="echo-stack" aria-label="MONOLITH">${echoLayers.map((layer) => `<span class="echo-layer ${layer}" aria-hidden="true">MONOLITH</span>`).join('')}<h1>MONOLITH</h1></div>`;
}

document.querySelector('#root').innerHTML = `
  <header class="site-header">
    <a class="brand" href="#top">ATELIER / MONO</a>
    <nav aria-label="Primary navigation">${navLinks.map((link) => `<a href="#${link.toLowerCase()}">${link}</a>`).join('')}</nav>
    <a class="contact-pill" href="mailto:studio@example.com">Contact</a>
  </header>
  <main id="top">
    <section class="hero"><p class="eyebrow">Swiss minimalism / Luxury brutalism</p>${echoStack()}<p class="hero-copy">A typography-first design system for editorial brands, cultural launches, and monochrome digital experiences.</p></section>
    <section class="philosophy" id="philosophy"><div class="hairline"></div><p class="quote">We design with <em>silence</em>, contrast, and uncompromising typographic force.</p><div class="principle-grid">${principles.map(([title, body]) => `<article><h3>${title}</h3><p>${body}</p></article>`).join('')}</div></section>
    <section class="showcase" id="work" aria-label="Asymmetrical showcase grid">${showcase.map(([className, src, label]) => `<article class="${className}"><img src="${src}" alt=""><div class="overlay"><span>${label}</span></div></article>`).join('')}</section>
    <section class="services" id="services"><p class="eyebrow">Bespoke service cards</p><div class="service-grid">${services.map(([title, body]) => `<article class="service-card"><div class="geo-icon" aria-hidden="true"></div><h3>${title}</h3><p>${body}</p><a href="mailto:studio@example.com">Begin brief ${arrow}</a></article>`).join('')}</div></section>
  </main>
  <footer class="footer" id="studio"><div><h2>ATELIER / MONO</h2><p>Editorial systems for brands that prefer discipline over decoration.</p></div><div><h3>Navigation</h3><a href="#top">Hero</a><a href="#philosophy">Philosophy</a><a href="#work">Work</a></div><div><h3>Company</h3><a href="#services">Services</a><a href="mailto:studio@example.com">Commissions</a><a href="#top">Archive</a></div><div><h3>Contact</h3><p>${icon('<path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/>')} studio@example.com</p><p>${icon('<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 5.15 12.8 19.79 19.79 0 0 1 2.08 4.18 2 2 0 0 1 4.06 2h3a2 2 0 0 1 2 1.72c.12.91.33 1.8.62 2.65a2 2 0 0 1-.45 2.11L8 9.71a16 16 0 0 0 6.29 6.29l1.23-1.23a2 2 0 0 1 2.11-.45c.85.29 1.74.5 2.65.62A2 2 0 0 1 22 16.92z"/>')} +1 212 000 0199</p><p>${icon('<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/>')} New York / Global</p></div></footer>`;
