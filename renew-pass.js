// Renew Pass Page JavaScript

// Selected renewal data
let selectedMonths = 0;
let selectedAmount = 0;
let renewalType = '';
let passType = 'student';
let selectedRoute = 'surat-songadh';
let selectedBusType = 'express';

// Route prices
const ROUTE_PRICES = {
  'surat-songadh': { local: 300, express: 450 },
  'surat-navsari': { local: 200, express: 320 },
  'surat-bharuch': { local: 250, express: 380 },
  'surat-ankleshwar': { local: 180, express: 280 }
};

const DURATIONS = [1, 3, 6];

// Initialize renew pass page
function initRenewPass() {
  // Mobile sidebar toggle
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const sidebarOverlay = document.getElementById('sidebarOverlay');
  
  if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', toggleSidebar);
  }
  
  if (sidebarOverlay) {
    sidebarOverlay.addEventListener('click', toggleSidebar);
  }
  
  // Close modal on overlay click — handled by ModalManager globally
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

// Select renewal type
function selectRenewalType(type, event) {
  renewalType = type;
  
  // Update card selected state
  document.getElementById('quickRenewCard').classList.remove('selected');
  document.getElementById('modifyRenewCard').classList.remove('selected');
  
  if (type === 'quick') {
    document.getElementById('quickRenewCard').classList.add('selected');
    
    // Hide modify form
    document.getElementById('modifyForm').classList.remove('show');
    
    // Reset to student + express + songadh
    passType = 'student';
    selectedRoute = 'surat-songadh';
    selectedBusType = 'express';
  } else {
    document.getElementById('modifyRenewCard').classList.add('selected');
    
    // Show modify form
    document.getElementById('modifyForm').classList.add('show');
  }
  
  // Show duration section
  const durationSection = document.getElementById('durationSection');
  if (durationSection) {
    durationSection.style.display = 'block';
  }
  
  // Update prices
  updateRenewPrices();
  
  // Reset duration selection
  selectedMonths = 0;
  selectedAmount = 0;
  document.querySelectorAll('.duration-renewal-card').forEach(c => c.classList.remove('selected'));
  
  const btn = document.getElementById('renewBtn');
  btn.disabled = true;
  btn.classList.add('btn-disabled');
  btn.textContent = 'Select duration to continue →';
  
  showToast('success', 'Selected', type === 'quick' ? 'Quick renewal selected' : 'Modify & renew selected');
}

// Select pass type in modify form
function selectRenewPassType(type) {
  passType = type;
  
  document.getElementById('renewStudentCard').classList.remove('selected');
  document.getElementById('renewPassengerCard').classList.remove('selected');
  document.getElementById(type === 'student' ? 'renewStudentCard' : 'renewPassengerCard').classList.add('selected');
  
  // Show/hide student ID upload
  const idSection = document.getElementById('studentIdUploadSection');
  if (idSection) {
    idSection.style.display = type === 'student' ? 'block' : 'none';
  }
  
  // Clear ID file if switching to passenger
  if (type === 'passenger') {
    removeRenewIdFile();
  }
  
  updateRenewPrices();
}

// Update renewal prices
function updateRenewPrices() {
  // Get current selections
  const routeEl = document.getElementById('renewRoute');
  const busEl = document.getElementById('renewBusType');
  
  if (routeEl) selectedRoute = routeEl.value;
  if (busEl) selectedBusType = busEl.value;
  
  const basePerMonth = ROUTE_PRICES[selectedRoute][selectedBusType];
  const discount = passType === 'student' ? 0.30 : 0;
  
  // Update each duration card
  const durations = [
    { months: 1, id: 'price1m' },
    { months: 3, id: 'price3m' },
    { months: 6, id: 'price6m' }
  ];
  
  durations.forEach(function(d) {
    const base = basePerMonth * d.months;
    const final = Math.round(base - (base * discount));
    const el = document.getElementById(d.id);
    if (el) {
      el.innerHTML = '₹' + final + (discount > 0 ? ' <small style="color:#16A34A;font-size:11px">(-30%)</small>' : '');
    }
  });
  
  // If duration already selected, update amount too
  if (selectedMonths > 0) {
    const base = basePerMonth * selectedMonths;
    selectedAmount = Math.round(base - (base * discount));
    const btn = document.getElementById('renewBtn');
    btn.textContent = 'Renew for ₹' + selectedAmount + ' (' + selectedMonths + ' Month' + (selectedMonths > 1 ? 's' : '') + ') →';
  }
}

// Select renewal option
function selectRenewal(months, event) {
  // Must select renewal type first
  if (renewalType === '') {
    showToast('warning', 'Select Renewal Type', 'Please select Quick or Modify first');
    return;
  }
  
  selectedMonths = months;
  
  // Calculate amount
  const basePerMonth = ROUTE_PRICES[selectedRoute][selectedBusType];
  const base = basePerMonth * months;
  const discount = passType === 'student' ? 0.30 : 0;
  selectedAmount = Math.round(base - (base * discount));
  
  // Update card UI
  document.querySelectorAll('.duration-renewal-card').forEach(c => c.classList.remove('selected'));
  event.currentTarget.classList.add('selected');
  
  // Enable button
  const btn = document.getElementById('renewBtn');
  btn.disabled = false;
  btn.classList.remove('btn-disabled');
  btn.textContent = 'Renew for ₹' + selectedAmount + ' (' + months + ' Month' + (months > 1 ? 's' : '') + ') →';
  
  showToast('success', 'Selected', months + ' month' + (months > 1 ? 's' : '') + ' renewal selected');
}

// Handle student ID file upload
let renewIdFile = null;

function handleRenewIdFile(input) {
  const file = input.files[0];
  if (!file) return;

  if (file.size > 5 * 1024 * 1024) {
    showToast('error', 'File Too Large', 'Max file size is 5MB');
    input.value = '';
    return;
  }

  renewIdFile = file;

  const preview = document.getElementById('renewIdPreview');
  document.getElementById('renewIdFileName').textContent = file.name;
  document.getElementById('renewIdFileSize').textContent = (file.size / 1024).toFixed(1) + ' KB';
  preview.style.display = 'flex';

  // Hide error
  document.getElementById('renewIdError').style.display = 'none';
  document.getElementById('renewIdUploadArea').style.borderColor = '#16A34A';

  if (typeof lucide !== 'undefined') lucide.createIcons();
}

function removeRenewIdFile() {
  renewIdFile = null;
  const input = document.getElementById('renewIdInput');
  if (input) input.value = '';
  const preview = document.getElementById('renewIdPreview');
  if (preview) preview.style.display = 'none';
  const area = document.getElementById('renewIdUploadArea');
  if (area) area.style.borderColor = '';
}

// Confirm renewal directly (no modal)
function showRenewalModal() {
  if (selectedMonths === 0) {
    showToast('error', 'No Selection', 'Please select a renewal duration');
    return;
  }

  // Validate student ID upload if modify + student
  if (renewalType === 'modify' && passType === 'student' && !renewIdFile) {
    const errEl = document.getElementById('renewIdError');
    if (errEl) errEl.style.display = 'block';
    const area = document.getElementById('renewIdUploadArea');
    if (area) area.style.borderColor = '#DC2626';
    showToast('error', 'ID Required', 'Please upload your Student ID card');
    document.getElementById('studentIdUploadSection').scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }

  // Populate modal with renewal summary
  populateRenewalModal();
  
  // Show modal
  const modal = document.getElementById('renewalModal');
  modal.classList.add('active');
  
  // Add event listeners
  document.addEventListener('keydown', handleRenewalModalEscape);
  modal.addEventListener('click', handleRenewalModalOverlayClick);
}

// Populate renewal modal with summary
function populateRenewalModal() {
  const routeNames = {
    'surat-songadh': 'Surat → Songadh',
    'surat-navsari': 'Surat → Navsari', 
    'surat-bharuch': 'Surat → Bharuch',
    'surat-ankleshwar': 'Surat → Ankleshwar'
  };
  
  const busTypeNames = {
    'express': 'Express',
    'local': 'Local'
  };
  
  const passTypeNames = {
    'student': 'Student',
    'passenger': 'Passenger'
  };
  
  const basePerMonth = ROUTE_PRICES[selectedRoute][selectedBusType];
  const baseTotal = basePerMonth * selectedMonths;
  const discount = passType === 'student' ? 0.30 : 0;
  const discountAmount = Math.round(baseTotal * discount);
  const finalAmount = baseTotal - discountAmount;
  
  // Calculate new validity period
  const today = new Date();
  const startDate = new Date(today);
  startDate.setDate(1);
  startDate.setMonth(startDate.getMonth() + 1);
  const endDate = new Date(startDate);
  endDate.setMonth(endDate.getMonth() + selectedMonths);
  endDate.setDate(endDate.getDate() - 1);
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const validityPeriod = '1 ' + monthNames[startDate.getMonth()] + ' ' + startDate.getFullYear() +
    ' – ' + endDate.getDate() + ' ' + monthNames[endDate.getMonth()] + ' ' + endDate.getFullYear();
  
  const summaryHTML = `
    <div class="renewal-summary-item">
      <span class="renewal-summary-label">Pass ID</span>
      <span class="renewal-summary-value">BP-2025-00842</span>
    </div>
    <div class="renewal-summary-item">
      <span class="renewal-summary-label">Route</span>
      <span class="renewal-summary-value">${routeNames[selectedRoute]}</span>
    </div>
    <div class="renewal-summary-item">
      <span class="renewal-summary-label">Bus Type</span>
      <span class="renewal-summary-value">${busTypeNames[selectedBusType]}</span>
    </div>
    <div class="renewal-summary-item">
      <span class="renewal-summary-label">Pass Type</span>
      <span class="renewal-summary-value">${passTypeNames[passType]}</span>
    </div>
    <div class="renewal-summary-item">
      <span class="renewal-summary-label">Duration</span>
      <span class="renewal-summary-value">${selectedMonths} Month${selectedMonths > 1 ? 's' : ''}</span>
    </div>
    <div class="renewal-summary-item">
      <span class="renewal-summary-label">New Validity</span>
      <span class="renewal-summary-value">${validityPeriod}</span>
    </div>
    <div class="renewal-summary-item">
      <span class="renewal-summary-label">Base Amount</span>
      <span class="renewal-summary-value">₹${baseTotal}</span>
    </div>
    ${discount > 0 ? `
    <div class="renewal-summary-item">
      <span class="renewal-summary-label">Student Discount (30%)</span>
      <span class="renewal-summary-value" style="color: #16A34A;">-₹${discountAmount}</span>
    </div>
    ` : ''}
    <div class="renewal-summary-item renewal-summary-total">
      <span class="renewal-summary-label">Total Amount</span>
      <span class="renewal-summary-value">₹${finalAmount}</span>
    </div>
  `;
  
  document.getElementById('modalRenewalSummary').innerHTML = summaryHTML;
  
  // Store validity period for success screen
  window.renewPeriod = validityPeriod;
}

// Close renewal modal
function closeRenewalModal() {
  const modal = document.getElementById('renewalModal');
  modal.classList.remove('active');
  
  // Remove event listeners
  document.removeEventListener('keydown', handleRenewalModalEscape);
  modal.removeEventListener('click', handleRenewalModalOverlayClick);
}

// Handle ESC key to close modal
function handleRenewalModalEscape(e) {
  if (e.key === 'Escape') {
    closeRenewalModal();
  }
}

// Handle overlay click to close modal
function handleRenewalModalOverlayClick(e) {
  if (e.target === e.currentTarget) {
    closeRenewalModal();
  }
}

// Confirm renewal from modal
function confirmModalRenewal() {
  const btn = document.getElementById('confirmRenewalBtn');
  if (btn) {
    btn.innerHTML = '<i data-lucide="loader-2" style="width:16px;height:16px;animation:spin 1s linear infinite"></i> Processing...';
    btn.disabled = true;
  }
  
  setTimeout(function() {
    closeRenewalModal();
    showSuccessScreen();
  }, 1500);
}

// Confirm renewal
function confirmRenewal() {
  if (selectedMonths === 0) {
    showToast('error', 'No Selection', 'Please select a renewal duration');
    return;
  }

  // Calculate new valid period
  const today = new Date();
  const startDate = new Date(today);
  startDate.setDate(1);
  startDate.setMonth(startDate.getMonth() + 1);
  const endDate = new Date(startDate);
  endDate.setMonth(endDate.getMonth() + selectedMonths);
  endDate.setDate(endDate.getDate() - 1);
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  window.renewPeriod = '1 ' + monthNames[startDate.getMonth()] + ' ' + startDate.getFullYear() +
    ' – ' + endDate.getDate() + ' ' + monthNames[endDate.getMonth()] + ' ' + endDate.getFullYear();

  const btn = document.getElementById('renewBtn');
  if (btn) {
    btn.textContent = 'Processing...';
    btn.disabled = true;
  }

  setTimeout(function() {
    showSuccessScreen();
  }, 1500);
}

// Show success screen
function showSuccessScreen() {
  // Hide main content
  const pageBody = document.querySelector('.page-body');
  const children = pageBody.querySelectorAll(':scope > *:not(#renewalSuccess)');
  children.forEach(el => {
    el.style.display = 'none';
  });
  
  // Update success info
  setEl('successPeriod', window.renewPeriod || '---');
  setEl('successAmount', '₹' + selectedAmount);
  
  // Show success
  const success = document.getElementById('renewalSuccess');
  success.style.display = 'block';
  success.classList.add('show');
  
  showToast('success', 'Pass Renewed!', 'Complete payment to activate');
}

// Helper function to set element text
function setEl(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

// Show toast notification
function showToast(type, title, message) {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  
  const icons = {
    success: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#16A34A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
    error: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#DC2626" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
    warning: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    info: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563EB" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>'
  };
  
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  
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
  
  // Auto dismiss after 3 seconds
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
  initRenewPass();
});
