var passes = [
  {
    id: "BP-2025-001",
    name: "Rahul Sharma",
    mobile: "9876543210",
    type: "student",
    route: "Surat → Songadh",
    from: "Surat",
    to: "Songadh",
    start: "1 Mar 2026",
    end: "31 May 2026",
    status: "active"
  },
  {
    id: "BP-2025-002",
    name: "Priya Patel",
    mobile: "9898989898",
    type: "student",
    route: "Surat → Navsari",
    from: "Surat",
    to: "Navsari",
    start: "1 Mar 2026",
    end: "31 May 2026",
    status: "active"
  },
  {
    id: "BP-2025-003",
    name: "Amit Shah",
    mobile: "9712345678",
    type: "passenger",
    route: "Surat → Bharuch",
    from: "Surat",
    to: "Bharuch",
    start: "1 Jan 2025",
    end: "30 Jun 2025",
    status: "expired"
  },
  {
    id: "BP-2025-004",
    name: "Neha Joshi",
    mobile: "9823456789",
    type: "student",
    route: "Surat → Navsari",
    from: "Surat",
    to: "Navsari",
    start: "1 Feb 2026",
    end: "30 Apr 2026",
    status: "revoked"
  },
  {
    id: "BP-2025-005",
    name: "Raj Mehta",
    mobile: "9654321098",
    type: "student",
    route: "Surat → Songadh",
    from: "Surat",
    to: "Songadh",
    start: "-",
    end: "-",
    status: "pending"
  },
  {
    id: "BP-2025-006",
    name: "Kiran Modi",
    mobile: "9512345678",
    type: "passenger",
    route: "Surat → Bharuch",
    from: "Surat",
    to: "Bharuch",
    start: "1 Jan 2026",
    end: "30 Jun 2026",
    status: "active"
  },
  {
    id: "BP-2025-007",
    name: "Sneha Desai",
    mobile: "9411223344",
    type: "student",
    route: "Surat → Songadh",
    from: "Surat",
    to: "Songadh",
    start: "1 Mar 2026",
    end: "31 May 2026",
    status: "active"
  },
  {
    id: "BP-2025-008",
    name: "Vikram Rana",
    mobile: "9322334455",
    type: "passenger",
    route: "Surat → Navsari",
    from: "Surat",
    to: "Navsari",
    start: "1 Feb 2026",
    end: "31 Jul 2026",
    status: "active"
  }
];

window.onload = function() {
  var panels = document.querySelectorAll('.scan-panel');
  for(var i = 0; i < panels.length; i++) {
    panels[i].style.display = 'none';
    panels[i].classList.remove('active');
  }
  var first = document.getElementById('panel-qr');
  if(first) {
    first.style.display = 'block';
    first.classList.add('active');
  }
  var firstTab = document.getElementById('tab-qr');
  if(firstTab) firstTab.classList.add('active');
};

function switchTab(tab) {
  var panels = document.querySelectorAll('.scan-panel');
  for(var i = 0; i < panels.length; i++) {
    panels[i].style.display = 'none';
    panels[i].classList.remove('active');
  }

  var tabs = document.querySelectorAll('.scan-tab');
  for(var i = 0; i < tabs.length; i++) {
    tabs[i].classList.remove('active');
  }

  var activePanel = document.getElementById('panel-' + tab);
  if(activePanel) {
    activePanel.style.display = 'block';
    activePanel.classList.add('active');
  }

  var activeTab = document.getElementById('tab-' + tab);
  if(activeTab) activeTab.classList.add('active');

  setTimeout(function() {
    if(tab === 'search') {
      var el = document.getElementById('searchInput');
      if(el) el.focus();
    }
    if(tab === 'manual') {
      var el = document.getElementById('manualPassId');
      if(el) el.focus();
    }
  }, 150);
}

function openCamera() {
  showToast('warning', 'Camera scanner available after PHP integration!');
}

function checkManualPass() {
  var input = document.getElementById('manualPassId');
  if(!input) return;
  var id = input.value.trim().toUpperCase();

  if(!id) {
    showToast('warning', 'Please enter a Pass ID!');
    return;
  }

  var pass = findPass(id);
  if(!pass) {
    showResult(false, null, id, 'Pass not found in system');
    return;
  }
  processPass(pass);
}

function searchPassenger() {
  var q = document.getElementById('searchInput').value.toLowerCase().trim();
  var results = document.getElementById('searchResults');
  if(!results) return;

  if(q.length < 2) {
    results.innerHTML = '';
    return;
  }

  var found = [];
  for(var i = 0; i < passes.length; i++) {
    var p = passes[i];
    if(p.name.toLowerCase().indexOf(q) !== -1 ||
       p.mobile.indexOf(q) !== -1 ||
       p.id.toLowerCase().indexOf(q) !== -1) {
      found.push(p);
    }
  }

  if(found.length === 0) {
    results.innerHTML =
      '<div class="c-empty">' +
      '<div class="c-empty-icon"><i data-lucide="search"></i></div>' +
      '<p>No passenger found</p>' +
      '</div>';
    if(typeof lucide !== 'undefined') lucide.createIcons();
    return;
  }

  var html = '';
  for(var i = 0; i < found.length; i++) {
    var p = found[i];
    var sc = p.status === 'active' ? '#16A34A' : '#DC2626';
    var si = p.status === 'active'
      ? '<i data-lucide="check-circle" style="color:#16A34A;width:20px;height:20px"></i>'
      : '<i data-lucide="x-circle" style="color:#DC2626;width:20px;height:20px"></i>';

    html += '<div class="search-result-item"' +
      ' onclick="checkPassById(\'' + p.id + '\')">';
    html += '<div style="display:flex;align-items:center;gap:12px">';
    html += '<div class="c-scan-avatar" style="flex-shrink:0">' +
      p.name.charAt(0) + '</div>';
    html += '<div>';
    html += '<div class="c-scan-name">' + p.name + '</div>';
    html += '<div class="c-scan-pass">' + p.id + '</div>';
    html += '<div style="font-size:11px;color:#6B7280">' + p.mobile + '</div>';
    html += '</div></div>';
    html += '<div style="text-align:right;flex-shrink:0">';
    html += '<div>' + si + '</div>';
    html += '<div style="font-size:10px;color:' + sc + ';font-weight:700">' +
      p.status.toUpperCase() + '</div>';
    html += '</div></div>';
  }
  results.innerHTML = html;
  if(typeof lucide !== 'undefined') lucide.createIcons();
}

function checkPassById(id) {
  var pass = findPass(id);
  if(!pass) return;
  processPass(pass);
}

function processPass(pass) {
  if(pass.status === 'active') {
    showResult(true, pass, pass.id, '');
  } else if(pass.status === 'expired') {
    showResult(false, pass, pass.id, 'Pass has expired');
  } else if(pass.status === 'revoked') {
    showResult(false, pass, pass.id, 'Pass has been revoked by admin');
  } else if(pass.status === 'pending') {
    showResult(false, pass, pass.id, 'Payment pending — Pass not activated');
  } else {
    showResult(false, pass, pass.id, 'Pass is not active');
  }
}

function showResult(valid, pass, passId, reason) {
  var screen = document.getElementById('resultScreen');
  if(!screen) return;
  screen.style.display = 'flex';

  var iconEl = document.getElementById('resultIcon');
  var statusEl = document.getElementById('resultStatus');

  if(valid) {
    screen.style.background = 'linear-gradient(135deg,#16A34A,#15803D)';
    if(iconEl) iconEl.innerHTML = '<i data-lucide="check-circle-2" style="width:72px;height:72px;color:#16A34A;stroke-width:1.5"></i>';
    if(statusEl) { statusEl.textContent = 'PASS IS VALID'; statusEl.style.color = '#16A34A'; }
  } else {
    screen.style.background = 'linear-gradient(135deg,#DC2626,#B91C1C)';
    if(iconEl) iconEl.innerHTML = '<i data-lucide="x-circle" style="width:72px;height:72px;color:#DC2626;stroke-width:1.5"></i>';
    if(statusEl) { statusEl.textContent = 'PASS IS INVALID'; statusEl.style.color = '#DC2626'; }
  }

  var avatar = document.getElementById('resultAvatar');
  if(pass) {
    if(avatar) {
      avatar.textContent = pass.name.charAt(0);
      avatar.style.background = valid ? '#16A34A' : '#DC2626';
      avatar.style.display = 'flex';
    }
    setText('resultName', pass.name);
    setText('resultPassId', pass.id);

    var det = document.getElementById('resultDetails');
    if(det) {
      det.innerHTML =
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">' +
        detailItem('mobile', 'Mobile', pass.mobile) +
        detailItem('ticket', 'Type', pass.type === 'student' ? 'Student' : 'Passenger') +
        detailItem('map', 'Route', pass.route) +
        detailItem('calendar', 'Valid Until', pass.end) +
        '</div>';
      if(typeof lucide !== 'undefined') lucide.createIcons();
    }
  } else {
    if(avatar) {
      avatar.textContent = '?';
      avatar.style.background = '#DC2626';
      avatar.style.display = 'flex';
    }
    setText('resultName', 'Unknown');
    setText('resultPassId', passId);
    var det2 = document.getElementById('resultDetails');
    if(det2) det2.innerHTML =
      '<p style="color:#9CA3AF;font-size:13px;text-align:center;padding:8px">' +
      'Pass not found in system</p>';
  }

  var reasonEl = document.getElementById('resultReason');
  if(reasonEl) {
    if(reason) {
      reasonEl.innerHTML = '<i data-lucide="alert-triangle" style="width:14px;height:14px;vertical-align:middle;margin-right:4px"></i> ' + reason;
      reasonEl.style.display = 'block';
      if(typeof lucide !== 'undefined') lucide.createIcons();
    } else {
      reasonEl.style.display = 'none';
    }
  }

  if(typeof lucide !== 'undefined') lucide.createIcons();
}

function detailItem(icon, label, val) {
  return '<div style="background:white;border-radius:8px;padding:8px 10px">' +
    '<div style="font-size:10px;color:#9CA3AF;font-weight:700;margin-bottom:3px;display:flex;align-items:center;gap:4px">' +
    '<i data-lucide="' + icon + '" style="width:11px;height:11px"></i>' + label + '</div>' +
    '<div style="font-size:12px;font-weight:700;color:#111827">' +
    val + '</div>' +
    '</div>';
}

function closeResult() {
  var screen = document.getElementById('resultScreen');
  if(screen) screen.style.display = 'none';
  var m = document.getElementById('manualPassId');
  if(m) m.value = '';
  var s = document.getElementById('searchInput');
  if(s) {
    s.value = '';
    var r = document.getElementById('searchResults');
    if(r) r.innerHTML = '';
  }
}

function findPass(id) {
  for(var i = 0; i < passes.length; i++) {
    if(passes[i].id === id) return passes[i];
  }
  return null;
}

function setText(id, val) {
  var el = document.getElementById(id);
  if(el) el.textContent = val;
}

function showToast(type, msg) {
  var c = document.getElementById('toastContainer');
  if(!c) return;
  var icons = { success:'check-circle', error:'x-circle', warning:'alert-triangle' };
  var t = document.createElement('div');
  t.className = 'c-toast ' + type;
  t.innerHTML =
    '<i data-lucide="' + (icons[type]||'check-circle') + '" style="width:20px;height:20px;flex-shrink:0"></i>' +
    '<div class="c-toast-msg">' + msg + '</div>';
  c.appendChild(t);
  if(typeof lucide !== 'undefined') lucide.createIcons();
  setTimeout(function() { t.remove(); }, 3000);
}