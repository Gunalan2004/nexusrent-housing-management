// ============================================
// NexusRent - Frontend Application JS
// ============================================

// ---- Toast Notifications ----
function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  const icons = { success: '✅', error: '❌', warning: '⚠️', info: 'ℹ️' };
  toast.className = `toast ${type === 'error' ? 'error' : type === 'warning' ? 'warning' : ''}`;
  toast.innerHTML = `<span style="font-size:1.1rem;">${icons[type] || icons.success}</span><span style="font-size:0.875rem;font-weight:500;color:var(--neutral-dark);">${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.animation = 'slideInRight 0.3s ease reverse';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// ---- Animate Elements on Scroll ----
function setupScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.listing-card, .stat-card, .card, .animate-fade-up').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });
}

// ---- Counter Animation ----
function animateCounters() {
  document.querySelectorAll('.stat-value').forEach(el => {
    const text = el.textContent;
    const num = parseFloat(text.replace(/[$K,+%]/g, ''));
    if (isNaN(num)) return;
    const prefix = text.includes('$') ? '$' : '';
    const suffix = text.includes('K') ? 'K' : text.includes('%') ? '%' : '';
    let current = 0;
    const duration = 1200;
    const steps = 40;
    const increment = num / steps;
    const timer = setInterval(() => {
      current += increment;
      if (current >= num) {
        current = num;
        clearInterval(timer);
      }
      el.textContent = prefix + (current >= 1000 ? (current/1).toLocaleString('en',{maximumFractionDigits:0}) : Math.round(current * 10)/10) + suffix;
    }, duration / steps);
  });
}

// ---- Progress Bar Animation ----
function animateProgressBars() {
  document.querySelectorAll('.progress-fill').forEach(bar => {
    const targetWidth = bar.style.width;
    bar.style.width = '0%';
    setTimeout(() => { bar.style.width = targetWidth; }, 400);
  });
}

// ---- Favorite Button Toggle ----
document.addEventListener('click', (e) => {
  const btn = e.target.closest('.listing-card-fav');
  if (btn) {
    const isFav = btn.textContent === '❤️';
    btn.textContent = isFav ? '🤍' : '❤️';
    btn.style.transform = 'scale(1.3)';
    setTimeout(() => { btn.style.transform = ''; }, 200);
    showToast(isFav ? 'Removed from favorites' : 'Added to favorites! ❤️', isFav ? 'info' : 'success');
  }
});

// ---- Smooth Hover for Nav Links ----
document.querySelectorAll('.sidebar-link').forEach(link => {
  link.addEventListener('mouseenter', () => {
    if (!link.classList.contains('active')) {
      link.style.paddingLeft = '16px';
    }
  });
  link.addEventListener('mouseleave', () => {
    link.style.paddingLeft = '';
  });
});

// ---- Mobile Menu Toggle ----
function setupMobileMenu() {
  const toggleBtn = document.getElementById('menuToggle');
  const sidebar = document.querySelector('.sidebar');
  if (toggleBtn && sidebar) {
    toggleBtn.addEventListener('click', () => {
      sidebar.classList.toggle('open');
    });
    document.addEventListener('click', (e) => {
      if (!sidebar.contains(e.target) && !toggleBtn.contains(e.target)) {
        sidebar.classList.remove('open');
      }
    });
  }
}

// ---- Active Nav Link Highlighting ----
function highlightActiveNav() {
  const currentPath = window.location.pathname;
  document.querySelectorAll('.nav-link, .sidebar-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href && href !== '#' && currentPath.startsWith(href) && href !== '/') {
      link.classList.add('active');
    }
    if (href === '/' && currentPath === '/') {
      link.classList.add('active');
    }
  });
}

// ---- Form Validation Helpers ----
function validateForm(formId) {
  const form = document.getElementById(formId);
  if (!form) return false;
  let valid = true;
  form.querySelectorAll('[required]').forEach(input => {
    if (!input.value.trim()) {
      input.style.borderColor = 'var(--danger)';
      input.style.boxShadow = '0 0 0 3px rgba(239,68,68,0.12)';
      valid = false;
    } else {
      input.style.borderColor = '';
      input.style.boxShadow = '';
    }
  });
  return valid;
}

// ---- Number Formatting ----
function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(amount);
}

// ---- Date Utilities ----
function formatDate(date) {
  return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(date));
}

// ---- Keyboard Shortcuts ----
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.open').forEach(m => m.classList.remove('open'));
  }
});

// ---- Print Styling ----
window.addEventListener('beforeprint', () => {
  document.querySelectorAll('.btn, .topbar-actions').forEach(el => {
    el.style.display = 'none';
  });
});
window.addEventListener('afterprint', () => {
  document.querySelectorAll('.btn, .topbar-actions').forEach(el => {
    el.style.display = '';
  });
});

// ---- Real-time Clock ----
function updateClock() {
  const clockEl = document.getElementById('liveClock');
  if (clockEl) {
    const now = new Date();
    clockEl.textContent = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  }
}

// ---- Initialize All ----
document.addEventListener('DOMContentLoaded', () => {
  setupScrollAnimations();
  animateProgressBars();
  highlightActiveNav();
  setupMobileMenu();
  
  setTimeout(animateCounters, 300);
  setInterval(updateClock, 1000);
  updateClock();

  // Add ripple effect to buttons
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      ripple.style.cssText = `position:absolute;width:${size}px;height:${size}px;background:rgba(255,255,255,0.3);border-radius:50%;transform:translate(-50%,-50%) scale(0);animation:ripple 0.5s linear;left:${e.clientX - rect.left}px;top:${e.clientY - rect.top}px;pointer-events:none;`;
      this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 500);
    });
  });

  // Add ripple CSS
  const style = document.createElement('style');
  style.textContent = '@keyframes ripple{to{transform:translate(-50%,-50%) scale(2);opacity:0;}}';
  document.head.appendChild(style);
});
