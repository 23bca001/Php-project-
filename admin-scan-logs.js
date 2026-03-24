var today = '8 Mar 2026';
var filteredLogs = [];

var logs = [
  {id:"SCN-001",conductor:"Ramesh Patel",passId:"BP-2025-001",passenger:"Rahul Sharma",route:"Surat → Songadh",date:"8 Mar 2026",time:"07:45 AM",result:"valid",reason:""},
  {id:"SCN-002",conductor:"Suresh Kumar",passId:"BP-2025-002",passenger:"Priya Patel",route:"Surat → Navsari",date:"8 Mar 2026",time:"08:10 AM",result:"valid",reason:""},
  {id:"SCN-003",conductor:"Mahesh Shah",passId:"BP-2025-009",passenger:"Unknown",route:"Surat → Bharuch",date:"8 Mar 2026",time:"08:30 AM",result:"invalid",reason:"Pass not found"},
  {id:"SCN-004",conductor:"Ramesh Patel",passId:"BP-2025-003",passenger:"Amit Shah",route:"Surat → Songadh",date:"8 Mar 2026",time:"09:00 AM",result:"invalid",reason:"Pass expired"},
  {id:"SCN-005",conductor:"Dinesh Desai",passId:"BP-2025-006",passenger:"Kiran Modi",route:"Surat → Bardoli",date:"8 Mar 2026",time:"09:15 AM",result:"valid",reason:""},
  {id:"SCN-006",conductor:"Suresh Kumar",passId:"BP-2025-001",passenger:"Rahul Sharma",route:"Surat → Navsari",date:"7 Mar 2026",time:"07:55 AM",result:"valid",reason:""},
  {id:"SCN-007",conductor:"Ramesh Patel",passId:"BP-2025-004",passenger:"Neha Joshi",route:"Surat → Songadh",date:"7 Mar 2026",time:"08:20 AM",result:"invalid",reason:"Pass revoked"},
  {id:"SCN-008",conductor:"Mahesh Shah",passId:"BP-2025-006",passenger:"Kiran Modi",route:"Surat → Bharuch",date:"7 Mar 2026",time:"08:45 AM",result:"valid",reason:""},
  {id:"SCN-009",conductor:"Dinesh Desai",passId:"BP-2025-002",passenger:"Priya Patel",route:"Surat → Bardoli",date:"6 Mar 2026",time:"07:30 AM",result:"valid",reason:""},
  {id:"SCN-010",conductor:"Ramesh Patel",passId:"BP-2025-005",passenger:"Raj Mehta",route:"Surat → Songadh",date:"6 Mar 2026",time:"08:00 AM",result:"invalid",reason:"Pass pending"},
  {id:"SCN-011",conductor:"Suresh Kumar",passId:"BP-2025-001",passenger:"Rahul Sharma",route:"Surat → Navsari",date:"5 Mar 2026",time:"07:50 AM",result:"valid",reason:""},
  {id:"SCN-012",conductor:"Mahesh Shah",passId:"BP-2025-006",passenger:"Kiran Modi",route:"Surat → Bharuch",date:"5 Mar 2026",time:"08:35 AM",result:"valid",reason:""}
];

window.onload = function() {
  filteredLogs = logs;
  renderLogTable(logs, 0);
};

function renderLogTable(data, offset) {
  var tbody = document.getElementById('logTableBody');
  var count = document.getElementById('logCount');
  if(count) count.textContent = data.length + ' logs';
  if(!tbody) return;
  if(data.length === 0) {
    tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;padding:40px;color:#888"><i data-lucide="inbox"></i> No logs found</td></tr>';
    return;
  }
  var html = '';
  for(var i = 0; i < data.length; i++) {
    var l = data[i];
    var num = (offset || 0) + i + 1;
    var result = l.result === 'valid'
      ? '<div class="scan-result-valid"><i data-lucide="check-circle-2"></i> Valid</div>'
      : '<div class="scan-result-invalid"><i data-lucide="x-circle"></i> Invalid' + (l.reason ? '<div class="scan-reason">' + l.reason + '</div>' : '') + '</div>';
    
    html += '<tr>';
    html += '<td style="color:#888;font-size:12px">' + num + '</td>';
    html += '<td><span class="scan-id-badge" style="white-space:nowrap">' + l.id + '</span></td>';
    html += '<td>';
    html += '<div class="conductor-avatar-cell">';
    html += '<div class="conductor-avatar" style="width:32px;height:32px;font-size:13px">' + l.conductor.charAt(0) + '</div>';
    html += '<span style="font-size:13px;font-weight:600">' + l.conductor + '</span>';
    html += '</div></td>';
    html += '<td><span style="font-family:monospace;font-size:13px;font-weight:700;color:#2563EB">' + l.passId + '</span></td>';
    html += '<td style="font-size:13px">' + l.passenger + '</td>';
    html += '<td style="font-size:13px">' + l.route + '</td>';
    html += '<td>';
    html += '<div class="scan-time-cell">';
    html += '<span class="scan-time-date">' + l.date + '</span>';
    html += '<span class="scan-time-hour">' + l.time + '</span>';
    html += '</div></td>';
    html += '<td>' + result + '</td>';
    html += '</tr>';
  }
  tbody.innerHTML = html;
  if(typeof lucide !== 'undefined') lucide.createIcons();
}
function filterLogs(type, event) {
  var tabs = document.querySelectorAll('.admin-filter-tab');
  for(var i = 0; i < tabs.length; i++) tabs[i].classList.remove('active');
  if(event && event.currentTarget) event.currentTarget.classList.add('active');
  document.getElementById('dateFilter').value = '';
  if(type === 'all') {
    filteredLogs = logs;
  } else if(type === 'today') {
    filteredLogs = logs.filter(function(l) {
      return l.date === today;
    });
  } else {
    filteredLogs = logs.filter(function(l) {
      return l.result === type;
    });
  }
  renderLogTable(filteredLogs, 0);
}

function searchLogs() {
  var q = document.getElementById('logSearch').value.toLowerCase();
  document.getElementById('dateFilter').value = '';
  filteredLogs = logs.filter(function(l) {
    return l.passId.toLowerCase().indexOf(q) !== -1 ||
           l.conductor.toLowerCase().indexOf(q) !== -1 ||
           l.passenger.toLowerCase().indexOf(q) !== -1 ||
           l.route.toLowerCase().indexOf(q) !== -1;
  });
  renderLogTable(filteredLogs, 0);
}

function filterByDate() {
  var val = document.getElementById('dateFilter').value;
  if(!val) {
    filteredLogs = logs;
    renderLogTable(filteredLogs, 0);
    return;
  }
  var selected = new Date(val);
  filteredLogs = logs.filter(function(l) {
    var parts = l.date.split(' ');
    var m = {'Jan':0,'Feb':1,'Mar':2,'Apr':3,'May':4,'Jun':5,'Jul':6,'Aug':7,'Sep':8,'Oct':9,'Nov':10,'Dec':11};
    var logDate = new Date(parseInt(parts[2]), m[parts[1]], parseInt(parts[0]));
    return logDate.toDateString() === selected.toDateString();
  });
  renderLogTable(filteredLogs, 0);
}

function resetLogFilters() {
  document.getElementById('logSearch').value = '';
  document.getElementById('dateFilter').value = '';
  filteredLogs = logs;
  renderLogTable(filteredLogs, 0);
  var tabs = document.querySelectorAll('.admin-filter-tab');
  for(var i = 0; i < tabs.length; i++) {
    if(i===0) tabs[i].classList.add('active');
    else tabs[i].classList.remove('active');
  }
}

function exportLogs() {
  var csv = '#,Scan ID,Conductor,Pass ID,Passenger,Route,Date,Time,Result,Reason\n';
  for(var i = 0; i < logs.length; i++) {
    var l = logs[i];
    csv += (i+1)+','+l.id+','+l.conductor+','+l.passId+','+l.passenger+','+l.route+','+l.date+','+l.time+','+l.result+','+l.reason+'\n';
  }
  var blob = new Blob([csv], {type:'text/csv'});
  var a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'scan-logs.csv';
  a.click();
}
