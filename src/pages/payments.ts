import { tenantLayout } from '../layout'

export function paymentHistoryPage(): string {
  return tenantLayout('Payment History', `
  <!-- Topbar -->
  <div class="topbar">
    <div>
      <div class="topbar-title">Payment History</div>
      <div class="topbar-subtitle">Track all your rent payments and receipts</div>
    </div>
    <div class="topbar-actions">
      <button class="btn btn-secondary btn-sm" onclick="window.print()"><i class="fas fa-print"></i> Print</button>
      <button class="btn btn-primary btn-sm" onclick="showToast('Statement downloaded as PDF! 📄','success')"><i class="fas fa-download"></i> Download Statement</button>
    </div>
  </div>

  <div class="page-content">
    <!-- Summary Cards -->
    <div class="stats-grid" style="margin-bottom:28px;">
      <div class="stat-card green">
        <div class="stat-icon green"><i class="fas fa-circle-check"></i></div>
        <div class="stat-value">$28,800</div>
        <div class="stat-label">Total Paid (12 months)</div>
        <div class="stat-change up"><i class="fas fa-check-circle"></i> 100% on-time</div>
      </div>
      <div class="stat-card blue">
        <div class="stat-icon blue"><i class="fas fa-calendar-check"></i></div>
        <div class="stat-value">12</div>
        <div class="stat-label">Payments Made</div>
        <div class="stat-change up"><i class="fas fa-award"></i> Perfect record</div>
      </div>
      <div class="stat-card amber">
        <div class="stat-icon amber"><i class="fas fa-hourglass-half"></i></div>
        <div class="stat-value">$0</div>
        <div class="stat-label">Outstanding Balance</div>
        <div class="stat-change up"><i class="fas fa-check"></i> All clear</div>
      </div>
      <div class="stat-card purple">
        <div class="stat-icon purple"><i class="fas fa-calendar-days"></i></div>
        <div class="stat-value">Apr 1</div>
        <div class="stat-label">Next Payment Due</div>
        <div class="stat-change up"><i class="fas fa-clock"></i> 17 days away</div>
      </div>
    </div>

    <div class="grid-cols-3-1" style="gap:24px;">
      <!-- Main Payments Table -->
      <div>
        <!-- Upcoming Payment Banner -->
        <div style="background:linear-gradient(135deg,var(--primary),#2563EB);color:white;border-radius:var(--radius-lg);padding:24px;margin-bottom:24px;display:flex;align-items:center;justify-content:space-between;flex-wrap:gap;gap:16px;">
          <div>
            <div style="opacity:0.7;font-size:0.8rem;margin-bottom:6px;"><i class="fas fa-calendar"></i> UPCOMING PAYMENT</div>
            <div style="font-size:1.6rem;font-weight:800;font-family:'Plus Jakarta Sans',sans-serif;">$2,400.00</div>
            <div style="opacity:0.75;font-size:0.85rem;margin-top:4px;">April 2026 Rent · Due April 1, 2026</div>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;">
            <button class="btn btn-lg" style="background:white;color:var(--primary);font-weight:700;" onclick="showToast('Payment portal opened! 💳','success')">
              <i class="fas fa-credit-card"></i> Pay Now
            </button>
            <button class="btn btn-sm" style="background:rgba(255,255,255,0.15);color:white;border:1.5px solid rgba(255,255,255,0.3);" onclick="showToast('Reminder set for April 1! 🔔','success')">
              <i class="fas fa-bell"></i> Set Reminder
            </button>
          </div>
        </div>

        <!-- Filter Row -->
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;flex-wrap:wrap;gap:10px;">
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="filter-btn active" onclick="filterPayments(this,'all')">All</button>
            <button class="filter-btn" onclick="filterPayments(this,'paid')">Paid</button>
            <button class="filter-btn" onclick="filterPayments(this,'pending')">Pending</button>
            <button class="filter-btn" onclick="filterPayments(this,'overdue')">Overdue</button>
          </div>
          <select class="form-control form-select" style="width:auto;font-size:0.82rem;padding:6px 32px 6px 12px;" onchange="filterByYear(this.value)">
            <option value="2026">2026</option>
            <option value="2025">2025</option>
          </select>
        </div>

        <!-- Payment Table -->
        <div class="card">
          <div class="table-wrapper">
            <table class="data-table" id="paymentTable">
              <thead>
                <tr>
                  <th>Month / Reference</th>
                  <th>Amount</th>
                  <th>Due Date</th>
                  <th>Paid Date</th>
                  <th>Method</th>
                  <th>Status</th>
                  <th>Receipt</th>
                </tr>
              </thead>
              <tbody>
                ${[
                  { month:'April 2026',    ref:'RNT-2604', amt:'$2,400', due:'Apr 1, 2026',  paid:'—',           method:'—',          status:'pending',  year:2026 },
                  { month:'March 2026',    ref:'RNT-2603', amt:'$2,400', due:'Mar 1, 2026',  paid:'Mar 3, 2026',  method:'Bank Transfer', status:'paid',    year:2026 },
                  { month:'February 2026', ref:'RNT-2602', amt:'$2,400', due:'Feb 1, 2026',  paid:'Feb 2, 2026',  method:'Credit Card',   status:'paid',    year:2026 },
                  { month:'January 2026',  ref:'RNT-2601', amt:'$2,400', due:'Jan 1, 2026',  paid:'Jan 4, 2026',  method:'Bank Transfer', status:'paid',    year:2026 },
                  { month:'December 2025', ref:'RNT-2512', amt:'$2,400', due:'Dec 1, 2025',  paid:'Dec 31, 2025', method:'Bank Transfer', status:'paid',    year:2025 },
                  { month:'November 2025', ref:'RNT-2511', amt:'$2,400', due:'Nov 1, 2025',  paid:'Nov 3, 2025',  method:'Credit Card',   status:'paid',    year:2025 },
                  { month:'October 2025',  ref:'RNT-2510', amt:'$2,400', due:'Oct 1, 2025',  paid:'Oct 2, 2025',  method:'Bank Transfer', status:'paid',    year:2025 },
                  { month:'September 2025',ref:'RNT-2509', amt:'$2,400', due:'Sep 1, 2025',  paid:'Sep 5, 2025',  method:'Debit Card',    status:'paid',    year:2025 },
                  { month:'August 2025',   ref:'RNT-2508', amt:'$2,400', due:'Aug 1, 2025',  paid:'Aug 1, 2025',  method:'Bank Transfer', status:'paid',    year:2025 },
                  { month:'July 2025',     ref:'RNT-2507', amt:'$2,400', due:'Jul 1, 2025',  paid:'Jul 3, 2025',  method:'Credit Card',   status:'paid',    year:2025 },
                  { month:'June 2025',     ref:'RNT-2506', amt:'$2,400', due:'Jun 1, 2025',  paid:'Jun 2, 2025',  method:'Bank Transfer', status:'paid',    year:2025 },
                  { month:'May 2025',      ref:'RNT-2505', amt:'$2,400', due:'May 1, 2025',  paid:'May 1, 2025',  method:'Bank Transfer', status:'paid',    year:2025 },
                ].map((p, i) => `
                <tr class="payment-row" data-status="${p.status}" data-year="${p.year}">
                  <td>
                    <div style="font-weight:700;font-size:0.875rem;">${p.month}</div>
                    <div style="font-size:0.72rem;color:var(--neutral-mid);font-family:monospace;">${p.ref}</div>
                  </td>
                  <td><span class="payment-amount">${p.amt}</span></td>
                  <td class="text-sm text-muted">${p.due}</td>
                  <td class="text-sm">${p.paid !== '—' ? `<span style="color:var(--success-dark);font-weight:500;">${p.paid}</span>` : '<span class="text-muted">Pending</span>'}</td>
                  <td class="text-sm text-muted">
                    ${p.method !== '—' ? `<i class="fas fa-${p.method.includes('Bank')?'building-columns':p.method.includes('Credit')?'credit-card':'wallet'}" style="color:var(--accent);font-size:0.8rem;margin-right:4px;"></i>${p.method}` : '—'}
                  </td>
                  <td><span class="badge badge-${p.status}">${p.status.charAt(0).toUpperCase()+p.status.slice(1)}</span></td>
                  <td>
                    ${p.status === 'paid' ?
                      `<button class="btn btn-sm btn-secondary" onclick="showToast('Receipt downloaded for ${p.month}! 📄','success')"><i class="fas fa-download"></i></button>` :
                      p.status === 'pending' ?
                      `<button class="btn btn-sm btn-success" onclick="showToast('Redirecting to payment...','success')"><i class="fas fa-credit-card"></i> Pay</button>` :
                      `<button class="btn btn-sm btn-danger" onclick="showToast('Please contact support.','error')"><i class="fas fa-exclamation"></i></button>`
                    }
                  </td>
                </tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Right Sidebar -->
      <div>
        <!-- Payment Methods -->
        <div class="card mb-20">
          <div class="card-header" style="display:flex;align-items:center;justify-content:space-between;">
            <h3 style="font-size:1rem;margin:0;">Payment Methods</h3>
            <button class="btn btn-secondary btn-sm" onclick="showToast('Add payment method coming soon!','info')"><i class="fas fa-plus"></i></button>
          </div>
          <div class="card-body" style="padding:16px;">
            ${[
              { type:'Visa', last:'4242', expiry:'12/27', icon:'💳', primary:true },
              { type:'Bank Account', last:'7890', expiry:'Chase Bank', icon:'🏦', primary:false },
            ].map(m => `
            <div style="background:${m.primary?'linear-gradient(135deg,var(--primary),var(--accent))':'var(--neutral-light)'};border-radius:var(--radius);padding:16px;margin-bottom:10px;color:${m.primary?'white':'var(--neutral-dark)'};">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;">
                <div>
                  <div style="font-size:1.2rem;margin-bottom:8px;">${m.icon}</div>
                  <div style="font-weight:700;font-size:0.9rem;">${m.type} ····${m.last}</div>
                  <div style="font-size:0.75rem;opacity:0.7;margin-top:2px;">${m.expiry}</div>
                </div>
                ${m.primary ? '<span class="badge" style="background:rgba(255,255,255,0.2);color:white;font-size:0.65rem;">Primary</span>' : ''}
              </div>
            </div>`).join('')}
            <button class="btn btn-secondary btn-sm w-full" style="justify-content:center;" onclick="showToast('Payment method management coming soon!','info')">
              <i class="fas fa-pen"></i> Manage Methods
            </button>
          </div>
        </div>

        <!-- Payment Stats -->
        <div class="card mb-20">
          <div class="card-header"><h3 style="font-size:1rem;margin:0;">Annual Summary</h3></div>
          <div class="card-body" style="padding:16px;">
            ${[
              { label:'Total Paid (2026)', value:'$7,200', sub:'3 months', color:'var(--success-dark)' },
              { label:'Total Paid (2025)', value:'$21,600', sub:'12 months', color:'var(--accent)' },
              { label:'On-Time Payments', value:'100%', sub:'All 12 months', color:'var(--success-dark)' },
              { label:'Average Days Early', value:'1.8 days', sub:'Paid before due', color:'var(--primary)' },
            ].map(s => `
            <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid rgba(226,232,240,0.5);">
              <div>
                <div style="font-size:0.82rem;font-weight:600;">${s.label}</div>
                <div style="font-size:0.72rem;color:var(--neutral-mid);">${s.sub}</div>
              </div>
              <div style="font-weight:800;color:${s.color};font-size:1rem;">${s.value}</div>
            </div>`).join('')}
          </div>
        </div>

        <!-- Payment Timeline -->
        <div class="card">
          <div class="card-header"><h3 style="font-size:1rem;margin:0;">2026 Timeline</h3></div>
          <div class="card-body" style="padding:16px;">
            <div class="payment-timeline">
              ${[
                { month:'March 2026', status:'paid', desc:'Paid Mar 3' },
                { month:'February 2026', status:'paid', desc:'Paid Feb 2' },
                { month:'January 2026', status:'paid', desc:'Paid Jan 4' },
                { month:'April 2026', status:'upcoming', desc:'Due Apr 1' },
              ].map(t => `
              <div class="timeline-item ${t.status === 'late' ? 'late' : ''}">
                <div style="font-size:0.82rem;font-weight:600;">${t.month}</div>
                <div style="font-size:0.75rem;color:var(--neutral-mid);">${t.desc}</div>
              </div>`).join('')}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <script>
    function filterPayments(btn, status) {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const rows = document.querySelectorAll('#paymentTable tbody tr');
      rows.forEach(r => {
        const s = r.dataset.status;
        r.style.display = (status === 'all' || s === status) ? '' : 'none';
      });
    }
    function filterByYear(year) {
      const rows = document.querySelectorAll('#paymentTable tbody tr');
      rows.forEach(r => { r.style.display = (r.dataset.year === year || year === 'all') ? '' : 'none'; });
    }
  </script>
  `, 'payments')
}
