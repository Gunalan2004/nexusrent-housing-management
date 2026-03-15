import { layout, tenantLayout } from '../layout'

export function tenantLoginPage(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Tenant Login — NexusRent</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
  <link rel="stylesheet" href="/static/styles.css">
</head>
<body>
  <div class="auth-page">
    <!-- Left Panel -->
    <div style="display:none;width:50%;background:linear-gradient(135deg,#1E3A5F,#2563EB);min-height:100vh;padding:48px;color:white;position:relative;overflow:hidden;align-items:center;">
      <div style="position:absolute;top:-100px;right:-100px;width:400px;height:400px;background:rgba(255,255,255,0.05);border-radius:50%;"></div>
      <div style="position:relative;z-index:1;">
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:48px;">
          <div style="width:40px;height:40px;background:rgba(255,255,255,0.15);border-radius:10px;display:flex;align-items:center;justify-content:center;"><i class="fas fa-building"></i></div>
          <span style="font-weight:800;font-size:1.2rem;font-family:'Plus Jakarta Sans',sans-serif;">NexusRent</span>
        </div>
        <h2 style="color:white;font-size:2rem;margin-bottom:16px;">Welcome back to your home portal</h2>
        <p style="color:rgba(255,255,255,0.7);">Access rent payments, maintenance tickets, and lease documents.</p>
      </div>
    </div>
    <!-- Auth Card -->
    <div class="auth-card">
      <div class="auth-logo">
        <div style="width:42px;height:42px;background:linear-gradient(135deg,var(--primary),var(--accent));border-radius:12px;display:flex;align-items:center;justify-content:center;color:white;font-size:1.1rem;">
          <i class="fas fa-building"></i>
        </div>
        <span style="font-family:'Plus Jakarta Sans',sans-serif;font-weight:800;font-size:1.2rem;color:var(--primary);">NexusRent</span>
      </div>
      <div class="auth-title">Sign in to your portal</div>
      <div class="auth-subtitle">Enter your credentials to access your tenant account.</div>

      <div id="errorMsg" style="background:var(--danger-light);color:#B91C1C;padding:12px 16px;border-radius:var(--radius-sm);font-size:0.875rem;margin-bottom:20px;display:none;align-items:center;gap:8px;">
        <i class="fas fa-circle-exclamation"></i> <span id="errorText"></span>
      </div>

      <form id="loginForm" onsubmit="handleLogin(event)">
        <div class="form-group">
          <label class="form-label">Email Address</label>
          <div class="input-icon-wrap">
            <i class="fas fa-envelope input-icon"></i>
            <input class="form-control" type="email" id="email" placeholder="james.doe@email.com" value="james.doe@example.com" required>
          </div>
        </div>
        <div class="form-group">
          <label class="form-label" style="display:flex;justify-content:space-between;">
            Password
            <a href="#" style="font-weight:400;font-size:0.8rem;">Forgot password?</a>
          </label>
          <div class="input-icon-wrap" style="position:relative;">
            <i class="fas fa-lock input-icon"></i>
            <input class="form-control" type="password" id="password" placeholder="Enter your password" value="password123" required style="padding-right:44px;">
            <button type="button" onclick="togglePwd()" style="position:absolute;right:12px;top:50%;transform:translateY(-50%);background:none;border:none;cursor:pointer;color:var(--neutral-mid);" id="pwdToggle">
              <i class="fas fa-eye"></i>
            </button>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:24px;">
          <input type="checkbox" id="remember" style="accent-color:var(--accent);">
          <label for="remember" style="font-size:0.875rem;color:var(--neutral-mid);cursor:pointer;">Remember me for 30 days</label>
        </div>
        <button type="submit" class="btn btn-primary w-full btn-lg" id="loginBtn">
          <i class="fas fa-right-to-bracket"></i> Sign In to Portal
        </button>
      </form>

      <div class="divider" style="text-align:center;position:relative;overflow:visible;">
        <span style="background:white;padding:0 12px;color:var(--neutral-mid);font-size:0.8rem;position:absolute;top:-10px;left:50%;transform:translateX(-50%);">or</span>
      </div>

      <a href="/admin" class="btn btn-secondary w-full" style="justify-content:center;margin-top:8px;">
        <i class="fas fa-grid-2"></i> Access Admin Dashboard
      </a>

      <p style="text-align:center;margin-top:24px;font-size:0.8rem;color:var(--neutral-mid);">
        Need an account? <a href="#" style="font-weight:600;">Contact your property manager</a>
      </p>

      <!-- Demo Hint -->
      <div style="background:var(--neutral-light);border-radius:var(--radius-sm);padding:12px 14px;margin-top:20px;font-size:0.78rem;color:var(--neutral-mid);border:1px dashed var(--neutral-border);">
        <i class="fas fa-circle-info" style="color:var(--accent);"></i>
        <strong> Demo:</strong> Email & password pre-filled. Click Sign In.
      </div>
    </div>
  </div>
  <script src="/static/app.js"></script>
  <script>
    function handleLogin(e) {
      e.preventDefault();
      const btn = document.getElementById('loginBtn');
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Signing in...';
      btn.disabled = true;
      setTimeout(() => { window.location.href = '/tenant/portal'; }, 1200);
    }
    function togglePwd() {
      const input = document.getElementById('password');
      const icon = document.getElementById('pwdToggle').querySelector('i');
      if(input.type === 'password') { input.type = 'text'; icon.className = 'fas fa-eye-slash'; }
      else { input.type = 'password'; icon.className = 'fas fa-eye'; }
    }
  </script>
</body>
</html>`
}

export function tenantPortalPage(): string {
  return tenantLayout('My Portal', `
  <!-- Topbar -->
  <div class="topbar">
    <div>
      <div class="topbar-title">My Tenant Portal</div>
      <div class="topbar-subtitle">Welcome back, James!</div>
    </div>
    <div class="topbar-actions">
      <div class="topbar-notif">🔔<div class="notif-dot"></div></div>
      <button class="btn btn-primary btn-sm" onclick="openModal()"><i class="fas fa-ticket"></i> New Ticket</button>
    </div>
  </div>

  <!-- Portal Header Banner -->
  <div class="portal-header">
    <div style="max-width:900px;">
      <div class="tenant-info">
        <div class="tenant-avatar">JD</div>
        <div>
          <div class="tenant-name">James Doe</div>
          <div class="tenant-meta"><i class="fas fa-building"></i> Greenview Towers, Unit 14B · Downtown Manhattan, New York</div>
          <div style="margin-top:8px;display:flex;gap:10px;flex-wrap:wrap;">
            <span class="badge badge-info"><i class="fas fa-calendar"></i> Lease until Dec 2026</span>
            <span class="badge badge-available">Rent: Paid</span>
          </div>
        </div>
        <div style="margin-left:auto;">
          <div style="color:rgba(255,255,255,0.6);font-size:0.78rem;text-align:right;">Tenant Since</div>
          <div style="color:white;font-weight:700;font-size:1.1rem;">Jan 2024</div>
        </div>
      </div>
    </div>
  </div>

  <div class="page-content">
    <div class="grid-cols-3-1" style="gap:24px;">
      <!-- LEFT COLUMN -->
      <div>
        <!-- Rent Status + Quick Stats -->
        <div class="grid-2" style="margin-bottom:24px;">
          <div class="rent-status-card">
            <div style="position:relative;z-index:1;">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:12px;">
                <div>
                  <div class="rent-label">Monthly Rent</div>
                  <div class="rent-amount">$2,400</div>
                </div>
                <span class="badge badge-paid"><i class="fas fa-check-circle"></i> Paid</span>
              </div>
              <div class="rent-due"><i class="fas fa-calendar-check"></i> March 2026 — Paid on Mar 3</div>
              <div class="rent-due" style="margin-top:8px;"><i class="fas fa-calendar"></i> Next due: April 1, 2026</div>
              <a href="/tenant/payments" class="btn btn-lg w-full" style="background:rgba(255,255,255,0.15);color:white;border:1.5px solid rgba(255,255,255,0.3);margin-top:16px;justify-content:center;">
                <i class="fas fa-clock-rotate-left"></i> View Payment History
              </a>
            </div>
          </div>
          <div style="display:flex;flex-direction:column;gap:12px;">
            <div class="card card-body" style="padding:16px;">
              <div style="font-size:0.75rem;color:var(--neutral-mid);font-weight:600;text-transform:uppercase;letter-spacing:0.5px;margin-bottom:8px;">Lease Remaining</div>
              <div style="font-size:1.5rem;font-weight:800;color:var(--neutral-dark);font-family:'Plus Jakarta Sans',sans-serif;">285 days</div>
              <div class="progress-bar" style="margin-top:10px;"><div class="progress-fill green" style="width:62%;"></div></div>
              <div style="font-size:0.72rem;color:var(--neutral-mid);margin-top:6px;">62% complete</div>
            </div>
            <div class="card card-body" style="padding:16px;">
              <div style="font-size:0.75rem;color:var(--neutral-mid);font-weight:600;text-transform:uppercase;letter-spacing:0.5px;margin-bottom:8px;">Open Tickets</div>
              <div style="font-size:1.5rem;font-weight:800;color:var(--warning);font-family:'Plus Jakarta Sans',sans-serif;">2</div>
              <div style="font-size:0.78rem;color:var(--neutral-mid);margin-top:4px;">1 urgent · 1 normal</div>
            </div>
          </div>
        </div>

        <!-- Maintenance Tickets -->
        <div class="card mb-20">
          <div class="card-header" style="display:flex;align-items:center;justify-content:space-between;">
            <h3 style="font-size:1rem;margin:0;"><i class="fas fa-ticket" style="color:var(--accent);margin-right:8px;"></i> Maintenance Tickets</h3>
            <button class="btn btn-primary btn-sm" onclick="openModal()"><i class="fas fa-plus"></i> New Ticket</button>
          </div>
          ${[
            { icon:'🚿', type:'urgent', title:'Hot water not working', desc:'No hot water in the bathroom since 2 days', date:'Mar 12, 2026', status:'open' },
            { icon:'💡', type:'open', title:'Hallway light flickering', desc:'Ceiling light in hallway flickers intermittently', date:'Mar 8, 2026', status:'open' },
            { icon:'🔒', type:'closed', title:'Door lock replacement', desc:'Lock replaced with new electronic deadbolt', date:'Feb 22, 2026', status:'resolved' },
            { icon:'🪟', type:'closed', title:'Window seal broken', desc:'Weatherstripping replaced on bedroom window', date:'Jan 30, 2026', status:'resolved' },
          ].map(t => `
          <div class="ticket-item">
            <div class="ticket-icon ${t.type}">${t.icon}</div>
            <div style="flex:1;">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="ticket-title">${t.title}</span>
                ${t.status === 'open' ? `<span class="badge badge-pending">Open</span>` : `<span class="badge badge-paid">Resolved</span>`}
                ${t.type === 'urgent' ? `<span class="badge badge-overdue">Urgent</span>` : ''}
              </div>
              <div class="ticket-desc">${t.desc}</div>
              <div class="ticket-date"><i class="fas fa-clock" style="font-size:0.65rem;"></i> ${t.date}</div>
            </div>
          </div>`).join('')}
        </div>

        <!-- Recent Payments -->
        <div class="card">
          <div class="card-header" style="display:flex;align-items:center;justify-content:space-between;">
            <h3 style="font-size:1rem;margin:0;"><i class="fas fa-credit-card" style="color:var(--accent);margin-right:8px;"></i> Recent Payments</h3>
            <a href="/tenant/payments" class="btn btn-secondary btn-sm">View All</a>
          </div>
          <table class="data-table">
            <thead><tr><th>Month</th><th>Amount</th><th>Date</th><th>Status</th></tr></thead>
            <tbody>
              ${[
                ['March 2026', '$2,400', 'Mar 3, 2026', 'paid'],
                ['February 2026', '$2,400', 'Feb 2, 2026', 'paid'],
                ['January 2026', '$2,400', 'Jan 4, 2026', 'paid'],
                ['December 2025', '$2,400', 'Dec 31, 2025', 'paid'],
              ].map(([m,a,d,s]) => `
              <tr>
                <td class="font-semibold">${m}</td>
                <td class="payment-amount">${a}</td>
                <td class="text-muted text-sm">${d}</td>
                <td><span class="badge badge-${s}">${s.charAt(0).toUpperCase()+s.slice(1)}</span></td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <!-- RIGHT COLUMN -->
      <div>
        <!-- Unit Info -->
        <div class="card mb-20" style="overflow:visible;">
          <div style="background:linear-gradient(135deg,#EFF6FF,#DBEAFE);padding:24px;text-align:center;border-radius:var(--radius) var(--radius) 0 0;">
            <div style="font-size:3.5rem;margin-bottom:8px;">🏢</div>
            <div style="font-weight:800;color:var(--primary);font-size:1.1rem;">Unit 14B</div>
            <div style="color:var(--neutral-mid);font-size:0.8rem;margin-top:4px;">Floor 14 · Building A</div>
          </div>
          <div class="card-body" style="padding:16px;">
            ${[
              ['Property', 'Greenview Towers'],
              ['District', 'Downtown Manhattan'],
              ['State', 'New York'],
              ['Type', '2 Bed · 2 Bath'],
              ['Size', '950 sqft'],
              ['Monthly Rent', '$2,400'],
            ].map(([k,v]) => `
            <div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid rgba(226,232,240,0.5);font-size:0.82rem;">
              <span style="color:var(--neutral-mid);">${k}</span>
              <span style="font-weight:600;color:var(--neutral-dark);">${v}</span>
            </div>`).join('')}
          </div>
          <div style="padding:0 16px 16px;">
            <a href="/listings" class="btn btn-secondary btn-sm w-full" style="justify-content:center;"><i class="fas fa-search"></i> Browse Other Units</a>
          </div>
        </div>

        <!-- Quick Actions -->
        <div class="card mb-20">
          <div class="card-header"><h3 style="font-size:1rem;margin:0;">Quick Actions</h3></div>
          <div class="card-body" style="padding:12px;">
            ${[
              { icon: 'fas fa-credit-card', color: '#10B981', label: 'Pay Rent', href: '/tenant/payments' },
              { icon: 'fas fa-ticket', color: '#F59E0B', label: 'Raise Maintenance Ticket', href: '#', action: 'openModal()' },
              { icon: 'fas fa-file-contract', color: '#2563EB', label: 'View Lease', href: '#' },
              { icon: 'fas fa-message', color: '#8B5CF6', label: 'Message Manager', href: '#' },
            ].map(a => `
            <a href="${a.href}" ${a.action ? `onclick="${a.action}"` : ''} style="display:flex;align-items:center;gap:12px;padding:12px;border-radius:var(--radius-sm);text-decoration:none;transition:background 0.2s;color:var(--neutral-dark);" onmouseover="this.style.background='var(--neutral-light)'" onmouseout="this.style.background='transparent'">
              <div style="width:36px;height:36px;background:${a.color}20;border-radius:var(--radius-sm);display:flex;align-items:center;justify-content:center;color:${a.color};">
                <i class="${a.icon}"></i>
              </div>
              <span style="font-size:0.875rem;font-weight:500;">${a.label}</span>
              <i class="fas fa-chevron-right" style="margin-left:auto;font-size:0.7rem;color:var(--neutral-mid);"></i>
            </a>`).join('')}
          </div>
        </div>

        <!-- Notifications -->
        <div class="card">
          <div class="card-header" style="display:flex;justify-content:space-between;align-items:center;">
            <h3 style="font-size:1rem;margin:0;">Notifications</h3>
            <span class="badge badge-danger">2 new</span>
          </div>
          ${[
            { icon:'💳', title:'Rent receipt available', desc:'March 2026 payment confirmed', time:'2h ago', unread:true },
            { icon:'🔧', title:'Ticket #TK-8392 update', desc:'Plumber assigned to hot water issue', time:'5h ago', unread:true },
            { icon:'📋', title:'Lease renewal reminder', desc:'Your lease expires in 285 days', time:'2 days ago', unread:false },
          ].map(n => `
          <div style="padding:14px 20px;display:flex;gap:12px;align-items:flex-start;border-bottom:1px solid rgba(226,232,240,0.5);${n.unread?'background:rgba(239,246,255,0.5);':''}cursor:pointer;" onmouseover="this.style.background='var(--neutral-light)'" onmouseout="this.style.background='${n.unread?'rgba(239,246,255,0.5)':'transparent'}'">
            <div style="font-size:1.2rem;">${n.icon}</div>
            <div style="flex:1;">
              <div style="font-size:0.85rem;font-weight:${n.unread?'600':'400'};color:var(--neutral-dark);">${n.title}</div>
              <div style="font-size:0.78rem;color:var(--neutral-mid);margin-top:2px;">${n.desc}</div>
              <div style="font-size:0.72rem;color:var(--neutral-mid);margin-top:4px;">${n.time}</div>
            </div>
            ${n.unread ? '<div style="width:8px;height:8px;background:var(--accent);border-radius:50%;margin-top:4px;flex-shrink:0;"></div>' : ''}
          </div>`).join('')}
        </div>
      </div>
    </div>
  </div>

  <!-- New Ticket Modal -->
  <div class="modal-overlay" id="ticketModal">
    <div class="modal" style="max-width:500px;">
      <div class="modal-header">
        <h3 style="margin:0;"><i class="fas fa-ticket" style="color:var(--accent);margin-right:8px;"></i> Raise Maintenance Ticket</h3>
        <button onclick="closeModal()" style="background:none;border:none;cursor:pointer;font-size:1.2rem;color:var(--neutral-mid);"><i class="fas fa-times"></i></button>
      </div>
      <div class="modal-body">
        <div class="form-group">
          <label class="form-label">Issue Category</label>
          <select class="form-control form-select" id="ticketCategory">
            <option>Plumbing</option>
            <option>Electrical</option>
            <option>HVAC / Air Conditioning</option>
            <option>Doors & Locks</option>
            <option>Windows</option>
            <option>Appliances</option>
            <option>Other</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Priority Level</label>
          <select class="form-control form-select" id="ticketPriority">
            <option value="normal">Normal</option>
            <option value="urgent">Urgent</option>
            <option value="emergency">Emergency</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Issue Title</label>
          <input class="form-control" type="text" id="ticketTitle" placeholder="e.g. Hot water not working">
        </div>
        <div class="form-group">
          <label class="form-label">Detailed Description</label>
          <textarea class="form-control form-textarea" id="ticketDesc" placeholder="Describe the issue in detail, when it started, and what you've tried..."></textarea>
        </div>
        <div class="form-group mb-0">
          <label class="form-label">Best time to access unit</label>
          <input class="form-control" type="text" placeholder="e.g. Weekdays 9am - 5pm">
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
        <button class="btn btn-primary" onclick="submitTicket()"><i class="fas fa-paper-plane"></i> Submit Ticket</button>
      </div>
    </div>
  </div>
  <script>
    function openModal() { document.getElementById('ticketModal').classList.add('open'); }
    function closeModal() { document.getElementById('ticketModal').classList.remove('open'); }
    function submitTicket() {
      showToast('✅ Ticket submitted successfully! We\'ll get back to you shortly.', 'success');
      closeModal();
    }
  </script>
  `, 'portal')
}
