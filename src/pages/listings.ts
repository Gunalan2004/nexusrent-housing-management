import { layout } from '../layout'
import { listingCard } from './home'

const allListings = [
  { id: 1, image: '🏢', title: 'Modern Studio Apartment', district: 'Downtown Manhattan', state: 'New York', price: 2400, beds: 1, baths: 1, sqft: 520, status: 'available', amenities: ['WiFi', 'Gym', 'Parking'], floor: 8, rating: 4.8 },
  { id: 2, image: '🏙️', title: 'Luxury 2BR Penthouse', district: 'Beverly Hills', state: 'California', price: 5800, beds: 2, baths: 2, sqft: 1200, status: 'available', amenities: ['Pool', 'Concierge', 'Valet'], floor: 22, rating: 4.9 },
  { id: 3, image: '🏠', title: 'Cozy 1BR Urban Flat', district: 'Lincoln Park', state: 'Illinois', price: 1750, beds: 1, baths: 1, sqft: 680, status: 'available', amenities: ['Laundry', 'WiFi', 'Storage'], floor: 3, rating: 4.5 },
  { id: 4, image: '🏬', title: 'Executive Suite', district: 'Midtown', state: 'New York', price: 3200, beds: 2, baths: 2, sqft: 950, status: 'occupied', amenities: ['Doorman', 'Gym', 'Rooftop'], floor: 14, rating: 4.7 },
  { id: 5, image: '🌿', title: 'Garden View Apartment', district: 'Buckhead', state: 'Georgia', price: 1600, beds: 2, baths: 1, sqft: 890, status: 'available', amenities: ['Garden', 'Parking', 'BBQ'], floor: 2, rating: 4.6 },
  { id: 6, image: '⚡', title: 'Smart Tech Loft', district: 'SoMa District', state: 'California', price: 3900, beds: 1, baths: 1, sqft: 750, status: 'available', amenities: ['Smart Home', 'EV Charging', 'Gym'], floor: 5, rating: 4.8 },
  { id: 7, image: '🌊', title: 'Waterfront Condo', district: 'Harbor East', state: 'Maryland', price: 2900, beds: 2, baths: 2, sqft: 1050, status: 'maintenance', amenities: ['Marina', 'Pool', 'Spa'], floor: 7, rating: 4.7 },
  { id: 8, image: '🏛️', title: 'Heritage District Flat', district: 'Old Town', state: 'Virginia', price: 1450, beds: 1, baths: 1, sqft: 600, status: 'available', amenities: ['Historic', 'Balcony', 'WiFi'], floor: 2, rating: 4.4 },
]

export function listingsPage(): string {
  return layout('Available Houses', `
  <!-- Page Header -->
  <div style="background:linear-gradient(135deg,var(--primary) 0%,#1a3a6b 100%);padding:48px 32px;color:white;">
    <div class="container">
      <div style="color:rgba(255,255,255,0.6);font-size:0.82rem;margin-bottom:8px;"><a href="/" style="color:rgba(255,255,255,0.6);">Home</a> &rsaquo; Available Houses</div>
      <h1 style="color:white;font-size:2rem;margin-bottom:8px;">Available Rental Units</h1>
      <p style="color:rgba(255,255,255,0.7);">Browse real-time listings across all districts and states.</p>
    </div>
  </div>

  <!-- Search & Filters -->
  <div class="search-section">
    <div class="search-bar">
      <div style="position:relative;flex:2;min-width:200px;">
        <i class="fas fa-search" style="position:absolute;left:12px;top:50%;transform:translateY(-50%);color:var(--neutral-mid);"></i>
        <input class="form-control" style="padding-left:38px;" type="text" id="searchInput" placeholder="Search by city, district, or state..." oninput="filterListings()">
      </div>
      <select class="form-control form-select" id="stateFilter" onchange="filterListings()" style="min-width:160px;">
        <option value="">All States</option>
        <option>New York</option>
        <option>California</option>
        <option>Illinois</option>
        <option>Georgia</option>
        <option>Maryland</option>
        <option>Virginia</option>
      </select>
      <select class="form-control form-select" id="priceFilter" onchange="filterListings()" style="min-width:160px;">
        <option value="">Any Price</option>
        <option value="2000">Under $2,000</option>
        <option value="3000">Under $3,000</option>
        <option value="4000">Under $4,000</option>
        <option value="99999">All</option>
      </select>
      <select class="form-control form-select" id="bedsFilter" onchange="filterListings()" style="min-width:120px;">
        <option value="">Any Beds</option>
        <option value="1">1 Bedroom</option>
        <option value="2">2 Bedrooms</option>
        <option value="3">3+ Bedrooms</option>
      </select>
    </div>
    <div class="search-filters" style="margin-top:14px;">
      <span style="font-size:0.8rem;font-weight:600;color:var(--neutral-mid);padding:6px 0;">Filter by:</span>
      <button class="filter-btn active" data-status="" onclick="setStatusFilter(this,'')">All Units</button>
      <button class="filter-btn" data-status="available" onclick="setStatusFilter(this,'available')">
        <span style="width:6px;height:6px;background:var(--success);border-radius:50%;display:inline-block;"></span> Available
      </button>
      <button class="filter-btn" data-status="occupied" onclick="setStatusFilter(this,'occupied')">
        <span style="width:6px;height:6px;background:var(--danger);border-radius:50%;display:inline-block;"></span> Occupied
      </button>
      <button class="filter-btn" data-status="maintenance" onclick="setStatusFilter(this,'maintenance')">
        <span style="width:6px;height:6px;background:var(--warning);border-radius:50%;display:inline-block;"></span> Maintenance
      </button>
      <div style="margin-left:auto;display:flex;gap:8px;align-items:center;">
        <span style="font-size:0.8rem;color:var(--neutral-mid);" id="resultCount">8 units found</span>
        <button class="btn btn-secondary btn-sm" onclick="toggleView()"><i class="fas fa-th-large" id="viewIcon"></i></button>
      </div>
    </div>
  </div>

  <!-- Listings Grid -->
  <div class="container" style="padding-top:36px;padding-bottom:48px;">
    <!-- Availability Legend -->
    <div style="background:white;border-radius:var(--radius);padding:14px 20px;margin-bottom:24px;display:flex;align-items:center;gap:20px;flex-wrap:wrap;box-shadow:var(--card-shadow);border:1px solid rgba(226,232,240,0.6);">
      <span style="font-size:0.82rem;font-weight:700;color:var(--neutral-mid);text-transform:uppercase;letter-spacing:1px;">Real-Time Status Key:</span>
      <div style="display:flex;align-items:center;gap:6px;font-size:0.82rem;"><span class="badge badge-available">Available</span> Vacant & ready to book</div>
      <div style="display:flex;align-items:center;gap:6px;font-size:0.82rem;"><span class="badge badge-occupied">Occupied</span> Currently tenanted</div>
      <div style="display:flex;align-items:center;gap:6px;font-size:0.82rem;"><span class="badge badge-maintenance">Maintenance</span> Temporarily unavailable</div>
    </div>

    <div class="listing-grid" id="listingsGrid">
      ${allListings.map(l => `<div class="listing-item" data-status="${l.status}" data-state="${l.state}" data-price="${l.price}" data-beds="${l.beds}">${listingCard(l)}</div>`).join('')}
    </div>

    <!-- Empty State -->
    <div class="empty-state" id="emptyState" style="display:none;">
      <div class="empty-icon">🏠</div>
      <div class="empty-title">No Units Found</div>
      <div class="empty-desc">Try adjusting your filters or search terms.</div>
      <button class="btn btn-primary" onclick="resetFilters()" style="margin-top:16px;">Reset All Filters</button>
    </div>
  </div>

  <script>
    let activeStatus = '';
    function setStatusFilter(btn, status) {
      activeStatus = status;
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      filterListings();
    }
    function filterListings() {
      const search = document.getElementById('searchInput').value.toLowerCase();
      const state = document.getElementById('stateFilter').value;
      const price = parseInt(document.getElementById('priceFilter').value) || 999999;
      const beds = parseInt(document.getElementById('bedsFilter').value) || 0;
      const items = document.querySelectorAll('.listing-item');
      let visible = 0;
      items.forEach(item => {
        const s = item.dataset.status;
        const st = item.dataset.state;
        const p = parseInt(item.dataset.price);
        const b = parseInt(item.dataset.beds);
        const text = item.textContent.toLowerCase();
        const match = (!activeStatus || s === activeStatus) &&
          (!state || st === state) &&
          (p <= price) &&
          (!beds || b >= beds) &&
          (!search || text.includes(search));
        item.style.display = match ? '' : 'none';
        if(match) visible++;
      });
      document.getElementById('resultCount').textContent = visible + ' unit' + (visible !== 1 ? 's' : '') + ' found';
      document.getElementById('emptyState').style.display = visible === 0 ? '' : 'none';
    }
    function resetFilters() {
      document.getElementById('searchInput').value = '';
      document.getElementById('stateFilter').value = '';
      document.getElementById('priceFilter').value = '';
      document.getElementById('bedsFilter').value = '';
      activeStatus = '';
      document.querySelectorAll('.filter-btn').forEach((b,i) => b.classList.toggle('active', i===0));
      filterListings();
    }
    let isGrid = true;
    function toggleView() {
      isGrid = !isGrid;
      const grid = document.getElementById('listingsGrid');
      grid.style.gridTemplateColumns = isGrid ? '' : '1fr';
      document.getElementById('viewIcon').className = isGrid ? 'fas fa-th-large' : 'fas fa-list';
    }
  </script>
  `)
}
