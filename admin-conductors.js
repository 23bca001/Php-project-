var conductors = [
  {
    id: "CON-001",
    name: "Ramesh Patel",
    mobile: "9876543210",
    email: "ramesh@gmail.com",
    route: "Surat → Songadh",
    shift: "morning",
    username: "ramesh01",
    password: "pass123",
    status: "active",
    joined: "15 Jan 2024"
  },
  {
    id: "CON-002",
    name: "Suresh Kumar",
    mobile: "9876543211",
    email: "suresh@gmail.com",
    route: "Surat → Navsari",
    shift: "evening",
    username: "suresh02",
    password: "pass123",
    status: "active",
    joined: "20 Jan 2024"
  },
  {
    id: "CON-003",
    name: "Mahesh Shah",
    mobile: "9876543212",
    email: "mahesh@gmail.com",
    route: "Surat → Bharuch",
    shift: "morning",
    username: "mahesh03",
    password: "pass123",
    status: "active",
    joined: "25 Jan 2024"
  },
  {
    id: "CON-004",
    name: "Dinesh Desai",
    mobile: "9876543213",
    email: "dinesh@gmail.com",
    route: "Surat → Bardoli",
    shift: "evening",
    username: "dinesh04",
    password: "pass123",
    status: "active",
    joined: "01 Feb 2024"
  },
  {
    id: "CON-005",
    name: "Rajesh Mehta",
    mobile: "9876543214",
    email: "rajesh@gmail.com",
    route: "Surat → Valsad",
    shift: "morning",
    username: "rajesh05",
    password: "pass123",
    status: "blocked",
    joined: "10 Feb 2024"
  },
  {
    id: "CON-006",
    name: "Nilesh Joshi",
    mobile: "9876543215",
    email: "nilesh@gmail.com",
    route: "Surat → Vyara",
    shift: "evening",
    username: "nilesh06",
    password: "pass123",
    status: "blocked",
    joined: "15 Feb 2024"
  }
];

var editingConductorId = null;
var deletingConductorId = null;
var viewingConductorId = null;

window.onload = function() {
  renderConductorTable(conductors);
  // Backdrop click handled by ModalManager globally
};

function getAvatar(name) {
  return name.charAt(0).toUpperCase();
}

function getShiftBadge(shift) {
  if(shift === 'morning') return '<span class="shift-badge shift-morning"><i data-lucide="sunrise"></i> Morning</span>';
  if(shift === 'evening') return '<span class="shift-badge shift-evening"><i data-lucide="sunset"></i> Evening</span>';
  return '<span class="shift-badge shift-full"><i data-lucide="sun"></i> Full Day</span>';
}

function renderConductorTable(data) {
  var tbody = document.getElementById('conductorTableBody');
  var count = document.getElementById('conductorCount');
  if(count) count.textContent = data.length + ' conductors';
  if(!tbody) return;
  if(data.length === 0) {
    tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;padding:40px;color:#888">No conductors found</td></tr>';
    return;
  }
  var html = '';
  for(var i = 0; i < data.length; i++) {
    var c = data[i];
    var statusBadge = c.status==='active'
      ? '<span class="badge badge-approved"><i data-lucide="check-circle"></i> Active</span>'
      : '<span class="badge badge-rejected"><i data-lucide="ban"></i> Blocked</span>';
    
    html += '<tr>';
    html += '<td style="color:#888;font-size:12px">'+(i+1)+'</td>';
    html += '<td>';
    html += '<div class="conductor-avatar-cell">';
    html += '<div class="conductor-avatar">'+getAvatar(c.name)+'</div>';
    html += '<div>';
    html += '<div class="conductor-name">'+c.name+'</div>';
    html += '<div class="conductor-id">'+c.id+'</div>';
    html += '</div></div></td>';
    html += '<td style="font-size:13px">'+c.mobile+'</td>';
    html += '<td style="font-size:13px">'+c.route+'</td>';
    html += '<td>'+getShiftBadge(c.shift)+'</td>';
    html += '<td style="font-family:monospace;font-size:13px;font-weight:600">'+c.username+'</td>';
    html += '<td>'+statusBadge+'</td>';
    html += '<td style="white-space:nowrap">';
    html += '<div style="display:flex;gap:6px">';
    html += '<button onclick="viewConductor(\''+c.id+'\')" class="btn btn-secondary btn-sm"><i data-lucide="eye"></i> View</button>';
    html += '<button onclick="editConductor(\''+c.id+'\')" class="btn btn-secondary btn-sm"><i data-lucide="pencil"></i> Edit</button>';
    html += '<button onclick="deleteConductor(\''+c.id+'\')" class="btn btn-danger btn-sm"><i data-lucide="trash-2"></i></button>';
    html += '</div></td>';
    html += '</tr>';
  }
  tbody.innerHTML = html;
  if(typeof lucide !== 'undefined') lucide.createIcons();
}

function filterConductors(type, event) {
  var tabs = document.querySelectorAll('.admin-filter-tab');
  for(var i = 0; i < tabs.length; i++) tabs[i].classList.remove('active');
  if(event && event.currentTarget) event.currentTarget.classList.add('active');
  if(type === 'all') { renderConductorTable(conductors); return; }
  if(type === 'active' || type === 'blocked') {
    renderConductorTable(conductors.filter(function(c){ return c.status === type; }));
  } else if(type === 'morning' || type === 'evening') {
    renderConductorTable(conductors.filter(function(c){ return c.shift === type; }));
  }
}

function searchConductors() {
  var q = document.getElementById('conductorSearch').value.toLowerCase();
  renderConductorTable(conductors.filter(function(c){
    return c.name.toLowerCase().indexOf(q)!==-1 || 
           c.mobile.indexOf(q)!==-1 || 
           c.route.toLowerCase().indexOf(q)!==-1 ||
           c.username.toLowerCase().indexOf(q)!==-1 ||
           c.id.toLowerCase().indexOf(q)!==-1;
  }));
}

function resetConductorFilters() {
  document.getElementById('conductorSearch').value = '';
  renderConductorTable(conductors);
  var tabs = document.querySelectorAll('.admin-filter-tab');
  for(var i = 0; i < tabs.length; i++) {
    if(i===0) tabs[i].classList.add('active');
    else tabs[i].classList.remove('active');
  }
}

function openAddConductor() {
  editingConductorId = null;
  var title = document.getElementById('conductorModalTitle');
  if(title) title.textContent = 'Add New Conductor';
  document.getElementById('cName').value = '';
  document.getElementById('cMobile').value = '';
  document.getElementById('cEmail').value = '';
  document.getElementById('cStatus').value = 'active';
  document.getElementById('cRoute').value = '';
  document.getElementById('cShift').value = 'morning';
  document.getElementById('cUsername').value = '';
  document.getElementById('cPassword').value = '';
  hideError();
  document.getElementById('conductorInlineForm').style.display = 'block';
  document.getElementById('conductorInlineForm').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function editConductor(id) {
  var conductor = null;
  for(var i = 0; i < conductors.length; i++) { if(conductors[i].id===id){ conductor=conductors[i]; break; } }
  if(!conductor) return;
  editingConductorId = id;

  var title = document.getElementById('conductorEditModalTitle');
  if(title) title.textContent = 'Edit Conductor — ' + id;

  document.getElementById('eName').value = conductor.name;
  document.getElementById('eMobile').value = conductor.mobile;
  document.getElementById('eEmail').value = conductor.email || '';
  document.getElementById('eStatus').value = conductor.status;
  document.getElementById('eRoute').value = conductor.route;
  document.getElementById('eShift').value = conductor.shift;
  document.getElementById('eUsername').value = conductor.username;
  document.getElementById('ePassword').value = conductor.password;

  var errEl = document.getElementById('conductorEditError');
  if(errEl) errEl.style.display = 'none';

  document.getElementById('conductorEditModal').style.display = 'flex';
  document.getElementById('conductorEditModal').classList.add('show');
  if(typeof lucide !== 'undefined') lucide.createIcons();
}

function closeEditConductorModal() {
  var el = document.getElementById('conductorEditModal');
  el.classList.remove('show');
  el.style.display = 'none';
  editingConductorId = null;
}

function toggleEditPassView() {
  var input = document.getElementById('ePassword');
  var btn = document.getElementById('eEyeBtn');
  if(!input || !btn) return;
  if(input.type === 'password') {
    input.type = 'text';
    btn.innerHTML = '<i data-lucide="eye-off"></i>';
  } else {
    input.type = 'password';
    btn.innerHTML = '<i data-lucide="eye"></i>';
  }
  if(typeof lucide !== 'undefined') lucide.createIcons();
}

function saveEditConductor() {
  var name = document.getElementById('eName').value.trim();
  var mobile = document.getElementById('eMobile').value.trim();
  var email = document.getElementById('eEmail').value.trim();
  var status = document.getElementById('eStatus').value;
  var route = document.getElementById('eRoute').value;
  var shift = document.getElementById('eShift').value;
  var username = document.getElementById('eUsername').value.trim();
  var password = document.getElementById('ePassword').value.trim();

  var errEl = document.getElementById('conductorEditError');

  if(!name || !mobile || !route || !username || !password) {
    errEl.textContent = 'Please fill all required fields.';
    errEl.style.display = 'block';
    return;
  }
  if(!/^\d{10}$/.test(mobile)) {
    errEl.textContent = 'Mobile must be 10 digits.';
    errEl.style.display = 'block';
    return;
  }
  if(password.length < 6) {
    errEl.textContent = 'Password must be at least 6 characters.';
    errEl.style.display = 'block';
    return;
  }

  for(var i = 0; i < conductors.length; i++) {
    if(conductors[i].id === editingConductorId) {
      conductors[i].name = name;
      conductors[i].mobile = mobile;
      conductors[i].email = email;
      conductors[i].status = status;
      conductors[i].route = route;
      conductors[i].shift = shift;
      conductors[i].username = username;
      conductors[i].password = password;
      break;
    }
  }

  renderConductorTable(conductors);
  closeEditConductorModal();
  showToast('success', 'Conductor Updated!', editingConductorId + ' has been updated');
  editingConductorId = null;
}

function closeConductorForm() {
  document.getElementById('conductorInlineForm').style.display = 'none';
  editingConductorId = null;
}

function closeConductorModal() { closeConductorForm(); }

function saveConductor() {
  var name = document.getElementById('cName').value.trim();
  var mobile = document.getElementById('cMobile').value.trim();
  var email = document.getElementById('cEmail').value.trim();
  var status = document.getElementById('cStatus').value;
  var route = document.getElementById('cRoute').value;
  var shift = document.getElementById('cShift').value;
  var username = document.getElementById('cUsername').value.trim();
  var password = document.getElementById('cPassword').value.trim();
  
  clearErrors();
  var hasError = false;
  
  if(!name) {
    setError('cName', 'Name is required!');
    hasError = true;
  } else if(!isValidName(name)) {
    setError('cName', 'Name must contain letters only!');
    hasError = true;
  }
  if(!mobile) {
    setError('cMobile', 'Mobile is required!');
    hasError = true;
  } else if(!isValidMobile(mobile)) {
    setError('cMobile', 'Must be 10 digits only!');
    hasError = true;
  }
  if(email && !isValidEmail(email)) {
    setError('cEmail', 'Invalid email format!');
    hasError = true;
  }
  if(!route) {
    setError('cRoute', 'Please select a route!');
    hasError = true;
  }
  if(!username) {
    setError('cUsername', 'Username is required!');
    hasError = true;
  } else if(!isValidUsername(username)) {
    setError('cUsername', 'Letters, numbers, _ only!');
    hasError = true;
  }
  if(!password) {
    setError('cPassword', 'Password is required!');
    hasError = true;
  } else if(password.length < 6) {
    setError('cPassword', 'Min 6 characters!');
    hasError = true;
  }
  
  if(hasError) return;
  
  // Check duplicate username
  for(var i = 0; i < conductors.length; i++) {
    if(conductors[i].username === username && conductors[i].id !== editingConductorId) {
      showError('Username already exists!');
      return;
    }
  }
  
  if(editingConductorId) {
    for(var i = 0; i < conductors.length; i++) {
      if(conductors[i].id===editingConductorId) {
        conductors[i].name=name; 
        conductors[i].mobile=mobile; 
        conductors[i].email=email;
        conductors[i].status=status; 
        conductors[i].route=route; 
        conductors[i].shift=shift;
        conductors[i].username=username; 
        conductors[i].password=password;
        break;
      }
    }
    showToast('success','Conductor Updated!', editingConductorId + ' updated successfully');
  } else {
    var num = conductors.length + 1;
    var newId = 'CON-' + (num<10?'00'+num:num<100?'0'+num:''+num);
    var today = new Date();
    var joined = today.getDate() + ' ' + ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][today.getMonth()] + ' ' + today.getFullYear();
    conductors.push({ 
      id:newId, 
      name:name, 
      mobile:mobile, 
      email:email, 
      route:route, 
      shift:shift, 
      username:username, 
      password:password, 
      status:status, 
      joined:joined 
    });
    showToast('success','Conductor Added!', newId + ' added successfully');
  }
  renderConductorTable(conductors);
  closeConductorForm();
}

function viewConductor(id) {
  var conductor = null;
  for(var i = 0; i < conductors.length; i++) { if(conductors[i].id===id){ conductor=conductors[i]; break; } }
  if(!conductor) return;
  viewingConductorId = id;

  // Populate modal
  document.getElementById('cViewAvatar').textContent = getAvatar(conductor.name);
  document.getElementById('cViewName').textContent = conductor.name;
  document.getElementById('cViewId').textContent = conductor.id;
  document.getElementById('cViewMobile').textContent = conductor.mobile;
  document.getElementById('cViewEmail').textContent = conductor.email || '—';
  document.getElementById('cViewRoute').textContent = conductor.route;
  document.getElementById('cViewJoined').textContent = conductor.joined || '—';
  document.getElementById('cViewUsername').textContent = conductor.username;
  document.getElementById('cViewPassword').textContent = '••••••';
  var passBtn = document.getElementById('cViewPassBtn');
  if(passBtn){ passBtn.textContent = 'Show'; passBtn.style.color = '#2563EB'; }

  var statusBadge = document.getElementById('cViewStatusBadge');
  if(conductor.status === 'active') {
    statusBadge.textContent = 'Active';
    statusBadge.className = 'badge badge-approved';
  } else {
    statusBadge.textContent = 'Blocked';
    statusBadge.className = 'badge badge-rejected';
  }

  var shiftBadge = document.getElementById('cViewShiftBadge');
  if(conductor.shift === 'morning') { shiftBadge.textContent = 'Morning'; shiftBadge.style.background='#FFF7ED'; shiftBadge.style.color='#EA580C'; }
  else if(conductor.shift === 'evening') { shiftBadge.textContent = 'Evening'; shiftBadge.style.background='#EDE9FE'; shiftBadge.style.color='#7C3AED'; }
  else { shiftBadge.textContent = 'Full Day'; shiftBadge.style.background='#F0FDF4'; shiftBadge.style.color='#16A34A'; }

  var blockBtn = document.getElementById('cViewBlockBtn');
  if(conductor.status === 'active') {
    blockBtn.className = 'btn btn-danger btn-md';
    blockBtn.innerHTML = '<i data-lucide="ban"></i> Block Conductor';
  } else {
    blockBtn.className = 'btn btn-success btn-md';
    blockBtn.innerHTML = '<i data-lucide="check-circle"></i> Unblock Conductor';
  }

  document.getElementById('conductorViewModal').style.display = 'flex';
  document.getElementById('conductorViewModal').classList.add('show');
  if(typeof lucide !== 'undefined') lucide.createIcons();
}

function closeViewConductorModal() {
  var el = document.getElementById('conductorViewModal');
  el.classList.remove('show');
  el.style.display = 'none';
  viewingConductorId = null;
}

function toggleViewModalPass() {
  var span = document.getElementById('cViewPassword');
  var btn = document.getElementById('cViewPassBtn');
  if(!span || !btn) return;
  var c = null;
  for(var i = 0; i < conductors.length; i++) { if(conductors[i].id === viewingConductorId) { c = conductors[i]; break; } }
  if(!c) return;
  if(span.textContent === '••••••') {
    span.textContent = c.password;
    btn.textContent = 'Hide';
    btn.style.color = '#DC2626';
  } else {
    span.textContent = '••••••';
    btn.textContent = 'Show';
    btn.style.color = '#2563EB';
  }
}

function toggleBlockFromViewModal() {
  if(!viewingConductorId) return;
  for(var i = 0; i < conductors.length; i++) {
    if(conductors[i].id === viewingConductorId) {
      var newStatus = conductors[i].status === 'active' ? 'blocked' : 'active';
      conductors[i].status = newStatus;
      showToast(newStatus === 'blocked' ? 'error' : 'success', 'Status Changed!',
        newStatus === 'blocked' ? 'Conductor has been blocked' : 'Conductor has been unblocked');
      break;
    }
  }
  renderConductorTable(conductors);
  closeViewConductorModal();
}

function toggleInlinePass(id) {
  var span = document.getElementById('inlineViewPass-' + id);
  var btn = document.getElementById('inlineEyeBtn-' + id);
  if(!span || !btn) return;
  var c = null;
  for(var i = 0; i < conductors.length; i++) { if(conductors[i].id === id) { c = conductors[i]; break; } }
  if(!c) return;
  if(span.textContent === '••••••') {
    span.textContent = c.password;
    btn.textContent = 'Hide';
    btn.style.color = '#DC2626';
  } else {
    span.textContent = '••••••';
    btn.textContent = 'Show';
    btn.style.color = '#2563EB';
  }
}

function toggleBlockInlineConductor(id) {
  for(var i = 0; i < conductors.length; i++) {
    if(conductors[i].id === id) {
      var newStatus = conductors[i].status === 'active' ? 'blocked' : 'active';
      conductors[i].status = newStatus;
      showToast(newStatus === 'blocked' ? 'error' : 'success', 'Status Changed!',
        newStatus === 'blocked' ? 'Conductor has been blocked' : 'Conductor has been unblocked');
      break;
    }
  }
  renderConductorTable(conductors);
  var row = document.getElementById('conductorExpandedRow');
  if(row) row.remove();
}

function closeViewModal() { /* no-op */ }
function toggleBlock() { /* no-op, use toggleBlockInlineConductor */ }

function deleteConductor(id) {
  var conductor = null;
  for(var i = 0; i < conductors.length; i++) { if(conductors[i].id===id){ conductor=conductors[i]; break; } }
  if(!conductor) return;
  deletingConductorId = id;

  // Remove any existing inline confirm
  var old = document.getElementById('conductorDeleteConfirmRow');
  if(old) old.remove();

  // Find the row
  var rows = document.querySelectorAll('#conductorTableBody tr');
  var targetRow = null;
  for(var r = 0; r < rows.length; r++) {
    var idEl = rows[r].querySelector('.conductor-id');
    if(idEl && idEl.textContent.trim() === id) { targetRow = rows[r]; break; }
  }
  if(!targetRow) return;

  var confirmHtml = '<tr id="conductorDeleteConfirmRow">' +
    '<td colspan="8" style="padding:12px 20px;background:#FEF2F2;border-bottom:2px solid #DC2626">' +
    '<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">' +
    '<span style="font-size:18px"><i data-lucide="trash-2"></i></span>' +
    '<span style="font-size:13px;color:#DC2626;font-weight:600">Delete ' + conductor.name + ' (' + id + ')? This will remove their panel access. Cannot be undone.</span>' +
    '<div style="display:flex;gap:8px;margin-left:auto">' +
    '<button onclick="document.getElementById(\'conductorDeleteConfirmRow\').remove()" class="btn btn-secondary btn-sm">Cancel</button>' +
    '<button onclick="confirmDeleteConductor()" class="btn btn-danger btn-sm"><i data-lucide="trash-2"></i> Yes, Delete</button>' +
    '</div></div></td></tr>';

  targetRow.insertAdjacentHTML('afterend', confirmHtml);
  if(typeof lucide !== 'undefined') lucide.createIcons();
}

function confirmDeleteConductor() {
  if(!deletingConductorId) return;
  conductors = conductors.filter(function(c){ return c.id !== deletingConductorId; });
  renderConductorTable(conductors);
  showToast('error','Conductor Deleted!', deletingConductorId + ' has been deleted');
  var row = document.getElementById('conductorDeleteConfirmRow');
  if(row) row.remove();
  deletingConductorId = null;
}

function closeDeleteConductorModal() { /* no-op */ }

function showError(msg) {
  var err = document.getElementById('conductorFormError');
  if(err){ err.textContent='Warning: '+msg; err.style.display='block'; }
}

function hideError() {
  var err = document.getElementById('conductorFormError');
  if(err) err.style.display='none';
}

function showToast(type, title, msg) {
  var c = document.getElementById('toastContainer');
  if(!c) return;
  var icons = {success:'<i data-lucide="check-circle"></i>',error:'<i data-lucide="x-circle"></i>',warning:'<i data-lucide="alert-triangle"></i>'};
  var t = document.createElement('div');
  t.className = 'toast toast-' + type;
  t.innerHTML = '<span style="font-size:20px">'+(icons[type]||'<i data-lucide="check-circle"></i>')+'</span>'+
    '<div><div class="toast-title">'+title+'</div><div class="toast-msg">'+msg+'</div></div>'+
    '<button onclick="this.parentElement.remove()" class="toast-close">×</button>';
  c.appendChild(t);
  if(typeof lucide !== 'undefined') lucide.createIcons();
  setTimeout(function(){ t.remove(); }, 3000);
}

function togglePassView() {
  var input = document.getElementById('cPassword');
  var btn = document.getElementById('eyeBtn');
  if(!input || !btn) return;
  if(input.type === 'password') {
    input.type = 'text';
    btn.innerHTML = '<i data-lucide="eye-off"></i>';
  } else {
    input.type = 'password';
    btn.innerHTML = '<i data-lucide="eye"></i>';
  }
  if(typeof lucide !== 'undefined') lucide.createIcons();
}

var passVisible = false;
function toggleViewPass() {
  var span = document.getElementById('viewPassword');
  var btn = document.getElementById('viewEyeBtn');
  if(!span || !btn) return;
  passVisible = !passVisible;
  if(passVisible) {
    var c = null;
    for(var i = 0; i < conductors.length; i++) {
      if(conductors[i].id === viewingConductorId) {
        c = conductors[i];
        break;
      }
    }
    if(c) span.textContent = c.password;
    btn.textContent = 'Hide';
    btn.style.color = '#DC2626';
  } else {
    span.textContent = '••••••';
    btn.textContent = 'Show';
    btn.style.color = '#2563EB';
  }
}


function setError(id, msg) {
  var el = document.getElementById(id);
  if(!el) return;
  el.classList.add('error');
  var err = document.createElement('p');
  err.className = 'field-error';
  err.style.cssText = 'color:#DC2626;font-size:11px;margin:4px 0 0;';
  err.textContent = 'Warning: ' + msg;
  el.parentNode.appendChild(err);
}

function clearErrors() {
  var errors = document.querySelectorAll('.field-error');
  for(var i=0; i<errors.length; i++) errors[i].remove();
  var inputs = document.querySelectorAll('.input.error');
  for(var i=0; i<inputs.length; i++) inputs[i].classList.remove('error');
}

function isValidName(name) {
  return /^[a-zA-Z\s]+$/.test(name.trim());
}

function isValidMobile(mobile) {
  return /^[0-9]{10}$/.test(mobile);
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidUsername(username) {
  return /^[a-zA-Z0-9_]+$/.test(username);
}
