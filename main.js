// ============================================================
// BRAND ECOMMERCE — SHARED JS
// ============================================================

// Countdown timer
function startCountdown(days, hrs, mins, secs) {
  const els = {
    d: document.querySelector('.time-box:nth-child(1) .num'),
    h: document.querySelector('.time-box:nth-child(2) .num'),
    m: document.querySelector('.time-box:nth-child(3) .num'),
    s: document.querySelector('.time-box:nth-child(4) .num'),
  };
  if (!els.s) return;
  let total = days * 86400 + hrs * 3600 + mins * 60 + secs;
  setInterval(() => {
    if (total <= 0) return;
    total--;
    els.d.textContent = String(Math.floor(total / 86400)).padStart(2, '0');
    els.h.textContent = String(Math.floor((total % 86400) / 3600)).padStart(2, '0');
    els.m.textContent = String(Math.floor((total % 3600) / 60)).padStart(2, '0');
    els.s.textContent = String(total % 60).padStart(2, '0');
  }, 1000);
}
startCountdown(4, 13, 34, 56);

// Wishlist toggle
document.querySelectorAll('.wishlist-btn').forEach(btn => {
  btn.addEventListener('click', e => {
    e.stopPropagation();
    btn.classList.toggle('active');
    btn.innerHTML = btn.classList.contains('active')
      ? '<i class="fa-solid fa-heart"></i>'
      : '<i class="fa-regular fa-heart"></i>';
  });
});

// Tab switching
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const id = btn.dataset.tab;
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    const target = document.getElementById(id);
    if (target) target.classList.add('active');
  });
});

// View toggle (grid/list)
document.querySelectorAll('.view-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const mode = btn.dataset.view;
    const grid = document.querySelector('.products-grid');
    const list = document.querySelector('.products-list');
    if (grid && list) {
      if (mode === 'grid') { grid.style.display = 'grid'; list.style.display = 'none'; }
      else { grid.style.display = 'none'; list.style.display = 'block'; }
    }
  });
});

// Thumbnail switch on detail page
document.querySelectorAll('.thumb').forEach(t => {
  t.addEventListener('click', () => {
    document.querySelectorAll('.thumb').forEach(x => x.classList.remove('active'));
    t.classList.add('active');
    const mainImg = document.querySelector('.main-image img');
    if (mainImg && t.querySelector('img')) {
      mainImg.src = t.querySelector('img').src;
    }
  });
});

// Remove cart item
document.querySelectorAll('.btn-remove').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.cart-item');
    if (item) {
      item.style.transition = 'opacity .3s';
      item.style.opacity = '0';
      setTimeout(() => item.remove(), 300);
    }
  });
});

// Remove all cart items
const removeAll = document.querySelector('.btn-remove-all');
if (removeAll) {
  removeAll.addEventListener('click', () => {
    document.querySelectorAll('.cart-item').forEach(item => {
      item.style.transition = 'opacity .3s';
      item.style.opacity = '0';
      setTimeout(() => item.remove(), 300);
    });
  });
}

// Move to cart (saved for later)
document.querySelectorAll('.btn-move-cart').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.saved-item');
    if (item) {
      item.style.transition = 'opacity .3s, transform .3s';
      item.style.opacity = '0';
      item.style.transform = 'scale(0.9)';
      setTimeout(() => item.remove(), 300);
    }
  });
});

// Filter tag removal
document.querySelectorAll('.filter-tag').forEach(tag => {
  tag.addEventListener('click', () => {
    tag.style.transition = 'opacity .2s';
    tag.style.opacity = '0';
    setTimeout(() => tag.remove(), 200);
  });
});

// Clear all filters
const clearAll = document.querySelector('.clear-filter');
if (clearAll) {
  clearAll.addEventListener('click', () => {
    document.querySelectorAll('.filter-tag').forEach(tag => tag.remove());
  });
}

// Smooth hover for rec items
document.querySelectorAll('.rec-item, .deal-item, .cat-item').forEach(el => {
  el.addEventListener('mouseenter', () => el.style.transform = 'translateY(-2px)');
  el.addEventListener('mouseleave', () => el.style.transform = '');
});

// Mark active page nav btn
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.page-btn').forEach(btn => {
  if (btn.getAttribute('href') === currentPage) {
    btn.classList.add('active');
  } else {
    btn.classList.remove('active');
  }
});
