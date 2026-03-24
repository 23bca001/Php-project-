var conductor = {id:"CON-001",name:"Ramesh Patel",shift:"morning",route:"Surat → Songadh",from:"Surat",to:"Songadh",distance:165,type:"express"};

var notifications = [
  {icon:'bell',   msg:"Shift starts in 30 minutes",       time:"5 min ago", unread:true},
  {icon:'map',    msg:"Route updated: Surat → Songadh",   time:"1 hr ago",  unread:true},
  {icon:'check-circle', msg:"Yesterday 45 valid scans",   time:"8 hr ago",  unread:false}
];

var recentScans = [
  {name:"Rahul Sharma", passId:"BP-2025-001", time:"09:45 AM", result:"valid"},
  {name:"Priya Patel",  passId:"BP-2025-002", time:"09:30 AM", result:"valid"},
  {name:"Unknown",      passId:"BP-2025-009", time:"09:10 AM", result:"invalid"},
  {name:"Amit Shah",    passId:"BP-2025-003", time:"08:55 AM", result:"invalid"},
  {name:"Kiran Modi",   passId:"BP-2025-006", time:"08:30 AM", result:"valid"}
];

var notifOpen = false;

window.onload = function() {
  loadConductorInfo();
  loadStats();
  loadRecentScans();
  updateNotifDot();
  document.addEventListener('click', function(e) {
    var btn  = document.getElementById('notifBtn');
    var drop = document.getElementById('notifDropdown');
    if(drop && btn && !btn.contains(e.target) && !drop.contains(e.target)) {
      drop.style.display = 'none';
      notifOpen = false;
    }
  });
};

function toggleNotif(e) {
  if(e) e.stopPropagation();
  var drop = document.getElementById('notifDropdown');
  if(!drop) return;
  notifOpen = !notifOpen;
  drop.style.display = notifOpen ? 'block' : 'none';
  if(notifOpen) { loadNotifications(); markAllRead(); }
}

function loadNotifications() {
  var list = document.getElementById('notifList');
  if(!list) return;
  if(notifications.length === 0) {
    list.innerHTML = '<div style="padding:24px;text-align:center;color:#9CA3AF;font-size:13px"><i data-lucide="inbox"></i> No notifications</div>';
    if(typeof lucide !== 'undefined') lucide.createIcons();
    return;
  }
  var html = '';
  for(var i = 0; i < notifications.length; i++) {
    var n = notifications[i];
    html += '<div style="padding:12px 16px;border-bottom:1px solid #F3F4F6;background:' + (n.unread ? '#F0F7FF' : 'white') + ';display:flex;gap:12px;align-items:flex-start">';
    html += '<span style="font-size:18px;margin-top:2px;color:#2563EB"><i data-lucide="' + n.icon + '"></i></span>';
    html += '<div style="flex:1">';
    html += '<p style="font-size:13px;font-weight:' + (n.unread ? '700' : '500') + ';color:#111827;margin:0 0 3px">' + n.msg + '</p>';
    html += '<p style="font-size:11px;color:#9CA3AF;margin:0">' + n.time + '</p>';
    html += '</div></div>';
  }
  list.innerHTML = html;
  if(typeof lucide !== 'undefined') lucide.createIcons();
}

function markAllRead() {
  for(var i = 0; i < notifications.length; i++) notifications[i].unread = false;
  updateNotifDot();
}

function clearNotifs() {
  notifications = [];
  loadNotifications();
  updateNotifDot();
}

function updateNotifDot() {
  var dot = document.getElementById('notifDot');
  if(!dot) return;
  var hasUnread = notifications.some(function(n){ return n.unread; });
  dot.style.display = hasUnread ? 'block' : 'none';
}

function loadConductorInfo() {
  setText('conductorName', conductor.name);
  setText('conductorId',   conductor.id);
  setText('routeFrom',     conductor.from);
  setText('routeTo',       conductor.to);
  var shift = document.getElementById('shiftBadge');
  if(shift) {
    if(conductor.shift === 'morning')
      shift.innerHTML = '<i data-lucide="sunrise"></i> Morning Shift';
    else if(conductor.shift === 'evening')
      shift.innerHTML = '<i data-lucide="sunset"></i> Evening Shift';
    else
      shift.innerHTML = '<i data-lucide="sun"></i> Full Day';
    if(typeof lucide !== 'undefined') lucide.createIcons();
  }
}

function loadStats() {
  var valid   = recentScans.filter(function(s){ return s.result === 'valid'; }).length;
  var invalid = recentScans.length - valid;
  setText('totalScans',   recentScans.length);
  setText('validScans',   valid);
  setText('invalidScans', invalid);
  setText('totalAllTime', 48);
}

function loadRecentScans() {
  var list = document.getElementById('recentScanList');
  if(!list) return;
  if(recentScans.length === 0) {
    list.innerHTML = '<div class="c-empty"><div class="c-empty-icon"><i data-lucide="inbox"></i></div><p>No scans today</p></div>';
    if(typeof lucide !== 'undefined') lucide.createIcons();
    return;
  }
  var html = '';
  for(var i = 0; i < recentScans.length; i++) {
    var s = recentScans[i];
    var initial = s.name.charAt(0).toUpperCase();
    var resultBadge = s.result === 'valid'
      ? '<span class="c-result-valid"><i data-lucide="check-circle"></i> Valid</span>'
      : '<span class="c-result-invalid"><i data-lucide="x-circle"></i> Invalid</span>';
    html += '<div class="c-scan-item">';
    html += '<div class="c-scan-item-left">';
    html += '<div class="c-scan-avatar">' + initial + '</div>';
    html += '<div>';
    html += '<div class="c-scan-name">' + s.name + '</div>';
    html += '<div class="c-scan-pass">' + s.passId + '</div>';
    html += resultBadge;
    html += '</div></div>';
    html += '<div class="c-scan-time">' + s.time + '</div>';
    html += '</div>';
  }
  list.innerHTML = html;
  if(typeof lucide !== 'undefined') lucide.createIcons();
}

function setText(id, val) {
  var el = document.getElementById(id);
  if(el) el.textContent = val;
}
