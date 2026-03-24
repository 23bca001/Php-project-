// Admin Applications JavaScript

// Demo data
const applications = [
  {
    id: "BP-2025-001",
    name: "Rahul Sharma",
    email: "rahul@gmail.com",
    mobile: "9876543210",
    gender: "Male",
    dob: "15 May 2003",
    address: "123 Ring Road, Surat",
    passType: "Student",
    route: "Surat → Songadh",
    busType: "Express",
    duration: "3 Months",
    validity: "1 Feb – 30 Apr 2025",
    college: "SVNIT Surat",
    studentId: "21CE001",
    course: "B.Tech CSE",
    year: "3rd Year",
    amount: 945,
    basePrice: 450,
    discount: 405,
    appliedDate: "10 Jan 2025",
    status: "pending"
  },
  {
    id: "BP-2025-002",
    name: "Priya Patel",
    email: "priya@gmail.com",
    mobile: "9898989898",
    gender: "Female",
    dob: "20 Aug 2002",
    address: "45 MG Road, Surat",
    passType: "Student",
    route: "Surat → Navsari",
    busType: "Local",
    duration: "1 Month",
    validity: "1 Feb – 28 Feb 2025",
    college: "VNSGU Surat",
    studentId: "22BC045",
    course: "B.Com",
    year: "2nd Year",
    amount: 140,
    basePrice: 200,
    discount: 60,
    appliedDate: "11 Jan 2025",
    status: "pending"
  },
  {
    id: "BP-2025-003",
    name: "Amit Shah",
    email: "amit@gmail.com",
    mobile: "9712345678",
    gender: "Male",
    dob: "5 Mar 1995",
    address: "78 Varachha, Surat",
    passType: "Passenger",
    route: "Surat → Bharuch",
    busType: "Express",
    duration: "6 Months",
    validity: "1 Jan – 30 Jun 2025",
    college: "",
    studentId: "",
    course: "",
    year: "",
    amount: 2280,
    basePrice: 380,
    discount: 0,
    appliedDate: "5 Jan 2025",
    status: "approved"
  },
  {
    id: "BP-2025-004",
    name: "Neha Joshi",
    email: "neha@gmail.com",
    mobile: "9823456789",
    gender: "Female",
    dob: "12 Nov 2001",
    address: "32 Adajan, Surat",
    passType: "Student",
    route: "Surat → Ankleshwar",
    busType: "Local",
    duration: "3 Months",
    validity: "1 Jan – 31 Mar 2025",
    college: "GLS University",
    studentId: "20BA012",
    course: "B.A.",
    year: "4th Year",
    amount: 378,
    basePrice: 180,
    discount: 162,
    appliedDate: "3 Jan 2025",
    status: "rejected",
    rejectionReason: "Incomplete student document. Please resubmit."
  },
  {
    id: "BP-2025-005",
    name: "Raj Mehta",
    email: "raj@gmail.com",
    mobile: "9654321098",
    gender: "Male",
    dob: "8 Jul 2004",
    address: "56 Katargam, Surat",
    passType: "Student",
    route: "Surat → Songadh",
    busType: "Express",
    duration: "1 Month",
    validity: "1 Feb – 28 Feb 2025",
    college: "Nirma University",
    studentId: "23CE089",
    course: "B.Tech IT",
    year: "1st Year",
    amount: 315,
    basePrice: 450,
    discount: 135,
    appliedDate: "12 Jan 2025",
    status: "pending"
  },
  {
    id: "BP-2025-006",
    name: "Kavita Desai",
    email: "kavita@gmail.com",
    mobile: "9876501234",
    gender: "Female",
    dob: "22 Feb 2000",
    address: "89 Vesu, Surat",
    passType: "Student",
    route: "Surat → Navsari",
    busType: "Express",
    duration: "3 Months",
    validity: "1 Feb – 30 Apr 2025",
    college: "SVNIT Surat",
    studentId: "21EC078",
    course: "B.Tech EC",
    year: "3rd Year",
    amount: 672,
    basePrice: 320,
    discount: 288,
    appliedDate: "9 Jan 2025",
    status: "pending"
  },
  {
    id: "BP-2025-007",
    name: "Vikram Singh",
    email: "vikram@gmail.com",
    mobile: "9723456789",
    gender: "Male",
    dob: "18 Sep 1998",
    address: "12 Piplod, Surat",
    passType: "Passenger",
    route: "Surat → Ankleshwar",
    busType: "Local",
    duration: "12 Months",
    validity: "1 Jan – 31 Dec 2025",
    college: "",
    studentId: "",
    course: "",
    year: "",
    amount: 2160,
    basePrice: 180,
    discount: 0,
    appliedDate: "2 Jan 2025",
    status: "approved"
  },
  {
    id: "BP-2025-008",
    name: "Pooja Rao",
    email: "pooja@gmail.com",
    mobile: "9834567890",
    gender: "Female",
    dob: "30 Jun 2003",
    address: "67 Citylight, Surat",
    passType: "Student",
    route: "Surat → Bharuch",
    busType: "Local",
    duration: "6 Months",
    validity: "1 Feb – 31 Jul 2025",
    college: "VNSGU Surat",
    studentId: "22BA089",
    course: "B.A. English",
    year: "2nd Year",
    amount: 1050,
    basePrice: 250,
    discount: 450,
    appliedDate: "8 Jan 2025",
    status: "pending"
  }
]

let filteredApps = [...applications]
let currentAppId = null

// Init
document.addEventListener('DOMContentLoaded', function() {
  renderTable(applications)
  updateFilterCounts()
  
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
  const applicationModal = document.getElementById('applicationModal')
  if (applicationModal) {
    applicationModal.addEventListener('click', function(e) {
      if (e.target === this) closeApplicationModal()
    })
  }
  
  // Close modal on ESC key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      closeApplicationModal()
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

// Render table
function renderTable(data) {
  const tbody = document.getElementById('appTableBody')
  const count = document.getElementById('appCount')
  
  if (count) {
    count.textContent = data.length + ' application' + (data.length !== 1 ? 's' : '')
  }
  
  if (!tbody) return
  
  if (data.length === 0) {
    tbody.innerHTML = '<tr><td colspan="9" style="text-align:center;padding:40px;color:var(--text-muted)"><i data-lucide="inbox"></i> No applications found</td></tr>'
    return
  }
  
  tbody.innerHTML = data.map(function(app, i) {
    const statusBadge = {
      pending: '<span class="badge badge-pending"><i data-lucide="clock"></i> Pending</span>',
      approved: '<span class="badge badge-approved"><i data-lucide="check"></i> Approved</span>',
      rejected: '<span class="badge badge-rejected"><i data-lucide="x"></i> Rejected</span>'
    }
    
    const actions = app.status === 'pending'
      ? '<div class="table-actions">' +
        '<button onclick="viewApp(\'' + app.id + '\')" class="btn btn-secondary btn-sm"><i data-lucide="eye" style="width:16px;height:16px"></i></button>' +
        '<button onclick="quickApprove(\'' + app.id + '\')" class="btn btn-success btn-sm"><i data-lucide="check" style="width:15px;height:15px"></i></button>' +
        '<button onclick="quickReject(\'' + app.id + '\')" class="btn btn-danger btn-sm"><i data-lucide="x" style="width:15px;height:15px"></i></button>' +
        '</div>'
      : '<button onclick="viewApp(\'' + app.id + '\')" class="btn btn-secondary btn-sm"><i data-lucide="eye" style="width:16px;height:16px"></i></button>'
    
    return '<tr>' +
      '<td style="color:var(--text-muted);font-size:12px">' + (i + 1) + '</td>' +
      '<td style="font-family:monospace;font-weight:700;font-size:12px">' + app.id + '</td>' +
      '<td>' +
      '<div style="font-size:13px;font-weight:600">' + app.name + '</div>' +
      '<div style="font-size:11px;color:var(--text-muted)">' + app.email + '</div>' +
      '</td>' +
      '<td style="font-size:13px">' + app.route + '</td>' +
      '<td>' +
      '<span class="badge ' + (app.passType === 'Student' ? 'badge-approved' : 'badge-pending') + '">' + app.passType + '</span>' +
      '</td>' +
      '<td style="font-weight:700;color:var(--primary)">₹' + app.amount + '</td>' +
      '<td style="font-size:12px;color:var(--text-muted)">' + app.appliedDate + '</td>' +
      '<td>' + statusBadge[app.status] + '</td>' +
      '<td>' + actions + '</td>' +
      '</tr>'
  }).join('')
  
  // Initialize Lucide icons for the new content
  if (typeof lucide !== 'undefined') {
    lucide.createIcons()
  }
}

// Filter applications
function filterApplications() {
  const search = document.getElementById('appSearch').value.toLowerCase()
  const route = document.getElementById('appRoute').value
  const type = document.getElementById('appType').value
  
  filteredApps = applications.filter(function(app) {
    const matchSearch = app.name.toLowerCase().includes(search) ||
      app.id.toLowerCase().includes(search) ||
      app.email.toLowerCase().includes(search)
    
    const matchRoute = !route || route === 'All Routes' || app.route === route
    const matchType = !type || type === 'All Types' || app.passType === type
    
    return matchSearch && matchRoute && matchType
  })
  
  renderTable(filteredApps)
}

// Filter by status tab
function filterByStatus(status) {
  // Update active tab
  document.querySelectorAll('.admin-filter-tab').forEach(t => t.classList.remove('active'))
  event.currentTarget.classList.add('active')
  
  if (status === 'all') {
    renderTable(applications)
    return
  }
  
  const filtered = applications.filter(a => a.status === status)
  renderTable(filtered)
}

// Reset filters
function resetFilters() {
  document.getElementById('appSearch').value = ''
  document.getElementById('appRoute').value = ''
  document.getElementById('appType').value = ''
  renderTable(applications)
  
  document.querySelectorAll('.admin-filter-tab').forEach((t, i) => {
    if (i === 0) t.classList.add('active')
    else t.classList.remove('active')
  })
}

// View application detail — open modal
function viewApp(id) {
  const app = applications.find(a => a.id === id)
  if (!app) return

  currentAppId = id

  // Populate modal with application data
  document.getElementById('modalPassId').textContent = app.id
  document.getElementById('modalStatus').textContent = app.status.charAt(0).toUpperCase() + app.status.slice(1)
  document.getElementById('modalFullName').textContent = app.name
  document.getElementById('modalEmail').textContent = app.email
  document.getElementById('modalMobile').textContent = app.mobile
  document.getElementById('modalPassType').textContent = app.passType
  document.getElementById('modalGender').textContent = app.gender
  document.getElementById('modalDob').textContent = app.dob
  document.getElementById('modalAddress').textContent = app.address
  document.getElementById('modalRoute').textContent = app.route
  document.getElementById('modalBusType').textContent = app.busType
  document.getElementById('modalDuration').textContent = app.duration
  document.getElementById('modalValidity').textContent = app.validity
  document.getElementById('modalAppliedDate').textContent = app.appliedDate

  // Show/hide student section
  const studentSection = document.getElementById('modalStudentSection')
  if (app.passType === 'Student') {
    document.getElementById('modalCollege').textContent = app.college
    document.getElementById('modalStudentId').textContent = app.studentId
    document.getElementById('modalCourse').textContent = app.course
    document.getElementById('modalYear').textContent = app.year
    studentSection.style.display = 'block'
  } else {
    studentSection.style.display = 'none'
  }

  // Update modal buttons based on status
  const approveBtn = document.getElementById('modalApproveBtn')
  const rejectBtn = document.getElementById('modalRejectBtn')
  if (app.status === 'pending') {
    approveBtn.style.display = 'inline-flex'
    rejectBtn.style.display = 'inline-flex'
  } else {
    approveBtn.style.display = 'none'
    rejectBtn.style.display = 'none'
  }

  // Update status badge color
  const statusBadge = document.getElementById('modalStatus')
  statusBadge.className = 'badge'
  if (app.status === 'approved') statusBadge.classList.add('badge-approved')
  else if (app.status === 'rejected') statusBadge.classList.add('badge-rejected')
  else statusBadge.classList.add('badge-pending')

  // Show modal
  document.getElementById('applicationModal').classList.add('active')
  
  // Initialize Lucide icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons()
  }
}

function closeApplicationModal() {
  document.getElementById('applicationModal').classList.remove('active')
}

function approveFromModal() {
  if (!currentAppId) return
  updateStatus(currentAppId, 'approved')
  closeApplicationModal()
  showToast('success', 'Approved', currentAppId + ' has been approved')
}

function rejectFromModal() {
  if (!currentAppId) return
  const reason = prompt('Please provide a rejection reason (min 10 characters):')
  if (!reason || reason.trim().length < 10) {
    showToast('error', 'Error', 'Please provide a valid rejection reason')
    return
  }
  updateStatus(currentAppId, 'rejected', reason.trim())
  closeApplicationModal()
  showToast('error', 'Rejected', currentAppId + ' has been rejected')
}

function confirmRejectInline(id) {
  const reason = document.getElementById('rejectReason-' + id).value.trim()
  if (reason.length < 10) {
    document.getElementById('rejectError-' + id).style.display = 'block'
    return
  }
  updateStatus(id, 'rejected', reason)
  const expanded = document.getElementById('expandedRow')
  if (expanded) expanded.remove()
  showToast('error', 'Rejected', id + ' has been rejected')
}

function closeAppModal() { closeApplicationModal() }

function closeRejectModal() { /* no-op */ }
function confirmReject() { /* no-op */ }

// Update status in data
function updateStatus(id, status, reason) {
  const app = applications.find(a => a.id === id)
  if (app) {
    app.status = status
    if (reason) app.rejectionReason = reason
  }
  
  renderTable(applications)
  updateFilterCounts()
}

// Update filter tab counts
function updateFilterCounts() {
  const counts = {
    all: applications.length,
    pending: applications.filter(a => a.status === 'pending').length,
    approved: applications.filter(a => a.status === 'approved').length,
    rejected: applications.filter(a => a.status === 'rejected').length
  }
  
  const tabs = document.querySelectorAll('.admin-filter-tab-count')
  const values = Object.values(counts)
  
  tabs.forEach(function(tab, i) {
    if (values[i] !== undefined) {
      tab.textContent = values[i]
    }
  })
}

// Helper
function setEl(id, val) {
  const el = document.getElementById(id)
  if (el) el.textContent = val
}

// Quick approve function
function quickApprove(id) {
  updateStatus(id, 'approved')
  showToast('success', 'Approved', id + ' has been approved')
}

// Quick reject function
function quickReject(id) {
  // For quick reject, we'll show a simple prompt for reason
  const reason = prompt('Please provide a rejection reason (min 10 characters):')
  if (!reason || reason.trim().length < 10) {
    showToast('error', 'Error', 'Please provide a valid rejection reason')
    return
  }
  updateStatus(id, 'rejected', reason.trim())
  showToast('error', 'Rejected', id + ' has been rejected')
}

// Toast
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
