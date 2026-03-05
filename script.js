/**
 * UMKM Landing + WhatsApp Funnel
 * Ganti nomor dan pesan default di bawah ini.
 */
const WA_CONFIG = {
  number: '6281234567890',  // Nomor WhatsApp (tanpa + dan spasi)
  defaultMessage: 'Halo, saya tertarik dengan layanan Anda. Bisa info lebih lanjut?'
};

function getWaLink(customMessage) {
  const text = encodeURIComponent(customMessage || WA_CONFIG.defaultMessage);
  return `https://wa.me/${WA_CONFIG.number}?text=${text}`;
}

function initWaLinks() {
  const links = document.querySelectorAll('[data-wa], .wa-cta, .wa-sticky');
  links.forEach(el => {
    const msg = el.getAttribute('data-wa-msg');
    el.href = getWaLink(msg || null);
  });
}

function initMobileMenu() {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', nav.classList.contains('open'));
  });

  document.querySelectorAll('.nav a').forEach(a => {
    a.addEventListener('click', () => nav.classList.remove('open'));
  });
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    const href = anchor.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      anchor.addEventListener('click', e => {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initWaLinks();
  initMobileMenu();
  initSmoothScroll();
});
