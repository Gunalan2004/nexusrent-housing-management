export function layout(title: string, body: string, options?: { noNavbar?: boolean; noFooter?: boolean }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title} — NexusRent</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
  <link rel="stylesheet" href="/static/styles.css">
</head>
<body>
  ${!options?.noNavbar ? publicNavbar() : ''}
  <div id="toast-container" class="toast-container"></div>
  ${body}
  ${!options?.noFooter ? publicFooter() : ''}
  <script src="/static/app.js"></script>
</body>
</html>`
}

export function dashboardLayout(title: string, body: string, active: string) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title} — NexusRent Admin</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
  <link rel="stylesheet" href="/static/styles.css">
</head>
<body>
  <div class="dashboard-layout">
    ${adminSidebar(active)}
    <div class="main-content">
      ${body}
    </div>
  </div>
  <div id="toast-container" class="toast-container"></div>
  <script src="/static/app.js"></script>
</body>
</html>`
}

export function tenantLayout(title: string, body: string, active: string) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title} — NexusRent Tenant Portal</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
  <link rel="stylesheet" href="/static/styles.css">
</head>
<body>
  <div class="dashboard-layout">
    ${tenantSidebar(active)}
    <div class="main-content">
      ${body}
    </div>
  </div>
  <div id="toast-container" class="toast-container"></div>
  <script src="/static/app.js"></script>
</body>
</html>`
}

function publicNavbar() {
  return `
  <nav class="navbar">
    <a href="/" class="navbar-brand">
      <div class="logo-icon"><i class="fas fa-building"></i></div>
      <span>NexusRent</span>
    </a>
    <div class="navbar-nav">
      <a href="/" class="nav-link"><i class="fas fa-home"></i> Home</a>
      <a href="/listings" class="nav-link"><i class="fas fa-search"></i> Listings</a>
      <a href="/tenant/login" class="nav-link"><i class="fas fa-user"></i> Tenant Login</a>
      <a href="/admin" class="btn btn-primary btn-sm"><i class="fas fa-grid-2"></i> Admin</a>
    </div>
  </nav>`
}

function publicFooter() {
  return `
  <footer>
    <div class="footer-grid" style="max-width:1200px;margin:0 auto;">
      <div>
        <div class="footer-brand"><i class="fas fa-building"></i> NexusRent</div>
        <p style="font-size:0.875rem;max-width:280px;line-height:1.7;">The modern platform for property managers and tenants. Trusted by thousands across 50+ states.</p>
        <div style="display:flex;gap:10px;margin-top:16px;">
          <a href="#" style="color:rgba(255,255,255,0.5);font-size:1.2rem;"><i class="fab fa-twitter"></i></a>
          <a href="#" style="color:rgba(255,255,255,0.5);font-size:1.2rem;"><i class="fab fa-linkedin"></i></a>
          <a href="#" style="color:rgba(255,255,255,0.5);font-size:1.2rem;"><i class="fab fa-facebook"></i></a>
        </div>
      </div>
      <div>
        <h4 style="color:white;font-size:0.85rem;font-weight:700;text-transform:uppercase;letter-spacing:1px;margin-bottom:14px;">Product</h4>
        <div class="footer-links">
          <a href="/listings">Browse Listings</a>
          <a href="/admin">Admin Dashboard</a>
          <a href="/tenant/portal">Tenant Portal</a>
          <a href="#">Pricing</a>
        </div>
      </div>
      <div>
        <h4 style="color:white;font-size:0.85rem;font-weight:700;text-transform:uppercase;letter-spacing:1px;margin-bottom:14px;">Company</h4>
        <div class="footer-links">
          <a href="#">About Us</a>
          <a href="#">Careers</a>
          <a href="#">Blog</a>
          <a href="#">Press</a>
        </div>
      </div>
      <div>
        <h4 style="color:white;font-size:0.85rem;font-weight:700;text-transform:uppercase;letter-spacing:1px;margin-bottom:14px;">Support</h4>
        <div class="footer-links">
          <a href="#">Help Center</a>
          <a href="#">Contact Us</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
        </div>
      </div>
    </div>
    <div class="footer-bottom" style="max-width:1200px;margin:0 auto;">
      <p>© 2026 NexusRent Housing Management System. All rights reserved.</p>
    </div>
  </footer>`
}

function adminSidebar(active: string) {
  const links = [
    { href: '/admin', icon: 'fas fa-grid-2', label: 'Overview', key: 'overview' },
    { href: '/admin', icon: 'fas fa-building', label: 'Properties', key: 'properties', badge: '' },
    { href: '/admin', icon: 'fas fa-door-open', label: 'Units & Flats', key: 'units' },
    { href: '/admin', icon: 'fas fa-users', label: 'Tenants', key: 'tenants' },
    { href: '/admin', icon: 'fas fa-ticket', label: 'Maintenance', key: 'maintenance', badge: '7' },
    { href: '/tenant/payments', icon: 'fas fa-credit-card', label: 'Payments', key: 'payments' },
    { href: '/listings', icon: 'fas fa-list', label: 'Listings', key: 'listings' },
    { href: '/admin', icon: 'fas fa-chart-line', label: 'Analytics', key: 'analytics' },
    { href: '/admin', icon: 'fas fa-gear', label: 'Settings', key: 'settings' },
  ]
  return `
  <aside class="sidebar">
    <div class="sidebar-logo">
      <div class="logo-mark"><i class="fas fa-building"></i></div>
      <div>
        <div class="logo-text">NexusRent</div>
        <div class="logo-sub">ADMIN PANEL</div>
      </div>
    </div>
    <div class="sidebar-section-title">Main Menu</div>
    <nav class="sidebar-nav">
      ${links.map(l => `
      <a href="${l.href}" class="sidebar-link ${active === l.key ? 'active' : ''}">
        <i class="${l.icon} sidebar-icon"></i>
        ${l.label}
        ${l.badge ? `<span class="sidebar-badge">${l.badge}</span>` : ''}
      </a>`).join('')}
    </nav>
    <div class="sidebar-user">
      <div class="avatar">SA</div>
      <div class="user-info">
        <div class="name">Sarah Admin</div>
        <div class="role">Super Administrator</div>
      </div>
    </div>
  </aside>`
}

function tenantSidebar(active: string) {
  const links = [
    { href: '/tenant/portal', icon: 'fas fa-house', label: 'My Portal', key: 'portal' },
    { href: '/tenant/payments', icon: 'fas fa-credit-card', label: 'Payment History', key: 'payments' },
    { href: '/tenant/portal', icon: 'fas fa-ticket', label: 'My Tickets', key: 'tickets' },
    { href: '/listings', icon: 'fas fa-search', label: 'Browse Units', key: 'browse' },
    { href: '/tenant/portal', icon: 'fas fa-file-contract', label: 'My Lease', key: 'lease' },
    { href: '/tenant/portal', icon: 'fas fa-bell', label: 'Notifications', key: 'notifications', badge: '2' },
    { href: '/', icon: 'fas fa-arrow-right-from-bracket', label: 'Sign Out', key: 'logout' },
  ]
  return `
  <aside class="sidebar">
    <div class="sidebar-logo">
      <div class="logo-mark"><i class="fas fa-building"></i></div>
      <div>
        <div class="logo-text">NexusRent</div>
        <div class="logo-sub">TENANT PORTAL</div>
      </div>
    </div>
    <div class="sidebar-section-title">Navigation</div>
    <nav class="sidebar-nav">
      ${links.map(l => `
      <a href="${l.href}" class="sidebar-link ${active === l.key ? 'active' : ''}">
        <i class="${l.icon} sidebar-icon"></i>
        ${l.label}
        ${l.badge ? `<span class="sidebar-badge">${l.badge}</span>` : ''}
      </a>`).join('')}
    </nav>
    <div class="sidebar-user">
      <div class="avatar">JD</div>
      <div class="user-info">
        <div class="name">James Doe</div>
        <div class="role">Tenant · Unit 14B</div>
      </div>
    </div>
  </aside>`
}
