import { dashboardLayout } from '../layout'

export function adminDashboardPage(): string {
  return dashboardLayout('Admin Dashboard', `
  <!-- Topbar -->
  <div class="topbar">
    <div>
      <div class="topbar-title">Admin Dashboard</div>
      <div class="topbar-subtitle">Saturday, March 15, 2026</div>
    </div>
    <div class="topbar-actions">
      <div class="topbar-notif">🔔<div class="notif-dot"></div></div>
      <button class="btn btn-secondary btn-sm"><i class="fas fa-file-export"></i> Export</button>
      <button class="btn btn-primary btn-sm" onclick="document.getElementById('addPropertyModal').classList.add('open')"><i class="fas fa-plus"></i> Add Property</button>
    </div>
  </div>

  <div class="page-content">
    <!-- Page Header -->
    <div class="page-header">
      <h2 style="font-size:1.4rem;">Property Overview</h2>
      <p>Monitor all properties, tenants, financials, and maintenance from a single view.</p>
    </div>

    <!-- KPI Stats -->
    <div class="stats-grid">
      <div class="stat-card blue">
        <div class="stat-icon blue"><i class="fas fa-building"></i></div>
        <div class="stat-value">124</div>
        <div class="stat-label">Total Properties</div>
        <div class="stat-change up"><i class="fas fa-arrow-trend-up"></i> +3 this month</div>
      </div>
      <div class="stat-card green">
        <div class="stat-icon green"><i class="fas fa-door-open"></i></div>
        <div class="stat-value">98</div>
        <div class="stat-label">Occupied Units</div>
        <div class="stat-change up"><i class="fas fa-arrow-trend-up"></i> 79.0% occupancy</div>
      </div>
      <div class="stat-card amber">
        <div class="stat-icon amber"><i class="fas fa-key"></i></div>
        <div class="stat-value">26</div>
        <div class="stat-label">Vacant Units</div>
        <div class="stat-change down"><i class="fas fa-arrow-trend-down"></i> −2 from last month</div>
      </div>
      <div class="stat-card green">
        <div class="stat-icon green"><i class="fas fa-dollar-sign"></i></div>
        <div class="stat-value">$284K</div>
        <div class="stat-label">Monthly Revenue</div>
        <div class="stat-change up"><i class="fas fa-arrow-trend-up"></i> +5.2% vs Feb</div>
      </div>
      <div class="stat-card red">
        <div class="stat-icon red"><i class="fas fa-ticket"></i></div>
        <div class="stat-value">7</div>
        <div class="stat-label">Pending Tickets</div>
        <div class="stat-change down"><i class="fas fa-circle-exclamation"></i> 2 urgent</div>
      </div>
      <div class="stat-card purple">
        <div class="stat-icon purple"><i class="fas fa-user-plus"></i></div>
        <div class="stat-value">4</div>
        <div class="stat-label">New Tenants</div>
        <div class="stat-change up"><i class="fas fa-arrow-trend-up"></i> This month</div>
      </div>
    </div>

    <!-- Charts + Map Row -->
    <div class="grid-cols-3-1" style="margin-bottom:24px;gap:24px;">
      <!-- Revenue Chart -->
      <div class="card">
        <div class="card-header" style="display:flex;justify-content:space-between;align-items:center;">
          <h3 style="font-size:1rem;margin:0;"><i class="fas fa-chart-line" style="color:var(--accent);margin-right:8px;"></i> Monthly Revenue</h3>
          <div style="display:flex;gap:6px;">
            <button class="filter-btn active" style="padding:4px 12px;">6M</button>
            <button class="filter-btn" style="padding:4px 12px;">1Y</button>
          </div>
        </div>
        <div class="card-body">
          <div style="display:flex;align-items:flex-end;gap:10px;height:180px;padding:0 8px 20px;">
            ${[
              { month:'Oct', val:70, amount:'$241K' },
              { month:'Nov', val:76, amount:'$259K' },
              { month:'Dec', val:68, amount:'$233K' },
              { month:'Jan', val:80, amount:'$268K' },
              { month:'Feb', val:75, amount:'$270K' },
              { month:'Mar', val:84, amount:'$284K' },
            ].map((b, i) => `
            <div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:4px;height:100%;">
              <span style="font-size:0.68rem;color:var(--neutral-mid);font-weight:600;">${b.amount}</span>
              <div style="width:100%;border-radius:6px 6px 0 0;background:${i===5?'linear-gradient(to top,var(--accent),#60A5FA)':'linear-gradient(to top,#BFDBFE,#93C5FD)'};height:${b.val}%;transition:height 1s ease;" title="${b.amount}"></div>
              <span style="font-size:0.68rem;color:var(--neutral-mid);">${b.month}</span>
            </div>`).join('')}
          </div>
          <div style="display:flex;justify-content:space-between;padding-top:12px;border-top:1px solid var(--neutral-border);">
            <div><div style="font-size:0.75rem;color:var(--neutral-mid);">YTD Revenue</div><div style="font-weight:800;color:var(--neutral-dark);font-size:1.15rem;">$822,500</div></div>
            <div style="text-align:right;"><div style="font-size:0.75rem;color:var(--neutral-mid);">vs Last Year</div><div style="font-weight:700;color:var(--success);font-size:1rem;"><i class="fas fa-arrow-trend-up"></i> +12.4%</div></div>
          </div>
        </div>
      </div>

      <!-- Occupancy Donut -->
      <div class="card">
        <div class="card-header"><h3 style="font-size:1rem;margin:0;"><i class="fas fa-chart-pie" style="color:var(--accent);margin-right:8px;"></i> Occupancy</h3></div>
        <div class="card-body" style="display:flex;flex-direction:column;align-items:center;">
          <div class="donut-chart" style="margin:0 auto 20px;">
            <div class="donut-center"><div class="value">79%</div><div class="label">Occupied</div></div>
          </div>
          ${[
            { color:'var(--success)', label:'Occupied', count:98, pct:'79%' },
            { color:'var(--danger)', label:'Occupied - Late', count:8, pct:'6%' },
            { color:'var(--warning)', label:'Under Maintenance', count:6, pct:'5%' },
            { color:'var(--neutral-border)', label:'Vacant', count:12, pct:'10%' },
          ].map(item => `
          <div style="display:flex;align-items:center;justify-content:space-between;width:100%;font-size:0.8rem;margin-bottom:8px;">
            <div style="display:flex;align-items:center;gap:8px;">
              <span style="width:10px;height:10px;background:${item.color};border-radius:2px;display:inline-block;"></span>
              ${item.label}
            </div>
            <span style="font-weight:600;">${item.count} <span style="color:var(--neutral-mid);font-weight:400;">(${item.pct})</span></span>
          </div>`).join('')}
        </div>
      </div>
    </div>

    <!-- Properties Table + Maintenance -->
    <div class="grid-cols-3-1" style="gap:24px;margin-bottom:24px;">
      <!-- Properties Table -->
      <div class="card">
        <div class="card-header" style="display:flex;align-items:center;justify-content:space-between;">
          <h3 style="font-size:1rem;margin:0;"><i class="fas fa-building" style="color:var(--accent);margin-right:8px;"></i> Properties</h3>
          <div style="display:flex;gap:8px;align-items:center;">
            <input type="text" class="form-control" placeholder="Search..." style="padding:7px 12px;font-size:0.8rem;width:160px;" oninput="filterTable(this.value)">
            <button class="btn btn-secondary btn-sm"><i class="fas fa-sliders"></i></button>
          </div>
        </div>
        <div class="table-wrapper">
          <table class="data-table" id="propertyTable">
            <thead>
              <tr>
                <th>Property</th>
                <th>District / State</th>
                <th>Units</th>
                <th>Occupancy</th>
                <th>Revenue</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              ${[
                { name:'Greenview Towers', icon:'🏢', district:'Downtown Manhattan', state:'NY', total:24, occ:21, rev:'$50.4K', status:'active' },
                { name:'Beverly Court', icon:'🏙️', district:'Beverly Hills', state:'CA', total:18, occ:16, rev:'$92.8K', status:'active' },
                { name:'Lincoln Park Flats', icon:'🏠', district:'Lincoln Park', state:'IL', total:12, occ:10, rev:'$17.5K', status:'active' },
                { name:'Midtown Executive', icon:'🏬', district:'Midtown', state:'NY', total:30, occ:26, rev:'$83.2K', status:'active' },
                { name:'Buckhead Gardens', icon:'🌿', district:'Buckhead', state:'GA', total:16, occ:12, rev:'$19.2K', status:'maintenance' },
                { name:'SoMa Tech Lofts', icon:'⚡', district:'SoMa District', state:'CA', total:20, occ:13, rev:'$50.7K', status:'active' },
              ].map(p => {
                const pct = Math.round(p.occ/p.total*100)
                return `
                <tr>
                  <td>
                    <div style="display:flex;align-items:center;gap:10px;">
                      <div style="width:36px;height:36px;background:var(--neutral-light);border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:1.1rem;flex-shrink:0;">${p.icon}</div>
                      <span style="font-weight:600;font-size:0.875rem;">${p.name}</span>
                    </div>
                  </td>
                  <td class="text-sm text-muted">${p.district}, ${p.state}</td>
                  <td class="text-sm"><strong>${p.occ}</strong><span class="text-muted">/${p.total}</span></td>
                  <td>
                    <div style="min-width:100px;">
                      <div class="progress-bar" style="height:6px;"><div class="progress-fill ${pct>80?'green':pct>50?'':'amber'}" style="width:${pct}%;"></div></div>
                      <span style="font-size:0.72rem;color:var(--neutral-mid);margin-top:4px;display:block;">${pct}% full</span>
                    </div>
                  </td>
                  <td class="font-semibold text-sm" style="color:var(--success-dark);">${p.rev}</td>
                  <td><span class="badge badge-${p.status === 'active' ? 'available' : 'maintenance'}">${p.status === 'active' ? 'Active' : 'Maintenance'}</span></td>
                  <td>
                    <div style="display:flex;gap:4px;">
                      <button class="btn btn-icon btn-secondary btn-sm" title="View"><i class="fas fa-eye"></i></button>
                      <button class="btn btn-icon btn-secondary btn-sm" title="Edit"><i class="fas fa-pen"></i></button>
                    </div>
                  </td>
                </tr>`}).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <!-- Maintenance Queue -->
      <div class="card">
        <div class="card-header" style="display:flex;align-items:center;justify-content:space-between;">
          <h3 style="font-size:1rem;margin:0;"><i class="fas fa-wrench" style="color:var(--warning);margin-right:8px;"></i> Maintenance Queue</h3>
          <span class="badge badge-pending">7 open</span>
        </div>
        ${[
          { unit:'14B', prop:'Greenview', issue:'Hot water issue', priority:'urgent', time:'2d ago' },
          { unit:'7A', prop:'Beverly Court', issue:'AC not cooling', priority:'urgent', time:'3d ago' },
          { unit:'22C', prop:'Lincoln Park', issue:'Hallway light', priority:'normal', time:'4d ago' },
          { unit:'5B', prop:'Midtown Exec', issue:'Door lock repair', priority:'normal', time:'5d ago' },
          { unit:'11D', prop:'SoMa Lofts', issue:'Fridge noise', priority:'low', time:'6d ago' },
          { unit:'3F', prop:'Buckhead Gdn', issue:'Balcony door', priority:'low', time:'7d ago' },
          { unit:'9A', prop:'Greenview', issue:'Paint touch-up', priority:'low', time:'8d ago' },
        ].map(t => `
        <div style="padding:12px 20px;display:flex;gap:12px;align-items:center;border-bottom:1px solid rgba(226,232,240,0.5);">
          <div style="width:8px;height:8px;border-radius:50%;background:${t.priority==='urgent'?'var(--danger)':t.priority==='normal'?'var(--warning)':'var(--neutral-mid)'};flex-shrink:0;"></div>
          <div style="flex:1;">
            <div style="font-size:0.82rem;font-weight:600;">Unit ${t.unit} · ${t.prop}</div>
            <div style="font-size:0.75rem;color:var(--neutral-mid);">${t.issue}</div>
          </div>
          <div style="text-align:right;">
            <span class="badge badge-${t.priority==='urgent'?'overdue':t.priority==='normal'?'pending':'info'}" style="font-size:0.65rem;">${t.priority}</span>
            <div style="font-size:0.68rem;color:var(--neutral-mid);margin-top:4px;">${t.time}</div>
          </div>
        </div>`).join('')}
        <div style="padding:12px 20px;">
          <a href="#" class="btn btn-secondary btn-sm w-full" style="justify-content:center;">View All Tickets</a>
        </div>
      </div>
    </div>

    <!-- Recent Tenants -->
    <div class="card">
      <div class="card-header" style="display:flex;align-items:center;justify-content:space-between;">
        <h3 style="font-size:1rem;margin:0;"><i class="fas fa-users" style="color:var(--accent);margin-right:8px;"></i> Recent Tenants</h3>
        <button class="btn btn-primary btn-sm" onclick="showToast('Tenant management coming soon!','info')"><i class="fas fa-user-plus"></i> Add Tenant</button>
      </div>
      <div class="table-wrapper">
        <table class="data-table">
          <thead>
            <tr><th>Tenant</th><th>Unit</th><th>Property</th><th>Lease Period</th><th>Rent</th><th>Payment</th><th>Actions</th></tr>
          </thead>
          <tbody>
            ${[
              { name:'James Doe', init:'JD', unit:'14B', prop:'Greenview Towers', lease:'Jan 2024 – Dec 2026', rent:'$2,400', pStatus:'paid' },
              { name:'Maria Santos', init:'MS', unit:'7A', prop:'Beverly Court', lease:'Mar 2024 – Mar 2026', rent:'$5,800', pStatus:'paid' },
              { name:'David Chen', init:'DC', unit:'22C', prop:'Lincoln Park Flats', lease:'Jun 2024 – Jun 2026', rent:'$1,750', pStatus:'overdue' },
              { name:'Aisha Patel', init:'AP', unit:'5B', prop:'Midtown Executive', lease:'Sep 2024 – Sep 2026', rent:'$3,200', pStatus:'paid' },
              { name:'Robert Kim', init:'RK', unit:'3A', prop:'SoMa Tech Lofts', lease:'Dec 2024 – Dec 2026', rent:'$3,900', pStatus:'paid' },
              { name:'Elena Torres', init:'ET', unit:'8D', prop:'Buckhead Gardens', lease:'Feb 2025 – Feb 2027', rent:'$1,600', pStatus:'pending' },
            ].map(t => `
            <tr>
              <td>
                <div style="display:flex;align-items:center;gap:10px;">
                  <div class="avatar-sm">${t.init}</div>
                  <span style="font-weight:600;font-size:0.875rem;">${t.name}</span>
                </div>
              </td>
              <td><span class="badge badge-info">Unit ${t.unit}</span></td>
              <td class="text-sm text-muted">${t.prop}</td>
              <td class="text-sm text-muted">${t.lease}</td>
              <td class="font-semibold text-sm">${t.rent}/mo</td>
              <td><span class="badge badge-${t.pStatus}">${t.pStatus.charAt(0).toUpperCase()+t.pStatus.slice(1)}</span></td>
              <td>
                <div style="display:flex;gap:4px;">
                  <button class="btn btn-icon btn-secondary btn-sm" title="View profile"><i class="fas fa-eye"></i></button>
                  <button class="btn btn-icon btn-secondary btn-sm" title="Send message"><i class="fas fa-message"></i></button>
                  <button class="btn btn-icon btn-sm" style="background:var(--danger-light);color:var(--danger);border:none;" title="Remove tenant"><i class="fas fa-trash"></i></button>
                </div>
              </td>
            </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>
  </div>

  <!-- Add Property Modal -->
  <div class="modal-overlay" id="addPropertyModal">
    <div class="modal">
      <div class="modal-header">
        <h3 style="margin:0;"><i class="fas fa-building" style="color:var(--accent);margin-right:8px;"></i> Add New Property</h3>
        <button onclick="document.getElementById('addPropertyModal').classList.remove('open')" style="background:none;border:none;cursor:pointer;font-size:1.2rem;color:var(--neutral-mid);"><i class="fas fa-times"></i></button>
      </div>
      <div class="modal-body">
        <div class="grid-2">
          <div class="form-group">
            <label class="form-label">Property Name</label>
            <input class="form-control" type="text" placeholder="e.g. Greenview Towers">
          </div>
          <div class="form-group">
            <label class="form-label">Property Type</label>
            <select class="form-control form-select">
              <option>Apartment Complex</option>
              <option>Condominiums</option>
              <option>Single Family</option>
              <option>Commercial</option>
            </select>
          </div>
        </div>
        <div class="grid-2">
          <div class="form-group">
            <label class="form-label">District / City</label>
            <input class="form-control" type="text" placeholder="e.g. Downtown Manhattan">
          </div>
          <div class="form-group">
            <label class="form-label">State</label>
            <select class="form-control form-select">
              <option>New York</option>
              <option>California</option>
              <option>Illinois</option>
              <option>Georgia</option>
              <option>Maryland</option>
              <option>Virginia</option>
            </select>
          </div>
        </div>
        <div class="grid-2">
          <div class="form-group">
            <label class="form-label">Total Units</label>
            <input class="form-control" type="number" placeholder="24">
          </div>
          <div class="form-group">
            <label class="form-label">Base Monthly Rent ($)</label>
            <input class="form-control" type="number" placeholder="2400">
          </div>
        </div>
        <div class="form-group mb-0">
          <label class="form-label">Property Description</label>
          <textarea class="form-control form-textarea" placeholder="Describe the property, amenities, and location highlights..."></textarea>
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn btn-secondary" onclick="document.getElementById('addPropertyModal').classList.remove('open')">Cancel</button>
        <button class="btn btn-primary" onclick="showToast('Property added successfully! 🎉','success');document.getElementById('addPropertyModal').classList.remove('open')">
          <i class="fas fa-plus"></i> Add Property
        </button>
      </div>
    </div>
  </div>
  <script>
    function filterTable(val) {
      const rows = document.querySelectorAll('#propertyTable tbody tr');
      rows.forEach(r => { r.style.display = r.textContent.toLowerCase().includes(val.toLowerCase()) ? '' : 'none'; });
    }
  </script>
  `, 'overview')
}
