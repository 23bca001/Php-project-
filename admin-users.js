var users = [
  {
    id: "USR-001",
    name: "Rahul Sharma",
    email: "rahul@gmail.com",
    mobile: "9876543210",
    gender: "Male",
    dob: "15 May 2003",
    city: "Surat",
    address: "123 Ring Road, Surat",
    type: "student",
    college: "SVNIT Surat",
    studentId: "21CE001",
    course: "B.Tech CSE",
    year: "3rd Year",
    joined: "Jan 2025",
    status: "active",
    passStatus: "active",
    totalApps: 3,
    totalPaid: 945,
    passes: [
      { id: "BP-2025-001", route: "Surat - Songadh", status: "active", validity: "1 Mar - 31 May 2026" }
    ]
  },
  {
    id: "USR-002",
    name: "Priya Patel",
    email: "priya@gmail.com",
    mobile: "9898989898",
    gender: "Female",
    dob: "20 Aug 2002",
    city: "Navsari",
    address: "45 MG Road, Navsari",
    type: "student",
    college: "VNSGU Surat",
    studentId: "22BC045",
    course: "B.Com",
    year: "2nd Year",
    joined: "Jan 2025",
    status: "active",
    passStatus: "pending",
    totalApps: 1,
    totalPaid: 140,
    passes: [
      { id: "BP-2025-002", route: "Surat - Navsari", status: "pending", validity: "Pending approval" }
    ]
  },
  {
    id: "USR-003",
    name: "Amit Shah",
    email: "amit@gmail.com",
    mobile: "9712345678",
    gender: "Male",
    dob: "5 Mar 1995",
    city: "Bharuch",
    address: "78 Varachha, Bharuch",
    type: "passenger",
    college: "",
    studentId: "",
    course: "",
    year: "",
    joined: "Jan 2025",
    status: "active",
    passStatus: "active",
    totalApps: 2,
    totalPaid: 2280,
    passes: [
      { id: "BP-2025-003", route: "Surat - Bharuch", status: "active", validity: "1 Jan - 30 Jun 2025" }
    ]
  },
  {
    id: "USR-004",
    name: "Neha Joshi",
    email: "neha@gmail.com",
    mobile: "9823456789",
    gender: "Female",
    dob: "12 Nov 2001",
    city: "Surat",
    address: "32 Adajan, Surat",
    type: "student",
    college: "GLS University",
    studentId: "20BA012",
    course: "B.A.",
    year: "4th Year",
    joined: "Jan 2025",
    status: "blocked",
    passStatus: "rejected",
    totalApps: 1,
    totalPaid: 0,
    passes: []
  },
  {
    id: "USR-005",
    name: "Raj Mehta",
    email: "raj@gmail.com",
    mobile: "9654321098",
    gender: "Male",
    dob: "8 Jul 2004",
    city: "Surat",
    address: "56 Katargam, Surat",
    type: "student",
    college: "Nirma University",
    studentId: "23CE089",
    course: "B.Tech IT",
    year: "1st Year",
    joined: "Jan 2025",
    status: "active",
    passStatus: "pending",
    totalApps: 1,
    totalPaid: 315,
    passes: [
      { id: "BP-2025-005", route: "Surat - Songadh", status: "pending", validity: "Pending payment" }
    ]
  }
];

var currentUserId = null;

window.onload = function () {
  renderUserTable(users);
  
  // Close modal on overlay click
  var m = document.getElementById('userModal');
  if (m) {
    m.addEventListener('click', function (e) {
      if (e.target === this) closeUserModal();
    });
  }
  
  // Close modal on ESC key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      closeUserModal();
    }
  });
};

function renderUserTable(data) {
  var tbody = document.getElementById('userTableBody');
  var count = document.getElementById('userCount');
  if (count) count.textContent = data.length + ' users';
  if (!tbody) return;
  if (data.length === 0) {
    tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;padding:40px;color:#888">No users found</td></tr>';
    return;
  }
  var html = '';
  for (var i = 0; i < data.length; i++) {
    var u = data[i];
    var ps = '';
    if (u.passStatus === 'active') ps = '<span class="badge badge-approved">Active</span>';
    else if (u.passStatus === 'pending') ps = '<span class="badge badge-pending">Pending</span>';
    else if (u.passStatus === 'rejected') ps = '<span class="badge badge-rejected">Rejected</span>';
    else ps = '<span class="badge">No Pass</span>';

    var us = u.status === 'active'
      ? '<span class="badge badge-approved">Active</span>'
      : '<span class="badge badge-rejected">Blocked</span>';

    var tb = u.type === 'student'
      ? '<span class="badge badge-approved">Student</span>'
      : '<span class="badge badge-pending">Passenger</span>';

    var bb = u.status === 'active'
      ? '<button onclick="toggleBlock(\'' + u.id + '\')" class="btn btn-danger btn-sm">Block</button>'
      : '<button onclick="toggleBlock(\'' + u.id + '\')" class="btn btn-success btn-sm">Unblock</button>';

    html += '<tr>';
    html += '<td>' + (i + 1) + '</td>';
    html += '<td>';
    html += '<div class="user-cell">';
    html += '<div class="user-avatar-cell">' + u.name.charAt(0) + '</div>';
    html += '<div>';
    html += '<div class="user-cell-name">' + u.name + '</div>';
    html += '<div class="user-cell-email">' + u.email + '</div>';
    html += '</div></div></td>';
    html += '<td>' + u.mobile + '</td>';
    html += '<td>' + tb + '</td>';
    html += '<td>' + ps + '</td>';
    html += '<td>' + u.joined + '</td>';
    html += '<td>' + us + '</td>';
    html += '<td>';
    html += '<div style="display:flex;gap:6px">';
    html += '<button onclick="viewUser(\'' + u.id + '\')" class="btn btn-secondary btn-sm">View</button>';
    html += bb;
    html += '</div></td>';
    html += '</tr>';
  }
  tbody.innerHTML = html;
}

function filterUsers(type, event) {
  var tabs = document.querySelectorAll('.admin-filter-tab');
  for (var i = 0; i < tabs.length; i++) tabs[i].classList.remove('active');
  if (event && event.currentTarget) event.currentTarget.classList.add('active');
  var f = users;
  if (type === 'blocked') f = users.filter(function (u) { return u.status === 'blocked'; });
  else if (type === 'active') f = users.filter(function (u) { return u.status === 'active'; });
  else if (type === 'student') f = users.filter(function (u) { return u.type === 'student'; });
  else if (type === 'passenger') f = users.filter(function (u) { return u.type === 'passenger'; });
  renderUserTable(f);
}

function searchUsers() {
  var q = document.getElementById('userSearch').value.toLowerCase();
  renderUserTable(users.filter(function (u) {
    return u.name.toLowerCase().indexOf(q) !== -1 ||
      u.email.toLowerCase().indexOf(q) !== -1 ||
      u.mobile.indexOf(q) !== -1;
  }));
}

function sortUsers() {
  var s = document.getElementById('userSort').value;
  var sorted = users.slice();
  if (s === 'Name A-Z') sorted.sort(function (a, b) { return a.name.localeCompare(b.name); });
  else if (s === 'Name Z-A') sorted.sort(function (a, b) { return b.name.localeCompare(a.name); });
  renderUserTable(sorted);
}

function resetUserFilters() {
  document.getElementById('userSearch').value = '';
  renderUserTable(users);
  var tabs = document.querySelectorAll('.admin-filter-tab');
  for (var i = 0; i < tabs.length; i++) {
    if (i === 0) tabs[i].classList.add('active');
    else tabs[i].classList.remove('active');
  }
}

function viewUser(id) {
  var user = null;
  for (var i = 0; i < users.length; i++) {
    if (users[i].id === id) { user = users[i]; break; }
  }
  if (!user) return;
  currentUserId = id;

  // Populate modal with user data
  document.getElementById('modalUserIdText').textContent = user.id;
  document.getElementById('modalUserAvatar').textContent = user.name.charAt(0);
  document.getElementById('modalUserName').textContent = user.name;
  document.getElementById('modalUserEmail').textContent = user.email;
  document.getElementById('modalUserMobile').textContent = user.mobile;
  document.getElementById('modalUserGender').textContent = user.gender;
  document.getElementById('modalUserDob').textContent = user.dob;
  document.getElementById('modalUserCity').textContent = user.city;
  document.getElementById('modalUserJoined').textContent = user.joined;
  document.getElementById('modalUserAddress').textContent = user.address;

  // Update type badge
  var typeBadge = document.getElementById('modalUserTypeBadge');
  if (user.type === 'student') {
    typeBadge.innerHTML = '<i data-lucide="graduation-cap"></i> Student';
    typeBadge.className = 'badge badge-approved';
  } else {
    typeBadge.innerHTML = '<i data-lucide="user"></i> Passenger';
    typeBadge.className = 'badge badge-pending';
  }

  // Update status badge
  var statusBadge = document.getElementById('modalUserStatusBadge');
  if (user.status === 'active') {
    statusBadge.innerHTML = '<i data-lucide="check"></i> Active';
    statusBadge.className = 'badge badge-approved';
  } else {
    statusBadge.innerHTML = '<i data-lucide="ban"></i> Blocked';
    statusBadge.className = 'badge badge-rejected';
  }

  // Show/hide student section
  var studentSection = document.getElementById('modalUserStudentSection');
  if (user.type === 'student') {
    document.getElementById('modalUserCollege').textContent = user.college;
    document.getElementById('modalUserStudentId').textContent = user.studentId;
    document.getElementById('modalUserCourse').textContent = user.course;
    document.getElementById('modalUserYear').textContent = user.year;
    studentSection.style.display = 'block';
  } else {
    studentSection.style.display = 'none';
  }

  // Update pass history
  var passHistory = document.getElementById('modalUserPassHistory');
  if (!user.passes || user.passes.length === 0) {
    passHistory.innerHTML = '<p style="color:#6B7280;font-size:14px;margin:0">No passes yet</p>';
  } else {
    var passHtml = '';
    for (var j = 0; j < user.passes.length; j++) {
      var p = user.passes[j];
      var pc = p.status === 'active' ? 'badge-approved' : p.status === 'pending' ? 'badge-pending' : 'badge-rejected';
      passHtml += '<div style="display:flex;align-items:center;justify-content:space-between;padding:8px 0;border-bottom:1px solid #F1F5F9">' +
        '<div><div style="font-weight:600;font-size:13px">' + p.id + '</div>' +
        '<div style="font-size:12px;color:#6B7280">' + p.route + ' | ' + p.validity + '</div></div>' +
        '<span class="badge ' + pc + '">' + p.status + '</span></div>';
    }
    passHistory.innerHTML = passHtml;
  }

  // Update block button
  var blockBtn = document.getElementById('modalUserBlockBtn');
  if (user.status === 'active') {
    blockBtn.innerHTML = '<i data-lucide="ban"></i> Block User';
    blockBtn.className = 'btn btn-danger btn-md';
  } else {
    blockBtn.innerHTML = '<i data-lucide="check"></i> Unblock User';
    blockBtn.className = 'btn btn-success btn-md';
  }

  // Show modal
  document.getElementById('userModal').classList.add('active');
  
  // Initialize Lucide icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
}

function toggleBlockFromModal() {
  if (!currentUserId) return;
  toggleBlock(currentUserId);
  closeUserModal();
}

function toggleBlockInline(id) {
  toggleBlock(id);
  var row = document.getElementById('userExpandedRow');
  if (row) row.remove();
}

function toggleBlock(id) {
  var user = null;
  for (var i = 0; i < users.length; i++) {
    if (users[i].id === id) { user = users[i]; break; }
  }
  if (!user) return;
  if (confirm((user.status === 'active' ? 'Block' : 'Unblock') + ' ' + user.name + '?')) {
    user.status = user.status === 'active' ? 'blocked' : 'active';
    renderUserTable(users);
    showToast(
      user.status === 'active' ? 'success' : 'error',
      user.status === 'active' ? 'Unblocked!' : 'Blocked!',
      user.name + ' has been updated'
    );
  }
}

function closeUserModal() { 
  document.getElementById('userModal').classList.remove('active');
}
function toggleBlockUser() { if (currentUserId) toggleBlock(currentUserId); }

function sendNotification() {
  showToast('warning', 'Coming Soon!', 'Email/SMS notification will be available after PHP integration');
}

function exportUsers() {
  var csv = 'Name,Email,Mobile,Type,Status,Joined\n';
  for (var i = 0; i < users.length; i++) {
    var u = users[i];
    csv += u.name + ',' + u.email + ',' + u.mobile + ',' + u.type + ',' + u.status + ',' + u.joined + '\n';
  }
  var a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
  a.download = 'users.csv';
  a.click();
  showToast('success', 'Exported!', 'Users CSV saved');
}

function setText(id, val) {
  var el = document.getElementById(id);
  if (el) el.textContent = val;
}

function showToast(type, title, msg) {
  var c = document.getElementById('toastContainer');
  if (!c) return;
  var icons = { success: '<i data-lucide="check"></i>', error: '<i data-lucide="x"></i>', warning: '<i data-lucide="alert-triangle"></i>' };
  var t = document.createElement('div');
  t.className = 'toast toast-' + type;
  t.innerHTML = '<span style="font-size:20px">' + (icons[type] || '<i data-lucide="check"></i>') + '</span>' +
    '<div><div class="toast-title">' + title + '</div>' +
    '<div class="toast-msg">' + msg + '</div></div>' +
    '<button onclick="this.parentElement.remove()" class="toast-close">x</button>';
  c.appendChild(t);
  setTimeout(function () { t.remove(); }, 3000);
}