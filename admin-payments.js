// Admin Payments JavaScript

const payments = [
  {
    txnId: "TXN-2025-001",
    passId: "BP-2025-001",
    name: "Rahul Sharma",
    email: "rahul@gmail.com",
    amount: 945,
    upiRef: "TXN123456789",
    date: "15 Jan 2025",
    time: "10:30 AM",
    status: "pending",
    route: "Surat → Songadh"
  },
  {
    txnId: "TXN-2025-002",
    passId: "BP-2025-002",
    name: "Priya Patel",
    email: "priya@gmail.com",
    amount: 140,
    upiRef: "TXN987654321",
    date: "16 Jan 2025",
    time: "2:15 PM",
    status: "pending",
    route: "Surat → Navsari"
  },
  {
    txnId: "TXN-2025-003",
    passId: "BP-2025-005",
    name: "Raj Mehta",
    email: "raj@gmail.com",
    amount: 315,
    upiRef: "TXN456789123",
    date: "17 Jan 2025",
    time: "4:45 PM",
    status: "pending",
    route: "Surat → Songadh"
  },
  {
    txnId: "TXN-2024-089",
    passId: "BP-2024-089",
    name: "Amit Shah",
    email: "amit@gmail.com",
    amount: 2280,
    upiRef: "TXN111222333",
    date: "5 Jan 2025",
    time: "11:00 AM",
    status: "verified",
    route: "Surat → Bharuch"
  },
  {
    txnId: "TXN-2024-090",
    passId: "BP-2024-090",
    name: "Neha Joshi",
    email: "neha@gmail.com",
    amount: 378,
    upiRef: "TXN444555666",
    date: "3 Jan 2025",
    time: "3:30 PM",
    status: "rejected",
    rejectionReason: "Amount mismatch",
    route: "Surat → Ankleshwar"
  },
  {
    txnId: "TXN-2024-091",
    passId: "BP-2024-091",
    name: "Kavita Desai",
    email: "kavita@gmail.com",
    amount: 672,
    upiRef: "TXN777888999",
    date: "9 Jan 2025",
    time: "9:15 AM",
    status: "verified",
    route: "Surat → Navsari"
  },
  {
    txnId: "TXN-2024-092",
    passId: "BP-2024-092",
    name: "Vikram Singh",
    email: "vikram@gmail.com",
    amount: 2160,
    upiRef: "TXN123987456",
    date: "2 Jan 2025",
    time: "1:45 PM",
    status: "verified",
    route: "Surat → Ankleshwar"
  },
  {
    txnId: "TXN-2024-093",
    passId: "BP-2024-093",
    name: "Pooja Rao",
    email: "pooja@gmail.com",
    amount: 1050,
    upiRef: "TXN654321789",
    date: "8 Jan 2025",
    time: "5:30 PM",
    status: "verified",
    route: "Surat → Bharuch"
  },
  {
    txnId: "TXN-2024-094",
    passId: "BP-2024-094",
    name: "Suresh Kumar",
    email: "suresh@gmail.com",
    amount: 540,
    upiRef: "TXN321654987",
    date: "6 Jan 2025",
    time: "12:00 PM",
    status: "verified",
    route: "Surat → Songadh"
  },
  {
    txnId: "TXN-2024-095",
    passId: "BP-2024-095",
    name: "Anjali Mehta",
    email: "anjali@gmail.com",
    amount: 960,
    upiRef: "TXN789456123",
    date: "4 Jan 2025",
    time: "3:00 PM",
    status: "verified",
    route: "Surat → Navsari"
  },
  {
    txnId: "TXN-2024-096",
    passId: "BP-2024-096",
    name: "Ravi Patel",
    email: "ravi@gmail.com",
    amount: 1140,
    upiRef: "TXN147258369",
    date: "7 Jan 2025",
    time: "10:15 AM",
    status: "verified",
    route: "Surat → Bharuch"
  },
  {
    txnId: "TXN-2024-097",
    passId: "BP-2024-097",
    name: "Meera Shah",
    email: "meera@gmail.com",
    amount: 378,
    upiRef: "TXN963852741",
    date: "1 Jan 2025",
    time: "4:00 PM",
    status: "verified",
    route: "Surat → Ankleshwar"
  }
]

let currentTxnId = null
let showingReject = false

document.addEventListener('DOMContentLoaded', function() {
  renderPayTable(payments)
  updatePaymentCounts()
  
  // Hamburger menu
  const hamburgerBtn = document.getElementById('hamburgerBtn')
  if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', toggleSidebar)
  }
  
  // Sidebar overlay
  const sidebarOverlay = document.getElementById('sidebarOverlay')
  if (sidebarOverlay) {
    sidebarOverlay.addEventListener('click', toggleSidebar)
  }
  
  // Close modal on overlay click
  const paymentModal = document.getElementById('paymentModal')
  if (paymentModal) {
    paymentModal.addEventListener('click', function(e) {
      if (e.target === this) closePaymentModal()
    })
  }
  
  // Close modal on ESC key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      closePaymentModal()
    }
  })
})

function toggleSidebar() {
  const sidebar = document.getElementById('adminSidebar')
  const overlay = document.getElementById('sidebarOverlay')
  
  if (sidebar && overlay) {
    sidebar.classList.toggle('open')
    overlay.classList.toggle('show')
  }
}

function renderPayTable(data) {
  const tbody = document.getElementById('payTableBody')
  const count = document.getElementById('payCount')
  
  if (count) {
    count.textContent = data.length + ' payment' + (data.length !== 1 ? 's' : '')
  }
  
  if (!tbody) return
  
  if (data.length === 0) {
    tbody.innerHTML = '<tr><td colspan="9" style="text-align:center;padding:40px;color:var(--text-muted)"><i data-lucide="inbox"></i> No payments found</td></tr>'
    return
  }
  
  tbody.innerHTML = data.map(function(pay, i) {
    const statusBadge = {
      pending: '<span class="badge badge-pending"><i data-lucide="clock"></i> Pending</span>',
      verified: '<span class="badge badge-approved"><i data-lucide="check"></i> Verified</span>',
      rejected: '<span class="badge badge-rejected"><i data-lucide="x"></i> Rejected</span>'
    }
    
    const actions = pay.status === 'pending'
      ? '<div class="table-actions" style="white-space:nowrap;display:flex;gap:4px">' +
        '<button onclick="viewScreenshot(\'' + pay.txnId + '\')" class="btn btn-secondary btn-sm" title="View"><i data-lucide="eye"></i></button>' +
        '<button onclick="quickVerify(\'' + pay.txnId + '\')" class="btn btn-success btn-sm" title="Verify"><i data-lucide="check"></i></button>' +
        '<button onclick="quickRejectPay(\'' + pay.txnId + '\')" class="btn btn-danger btn-sm" title="Reject"><i data-lucide="x"></i></button>' +
        '</div>'
      : '<button onclick="viewScreenshot(\'' + pay.txnId + '\')" class="btn btn-secondary btn-sm" title="View"><i data-lucide="eye"></i></button>'
    
    return '<tr>' +
      '<td style="color:var(--text-muted);font-size:12px">' + (i + 1) + '</td>' +
      '<td style="font-family:monospace;font-weight:700;font-size:12px">' + pay.txnId + '</td>' +
      '<td style="font-family:monospace;font-size:12px">' + pay.passId + '</td>' +
      '<td>' +
      '<div style="font-size:13px;font-weight:600">' + pay.name + '</div>' +
      '<div style="font-size:11px;color:var(--text-muted)">' + pay.email + '</div>' +
      '</td>' +
      '<td style="font-weight:700;color:var(--primary);font-size:14px">₹' + pay.amount + '</td>' +
      '<td style="font-family:monospace;font-size:11px;color:var(--text-muted)">' + pay.upiRef + '</td>' +
      '<td style="font-size:12px;color:var(--text-muted)">' + pay.date + '<br><span style="font-size:11px">' + pay.time + '</span></td>' +
      '<td>' + statusBadge[pay.status] + '</td>' +
      '<td>' + actions + '</td>' +
      '</tr>'
  }).join('')
}

function filterPayments(status) {
  document.querySelectorAll('.admin-filter-tab').forEach(t => t.classList.remove('active'))
  event.currentTarget.classList.add('active')
  
  if (status === 'all') {
    renderPayTable(payments)
    return
  }
  
  renderPayTable(payments.filter(p => p.status === status))
}

function searchPayments() {
  const q = document.getElementById('paySearch').value.toLowerCase()
  renderPayTable(payments.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.txnId.toLowerCase().includes(q) ||
    p.passId.toLowerCase().includes(q)
  ))
}

function resetPayFilters() {
  document.getElementById('paySearch').value = ''
  renderPayTable(payments)
  
  document.querySelectorAll('.admin-filter-tab').forEach((t, i) => {
    if (i === 0) t.classList.add('active')
    else t.classList.remove('active')
  })
}

function viewScreenshot(txnId) {
  const pay = payments.find(p => p.txnId === txnId)
  if (!pay) return

  currentTxnId = txnId

  // Populate modal with payment data
  document.getElementById('modalPayTxnId').textContent = pay.txnId
  document.getElementById('modalPayPassId').textContent = pay.passId
  document.getElementById('modalPayRoute').textContent = pay.route
  document.getElementById('modalPayAmount').textContent = '₹' + pay.amount
  document.getElementById('modalPayUpiRef').textContent = pay.upiRef
  document.getElementById('modalPayDateTime').textContent = pay.date + ' ' + pay.time

  // Update status badge
  var statusBadge = document.getElementById('modalPayStatus');
  if (pay.status === 'verified') {
    statusBadge.innerHTML = '<i data-lucide="check"></i> Verified';
    statusBadge.className = 'badge badge-verified';
  } else if (pay.status === 'pending') {
    statusBadge.innerHTML = '<i data-lucide="clock"></i> Pending';
    statusBadge.className = 'badge badge-pending';
  } else {
    statusBadge.innerHTML = '<i data-lucide="x"></i> Rejected';
    statusBadge.className = 'badge badge-rejected';
  }

  // Update modal buttons based on status
  const verifyBtn = document.getElementById('modalPayVerifyBtn')
  const rejectBtn = document.getElementById('modalPayRejectBtn')
  if (pay.status === 'pending') {
    if (verifyBtn) verifyBtn.style.display = 'inline-flex'
    if (rejectBtn) rejectBtn.style.display = 'inline-flex'
  } else {
    if (verifyBtn) verifyBtn.style.display = 'none'
    if (rejectBtn) rejectBtn.style.display = 'none'
  }

  // Show modal
  document.getElementById('paymentModal').classList.add('active')
  
  // Initialize Lucide icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons()
  }
}

function closePaymentModal() {
  document.getElementById('paymentModal').classList.remove('active')
}

function verifyPaymentFromModal() {
  if (!currentTxnId) return
  if (confirm('Verify payment ' + currentTxnId + '?')) {
    updatePayStatus(currentTxnId, 'verified')
    closePaymentModal()
    showToast('success', 'Verified!', currentTxnId + ' verified successfully')
  }
}

function rejectPaymentFromModal() {
  if (!currentTxnId) return
  const reason = prompt('Please provide a rejection reason:')
  if (!reason || reason.trim().length < 5) {
    showToast('error', 'Error', 'Please provide a valid rejection reason')
    return
  }
  updatePayStatus(currentTxnId, 'rejected', reason.trim())
  closePaymentModal()
  showToast('error', 'Payment Rejected', 'Payment ' + currentTxnId + ' has been rejected')
}

function showInlineReject(txnId) {
  const box = document.getElementById('payRejectBox-' + txnId)
  if (box) box.style.display = 'block'
}

function confirmRejectInlinePay(txnId) {
  const reason = document.getElementById('payRejectReason-' + txnId).value.trim()
  if (reason.length < 5) {
    document.getElementById('payRejectError-' + txnId).style.display = 'block'
    return
  }
  updatePayStatus(txnId, 'rejected', reason)
  const row = document.getElementById('payExpandedRow')
  if (row) row.remove()
  showToast('error', 'Payment Rejected', 'Payment ' + txnId + ' has been rejected')
}

function closeScreenshot() { closePaymentModal() }
function showRejectReason() { /* no-op */ }
function confirmRejectPayment() { /* no-op */ }

function verifyPayment() {
  if (!currentTxnId) return
  updatePayStatus(currentTxnId, 'verified')
  const row = document.getElementById('payExpandedRow')
  if (row) row.remove()
  showToast('success', 'Payment Verified!', 'Payment ' + currentTxnId + ' verified successfully')
}

function quickVerify(txnId) {
  if (confirm('Verify payment ' + txnId + '?')) {
    updatePayStatus(txnId, 'verified')
    showToast('success', 'Verified!', txnId + ' verified')
  }
}

function quickRejectPay(txnId) {
  currentTxnId = txnId
  viewScreenshot(txnId)
  setTimeout(function() { showInlineReject(txnId) }, 50)
}

function updatePayStatus(txnId, status, reason) {
  const pay = payments.find(p => p.txnId === txnId)
  if (pay) {
    pay.status = status
    if (reason) pay.rejectionReason = reason
  }
  
  renderPayTable(payments)
  updatePaymentCounts()
}

function updatePaymentCounts() {
  const counts = {
    pending: payments.filter(p => p.status === 'pending').length,
    verified: payments.filter(p => p.status === 'verified').length,
    rejected: payments.filter(p => p.status === 'rejected').length
  }
  
  setEl('pendingCount', counts.pending)
  setEl('verifiedCount', counts.verified)
  setEl('rejectedCount', counts.rejected)
  
  // Update filter tab counts
  const tabs = document.querySelectorAll('.admin-filter-tab-count')
  if (tabs.length >= 4) {
    tabs[0].textContent = payments.length
    tabs[1].textContent = counts.pending
    tabs[2].textContent = counts.verified
    tabs[3].textContent = counts.rejected
  }
}

function setEl(id, val) {
  const el = document.getElementById(id)
  if (el) el.textContent = val
}

function showToast(type, title, message) {
  const container = document.getElementById('toastContainer')
  if (!container) return
  
  const icons = {
    success: '<i data-lucide="check"></i>',
    error: '<i data-lucide="x"></i>',
    warning: '<i data-lucide="alert-triangle"></i>'
  }
  
  const toast = document.createElement('div')
  toast.className = 'toast toast-' + type
  toast.innerHTML = '<span style="font-size:20px">' + icons[type] + '</span>' +
    '<div><div class="toast-title">' + title + '</div>' +
    '<div class="toast-msg">' + message + '</div></div>' +
    '<button onclick="this.parentElement.remove()" class="toast-close"><i data-lucide="x"></i></button>'
  
  container.appendChild(toast)
  
  setTimeout(function() {
    toast.style.animation = 'slideOut .3s ease forwards'
    setTimeout(function() {
      toast.remove()
    }, 300)
  }, 3000)
}
