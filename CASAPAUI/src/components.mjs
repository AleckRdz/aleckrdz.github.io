import { settings, links, contact, featured } from './content.mjs';
import { navigation } from './navigation.mjs';

export const esc = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const arrow = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14" stroke="currentColor" stroke-width="1.5"/></svg>';
export const eyebrow = (number, label) => `<p class="eyebrow section-label"><span>[ ${number} ]</span>${label}</p>`;
export const img = (file, alt, classes = '', eager = false, sizes = '(max-width: 700px) 100vw, 50vw') =>
  `<img class="${classes}" src="assets/img/${file}" sizes="${sizes}" alt="${esc(alt)}" loading="${eager ? 'eager' : 'lazy'}" ${eager ? 'fetchpriority="high"' : ''} decoding="async">`;
export const waLink = (href = links.general, label, classes = '') =>
  `<a class="${classes}" href="${esc(href)}" target="_blank" rel="noopener">${label}</a>`;
export const logoDark = '<img class="brand-logo" src="assets/img/logo-oscuro.png" alt="Casa PPaui" width="150" height="52">';
export const logoLight = '<img class="footer-logo" src="assets/img/logo-claro.png" alt="Casa PPaui" width="110" height="38">';

export function layout(title, description, body, { home = false, current = '' } = {}) {
  const prefix = home ? '' : 'index.html';
  const footerLinks = `<a href="${prefix}#proceso">Proceso</a><a href="${prefix}#espacios">Espacios</a><a href="${prefix}#contacto">Contacto</a>`;
  return `<!doctype html><html lang="es-MX"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#F4F0E8">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="website">
<meta property="og:image" content="assets/img/cocina-despues.jpg.jpeg">
<link rel="icon" href="assets/img/logo-oscuro.png" type="image/png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..800&family=Cormorant+Garamond:ital,wght@1,400;1,500&family=IBM+Plex+Mono:wght@400;500&family=Inter:wght@300;400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/style.css"><link rel="stylesheet" href="assets/motion.css"><link rel="stylesheet" href="assets/lookbook.css"><link rel="stylesheet" href="assets/navigation.css"><link rel="stylesheet" href="assets/theme.css">
<script src="assets/motion.js" defer></script><script src="assets/app.js" defer></script><script src="assets/navigation.js" defer></script>
</head><body class="${home ? 'is-home' : 'inner-page'}">
<a class="skip-link" href="#main">Saltar al contenido</a>
${navigation(prefix, current)}
<main id="main">${body}</main>
<footer class="site-footer wrap">
  <div class="footer-top">
    ${logoLight}
    <p class="footer-motto"><strong>DISEÑANDO ESPACIOS.</strong><em>Construyendo historias.</em></p>
  </div>
  <div class="footer-bottom"><span>© ${settings.year} CASA PPAUI · MONTERREY, N.L.</span><nav aria-label="Pie de página">${footerLinks}</nav></div>
</footer>
<a class="wa-float" href="${links.general}" target="_blank" rel="noopener" aria-label="Escríbenos por WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.946L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg></a>
<div class="toast" role="status" aria-live="polite"></div>
<script id="ppaui-featured" type="application/json">${JSON.stringify(featuredData()).replace(/</g, '\\u003c')}</script>
</body></html>`;
}

function featuredData() {
  return featured.map(({ label, title }) => ({ label, title }));
}
export const contactLine = `<a href="${esc(links.general)}" target="_blank" rel="noopener">${esc(contact.whatsapp)} ${arrow}</a>`;
