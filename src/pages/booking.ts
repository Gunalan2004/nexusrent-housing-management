import { layout } from '../layout'

export function bookingPage(id: string): string {
  const units: Record<string, any> = {
    '1': { emoji:'🏢', title:'Modern Studio Apartment', district:'Downtown Manhattan', state:'New York', price:2400, beds:1, baths:1, sqft:520, amenities:['WiFi','Gym','Parking','Concierge'], floor:8, rating:4.8, deposit:4800 },
    '2': { emoji:'🏙️', title:'Luxury 2BR Penthouse', district:'Beverly Hills', state:'California', price:5800, beds:2, baths:2, sqft:1200, amenities:['Pool','Concierge','Valet','Spa'], floor:22, rating:4.9, deposit:11600 },
    '3': { emoji:'🏠', title:'Cozy 1BR Urban Flat', district:'Lincoln Park', state:'Illinois', price:1750, beds:1, baths:1, sqft:680, amenities:['Laundry','WiFi','Storage','Balcony'], floor:3, rating:4.5, deposit:3500 },
    '5': { emoji:'🌿', title:'Garden View Apartment', district:'Buckhead', state:'Georgia', price:1600, beds:2, baths:1, sqft:890, amenities:['Garden','Parking','BBQ','Patio'], floor:2, rating:4.6, deposit:3200 },
    '6': { emoji:'⚡', title:'Smart Tech Loft', district:'SoMa District', state:'California', price:3900, beds:1, baths:1, sqft:750, amenities:['Smart Home','EV Charging','Gym','Rooftop'], floor:5, rating:4.8, deposit:7800 },
    '8': { emoji:'🏛️', title:'Heritage District Flat', district:'Old Town', state:'Virginia', price:1450, beds:1, baths:1, sqft:600, amenities:['Historic','Balcony','WiFi','Garden'], floor:2, rating:4.4, deposit:2900 },
  }
  const unit = units[id] || units['1']

  return layout(`Book: ${unit.title}`, `
  <!-- Header -->
  <div style="background:linear-gradient(135deg,var(--primary) 0%,#1a3a6b 100%);padding:40px 32px;color:white;">
    <div class="container">
      <div style="color:rgba(255,255,255,0.6);font-size:0.82rem;margin-bottom:8px;">
        <a href="/" style="color:rgba(255,255,255,0.6);">Home</a> &rsaquo;
        <a href="/listings" style="color:rgba(255,255,255,0.6);">Listings</a> &rsaquo; Book Unit
      </div>
      <h1 style="color:white;font-size:1.8rem;margin-bottom:6px;">Complete Your Booking</h1>
      <p style="color:rgba(255,255,255,0.7);font-size:0.9rem;">Secure your unit in under 2 minutes. No hidden fees.</p>
    </div>
  </div>

  <!-- Booking Form -->
  <div class="container" style="padding-top:36px;padding-bottom:60px;">
    <!-- Steps Indicator -->
    <div style="display:flex;align-items:center;gap:0;margin-bottom:36px;max-width:600px;">
      ${['Unit Details','Your Info','Review & Pay'].map((s, i) => `
      <div style="flex:1;display:flex;flex-direction:column;align-items:center;position:relative;">
        <div style="width:36px;height:36px;border-radius:50%;background:${i<2?'var(--accent)':'var(--neutral-border)'};color:${i<2?'white':'var(--neutral-mid)'};display:flex;align-items:center;justify-content:center;font-weight:700;font-size:0.875rem;z-index:1;position:relative;">
          ${i < 1 ? '<i class="fas fa-check"></i>' : i+1}
        </div>
        <div style="font-size:0.72rem;font-weight:${i===1?'700':'400'};color:${i<2?'var(--accent)':'var(--neutral-mid)'};margin-top:6px;">${s}</div>
        ${i<2?`<div style="position:absolute;top:18px;left:50%;width:100%;height:2px;background:${i<1?'var(--accent)':'var(--neutral-border)'};z-index:0;"></div>`:''}
      </div>`).join('')}
    </div>

    <div class="grid-cols-1-2" style="align-items:flex-start;gap:28px;">
      <!-- Unit Summary Card -->
      <div>
        <div class="card mb-20" style="position:sticky;top:90px;">
          <div style="background:linear-gradient(135deg,#EFF6FF,#DBEAFE);padding:32px;text-align:center;">
            <div style="font-size:4.5rem;margin-bottom:8px;">${unit.emoji}</div>
            <div style="font-weight:800;font-size:1.15rem;color:var(--primary);">${unit.title}</div>
            <div style="color:var(--neutral-mid);font-size:0.85rem;margin-top:4px;"><i class="fas fa-location-dot" style="color:var(--accent);"></i> ${unit.district}, ${unit.state}</div>
            <span class="badge badge-available" style="margin-top:10px;">Available</span>
          </div>
          <div class="card-body">
            <!-- Specs -->
            <div style="display:flex;justify-content:space-around;padding:12px 0;border-bottom:1px solid var(--neutral-border);margin-bottom:16px;">
              <div class="text-center"><div style="font-weight:700;">${unit.beds}</div><div style="font-size:0.72rem;color:var(--neutral-mid);">Bed</div></div>
              <div class="text-center"><div style="font-weight:700;">${unit.baths}</div><div style="font-size:0.72rem;color:var(--neutral-mid);">Bath</div></div>
              <div class="text-center"><div style="font-weight:700;">${unit.sqft}</div><div style="font-size:0.72rem;color:var(--neutral-mid);">sqft</div></div>
              <div class="text-center"><div style="font-weight:700;">${unit.floor}</div><div style="font-size:0.72rem;color:var(--neutral-mid);">Floor</div></div>
            </div>
            <!-- Pricing -->
            ${[
              ['Monthly Rent', `$${unit.price.toLocaleString()}`],
              ['Security Deposit (2 months)', `$${unit.deposit.toLocaleString()}`],
              ['Admin / Processing Fee', '$150'],
            ].map(([k,v]) => `
            <div style="display:flex;justify-content:space-between;font-size:0.875rem;margin-bottom:10px;">
              <span style="color:var(--neutral-mid);">${k}</span>
              <span style="font-weight:600;">${v}</span>
            </div>`).join('')}
            <div style="height:1px;background:var(--neutral-border);margin:12px 0;"></div>
            <div style="display:flex;justify-content:space-between;">
              <span style="font-weight:700;">Due at Move-In</span>
              <span style="font-weight:800;font-size:1.1rem;color:var(--primary);">$${(unit.deposit + 150).toLocaleString()}</span>
            </div>
            <!-- Rating -->
            <div style="text-align:center;margin-top:14px;padding-top:14px;border-top:1px solid var(--neutral-border);">
              <div style="color:#F59E0B;font-size:1rem;">★★★★★</div>
              <div style="font-size:0.78rem;color:var(--neutral-mid);">${unit.rating}/5 average rating</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Booking Form -->
      <div>
        <div class="card mb-20">
          <div class="card-header"><h3 style="font-size:1rem;margin:0;"><i class="fas fa-user" style="color:var(--accent);margin-right:8px;"></i> Personal Information</h3></div>
          <div class="card-body">
            <div class="grid-2">
              <div class="form-group">
                <label class="form-label">First Name</label>
                <input class="form-control" type="text" placeholder="James" id="firstName">
              </div>
              <div class="form-group">
                <label class="form-label">Last Name</label>
                <input class="form-control" type="text" placeholder="Doe" id="lastName">
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Email Address</label>
              <input class="form-control" type="email" placeholder="james.doe@email.com" id="email">
            </div>
            <div class="form-group">
              <label class="form-label">Phone Number</label>
              <input class="form-control" type="tel" placeholder="+1 (555) 000-0000" id="phone">
            </div>
            <div class="form-group mb-0">
              <label class="form-label">Current Address</label>
              <input class="form-control" type="text" placeholder="Your current residential address">
            </div>
          </div>
        </div>

        <div class="card mb-20">
          <div class="card-header"><h3 style="font-size:1rem;margin:0;"><i class="fas fa-calendar" style="color:var(--accent);margin-right:8px;"></i> Lease Terms</h3></div>
          <div class="card-body">
            <div class="grid-2">
              <div class="form-group">
                <label class="form-label">Move-In Date</label>
                <input class="form-control" type="date" id="moveIn" min="2026-03-15">
              </div>
              <div class="form-group">
                <label class="form-label">Lease Duration</label>
                <select class="form-control form-select" id="leaseDuration" onchange="updateLeaseEnd()">
                  <option value="6">6 Months</option>
                  <option value="12" selected>12 Months</option>
                  <option value="24">24 Months</option>
                </select>
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Number of Occupants</label>
              <select class="form-control form-select">
                <option>1 Person</option>
                <option>2 People</option>
                <option>3 People</option>
                <option>4 People</option>
              </select>
            </div>
            <div class="form-group mb-0">
              <label class="form-label">Pets?</label>
              <select class="form-control form-select">
                <option>No Pets</option>
                <option>1 Dog (under 25 lbs)</option>
                <option>1 Cat</option>
                <option>Other (requires approval)</option>
              </select>
            </div>
          </div>
        </div>

        <div class="card mb-20">
          <div class="card-header"><h3 style="font-size:1rem;margin:0;"><i class="fas fa-briefcase" style="color:var(--accent);margin-right:8px;"></i> Employment Information</h3></div>
          <div class="card-body">
            <div class="grid-2">
              <div class="form-group">
                <label class="form-label">Employer Name</label>
                <input class="form-control" type="text" placeholder="Company Inc.">
              </div>
              <div class="form-group">
                <label class="form-label">Monthly Income</label>
                <input class="form-control" type="text" placeholder="$7,500">
              </div>
            </div>
            <div class="form-group mb-0">
              <label class="form-label">Employment Status</label>
              <select class="form-control form-select">
                <option>Full-Time Employee</option>
                <option>Part-Time Employee</option>
                <option>Self-Employed</option>
                <option>Student</option>
                <option>Other</option>
              </select>
            </div>
          </div>
        </div>

        <div class="card mb-24">
          <div class="card-header"><h3 style="font-size:1rem;margin:0;"><i class="fas fa-shield" style="color:var(--accent);margin-right:8px;"></i> Terms & Agreement</h3></div>
          <div class="card-body">
            <div style="background:var(--neutral-light);border-radius:var(--radius-sm);padding:14px;font-size:0.8rem;color:var(--neutral-mid);max-height:120px;overflow-y:auto;margin-bottom:16px;line-height:1.7;border:1px solid var(--neutral-border);">
              By submitting this booking request, you agree to NexusRent's standard lease terms and conditions. A security deposit equivalent to two months' rent is required at the time of move-in, along with the first month's rent. All occupants must comply with building rules and regulations. The lease agreement will be provided via email for review and digital signature within 24 hours of booking confirmation. Early termination requires 60 days written notice and is subject to applicable fees.
            </div>
            <label style="display:flex;align-items:flex-start;gap:10px;cursor:pointer;font-size:0.875rem;">
              <input type="checkbox" id="agreeTerms" style="margin-top:3px;accent-color:var(--accent);">
              <span>I agree to the <a href="#" style="font-weight:600;">Terms of Service</a>, <a href="#" style="font-weight:600;">Privacy Policy</a>, and <a href="#" style="font-weight:600;">Lease Agreement Terms</a>.</span>
            </label>
            <label style="display:flex;align-items:flex-start;gap:10px;cursor:pointer;font-size:0.875rem;margin-top:10px;">
              <input type="checkbox" id="agreeCredit" style="margin-top:3px;accent-color:var(--accent);">
              <span>I authorize NexusRent to perform a credit and background check as part of the application process.</span>
            </label>
          </div>
        </div>

        <button class="btn btn-primary btn-lg w-full" style="justify-content:center;" onclick="submitBooking()">
          <i class="fas fa-lock"></i> Confirm Booking Request
        </button>
        <p style="text-align:center;font-size:0.78rem;color:var(--neutral-mid);margin-top:12px;">
          <i class="fas fa-shield-halved" style="color:var(--success);"></i> 
          256-bit SSL encrypted. Your data is safe and secure.
        </p>
      </div>
    </div>
  </div>

  <!-- Success Modal -->
  <div class="modal-overlay" id="successModal">
    <div class="modal" style="text-align:center;">
      <div class="modal-body" style="padding:40px;">
        <div style="width:72px;height:72px;background:var(--success-light);border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 20px;font-size:2rem;">✅</div>
        <h2 style="color:var(--success-dark);margin-bottom:10px;">Booking Confirmed!</h2>
        <p style="color:var(--neutral-mid);margin-bottom:8px;">Your booking request has been received. You'll receive a confirmation email shortly.</p>
        <div style="background:var(--neutral-light);border-radius:var(--radius-sm);padding:12px 20px;margin:20px 0;font-size:0.875rem;">
          <strong>Booking Reference:</strong> <span id="bookingRef" style="font-family:monospace;color:var(--accent);">BK-XXXXXX</span>
        </div>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
          <a href="/tenant/portal" class="btn btn-primary"><i class="fas fa-house"></i> Go to Portal</a>
          <a href="/listings" class="btn btn-secondary"><i class="fas fa-search"></i> Browse More</a>
        </div>
      </div>
    </div>
  </div>
  <script>
    function submitBooking() {
      const agree = document.getElementById('agreeTerms').checked;
      const credit = document.getElementById('agreeCredit').checked;
      if(!agree || !credit) { showToast('Please agree to the terms and credit check.','error'); return; }
      const btn = document.querySelector('[onclick="submitBooking()"]');
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
      btn.disabled = true;
      setTimeout(() => {
        const ref = 'BK-' + Math.random().toString(36).substr(2,9).toUpperCase();
        document.getElementById('bookingRef').textContent = ref;
        document.getElementById('successModal').classList.add('open');
        btn.innerHTML = '<i class="fas fa-lock"></i> Confirm Booking Request';
        btn.disabled = false;
      }, 2000);
    }
  </script>
  `)
}
