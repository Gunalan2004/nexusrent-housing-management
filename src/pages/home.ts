import { layout } from '../layout'

export function homePage(): string {
  return layout('Home', `
  <!-- HERO SECTION -->
  <section class="hero">
    <div class="hero-content">
      <div style="display:inline-flex;align-items:center;gap:8px;background:rgba(59,130,246,0.15);border:1px solid rgba(59,130,246,0.3);border-radius:20px;padding:6px 16px;font-size:0.82rem;color:#93C5FD;margin-bottom:24px;">
        <span style="width:6px;height:6px;background:#3B82F6;border-radius:50%;display:inline-block;"></span>
        Trusted by 50,000+ tenants across 50+ states
      </div>
      <h1>Find Your Perfect <span>Home</span>, Manage It with Ease</h1>
      <p>NexusRent is the all-in-one property management platform. Browse available units, book instantly, pay rent online, and raise maintenance requests — all in one place.</p>
      <div class="hero-actions">
        <a href="/listings" class="btn btn-primary btn-lg"><i class="fas fa-search"></i> Browse Available Units</a>
        <a href="/tenant/login" class="btn btn-lg" style="background:rgba(255,255,255,0.1);color:white;border:1.5px solid rgba(255,255,255,0.25);">
          <i class="fas fa-user"></i> Tenant Login
        </a>
      </div>
      <div class="hero-stats">
        <div class="text-center">
          <div class="hero-stat-value">124</div>
          <div class="hero-stat-label">Properties Listed</div>
        </div>
        <div class="text-center">
          <div class="hero-stat-value">26</div>
          <div class="hero-stat-label">Units Available Now</div>
        </div>
        <div class="text-center">
          <div class="hero-stat-value">12</div>
          <div class="hero-stat-label">States Covered</div>
        </div>
        <div class="text-center">
          <div class="hero-stat-value">4.8★</div>
          <div class="hero-stat-label">Average Rating</div>
        </div>
      </div>
    </div>
  </section>

  <!-- FEATURES SECTION -->
  <section class="section" style="background:white;">
    <div class="container">
      <div class="text-center mb-28">
        <div style="color:var(--accent);font-weight:700;font-size:0.85rem;letter-spacing:1.5px;text-transform:uppercase;margin-bottom:10px;">WHY NEXUSRENT</div>
        <h2>Everything You Need in One Platform</h2>
        <p style="margin-top:12px;max-width:520px;margin-left:auto;margin-right:auto;">From browsing listings to paying rent and logging maintenance requests — we've built the complete lifecycle management experience.</p>
      </div>
      <div class="grid-3">
        ${[
          { icon: '🏢', color: '#EFF6FF', title: 'Smart Property Management', desc: 'Manage hundreds of units, track occupancy, and handle tenant relations from a single powerful dashboard.' },
          { icon: '💳', color: '#F0FDF4', title: 'Seamless Rent Payments', desc: 'Automated monthly billing, payment reminders, and full history tracking for both tenants and landlords.' },
          { icon: '🔧', color: '#FFF7ED', title: 'Maintenance Ticketing', desc: 'Tenants raise issues instantly. Admins assign and track repairs with real-time status updates.' },
          { icon: '🔍', color: '#EFF6FF', title: 'Real-Time Availability', desc: 'Live color-coded availability badges show which units are open, occupied, or under maintenance instantly.' },
          { icon: '📊', color: '#F5F3FF', title: 'Financial Analytics', desc: 'Revenue dashboards, occupancy rates, and monthly trend reports to make data-driven decisions.' },
          { icon: '📱', color: '#FFF0F3', title: 'Mobile-First Design', desc: 'Fully responsive across all devices. Tenants can manage everything from their smartphone.' }
        ].map(f => `
        <div class="card card-body" style="background:${f.color};border-color:transparent;">
          <div style="font-size:2rem;margin-bottom:14px;">${f.icon}</div>
          <h3 style="margin-bottom:8px;">${f.title}</h3>
          <p style="font-size:0.875rem;">${f.desc}</p>
        </div>`).join('')}
      </div>
    </div>
  </section>

  <!-- FEATURED LISTINGS -->
  <section class="section" style="background:var(--neutral-light);">
    <div class="container">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:28px;flex-wrap:wrap;gap:12px;">
        <div>
          <div style="color:var(--accent);font-weight:700;font-size:0.85rem;letter-spacing:1.5px;text-transform:uppercase;margin-bottom:8px;">AVAILABLE NOW</div>
          <h2>Featured Available Units</h2>
        </div>
        <a href="/listings" class="btn btn-secondary"><i class="fas fa-arrow-right"></i> View All Listings</a>
      </div>
      <div class="listing-grid">
        ${featuredCards()}
      </div>
    </div>
  </section>

  <!-- HOW IT WORKS -->
  <section class="section" style="background:white;">
    <div class="container">
      <div class="text-center mb-28">
        <div style="color:var(--accent);font-weight:700;font-size:0.85rem;letter-spacing:1.5px;text-transform:uppercase;margin-bottom:10px;">HOW IT WORKS</div>
        <h2>Get Moved In Under 3 Steps</h2>
      </div>
      <div class="grid-3" style="position:relative;">
        ${[
          { step: '01', icon: 'fas fa-search', title: 'Browse & Filter', desc: 'Search available properties by district, state, price range, and amenities. Use real-time filters.' },
          { step: '02', icon: 'fas fa-calendar-check', title: 'Book Instantly', desc: 'Select your unit, choose move-in date, and confirm your reservation in under 2 minutes.' },
          { step: '03', icon: 'fas fa-key', title: 'Move In & Manage', desc: 'Pay rent online, submit maintenance tickets, and track everything from your personal portal.' }
        ].map(s => `
        <div class="text-center" style="padding:24px;">
          <div style="width:60px;height:60px;background:linear-gradient(135deg,var(--primary),var(--accent));border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 16px;color:white;font-size:1.2rem;">
            <i class="${s.icon}"></i>
          </div>
          <div style="font-size:0.7rem;font-weight:800;color:var(--neutral-border);letter-spacing:2px;margin-bottom:8px;">STEP ${s.step}</div>
          <h3 style="margin-bottom:10px;">${s.title}</h3>
          <p style="font-size:0.875rem;">${s.desc}</p>
        </div>`).join('')}
      </div>
    </div>
  </section>

  <!-- CTA SECTION -->
  <section style="background:linear-gradient(135deg,var(--primary) 0%,#1D4ED8 100%);padding:80px 32px;text-align:center;">
    <div class="container">
      <h2 style="color:white;margin-bottom:14px;font-size:2rem;">Ready to Find Your Next Home?</h2>
      <p style="color:rgba(255,255,255,0.75);margin-bottom:32px;max-width:480px;margin-left:auto;margin-right:auto;">Join thousands of tenants already managing their rental experience on NexusRent.</p>
      <div style="display:flex;gap:14px;justify-content:center;flex-wrap:wrap;">
        <a href="/listings" class="btn btn-lg" style="background:white;color:var(--primary);font-weight:700;"><i class="fas fa-building"></i> Browse Listings</a>
        <a href="/admin" class="btn btn-lg" style="background:rgba(255,255,255,0.1);color:white;border:1.5px solid rgba(255,255,255,0.3);"><i class="fas fa-grid-2"></i> Admin Demo</a>
      </div>
    </div>
  </section>
  `)
}

function featuredCards(): string {
  const listings = [
    { id: 1, emoji: '🏢', title: 'Modern Studio Apartment', district: 'Downtown Manhattan', state: 'New York', price: 2400, beds: 1, baths: 1, sqft: 520, status: 'available', amenities: ['WiFi', 'Gym', 'Parking'], floor: 8, rating: 4.8 },
    { id: 3, emoji: '🏠', title: 'Cozy 1BR Urban Flat', district: 'Lincoln Park', state: 'Illinois', price: 1750, beds: 1, baths: 1, sqft: 680, status: 'available', amenities: ['Laundry', 'WiFi', 'Storage'], floor: 3, rating: 4.5 },
    { id: 6, emoji: '⚡', title: 'Smart Tech Loft', district: 'SoMa District', state: 'California', price: 3900, beds: 1, baths: 1, sqft: 750, status: 'available', amenities: ['Smart Home', 'EV Charging', 'Gym'], floor: 5, rating: 4.8 },
  ]
  return listings.map(l => listingCard(l)).join('')
}

export function listingCard(l: any): string {
  const statusMap: any = {
    available: { label: 'Available', cls: 'badge-available' },
    occupied: { label: 'Occupied', cls: 'badge-occupied' },
    maintenance: { label: 'Maintenance', cls: 'badge-maintenance' }
  }
  const st = statusMap[l.status]
  return `
  <article class="listing-card animate-fade-up">
    <div class="listing-card-image">
      <div class="listing-card-emoji">${l.emoji || l.image}</div>
      <div class="listing-card-badge">
        <span class="badge ${st.cls}">${st.label}</span>
      </div>
      <button class="listing-card-fav" title="Save to favorites">🤍</button>
      <div class="listing-card-floor">Floor ${l.floor}</div>
    </div>
    <div class="listing-card-body">
      <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:8px;">
        <div>
          <div class="listing-card-title">${l.title}</div>
          <div class="listing-card-location">
            <i class="fas fa-location-dot" style="color:var(--accent);font-size:0.75rem;"></i>
            ${l.district}, ${l.state}
          </div>
        </div>
        <div class="text-right">
          <div class="listing-card-price">$${l.price.toLocaleString()}<span>/mo</span></div>
        </div>
      </div>
      <div class="listing-card-specs">
        <div class="listing-card-spec"><i class="fas fa-bed" style="color:var(--accent);"></i> ${l.beds} Bed${l.beds > 1 ? 's' : ''}</div>
        <div class="listing-card-spec"><i class="fas fa-shower" style="color:var(--accent);"></i> ${l.baths} Bath</div>
        <div class="listing-card-spec"><i class="fas fa-expand" style="color:var(--accent);"></i> ${l.sqft} sqft</div>
      </div>
      <div class="listing-card-amenities">
        ${l.amenities.map((a: string) => `<span class="amenity-tag"><i class="fas fa-check" style="color:var(--success);font-size:0.65rem;"></i> ${a}</span>`).join('')}
      </div>
      <div class="listing-card-footer">
        <div class="listing-card-rating">
          <i class="fas fa-star" style="color:#F59E0B;"></i> ${l.rating} <span style="font-weight:400;color:var(--neutral-mid);">(${Math.floor(Math.random()*80)+20} reviews)</span>
        </div>
        ${l.status === 'available' ? `<a href="/booking/${l.id}" class="btn btn-primary btn-sm"><i class="fas fa-calendar-check"></i> Book Now</a>` : `<span class="btn btn-sm" style="background:var(--neutral-light);color:var(--neutral-mid);cursor:default;">${l.status === 'occupied' ? 'Occupied' : 'Unavailable'}</span>`}
      </div>
    </div>
  </article>`
}
