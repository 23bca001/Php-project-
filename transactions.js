// Transactions Page JavaScript

// Demo transactions data
const transactions = [
  {
    id: "TXN-2025-001",
    passId: "BP-2025-00842",
    route: "Surat → Songadh",
    busType: "Express",
    duration: "3 Months",
    passType: "Student",
    amount: 945,
    discount: 405,
    baseAmount: 1350,
    date: "10 Jan 2025",
    time: "10:30 AM",
    status: "verified",
    method: "UPI",
    upiRef: "TXN123456789"
  },
  {
    id: "TXN-2024-089",
    passId: "BP-2024-00634",
    route: "Surat → Bharuch",
    busType: "Express",
    duration: "6 Months",
    passType: "Student",
    amount: 1596,
    discount: 684,
    baseAmount: 2280,
    date: "1 Jul 2024",
    time: "2:15 PM",
    status: "verified",
    method: "UPI",
    upiRef: "TXN987654321"
  },
  {
    id: "TXN-2025-002",
    passId: "BP-2025-00756",
    route: "Surat → Navsari",
    busType: "Local",
    duration: "1 Month",
    passType: "Student",
    amount: 140,
    discount: 60,
    baseAmount: 200,
    date: "5 Dec 2024",
    time: "4:45 PM",
    status: "pending",
    method: "UPI",
    upiRef: "TXN456789123"
  }
];

let filteredTxns = [...transactions];

// Initialize
document.addEventListener('DOMContentLoaded', function() {
  renderTable(transactions);
  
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
});

// Toggle sidebar (mobile)
function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');
  
  if (sidebar && overlay) {
    sidebar.classList.toggle('open');
    overlay.classList.toggle('show');
  }
}

// Render table
function renderTable(data) {
  const tbody = document.getElementById('txnTableBody');
  const count = document.getElementById('txnCount');
  
  if (count) {
    count.textContent = data.length + ' transaction' + (data.length !== 1 ? 's' : '');
  }
  
  if (!tbody) return;
  
  if (data.length === 0) {
    tbody.innerHTML = '<tr><td colspan="8" style="text-align: center; padding: 40px; color: #6B7280;"><i data-lucide="inbox" style="width:24px;height:24px;vertical-align:middle;flex-shrink:0"></i> No transactions found</td></tr>';
    if(typeof lucide !== 'undefined') lucide.createIcons();
    hidePendingBanner();
    return;
  }
  
  // Check for pending transactions
  const hasPending = data.some(function(txn) { return txn.status === 'pending'; });
  if (hasPending) {
    showPendingBanner();
  } else {
    hidePendingBanner();
  }
  
  tbody.innerHTML = data.map(function(txn, i) {
    const statusBadge = {
      verified: '<span class="badge badge-approved"><i data-lucide="check" style="width:14px;height:14px;vertical-align:middle;flex-shrink:0"></i> Verified</span>',
      pending: '<span class="badge badge-pending" style="animation: pulse 2s infinite;"><i data-lucide="hourglass" style="width:14px;height:14px;vertical-align:middle;flex-shrink:0"></i> Pay Pending</span>',
      rejected: '<span class="badge badge-rejected"><i data-lucide="x-circle" style="width:14px;height:14px;vertical-align:middle;flex-shrink:0"></i> Rejected</span>'
    };
    
    // Action buttons based on status
    let actionButtons = '';
    if (txn.status === 'pending') {
      actionButtons = '<button onclick="window.location=\'payment.html\'" class="btn btn-primary btn-sm" style="margin-bottom: 6px;"><i data-lucide="credit-card" style="width:14px;height:14px;vertical-align:middle;flex-shrink:0"></i> Pay Now</button><br>' +
        '<button onclick="viewReceipt(\'' + txn.id + '\')" class="btn btn-secondary btn-sm"><i data-lucide="receipt" style="width:14px;height:14px;vertical-align:middle;flex-shrink:0"></i> Receipt</button>';
    } else if (txn.status === 'verified') {
      actionButtons = '<button onclick="viewReceipt(\'' + txn.id + '\')" class="btn btn-secondary btn-sm"><i data-lucide="receipt" style="width:14px;height:14px;vertical-align:middle;flex-shrink:0"></i> Receipt</button>';
    } else if (txn.status === 'rejected') {
      actionButtons = '<button onclick="window.location=\'apply-pass.html\'" class="btn btn-danger btn-sm" style="margin-bottom: 6px;"><i data-lucide="rotate-ccw" style="width:14px;height:14px;vertical-align:middle;flex-shrink:0"></i> Reapply</button><br>' +
        '<button onclick="viewReceipt(\'' + txn.id + '\')" class="btn btn-secondary btn-sm"><i data-lucide="receipt" style="width:14px;height:14px;vertical-align:middle;flex-shrink:0"></i> Receipt</button>';
    }
    
    return '<tr>' +
      '<td style="color: #6B7280; font-size: 12px;">' + (i + 1) + '</td>' +
      '<td><span class="txn-id">' + txn.id + '</span></td>' +
      '<td><span class="txn-id">' + txn.passId + '</span></td>' +
      '<td style="font-size: 13px;">' + txn.route + '</td>' +
      '<td><span class="txn-amount-credit">₹' + txn.amount + '</span>' +
      (txn.discount > 0 ? '<br><small style="color: #16A34A; font-size: 11px;">Saved ₹' + txn.discount + '</small>' : '') +
      '</td>' +
      '<td style="font-size: 12px; color: #6B7280;">' + txn.date + '<br><span style="font-size: 11px;">' + txn.time + '</span></td>' +
      '<td>' + (statusBadge[txn.status] || '') + '</td>' +
      '<td>' + actionButtons + '</td>' +
      '</tr>';
  }).join('');
  
  if(typeof lucide !== 'undefined') lucide.createIcons();
}

// Show pending payment banner
function showPendingBanner() {
  let banner = document.getElementById('pendingBanner');
  
  if (!banner) {
    // Create banner if it doesn't exist
    const tableCard = document.querySelector('.txn-table-card');
    if (!tableCard) return;
    
    banner = document.createElement('div');
    banner.id = 'pendingBanner';
    banner.style.cssText = 'background: #EFF6FF; border: 1px solid #2563EB; border-left: 4px solid #2563EB; border-radius: 8px; padding: 14px 20px; display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;';
    banner.innerHTML = '<div>' +
      '<p style="font-weight: 600; color: #2563EB; margin: 0 0 4px 0;"><i data-lucide="credit-card" style="width:18px;height:18px;vertical-align:middle;flex-shrink:0"></i> You have pending payment(s)</p>' +
      '<span style="font-size: 12px; color: #6B7280;">Complete payment to activate your bus pass</span>' +
      '</div>' +
      '<button onclick="window.location=\'payment.html\'" class="btn btn-primary btn-sm">Pay Now <i data-lucide="arrow-right" style="width:14px;height:14px;vertical-align:middle;flex-shrink:0"></i></button>';
    
    tableCard.parentNode.insertBefore(banner, tableCard);
    if(typeof lucide !== 'undefined') lucide.createIcons();
  } else {
    banner.style.display = 'flex';
  }
}

// Hide pending payment banner
function hidePendingBanner() {
  const banner = document.getElementById('pendingBanner');
  if (banner) {
    banner.style.display = 'none';
  }
}

// Filter transactions
function filterTransactions() {
  const search = document.getElementById('txnSearch').value.toLowerCase();
  const status = document.getElementById('txnStatus').value;
  
  filteredTxns = transactions.filter(function(txn) {
    const matchSearch = txn.id.toLowerCase().includes(search) ||
                       txn.passId.toLowerCase().includes(search) ||
                       txn.route.toLowerCase().includes(search);
    const matchStatus = status === '' || txn.status === status;
    
    return matchSearch && matchStatus;
  });
  
  renderTable(filteredTxns);
}

// Reset filters
function resetFilters() {
  document.getElementById('txnSearch').value = '';
  document.getElementById('txnStatus').value = '';
  document.getElementById('txnDate').value = '';
  renderTable(transactions);
}

// View receipt
function viewReceipt(txnId) {
  const txn = transactions.find(t => t.id === txnId);
  if (!txn) return;
  
  // Create receipt HTML content
  const receiptHTML = `
    <div style="padding: 24px; text-align: center; border-bottom: 1px solid #E5E7EB;">
      <div style="width: 48px; height: 48px; background: #2563EB; border-radius: 12px; display: flex; align-items: center; justify-content: center; margin: 0 auto 12px;">
        <i data-lucide="bus" style="width:24px;height:24px;color:white"></i>
      </div>
      <h3 style="font-size: 18px; font-weight: 700; color: #111827; margin: 0 0 4px;">BusPass Pro</h3>
      <p style="font-size: 13px; color: #6B7280; margin: 0;">Payment Receipt</p>
    </div>
    
    <div style="padding: 20px;">
      <div style="display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #F1F5F9;">
        <span style="font-size: 13px; color: #6B7280;">Transaction ID</span>
        <span style="font-size: 13px; font-weight: 600; color: #111827;">${txn.id}</span>
      </div>
      <div style="display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #F1F5F9;">
        <span style="font-size: 13px; color: #6B7280;">Pass ID</span>
        <span style="font-size: 13px; font-weight: 600; color: #2563EB;">${txn.passId}</span>
      </div>
      <div style="display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #F1F5F9;">
        <span style="font-size: 13px; color: #6B7280;">Route</span>
        <span style="font-size: 13px; font-weight: 600; color: #111827;">${txn.route}</span>
      </div>
      <div style="display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #F1F5F9;">
        <span style="font-size: 13px; color: #6B7280;">Bus Type</span>
        <span style="font-size: 13px; font-weight: 600; color: #111827;">${txn.busType}</span>
      </div>
      <div style="display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #F1F5F9;">
        <span style="font-size: 13px; color: #6B7280;">Duration</span>
        <span style="font-size: 13px; font-weight: 600; color: #111827;">${txn.duration}</span>
      </div>
      <div style="display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #F1F5F9;">
        <span style="font-size: 13px; color: #6B7280;">Pass Type</span>
        <span style="font-size: 13px; font-weight: 600; color: #111827;">${txn.passType}</span>
      </div>
      <div style="display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #F1F5F9;">
        <span style="font-size: 13px; color: #6B7280;">Payment Method</span>
        <span style="font-size: 13px; font-weight: 600; color: #111827;">${txn.method}</span>
      </div>
      <div style="display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #F1F5F9;">
        <span style="font-size: 13px; color: #6B7280;">UPI Reference</span>
        <span style="font-size: 13px; font-weight: 600; color: #111827;">${txn.upiRef}</span>
      </div>
      <div style="display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #F1F5F9;">
        <span style="font-size: 13px; color: #6B7280;">Base Amount</span>
        <span style="font-size: 13px; font-weight: 600; color: #111827;">₹${txn.baseAmount}</span>
      </div>
      <div style="display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #F1F5F9;">
        <span style="font-size: 13px; color: #6B7280;">Student Discount</span>
        <span style="font-size: 13px; font-weight: 600; color: #16A34A;">-₹${txn.discount}</span>
      </div>
      <div style="display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #F1F5F9;">
        <span style="font-size: 13px; color: #6B7280;">Date & Time</span>
        <span style="font-size: 13px; font-weight: 600; color: #111827;">${txn.date} ${txn.time}</span>
      </div>
      
      <div style="margin: 16px 0; height: 1px; background: #E5E7EB;"></div>
      
      <div style="display: flex; justify-content: space-between; padding: 12px 0;">
        <span style="font-size: 16px; font-weight: 700; color: #111827;">Amount Paid</span>
        <span style="font-size: 18px; font-weight: 800; color: #2563EB;">₹${txn.amount}</span>
      </div>
      
      <div style="display: flex; justify-content: space-between; padding: 10px 0;">
        <span style="font-size: 13px; color: #6B7280;">Status</span>
        <span class="badge ${txn.status === 'verified' ? 'badge-approved' : 'badge-pending'}" style="font-size: 12px;">
          ${txn.status === 'verified' ? '<i data-lucide="check" style="width:12px;height:12px;vertical-align:middle;flex-shrink:0"></i> Verified' : '<i data-lucide="hourglass" style="width:12px;height:12px;vertical-align:middle;flex-shrink:0"></i> Pending'}
        </span>
      </div>
    </div>
    
    <div style="padding: 16px 20px; border-top: 1px solid #E5E7EB; background: #F8FAFC; border-radius: 0 0 12px 12px; display: flex; gap: 12px; justify-content: center;">
      <button onclick="printModalReceipt()" class="btn btn-secondary btn-sm">
        <i data-lucide="printer" style="width:14px;height:14px;vertical-align:middle;flex-shrink:0"></i> Print
      </button>
      <button onclick="closeReceiptModal()" class="btn btn-primary btn-sm">Close</button>
    </div>
  `;
  
  // Insert content and show modal
  document.getElementById('modalReceiptContent').innerHTML = receiptHTML;
  document.getElementById('receiptModal').classList.add('active');
  
  // Initialize Lucide icons in modal
  if(typeof lucide !== 'undefined') lucide.createIcons();
  
  // Add event listeners
  document.addEventListener('keydown', handleReceiptModalEscape);
  document.getElementById('receiptModal').addEventListener('click', handleReceiptModalOverlayClick);
}

// Close receipt modal
function closeReceiptModal() {
  const modal = document.getElementById('receiptModal');
  modal.classList.remove('active');
  
  // Remove event listeners
  document.removeEventListener('keydown', handleReceiptModalEscape);
  modal.removeEventListener('click', handleReceiptModalOverlayClick);
}

// Handle ESC key to close modal
function handleReceiptModalEscape(e) {
  if (e.key === 'Escape') {
    closeReceiptModal();
  }
}

// Handle overlay click to close modal
function handleReceiptModalOverlayClick(e) {
  if (e.target === e.currentTarget) {
    closeReceiptModal();
  }
}

// Print modal receipt
function printModalReceipt() {
  const receiptContent = document.getElementById('modalReceiptContent').innerHTML;
  const win = window.open('', '_blank');
  win.document.write(`
    <html>
      <head>
        <title>Payment Receipt</title>
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap" rel="stylesheet">
        <style>
          body { font-family: 'Poppins', sans-serif; padding: 20px; max-width: 400px; margin: 0 auto; }
          .badge-approved { background: #DCFCE7; color: #16A34A; padding: 4px 8px; border-radius: 6px; font-size: 11px; }
          .badge-pending { background: #FEF3C7; color: #F59E0B; padding: 4px 8px; border-radius: 6px; font-size: 11px; }
        </style>
      </head>
      <body>${receiptContent}</body>
    </html>
  `);
  win.document.close();
  win.print();
}

// Close receipt
function closeReceipt() {
  const panel = document.getElementById('receiptPanel');
  if (panel) panel.style.display = 'none';
}

// Print receipt
function printReceipt() {
  const body = document.getElementById('receiptBody').innerHTML;
  const win = window.open('', '_blank');
  win.document.write('<html><head>' +
    '<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap" rel="stylesheet">' +
    '<style>body{font-family:Poppins,sans-serif;padding:20px;max-width:400px;margin:0 auto}</style>' +
    '</head><body>' + body + '</body></html>');
  win.document.close();
  win.print();
}

// Export transactions
function exportTransactions() {
  const headers = ['#', 'Transaction ID', 'Pass ID', 'Route', 'Amount', 'Date', 'Status'];
  const rows = transactions.map(function(txn, i) {
    return [i + 1, txn.id, txn.passId, txn.route, '₹' + txn.amount, txn.date, txn.status];
  });
  
  const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'BusPass-Transactions.csv';
  a.click();
  
  showToast('success', 'Exported!', 'Transactions saved as CSV');
}

// Toast notification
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
  toast.className = 'toast toast-' + type;
  toast.innerHTML = '<span style="display:flex;align-items:center;flex-shrink:0;margin-top:2px">' + (icons[type] || icons.info) + '</span>' +
    '<div><div class="toast-title">' + title + '</div>' +
    '<div class="toast-msg">' + message + '</div></div>' +
    '<button onclick="this.parentElement.remove()" class="toast-close">✕</button>';
  
  container.appendChild(toast);
  
  setTimeout(function() {
    toast.style.animation = 'slideOut .3s ease forwards';
    setTimeout(function() {
      toast.remove();
    }, 300);
  }, 3000);
}
