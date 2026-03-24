var passes = [
  {
    id: "BP-2025-001",
    user: "Rahul Sharma",
    email: "rahul@gmail.com",
    mobile: "9876543210",
    type: "student",
    from: "Surat",
    to: "Songadh",
    route: "Surat - Songadh",
    start: "1 Mar 2026",
    end: "31 May 2026",
    progress: 40,
    amount: 945,
    issued: "28 Feb 2026",
    status: "active"
  },
  {
    id: "BP-2025-002",
    user: "Priya Patel",
    email: "priya@gmail.com",
    mobile: "9898989898",
    type: "student",
    from: "Surat",
    to: "Navsari",
    route: "Surat - Navsari",
    start: "1 Mar 2026",
    end: "31 May 2026",
    progress: 0,
    amount: 420,
    issued: "-",
    status: "pending"
  },
  {
    id: "BP-2025-003",
    user: "Amit Shah",
    email: "amit@gmail.com",
    mobile: "9712345678",
    type: "passenger",
    from: "Surat",
    to: "Bharuch",
    route: "Surat - Bharuch",
    start: "1 Jan 2025",
    end: "30 Jun 2025",
    progress: 100,
    amount: 2280,
    issued: "31 Dec 2024",
    status: "expired"
  },
  {
    id: "BP-2025-004",
    user: "Neha Joshi",
    email: "neha@gmail.com",
    mobile: "9823456789",
    type: "student",
    from: "Surat",
    to: "Navsari",
    route: "Surat - Navsari",
    start: "-",
    end: "-",
    progress: 0,
    amount: 420,
    issued: "-",
    status: "revoked"
  },
  {
    id: "BP-2025-005",
    user: "Raj Mehta",
    email: "raj@gmail.com",
    mobile: "9654321098",
    type: "student",
    from: "Surat",
    to: "Songadh",
    route: "Surat - Songadh",
    start: "1 Mar 2026",
    end: "31 May 2026",
    progress: 0,
    amount: 315,
    issued: "-",
    status: "pending"
  },
  {
    id: "BP-2025-006",
    user: "Kiran Modi",
    email: "kiran@gmail.com",
    mobile: "9512345678",
    type: "passenger",
    from: "Surat",
    to: "Bharuch",
    route: "Surat - Bharuch",
    start: "1 Jan 2026",
    end: "30 Jun 2026",
    progress: 65,
    amount: 2280,
    issued: "31 Dec 2025",
    status: "active"
  }
];

var currentPassId = null;

window.onload = function() {
  renderPassCards(passes);
  
  // Close modal on overlay click
  const passModal = document.getElementById('passModal');
  if (passModal) {
    passModal.addEventListener('click', function(e) {
      if (e.target === this) closePassModal();
    });
  }
  
  // Close modal on ESC key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      closePassModal();
    }
  });
};

function renderPassCards(data) {
  var grid = document.getElementById('passCardsGrid');
  var count = document.getElementById('passCount');
  if(count) count.textContent = data.length + ' passes';
  if(!grid) return;

  if(data.length === 0) {
    grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:60px;color:#888"><i data-lucide="inbox" style="width:48px;height:48px;margin-bottom:12px;display:block;margin:0 auto 12px"></i>No passes found</div>';
    // Initialize Lucide icons for empty state
    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }
    return;
  }

  var html = '';
  for(var i = 0; i < data.length; i++) {
    var p = data[i];

    var statusBadge = '';
    if(p.status === 'active')
      statusBadge = '<span class="badge badge-approved"><i data-lucide="check"></i> Active</span>';
    else if(p.status === 'pending')
      statusBadge = '<span class="badge badge-pending"><i data-lucide="clock"></i> Pending</span>';
    else if(p.status === 'expired')
      statusBadge = '<span class="badge badge-rejected"><i data-lucide="x"></i> Expired</span>';
    else
      statusBadge = '<span class="badge" style="background:#F3F4F6;color:#6B7280"><i data-lucide="ban"></i> Revoked</span>';

    var typeBadge = p.type === 'student'
      ? '<span class="badge badge-approved" style="font-size:11px"><i data-lucide="graduation-cap"></i> Student</span>'
      : '<span class="badge badge-pending" style="font-size:11px"><i data-lucide="user"></i> Passenger</span>';

    var progressClass = p.status === 'expired' ? 'expired' : p.status === 'pending' ? 'pending' : '';
    var progressWidth = p.progress + '%';

    var validity = p.status === 'pending'
      ? 'Awaiting payment'
      : p.status === 'revoked'
      ? 'Pass revoked'
      : p.start + ' – ' + p.end;

    var revokeBtn = p.status === 'active'
      ? '<button onclick="revokePassById(\'' + p.id + '\')" class="btn btn-danger btn-sm"><i data-lucide="ban"></i> Revoke</button>'
      : '';

    html += '<div class="pass-card">';

    // Header
    html += '<div class="pass-card-header ' + p.status + '">';
    html += '<span class="pass-card-id">' + p.id + '</span>';
    html += statusBadge;
    html += '</div>';

    // Body
    html += '<div class="pass-card-body">';
    html += '<p class="pass-card-user">' + p.user + '</p>';
    html += '<p class="pass-card-type">' + typeBadge + '&nbsp; ' + p.email + '</p>';

    // Route
    html += '<div class="pass-card-route">';
    html += '<span>' + p.from + '</span>';
    html += '<div class="arrow"></div>';
    html += '<span>' + p.to + '</span>';
    html += '</div>';

    // Validity
    html += '<div class="pass-card-validity"><i data-lucide="calendar"></i> ' + validity + '</div>';

    // Progress bar
    html += '<div class="pass-progress-bar">';
    html += '<div class="pass-progress-fill ' + progressClass + '" style="width:' + progressWidth + '"></div>';
    html += '</div>';

    html += '</div>';

    // Footer
    html += '<div class="pass-card-footer">';
    html += '<span class="pass-card-amount">₹' + p.amount + '</span>';
    html += '<div class="pass-card-actions">';
    html += '<button onclick="viewPass(\'' + p.id + '\')" class="btn btn-secondary btn-sm"><i data-lucide="eye"></i> View</button>';
    html += revokeBtn;
    html += '</div>';
    html += '</div>';

    html += '</div>';
  }

  grid.innerHTML = html;
  
  // Initialize Lucide icons after rendering HTML
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
}

function filterPasses(status, event) {
  var tabs = document.querySelectorAll('.admin-filter-tab');
  for(var i = 0; i < tabs.length; i++) tabs[i].classList.remove('active');
  if(event && event.currentTarget) event.currentTarget.classList.add('active');
  if(status === 'all') { renderPassCards(passes); return; }
  renderPassCards(passes.filter(function(p) { return p.status === status; }));
}

function filterByType() {
  var type = document.getElementById('passType').value;
  if(!type) { renderPassCards(passes); return; }
  renderPassCards(passes.filter(function(p) { return p.type === type; }));
}

function searchPasses() {
  var q = document.getElementById('passSearch').value.toLowerCase();
  renderPassCards(passes.filter(function(p) {
    return p.id.toLowerCase().indexOf(q) !== -1 ||
           p.user.toLowerCase().indexOf(q) !== -1 ||
           p.route.toLowerCase().indexOf(q) !== -1;
  }));
}

function resetPassFilters() {
  document.getElementById('passSearch').value = '';
  document.getElementById('passType').value = '';
  renderPassCards(passes);
  var tabs = document.querySelectorAll('.admin-filter-tab');
  for(var i = 0; i < tabs.length; i++) {
    if(i === 0) tabs[i].classList.add('active');
    else tabs[i].classList.remove('active');
  }
}

function viewPass(id) {
  var pass = null;
  for(var i = 0; i < passes.length; i++) {
    if(passes[i].id === id) { pass = passes[i]; break; }
  }
  if(!pass) return;
  currentPassId = id;

  // Populate modal with pass data
  document.getElementById('modalPassId').textContent = pass.id;
  document.getElementById('modalPassIdText').textContent = pass.id;
  document.getElementById('modalPassUserName').textContent = pass.user;
  document.getElementById('modalPassUserEmail').textContent = pass.email;
  document.getElementById('modalPassUserMobile').textContent = pass.mobile;
  document.getElementById('modalPassUserType').textContent = pass.type === 'student' ? 'Student' : 'Passenger';
  document.getElementById('modalPassRoute').textContent = pass.from + ' → ' + pass.to;
  document.getElementById('modalPassValidFrom').textContent = pass.start;
  document.getElementById('modalPassValidUntil').textContent = pass.end;
  document.getElementById('modalPassAmount').textContent = '₹' + pass.amount;
  document.getElementById('modalPassIssued').textContent = pass.issued;
  document.getElementById('modalPassStatusText').textContent = pass.status.charAt(0).toUpperCase() + pass.status.slice(1);

  // Update status badge
  var statusBadge = document.getElementById('modalPassStatus');
  if (pass.status === 'active') {
    statusBadge.innerHTML = '<i data-lucide="check"></i> Active';
    statusBadge.className = 'badge badge-verified';
  } else if (pass.status === 'pending') {
    statusBadge.innerHTML = '<i data-lucide="clock"></i> Pending';
    statusBadge.className = 'badge badge-pending';
  } else if (pass.status === 'expired') {
    statusBadge.innerHTML = '<i data-lucide="x"></i> Expired';
    statusBadge.className = 'badge badge-rejected';
  } else {
    statusBadge.innerHTML = '<i data-lucide="ban"></i> Revoked';
    statusBadge.className = 'badge badge-rejected';
  }

  // Update modal buttons based on status
  const revokeBtn = document.getElementById('modalPassRevokeBtn');
  if (pass.status === 'active') {
    revokeBtn.style.display = 'inline-flex';
  } else {
    revokeBtn.style.display = 'none';
  }

  // Show modal
  document.getElementById('passModal').classList.add('active');
  
  // Initialize Lucide icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
}

function closePassModal() {
  document.getElementById('passModal').classList.remove('active');
}

function revokePassFromModal() {
  if (!currentPassId) return;
  var pass = null;
  for(var i = 0; i < passes.length; i++) {
    if(passes[i].id === currentPassId) { pass = passes[i]; break; }
  }
  if (!pass) return;
  
  if (confirm('Revoke pass ' + currentPassId + ' for ' + pass.user + '?')) {
    pass.status = 'revoked';
    pass.progress = 0;
    renderPassCards(passes);
    closePassModal();
    showToast('error', 'Pass Revoked!', pass.id + ' has been revoked');
  }
}

function revokePass() {
  if(!currentPassId) return;
  revokePassById(currentPassId);
  var detail = document.getElementById('passExpandedDetail');
  if(detail) detail.remove();
}

function revokePassById(id) {
  var pass = null;
  for(var i = 0; i < passes.length; i++) {
    if(passes[i].id === id) { pass = passes[i]; break; }
  }
  if(!pass) return;
  if(confirm('Revoke pass ' + id + ' for ' + pass.user + '?')) {
    pass.status = 'revoked';
    pass.progress = 0;
    renderPassCards(passes);
    showToast('error', 'Pass Revoked!', pass.id + ' has been revoked');
  }
}

function setText(id, val) {
  var el = document.getElementById(id);
  if(el) el.textContent = val;
}

function showToast(type, title, msg) {
  var c = document.getElementById('toastContainer');
  if(!c) return;
  var icons = { success: '<i data-lucide="check"></i>', error: '<i data-lucide="x"></i>', warning: '<i data-lucide="alert-triangle"></i>' };
  var t = document.createElement('div');
  t.className = 'toast toast-' + type;
  t.innerHTML = '<span style="font-size:20px">' + (icons[type] || '<i data-lucide="check"></i>') + '</span>' +
    '<div><div class="toast-title">' + title + '</div>' +
    '<div class="toast-msg">' + msg + '</div></div>' +
    '<button onclick="this.parentElement.remove()" class="toast-close">x</button>';
  c.appendChild(t);
  setTimeout(function() { t.remove(); }, 3000);
}