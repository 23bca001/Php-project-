var STUDENT_DISCOUNT = 50;

var routes = [
  {
    id: "RTE-001",
    from: "Surat",
    to: "Songadh",
    distance: 165,
    localFare: 380,
    expressFare: 520,
    status: "active"
  },
  {
    id: "RTE-002",
    from: "Surat",
    to: "Navsari",
    distance: 42,
    localFare: 140,
    expressFare: 210,
    status: "active"
  },
  {
    id: "RTE-003",
    from: "Surat",
    to: "Bharuch",
    distance: 80,
    localFare: 280,
    expressFare: 380,
    status: "active"
  },
  {
    id: "RTE-004",
    from: "Surat",
    to: "Bardoli",
    distance: 38,
    localFare: 120,
    expressFare: 180,
    status: "active"
  },
  {
    id: "RTE-005",
    from: "Surat",
    to: "Valsad",
    distance: 90,
    localFare: 300,
    expressFare: 420,
    status: "active"
  },
  {
    id: "RTE-006",
    from: "Surat",
    to: "Vyara",
    distance: 110,
    localFare: 340,
    expressFare: 480,
    status: "inactive"
  }
];

var selectedType = "local";
var editingRouteId = null;
var deletingRouteId = null;

window.onload = function() {
  renderRouteTable(routes);
};

function studentFare(fare) {
  return Math.round(fare * (1 - STUDENT_DISCOUNT / 100));
}

function renderRouteTable(data) {
  var tbody = document.getElementById('routeTableBody');
  var count = document.getElementById('routeCount');
  if(count) count.textContent = data.length + ' routes';
  if(!tbody) return;
  if(data.length === 0) {
    tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;padding:40px;color:#888">No routes found</td></tr>';
    return;
  }
  var html = '';
  for(var i = 0; i < data.length; i++) {
    var r = data[i];
    var lsf = Math.round(r.localFare * 0.5);
    var esf = Math.round(r.expressFare * 0.5);
    var statusBadge = r.status==='active'
      ? '<span class="badge badge-approved"><i data-lucide="check" style="width:14px;height:14px;vertical-align:middle"></i> Active</span>'
      : '<span class="badge badge-rejected"><i data-lucide="ban" style="width:14px;height:14px;vertical-align:middle"></i> Inactive</span>';
    
    html += '<tr>';
    html += '<td style="color:#888;font-size:12px">'+(i+1)+'</td>';
    html += '<td style="font-family:monospace;font-size:13px;font-weight:700">'+r.id+'</td>';
    html += '<td>';
    html += '<div class="route-from-to">';
    html += '<span>'+r.from+' → '+r.to+'</span>';
    html += '</div></td>';
    html += '<td style="font-size:13px">'+r.distance+' km</td>';
    html += '<td>';
    html += '<div class="fare-cell">';
    html += '<span class="fare-passenger">₹'+r.localFare+'</span>';
    html += '<span class="fare-student"><i data-lucide="graduation-cap" style="width:12px;height:12px;vertical-align:middle"></i> ₹'+lsf+'</span>';
    html += '</div></td>';
    html += '<td>';
    html += '<div class="fare-cell">';
    html += '<span class="fare-passenger">₹'+r.expressFare+'</span>';
    html += '<span class="fare-student"><i data-lucide="graduation-cap" style="width:12px;height:12px;vertical-align:middle"></i> ₹'+esf+'</span>';
    html += '</div></td>';
    html += '<td>'+statusBadge+'</td>';
    html += '<td>';
    html += '<div style="display:flex;gap:6px">';
    html += '<button onclick="editRoute(\''+r.id+'\')" class="btn btn-secondary btn-sm"><i data-lucide="edit" style="width:14px;height:14px;vertical-align:middle"></i> Edit</button>';
    html += '<button onclick="deleteRoute(\''+r.id+'\')" class="btn btn-danger btn-sm"><i data-lucide="trash-2" style="width:14px;height:14px;vertical-align:middle"></i></button>';
    html += '</div></td>';
    html += '</tr>';
  }
  tbody.innerHTML = html;
  
  // Initialize Lucide icons after rendering HTML
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
}

function filterRoutes(type, event) {
  var tabs = document.querySelectorAll('.admin-filter-tab');
  for(var i = 0; i < tabs.length; i++) tabs[i].classList.remove('active');
  if(event && event.currentTarget) event.currentTarget.classList.add('active');
  if(type === 'all') { renderRouteTable(routes); return; }
  renderRouteTable(routes.filter(function(r){ return r.status === type; }));
}

function searchRoutes() {
  var q = document.getElementById('routeSearch').value.toLowerCase();
  renderRouteTable(routes.filter(function(r){
    return r.from.toLowerCase().indexOf(q)!==-1 || r.to.toLowerCase().indexOf(q)!==-1 || r.id.toLowerCase().indexOf(q)!==-1;
  }));
}

function resetRouteFilters() {
  document.getElementById('routeSearch').value = '';
  renderRouteTable(routes);
  var tabs = document.querySelectorAll('.admin-filter-tab');
  for(var i = 0; i < tabs.length; i++) {
    if(i===0) tabs[i].classList.add('active');
    else tabs[i].classList.remove('active');
  }
}

function openAddRoute() {
  editingRouteId = null;
  var title = document.getElementById('routeFormTitle');
  if(title) title.textContent = 'Add New Route';
  document.getElementById('routeFrom').value = '';
  document.getElementById('routeTo').value = '';
  document.getElementById('routeDistance').value = '';
  document.getElementById('localFare').value = '';
  document.getElementById('expressFare').value = '';
  document.getElementById('routeStatus').value = 'active';
  document.getElementById('localStudentPreview').textContent = '₹0';
  document.getElementById('expressStudentPreview').textContent = '₹0';
  hideError();
  document.getElementById('routeInlineForm').style.display = 'block';
  document.getElementById('routeInlineForm').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function editRoute(id) {
  var route = null;
  for(var i = 0; i < routes.length; i++) { if(routes[i].id===id){ route=routes[i]; break; } }
  if(!route) return;
  editingRouteId = id;
  var title = document.getElementById('routeFormTitle');
  if(title) title.textContent = 'Edit Route — ' + id;
  document.getElementById('routeFrom').value = route.from;
  document.getElementById('routeTo').value = route.to;
  document.getElementById('routeDistance').value = route.distance;
  document.getElementById('localFare').value = route.localFare;
  document.getElementById('expressFare').value = route.expressFare;
  document.getElementById('routeStatus').value = route.status;
  updateStudentFare();
  hideError();
  document.getElementById('routeInlineForm').style.display = 'block';
  document.getElementById('routeInlineForm').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function closeRouteForm() {
  document.getElementById('routeInlineForm').style.display = 'none';
  editingRouteId = null;
}

// Keep old names as aliases for compatibility
function closeRouteModal() { closeRouteForm(); }

function selectType(type) {
  selectedType = type;
  var local = document.getElementById('typeLocal');
  var express = document.getElementById('typeExpress');
  if(local) local.className = 'route-type-option' + (type==='local' ? ' selected-local' : '');
  if(express) express.className = 'route-type-option' + (type==='express' ? ' selected-express' : '');
}

function updateStudentFare() {
  var localFare = parseInt(document.getElementById('localFare').value) || 0;
  var expressFare = parseInt(document.getElementById('expressFare').value) || 0;
  var localPreview = document.getElementById('localStudentPreview');
  var expressPreview = document.getElementById('expressStudentPreview');
  if(localPreview) localPreview.textContent = localFare > 0 ? '₹' + studentFare(localFare) : '₹0';
  if(expressPreview) expressPreview.textContent = expressFare > 0 ? '₹' + studentFare(expressFare) : '₹0';
}

function saveRoute() {
  var from = document.getElementById('routeFrom').value.trim();
  var to = document.getElementById('routeTo').value.trim();
  var distance = document.getElementById('routeDistance').value;
  var localFare = document.getElementById('localFare').value;
  var expressFare = document.getElementById('expressFare').value;
  var status = document.getElementById('routeStatus').value;
  
  clearErrors();
  var hasError = false;
  
  if(!from) {
    setError('routeFrom', 'From city required!');
    hasError = true;
  } else if(/[0-9]/.test(from)) {
    setError('routeFrom', 'City name cannot have numbers!');
    hasError = true;
  }
  if(!to) {
    setError('routeTo', 'To city required!');
    hasError = true;
  } else if(/[0-9]/.test(to)) {
    setError('routeTo', 'City name cannot have numbers!');
    hasError = true;
  }
  if(from && to && from.toLowerCase() === to.toLowerCase()) {
    setError('routeTo', 'Cannot be same as From city!');
    hasError = true;
  }
  if(!distance || distance < 1) {
    setError('routeDistance', 'Valid distance required!');
    hasError = true;
  }
  if(!localFare || localFare < 1) {
    setError('localFare', 'Valid fare required!');
    hasError = true;
  }
  if(!expressFare || expressFare < 1) {
    setError('expressFare', 'Valid fare required!');
    hasError = true;
  }
  
  if(hasError) return;
  
  if(editingRouteId) {
    for(var i = 0; i < routes.length; i++) {
      if(routes[i].id===editingRouteId) {
        routes[i].from=from; routes[i].to=to; routes[i].distance=parseInt(distance);
        routes[i].localFare=parseInt(localFare); routes[i].expressFare=parseInt(expressFare); routes[i].status=status;
        break;
      }
    }
    showToast('success','Route Updated!', editingRouteId + ' updated successfully');
  } else {
    var num = routes.length + 1;
    var newId = 'RTE-' + (num<10?'00'+num:num<100?'0'+num:''+num);
    routes.push({ id:newId, from:from, to:to, distance:parseInt(distance), localFare:parseInt(localFare), expressFare:parseInt(expressFare), status:status });
    showToast('success','Route Added!', newId + ' added successfully');
  }
  renderRouteTable(routes);
  closeRouteForm();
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

function setError(id, msg) {
  var el = document.getElementById(id);
  if(!el) return;
  el.classList.add('error');
  var old = el.parentNode.querySelector('.field-error');
  if(old) old.remove();
  var err = document.createElement('p');
  err.className = 'field-error';
  err.textContent = msg;
  err.innerHTML = '<i data-lucide="alert-triangle" style="width:12px;height:12px;vertical-align:middle"></i> ' + msg;
  el.parentNode.appendChild(err);
}

function clearErrors() {
  var errors = document.querySelectorAll('.field-error');
  for(var i=0; i<errors.length; i++) errors[i].remove();
  var inputs = document.querySelectorAll('.input.error');
  for(var i=0; i<inputs.length; i++) inputs[i].classList.remove('error');
}

function deleteRoute(id) {
  var route = null;
  for(var i = 0; i < routes.length; i++) { if(routes[i].id===id){ route=routes[i]; break; } }
  if(!route) return;
  deletingRouteId = id;

  // Remove any existing inline confirm
  var old = document.getElementById('deleteConfirmRow');
  if(old) old.remove();

  // Find the row
  var rows = document.querySelectorAll('#routeTableBody tr');
  var targetRow = null;
  for(var r = 0; r < rows.length; r++) {
    var cell = rows[r].querySelector('td:nth-child(2)');
    if(cell && cell.textContent.trim() === id) { targetRow = rows[r]; break; }
  }
  if(!targetRow) return;

  var confirmHtml = '<tr id="deleteConfirmRow">' +
    '<td colspan="8" style="padding:12px 20px;background:#FEF2F2;border-bottom:2px solid #DC2626">' +
    '<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">' +
    '<span style="font-size:18px"><i data-lucide="trash-2" style="width:18px;height:18px;color:#DC2626"></i></span>' +
    '<span style="font-size:13px;color:#DC2626;font-weight:600">Delete route ' + id + ' (' + route.from + ' → ' + route.to + ')? This cannot be undone.</span>' +
    '<div style="display:flex;gap:8px;margin-left:auto">' +
    '<button onclick="document.getElementById(\'deleteConfirmRow\').remove()" class="btn btn-secondary btn-sm">Cancel</button>' +
    '<button onclick="confirmDelete()" class="btn btn-danger btn-sm"><i data-lucide="trash-2" style="width:14px;height:14px;vertical-align:middle"></i> Yes, Delete</button>' +
    '</div></div></td></tr>';

  targetRow.insertAdjacentHTML('afterend', confirmHtml);
}

function confirmDelete() {
  if(!deletingRouteId) return;
  routes = routes.filter(function(r){ return r.id !== deletingRouteId; });
  renderRouteTable(routes);
  showToast('error','Route Deleted!', deletingRouteId + ' has been deleted');
  var row = document.getElementById('deleteConfirmRow');
  if(row) row.remove();
  deletingRouteId = null;
}

function closeDeleteModal() { /* no-op */ }

function showError(msg) {
  var err = document.getElementById('routeFormError');
  if(err){ 
    err.innerHTML = '<i data-lucide="alert-triangle" style="width:14px;height:14px;vertical-align:middle"></i> ' + msg; 
    err.style.display='block'; 
  }
}

function hideError() {
  var err = document.getElementById('routeFormError');
  if(err) err.style.display='none';
}

function showToast(type, title, msg) {
  var c = document.getElementById('toastContainer');
  if(!c) return;
  var icons = {
    success:'<i data-lucide="check" style="width:20px;height:20px"></i>',
    error:'<i data-lucide="x" style="width:20px;height:20px"></i>',
    warning:'<i data-lucide="alert-triangle" style="width:20px;height:20px"></i>'
  };
  var t = document.createElement('div');
  t.className = 'toast toast-' + type;
  t.innerHTML = '<span style="font-size:20px">'+(icons[type]||icons.success)+'</span>'+
    '<div><div class="toast-title">'+title+'</div><div class="toast-msg">'+msg+'</div></div>'+
    '<button onclick="this.parentElement.remove()" class="toast-close">×</button>';
  c.appendChild(t);
  
  // Initialize Lucide icons for the toast
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
  
  setTimeout(function(){ t.remove(); }, 3000);
}
