// Admin Dashboard JavaScript

document.addEventListener('DOMContentLoaded', function() {
  initAdminDashboard()
  
  // Hamburger menu (mobile)
  const hamburgerBtn = document.getElementById('hamburgerBtn')
  if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', toggleSidebar)
  }
  
  // Sidebar overlay (mobile)
  const sidebarOverlay = document.getElementById('sidebarOverlay')
  if (sidebarOverlay) {
    sidebarOverlay.addEventListener('click', toggleSidebar)
  }
  
  // Close dropdowns when clicking outside
  document.addEventListener('click', function(e) {
    // Close admin user dropdown
    const adminUserBtn = document.getElementById('adminUserBtn')
    const adminDropdown = document.getElementById('adminDropdown')
    if (adminDropdown && adminUserBtn && !adminUserBtn.contains(e.target) && !adminDropdown.contains(e.target)) {
      adminDropdown.style.display = 'none'
    }
    
    // Close notification dropdown
    const adminNotifBtn = document.getElementById('adminNotifBtn')
    const adminNotifDropdown = document.getElementById('adminNotifDropdown')
    if (adminNotifDropdown && adminNotifBtn && !adminNotifBtn.contains(e.target) && !adminNotifDropdown.contains(e.target)) {
      adminNotifDropdown.style.display = 'none'
    }
  })
})

function initAdminDashboard() {
  setDate()
  animateStats()
}

function setDate() {
  const el = document.getElementById('adminDate')
  if (!el) return
  
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const now = new Date()
  
  el.textContent = days[now.getDay()] + ', ' + now.getDate() + ' ' + months[now.getMonth()] + ' ' + now.getFullYear()
}

function animateStats() {
  const stats = [
    { id: 'totalUsers', target: 24 },
    { id: 'pendingApps', target: 5 },
    { id: 'activePasses', target: 18 },
    { id: 'totalRevenue', target: 15750, prefix: '₹' },
    { id: 'pendingPayments', target: 3 }
  ]
  
  stats.forEach(function(stat) {
    animateCounter(stat.id, stat.target, stat.prefix || '')
  })
}

function animateCounter(id, target, prefix) {
  const el = document.getElementById(id)
  if (!el) return
  
  let current = 0
  const duration = 1500
  const step = target / (duration / 16)
  
  const timer = setInterval(function() {
    current += step
    if (current >= target) {
      current = target
      clearInterval(timer)
    }
    el.textContent = prefix + Math.floor(current).toLocaleString('en-IN')
  }, 16)
}

function toggleSidebar() {
  const sidebar = document.getElementById('adminSidebar')
  const overlay = document.getElementById('sidebarOverlay')
  
  if (sidebar && overlay) {
    sidebar.classList.toggle('open')
    overlay.classList.toggle('show')
  }
}

function toggleAdminDropdown() {
  const dropdown = document.getElementById('adminDropdown')
  if (dropdown) {
    dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block'
  }
}

function toggleAdminNotif() {
  const dropdown = document.getElementById('adminNotifDropdown')
  if (dropdown) {
    dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block'
  }
}

function markAllRead() {
  showToast('success', 'All Read!', 'All notifications marked as read')
  const dropdown = document.getElementById('adminNotifDropdown')
  if (dropdown) {
    dropdown.style.display = 'none'
  }
}

function approveApplication(id) {
  if (confirm('Approve application ' + id + '?')) {
    showToast('success', 'Approved!', 'Application ' + id + ' approved')
    
    // Update pending count
    setTimeout(function() {
      const pendingEl = document.getElementById('pendingApps')
      if (pendingEl) {
        const current = parseInt(pendingEl.textContent)
        if (current > 0) {
          pendingEl.textContent = current - 1
        }
      }
    }, 500)
  }
}

function rejectApplication(id) {
  if (confirm('Reject application ' + id + '?')) {
    showToast('error', 'Rejected', 'Application ' + id + ' rejected')
    
    // Update pending count
    setTimeout(function() {
      const pendingEl = document.getElementById('pendingApps')
      if (pendingEl) {
        const current = parseInt(pendingEl.textContent)
        if (current > 0) {
          pendingEl.textContent = current - 1
        }
      }
    }, 500)
  }
}

function verifyPayment(id) {
  if (confirm('Verify payment ' + id + '?')) {
    showToast('success', 'Verified!', 'Payment ' + id + ' verified')
    
    // Update pending payments count
    setTimeout(function() {
      const pendingEl = document.getElementById('pendingPayments')
      if (pendingEl) {
        const current = parseInt(pendingEl.textContent)
        if (current > 0) {
          pendingEl.textContent = current - 1
        }
      }
    }, 500)
  }
}

function showToast(type, title, message) {
  const container = document.getElementById('toastContainer')
  if (!container) return
  
  const icons = {
    success: '✅',
    error: '❌',
    warning: '⚠️'
  }
  
  const toast = document.createElement('div')
  toast.className = 'toast toast-' + type
  toast.innerHTML = '<span style="font-size:20px">' + icons[type] + '</span>' +
    '<div><div class="toast-title">' + title + '</div>' +
    '<div class="toast-msg">' + message + '</div></div>' +
    '<button onclick="this.parentElement.remove()" class="toast-close">✕</button>'
  
  container.appendChild(toast)
  
  setTimeout(function() {
    toast.style.animation = 'slideOut .3s ease forwards'
    setTimeout(function() {
      toast.remove()
    }, 300)
  }, 3000)
}

// View application details
function viewApplication(id) {
  const applications = {
    'BP-2025-001': {
      id: 'BP-2025-001',
      name: 'Rahul Sharma',
      email: 'rahul@gmail.com',
      mobile: '9876543210',
      route: 'Surat → Songadh',
      passType: 'Student',
      duration: '3 Months',
      amount: '₹945',
      status: 'Pending',
      appliedDate: '10 Jan 2025'
    },
    'BP-2025-002': {
      id: 'BP-2025-002',
      name: 'Priya Patel',
      email: 'priya@gmail.com',
      mobile: '9898989898',
      route: 'Surat → Navsari',
      passType: 'Student',
      duration: '1 Month',
      amount: '₹140',
      status: 'Pending',
      appliedDate: '11 Jan 2025'
    },
    'BP-2025-003': {
      id: 'BP-2025-003',
      name: 'Amit Shah',
      email: 'amit@gmail.com',
      mobile: '9712345678',
      route: 'Surat → Bharuch',
      passType: 'Passenger',
      duration: '6 Months',
      amount: '₹2,280',
      status: 'Approved',
      appliedDate: '5 Jan 2025'
    },
    'BP-2025-004': {
      id: 'BP-2025-004',
      name: 'Neha Joshi',
      email: 'neha@gmail.com',
      mobile: '9823456789',
      route: 'Surat → Ankleshwar',
      passType: 'Student',
      duration: '3 Months',
      amount: '₹378',
      status: 'Rejected',
      appliedDate: '3 Jan 2025'
    },
    'BP-2025-005': {
      id: 'BP-2025-005',
      name: 'Raj Mehta',
      email: 'raj@gmail.com',
      mobile: '9654321098',
      route: 'Surat → Songadh',
      passType: 'Student',
      duration: '1 Month',
      amount: '₹315',
      status: 'Pending',
      appliedDate: '12 Jan 2025'
    }
  }
  
  const app = applications[id]
  if (!app) return
  
  const content = `
    <div class="admin-modal-item">
      <span class="admin-modal-label">Pass ID</span>
      <span class="admin-modal-value">${app.id}</span>
    </div>
    <div class="admin-modal-item">
      <span class="admin-modal-label">Full Name</span>
      <span class="admin-modal-value">${app.name}</span>
    </div>
    <div class="admin-modal-item">
      <span class="admin-modal-label">Email</span>
      <span class="admin-modal-value">${app.email}</span>
    </div>
    <div class="admin-modal-item">
      <span class="admin-modal-label">Mobile</span>
      <span class="admin-modal-value">${app.mobile}</span>
    </div>
    <div class="admin-modal-item">
      <span class="admin-modal-label">Route</span>
      <span class="admin-modal-value">${app.route}</span>
    </div>
    <div class="admin-modal-item">
      <span class="admin-modal-label">Pass Type</span>
      <span class="admin-modal-value">${app.passType}</span>
    </div>
    <div class="admin-modal-item">
      <span class="admin-modal-label">Duration</span>
      <span class="admin-modal-value">${app.duration}</span>
    </div>
    <div class="admin-modal-item">
      <span class="admin-modal-label">Amount</span>
      <span class="admin-modal-value">${app.amount}</span>
    </div>
    <div class="admin-modal-item">
      <span class="admin-modal-label">Applied Date</span>
      <span class="admin-modal-value">${app.appliedDate}</span>
    </div>
    <div class="admin-modal-item">
      <span class="admin-modal-label">Status</span>
      <span class="admin-modal-value">
        <span class="badge badge-${app.status.toLowerCase()}">${app.status}</span>
      </span>
    </div>
  `
  
  document.getElementById('modalApplicationContent').innerHTML = content
  document.getElementById('applicationModal').classList.add('active')
  
  if (typeof lucide !== 'undefined') lucide.createIcons()
}

// View payment details
function viewPayment(id) {
  const payments = {
    'TXN-001': {
      id: 'TXN-001',
      user: 'Rahul Sharma',
      passId: 'BP-2025-001',
      amount: '₹945',
      method: 'UPI',
      date: '10 Jan 2025',
      status: 'Pending'
    },
    'TXN-002': {
      id: 'TXN-002',
      user: 'Priya Patel',
      passId: 'BP-2025-002',
      amount: '₹315',
      method: 'UPI',
      date: '11 Jan 2025',
      status: 'Pending'
    },
    'TXN-003': {
      id: 'TXN-003',
      user: 'Amit Shah',
      passId: 'BP-2025-003',
      amount: '₹1,596',
      method: 'UPI',
      date: '5 Jan 2025',
      status: 'Verified'
    },
    'TXN-004': {
      id: 'TXN-004',
      user: 'Neha Joshi',
      passId: 'BP-2025-004',
      amount: '₹630',
      method: 'UPI',
      date: '3 Jan 2025',
      status: 'Verified'
    }
  }
  
  const payment = payments[id]
  if (!payment) return
  
  const content = `
    <div class="admin-modal-item">
      <span class="admin-modal-label">Transaction ID</span>
      <span class="admin-modal-value">${payment.id}</span>
    </div>
    <div class="admin-modal-item">
      <span class="admin-modal-label">User</span>
      <span class="admin-modal-value">${payment.user}</span>
    </div>
    <div class="admin-modal-item">
      <span class="admin-modal-label">Pass ID</span>
      <span class="admin-modal-value">${payment.passId}</span>
    </div>
    <div class="admin-modal-item">
      <span class="admin-modal-label">Amount</span>
      <span class="admin-modal-value">${payment.amount}</span>
    </div>
    <div class="admin-modal-item">
      <span class="admin-modal-label">Payment Method</span>
      <span class="admin-modal-value">${payment.method}</span>
    </div>
    <div class="admin-modal-item">
      <span class="admin-modal-label">Date</span>
      <span class="admin-modal-value">${payment.date}</span>
    </div>
    <div class="admin-modal-item">
      <span class="admin-modal-label">Status</span>
      <span class="admin-modal-value">
        <span class="badge badge-${payment.status.toLowerCase()}">${payment.status}</span>
      </span>
    </div>
  `
  
  document.getElementById('modalPaymentContent').innerHTML = content
  document.getElementById('paymentModal').classList.add('active')
  
  if (typeof lucide !== 'undefined') lucide.createIcons()
}

// Close modals
function closeApplicationModal() {
  document.getElementById('applicationModal').classList.remove('active')
}

function closePaymentModal() {
  document.getElementById('paymentModal').classList.remove('active')
}
