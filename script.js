/* ═══════════════════════════════════════════════════════
   XEX — Redefining Streetwear
   script.js  |  © 2026 XEX. All rights reserved.
═══════════════════════════════════════════════════════ */

'use strict';

/* ─────────────────────────────────────
   LOADER
───────────────────────────────────── */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  if (!loader) return;
  setTimeout(() => {
    loader.classList.add('done');
    // Trigger hero reveals after loader hides
    setTimeout(triggerHeroReveals, 200);
  }, 1400);
});

function triggerHeroReveals() {
  document.querySelectorAll('.hero .reveal').forEach(el => {
    el.classList.add('shown');
  });
}

/* ─────────────────────────────────────
   CUSTOM CURSOR
───────────────────────────────────── */
const cursor   = document.getElementById('cursor');
const follower = document.getElementById('cursor-follower');

let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;
let followerX = mouseX;
let followerY = mouseY;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  if (cursor) {
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
  }
});

// Smooth follower with lerp
(function animFollower() {
  if (follower) {
    followerX += (mouseX - followerX) * 0.1;
    followerY += (mouseY - followerY) * 0.1;
    follower.style.left = followerX + 'px';
    follower.style.top  = followerY + 'px';
  }
  requestAnimationFrame(animFollower);
})();

// Hover grow on interactive elements
const interactiveSelectors = 'a, button, .buy-btn, .filter-btn, .product-card, .lookbook-item, .footer-social';
document.querySelectorAll(interactiveSelectors).forEach(el => {
  el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
  el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
});

/* ─────────────────────────────────────
   HEADER — scroll glass effect
───────────────────────────────────── */
const header = document.getElementById('header');
if (header) {
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });
}

/* ─────────────────────────────────────
   MOBILE MENU
───────────────────────────────────── */
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close on link click
  document.querySelectorAll('[data-close]').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      hamburger.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

/* ─────────────────────────────────────
   SCROLL REVEAL (IntersectionObserver)
───────────────────────────────────── */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.scroll-reveal').forEach(el => revealObserver.observe(el));

/* ─────────────────────────────────────
   PRODUCT FILTER TABS
───────────────────────────────────── */
const filterBtns = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Update active state
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    productCards.forEach(card => {
      const category = card.dataset.category;
      const show = filter === 'all' || category === filter;

      if (show) {
        card.classList.remove('hidden');
        // Slight stagger on re-appear
        requestAnimationFrame(() => {
          card.style.opacity = '1';
          card.style.transform = 'none';
        });
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

/* ─────────────────────────────────────
   QUICK VIEW MODAL
───────────────────────────────────── */
const modalOverlay = document.getElementById('modal-overlay');
const modalClose   = document.getElementById('modal-close');
const modalContent = document.getElementById('modal-content');

// Product data for modal descriptions
const productDescriptions = {
  'Void Oversized Jacket': 'A signature silhouette. Cut wide, structured at the shoulder, refined at every seam. The Void Jacket is built for those who command a room without saying a word.',
  'Signal Hoodie': 'The Signal Hoodie communicates before you do. Heavyweight French terry, dropped shoulders, hidden pocket. Pull up the hood. Disappear into the crowd. Still stand out.',
  'Ghost Graphic Tee': 'Minimal on purpose. The Ghost Tee features a faded graphic print on premium 280gsm cotton. Because the best statements are made quietly.',
  'Null Cargo Pants': 'Functional architecture. Six reinforced pockets, adjustable ankle cinch, articulated knees. The Null Cargo is built for movement and built to last.',
  'Frame Coach Jacket': 'Inspired by sport, refined for the street. The Frame Coach Jacket sits clean over anything — layered or alone.',
  'Zero Stripe Longsleeve': 'A tonal chest stripe on a pitch-black base. The Zero Longsleeve is the foundation of any XEX fit. Versatile. Precise. Zero compromise.',
  'System Wide-Leg Pants': 'Wide, controlled, deliberate. The System Pants break the silhouette in the right places. Wear them low. Let them move.',
  'Phantom Puffer': 'When the temperature drops, the Phantom rises. Ultra-light fill, matte shell, down to the details. Our most anticipated piece of the season.'
};

document.querySelectorAll('.product-quick-view').forEach(btn => {
  btn.addEventListener('click', e => {
    e.stopPropagation();
    const card = btn.closest('.product-card');
    const name  = card.querySelector('.product-name').textContent;
    const price = card.querySelector('.product-price').textContent;
    const cat   = card.querySelector('.product-category').textContent;
    const desc  = productDescriptions[name] || 'Premium streetwear from XEX SS26 collection.';

    modalContent.innerHTML = `
      <p class="modal-product-cat">${cat}</p>
      <h2 class="modal-product-name">${name}</h2>
      <p class="modal-product-price">${price}</p>
      <p class="modal-product-desc">${desc}</p>
      <button class="modal-buy-btn" data-product="${name}" data-price="${price}">
        <span>Buy Now — ${price}</span>
      </button>
    `;

    // Wire modal buy button (Paystack-ready)
    const modalBuyBtn = modalContent.querySelector('.modal-buy-btn');
    if (modalBuyBtn) {
      modalBuyBtn.addEventListener('click', handleBuyNow);
      // Add cursor hover class
      modalBuyBtn.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
      modalBuyBtn.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    }

    modalOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
});

if (modalClose) {
  modalClose.addEventListener('click', closeModal);
}
if (modalOverlay) {
  modalOverlay.addEventListener('click', e => {
    if (e.target === modalOverlay) closeModal();
  });
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

function closeModal() {
  if (!modalOverlay) return;
  modalOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

/* ─────────────────────────────────────
   BUY NOW BUTTONS
   ⚠ Paystack integration ready —
     replace the body of handleBuyNow
     with your PaystackPop.setup() call
───────────────────────────────────── */
function handleBuyNow(e) {
  const btn = e.currentTarget;
  const productName = btn.dataset.product;
  const price = btn.dataset.price;

  /* ──────────────────────────────────────────
     PAYSTACK INTEGRATION POINT
     When ready, replace this block with:

     const handler = PaystackPop.setup({
       key: 'pk_live_YOUR_PUBLIC_KEY',
       email: customerEmail,
       amount: parseInt(price) * 100,  // kobo
       currency: 'NGN',
       ref: 'XEX_' + Date.now(),
       metadata: { product: productName },
       callback: function(response) {
         showToast('Payment successful! Ref: ' + response.reference);
       },
       onClose: function() {
         console.log('Payment window closed');
       }
     });
     handler.openIframe();
  ────────────────────────────────────────── */

  // Temporary feedback (remove when Paystack is live)
  showToast(`Preparing checkout for ${productName}…`);
  closeModal();
}

// Wire all .buy-btn elements
document.querySelectorAll('.buy-btn').forEach(btn => {
  btn.addEventListener('click', handleBuyNow);
});

/* ─────────────────────────────────────
   TOAST NOTIFICATION
───────────────────────────────────── */
const toast    = document.getElementById('toast');
const toastMsg = document.getElementById('toast-msg');
let toastTimer;

function showToast(message = 'Done!') {
  if (!toast || !toastMsg) return;
  toastMsg.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
}

/* ─────────────────────────────────────
   NEWSLETTER FORM
───────────────────────────────────── */
const newsletterForm = document.getElementById('newsletter-form');
const newsletterEmail = document.getElementById('newsletter-email');
const newsletterBtn = newsletterForm ? newsletterForm.querySelector('.newsletter-btn') : null;

if (newsletterForm) {
  newsletterForm.addEventListener('submit', e => {
    e.preventDefault();
    const email = newsletterEmail.value.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (isValid) {
      if (newsletterBtn) {
        newsletterBtn.querySelector('span').textContent = 'You\'re in ✓';
        newsletterBtn.style.background = '#fff';
      }
      newsletterEmail.value = '';
      newsletterEmail.placeholder = 'Welcome to the XEX signal.';
      showToast('Subscribed! Welcome to XEX.');
    } else {
      newsletterInput_error();
    }
  });
}

function newsletterInput_error() {
  if (!newsletterEmail) return;
  newsletterEmail.style.borderColor = '#e05555';
  newsletterEmail.placeholder = 'Enter a valid email address';
  newsletterEmail.value = '';
  setTimeout(() => {
    newsletterEmail.style.borderColor = '';
    newsletterEmail.placeholder = 'your@email.com';
  }, 2500);
}

/* ─────────────────────────────────────
   PRODUCT CARD — 3D TILT (desktop)
───────────────────────────────────── */
if (window.matchMedia('(min-width: 901px)').matches) {
  document.querySelectorAll('.product-card').forEach(card => {
    const img = card.querySelector('.product-card-img');

    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width  - 0.5;
      const y = (e.clientY - r.top)  / r.height - 0.5;
      if (img) {
        img.style.transform = `perspective(800px) rotateY(${x * 5}deg) rotateX(${-y * 3}deg)`;
      }
    });

    card.addEventListener('mouseleave', () => {
      if (img) {
        img.style.transition = 'transform 0.6s cubic-bezier(0.16,1,0.3,1)';
        img.style.transform = 'perspective(800px) rotateY(0) rotateX(0)';
        setTimeout(() => { if (img) img.style.transition = ''; }, 600);
      }
    });
  });
}

/* ─────────────────────────────────────
   SMOOTH ANCHOR SCROLLING
───────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 72;
      const top = target.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});
