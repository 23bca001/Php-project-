// Status Page JavaScript

let currentFilter = 'all';
let applications = [];
let deleteTargetId = null;

// Demo data
const demoApplications = [
  {
    id: "BP-2025-00842",
    route: "Surat → Songadh",
    type: "Student",
    busType: "Express",
    duration: "3 Months",
    amount: "₹945",
    appliedDate: "10 Jan 2025",
    status: "approved",
    validPeriod: "1 Feb 2025 – 30 Apr 2025",
    paymentStatus: "paid"
  },
  {
    id: "BP-2025-00756",
    route: "Surat → Navsari",
    type: "Student",
    busType: "Local",
    duration: "1 Month",
    amount: "₹140",
    appliedDate: "5 Dec 2024",
    status: "pending",
    validPeriod: "1 Jan 2025 – 31 Jan 2025",
    paymentStatus: "unpaid"
  },
  {
    id: "BP-2024-00634",
    route: "Surat → Bharuch",
    type: "Student",
    busType: "Express",
    duration: "6 Months",
    amount: "₹1,596",
    appliedDate: "1 Jul 2024",
    status: "rejected",
    rejectionReason: "Incomplete student document uploaded. Please resubmit with clear college ID card.",
    validPeriod: "1 Aug 2024 – 31 Jan 2025",
    paymentStatus: "unpaid"
  }
];

// Initialize status page
function initStatusPage() {
  applications = demoApplications;
  loadApplications();
  initFilters();
  
  // Mobile sidebar toggle
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const sidebarOverlay = document.getElementById('sidebarOverlay');
  
  if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', toggleSidebar);
  }
  
  if (sidebarOverlay) {
    sidebarOverlay.addEventListener('click', toggleSidebar);
  }
}

// Toggle sidebar (mobile)
function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');
  
  if (sidebar && overlay) {
    sidebar.classList.toggle('open');
    overlay.classList.toggle('show');
  }
}

// Load applications
function loadApplications() {
  const container = document.getElementById('applicationsList');
  const emptyState = document.getElementById('emptyState');
  
  if (applications.length === 0) {
    container.innerHTML = '';
    emptyState.style.display = 'block';
    return;
  }
  
  emptyState.style.display = 'none';
  
  // Filter applications based on current filter
  let filteredApps = applications;
  if (currentFilter !== 'all') {
    filteredApps = applications.filter(app => app.status === currentFilter);
  }
  
  if (filteredApps.length === 0) {
    container.innerHTML = '<div class="empty-state"><span class="empty-state-icon"><i data-lucide="search" style="width:48px;height:48px;color:#9CA3AF"></i></span><h3>No ' + currentFilter + ' applications</h3><p>Try selecting a different filter.</p></div>';
    if (typeof lucide !== 'undefined') lucide.createIcons();
    return;
  }
  
  // Render application cards
  container.innerHTML = filteredApps.map(app => renderApplicationCard(app)).join('');
  
  // Init Lucide icons in dynamic content
  if (typeof lucide !== 'undefined') lucide.createIcons();
  
  // Update counts
  updateCounts();
}

// Render application card
function renderApplicationCard(app) {
  const badgeClass = app.status === 'approved' ? 'badge-approved' : 
                     app.status === 'pending' ? 'badge-pending' : 'badge-rejected';
  const badgeText = app.status === 'approved' ? '<i data-lucide="check-circle" style="width:13px;height:13px;vertical-align:middle;flex-shrink:0"></i> Approved' : 
                    app.status === 'pending' ? '<i data-lucide="hourglass" style="width:13px;height:13px;vertical-align:middle;flex-shrink:0"></i> Pending' : '<i data-lucide="x-circle" style="width:13px;height:13px;vertical-align:middle;flex-shrink:0"></i> Rejected';
  
  // Delete button
  const deleteBtn = `<button class="app-card-delete" onclick="showDeleteModal('${app.id}')" title="Remove from history"><i data-lucide="trash-2" style="width:16px;height:16px;"></i></button>`;
  
  // Timeline HTML
  let timelineHTML = '';
  if (app.status === 'approved' && app.paymentStatus === 'paid') {
    timelineHTML = `
      <div class="status-timeline">
        <div class="timeline-step">
          <div class="timeline-circle done">✓</div>
          <div class="timeline-label done">Applied</div>
        </div>
        <div class="timeline-line done"></div>
        <div class="timeline-step">
          <div class="timeline-circle done">✓</div>
          <div class="timeline-label done">Review</div>
        </div>
        <div class="timeline-line done"></div>
        <div class="timeline-step">
          <div class="timeline-circle done">✓</div>
          <div class="timeline-label done">Approved</div>
        </div>
        <div class="timeline-line done"></div>
        <div class="timeline-step">
          <div class="timeline-circle done">✓</div>
          <div class="timeline-label done">Payment</div>
        </div>
        <div class="timeline-line done"></div>
        <div class="timeline-step">
          <div class="timeline-circle done">✓</div>
          <div class="timeline-label done">Active</div>
        </div>
      </div>
    `;
  } else if (app.status === 'pending') {
    timelineHTML = `
      <div class="status-timeline">
        <div class="timeline-step">
          <div class="timeline-circle done">✓</div>
          <div class="timeline-label done">Applied</div>
        </div>
        <div class="timeline-line partial"></div>
        <div class="timeline-step">
          <div class="timeline-circle active">●</div>
          <div class="timeline-label active">Review</div>
        </div>
        <div class="timeline-line"></div>
        <div class="timeline-step">
          <div class="timeline-circle">○</div>
          <div class="timeline-label">Approved</div>
        </div>
        <div class="timeline-line"></div>
        <div class="timeline-step">
          <div class="timeline-circle">○</div>
          <div class="timeline-label">Payment</div>
        </div>
        <div class="timeline-line"></div>
        <div class="timeline-step">
          <div class="timeline-circle">○</div>
          <div class="timeline-label">Active</div>
        </div>
      </div>
    `;
  } else if (app.status === 'rejected') {
    timelineHTML = `
      <div class="status-timeline">
        <div class="timeline-step">
          <div class="timeline-circle done">✓</div>
          <div class="timeline-label done">Applied</div>
        </div>
        <div class="timeline-line done"></div>
        <div class="timeline-step">
          <div class="timeline-circle rejected">✗</div>
          <div class="timeline-label rejected">Rejected</div>
        </div>
        <div class="timeline-line"></div>
        <div class="timeline-step">
          <div class="timeline-circle">○</div>
          <div class="timeline-label">Approved</div>
        </div>
        <div class="timeline-line"></div>
        <div class="timeline-step">
          <div class="timeline-circle">○</div>
          <div class="timeline-label">Payment</div>
        </div>
        <div class="timeline-line"></div>
        <div class="timeline-step">
          <div class="timeline-circle">○</div>
          <div class="timeline-label">Active</div>
        </div>
      </div>
    `;
  } else if (app.status === 'approved' && app.paymentStatus === 'unpaid') {
    timelineHTML = `
      <div class="status-timeline">
        <div class="timeline-step">
          <div class="timeline-circle done">✓</div>
          <div class="timeline-label done">Applied</div>
        </div>
        <div class="timeline-line done"></div>
        <div class="timeline-step">
          <div class="timeline-circle done">✓</div>
          <div class="timeline-label done">Review</div>
        </div>
        <div class="timeline-line done"></div>
        <div class="timeline-step">
          <div class="timeline-circle done">✓</div>
          <div class="timeline-label done">Approved</div>
        </div>
        <div class="timeline-line partial"></div>
        <div class="timeline-step">
          <div class="timeline-circle active">●</div>
          <div class="timeline-label active">Payment</div>
        </div>
        <div class="timeline-line"></div>
        <div class="timeline-step">
          <div class="timeline-circle">○</div>
          <div class="timeline-label">Active</div>
        </div>
      </div>
    `;
  }
  
  // Status-specific content
  let statusContent = '';
  
  if (app.status === 'rejected') {
    statusContent = `
      <div class="rejection-box">
        <div class="rejection-box-title"><i data-lucide="x-circle" style="width:14px;height:14px;vertical-align:middle;flex-shrink:0"></i> Rejection Reason</div>
        <div class="rejection-box-text">${app.rejectionReason}</div>
        <a href="apply-pass.html" class="btn btn-primary btn-sm" style="display:block;width:fit-content;margin-top:10px;margin-left:auto;"><i data-lucide="rotate-ccw" style="width:13px;height:13px;vertical-align:middle;flex-shrink:0"></i> Reapply</a>
      </div>
    `;
  } else if (app.status === 'approved' && app.paymentStatus === 'unpaid') {
    statusContent = `
      <div class="payment-pending-banner">
        <div>
          <p><i data-lucide="credit-card" style="width:14px;height:14px;vertical-align:middle;flex-shrink:0"></i> Payment Required</p>
          <span>Complete payment to get your digital pass</span>
        </div>
        <a href="payment.html" class="btn btn-primary btn-sm">Pay Now →</a>
      </div>
    `;
  } else if (app.status === 'approved' && app.paymentStatus === 'paid') {
    statusContent = `
      <div style="background: #F0FDF4; border: 1px solid #16A34A; border-radius: 10px; padding: 12px 18px; margin-top: 12px; display: flex; justify-content: space-between; align-items: center;">
        <span style="font-size: 13px; font-weight: 600; color: #16A34A;"><i data-lucide="check-square" style="width:14px;height:14px;vertical-align:middle;flex-shrink:0"></i> Pass Active — Valid: ${app.validPeriod}</span>
        <a href="show-pass.html" class="btn btn-success btn-sm">Show Pass →</a>
      </div>
    `;
  }
  
  // Footer button
  let footerButton = '';
  if (app.status === 'approved' && app.paymentStatus === 'paid') {
    footerButton = '<a href="show-pass.html" class="btn btn-success btn-sm"><i data-lucide="credit-card" style="width:14px;height:14px;vertical-align:middle;flex-shrink:0"></i> Show Pass</a>';
  } else if (app.status === 'approved' && app.paymentStatus === 'unpaid') {
    footerButton = '<a href="payment.html" class="btn btn-primary btn-sm"><i data-lucide="credit-card" style="width:14px;height:14px;vertical-align:middle;flex-shrink:0"></i> Pay Now</a>';
  } else if (app.status === 'pending') {
    footerButton = '<button class="btn btn-disabled btn-sm" disabled><i data-lucide="hourglass" style="width:14px;height:14px;vertical-align:middle;flex-shrink:0"></i> Awaiting Review</button>';
  } else if (app.status === 'rejected') {
    footerButton = '<a href="apply-pass.html" class="btn btn-secondary btn-sm"><i data-lucide="rotate-ccw" style="width:14px;height:14px;vertical-align:middle;flex-shrink:0"></i> Reapply</a>';
  }
  
  return `
    <div class="app-card" data-status="${app.status}">
      <div class="app-card-header">
        <div>
          <div class="app-card-id">${app.id}</div>
          <div class="app-card-date">Applied: ${app.appliedDate}</div>
        </div>
        <div style="display: flex; align-items: center; gap: 12px;">
          <span class="badge ${badgeClass}">${badgeText}</span>
          ${deleteBtn}
        </div>
      </div>
      
      <div class="app-card-body">
        ${timelineHTML}
        
        <div class="app-card-grid">
          <div class="app-detail-item">
            <label>Route</label>
            <span>${app.route}</span>
          </div>
          <div class="app-detail-item">
            <label>Bus Type</label>
            <span>${app.busType}</span>
          </div>
          <div class="app-detail-item">
            <label>Duration</label>
            <span>${app.duration}</span>
          </div>
          <div class="app-detail-item">
            <label>Amount</label>
            <span>${app.amount}</span>
          </div>
        </div>
        
        ${statusContent}
      </div>
      
      <div class="app-card-footer">
        <div style="font-size: 12px; color: #6B7280;">
          Valid Period: ${app.validPeriod}
        </div>
        ${footerButton}
      </div>
    </div>
  `;
}

// Filter applications
function filterApplications(filter) {
  currentFilter = filter;
  
  // Update active tab
  document.querySelectorAll('.filter-tab').forEach(tab => {
    tab.classList.remove('active');
  });
  event.target.closest('.filter-tab').classList.add('active');
  
  // Reload applications with filter
  loadApplications();
}

// Initialize filters
function initFilters() {
  updateCounts();
}

// Update counts
function updateCounts() {
  const total = applications.length;
  const pending = applications.filter(app => app.status === 'pending').length;
  const approved = applications.filter(app => app.status === 'approved').length;
  const rejected = applications.filter(app => app.status === 'rejected').length;
  
  // Update summary stats
  document.getElementById('totalCount').textContent = total;
  document.getElementById('approvedCount').textContent = approved;
  document.getElementById('rejectedCount').textContent = rejected;
  
  // Update filter tab counts
  document.getElementById('countAll').textContent = total;
  document.getElementById('countPending').textContent = pending;
  document.getElementById('countApproved').textContent = approved;
  document.getElementById('countRejected').textContent = rejected;
}

// Show delete modal
function showDeleteModal(id) {
  deleteTargetId = id;
  const app = applications.find(a => a.id === id);
  
  if (!app) return;
  
  const modal = document.getElementById('deleteModal');
  const modalId = document.getElementById('deleteModalId');
  const modalWarning = document.getElementById('deleteModalWarning');
  
  // Set application ID
  modalId.textContent = id;
  
  // Set warning based on status
  let warningText = '';
  if (app.status === 'approved' && app.paymentStatus === 'paid') {
    warningText = 'Your active pass will still work after removal. This only hides it from your history.';
  } else if (app.status === 'pending') {
    warningText = 'Removing a pending application will not cancel it. Contact admin to cancel.';
  } else if (app.status === 'rejected') {
    warningText = 'This rejected application will be permanently removed from your history.';
  } else {
    warningText = 'This will only remove the application from your view. Admin records are not affected.';
  }
  
  modalWarning.textContent = warningText;
  
  // Show modal
  modal.style.display = 'flex';
}

// Close delete modal
function closeDeleteModal() {
  const modal = document.getElementById('deleteModal');
  if (modal) modal.style.display = 'none';
  deleteTargetId = null;
}

// Confirm delete
function confirmDelete() {
  if (!deleteTargetId) return;
  
  // Find and remove application
  const index = applications.findIndex(app => app.id === deleteTargetId);
  
  if (index !== -1) {
    applications.splice(index, 1);
    
    // Close modal
    closeDeleteModal();
    
    // Re-render applications
    loadApplications();
    
    // Show success toast
    showToast('success', 'Removed', 'Application removed from history');
  }
}

// Backdrop click — handled by ModalManager globally

// Show toast
function showToast(type, title, message) {
  const container = document.getElementById('toastContainer');
  
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  
  const icons = {
    success: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#16A34A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
    error: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#DC2626" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
    warning: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    info: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563EB" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>'
  };
  
  toast.innerHTML = `
    <span style="display:flex;align-items:center;flex-shrink:0;margin-top:2px">${icons[type] || icons.info}</span>
    <div class="toast-content">
      <div class="toast-title">${title}</div>
      <div class="toast-msg">${message}</div>
    </div>
    <button class="toast-close">×</button>
  `;
  
  container.appendChild(toast);
  
  const closeBtn = toast.querySelector('.toast-close');
  closeBtn.addEventListener('click', () => {
    removeToast(toast);
  });
  
  setTimeout(() => {
    removeToast(toast);
  }, 3000);
}

// Remove toast
function removeToast(toast) {
  toast.classList.add('removing');
  setTimeout(() => {
    if (toast.parentNode) {
      toast.parentNode.removeChild(toast);
    }
  }, 300);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
  initStatusPage();
});
