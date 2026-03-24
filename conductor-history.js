var allScans = [
  {
    id: "SCN-001",
    name: "Rahul Sharma",
    passId: "BP-2025-001",
    route: "Surat → Songadh",
    date: "2026-03-09",
    dateDisplay: "9 Mar 2026",
    time: "09:45 AM",
    result: "valid",
    reason: ""
  },
  {
    id: "SCN-002",
    name: "Priya Patel",
    passId: "BP-2025-002",
    route: "Surat → Navsari",
    date: "2026-03-09",
    dateDisplay: "9 Mar 2026",
    time: "09:30 AM",
    result: "valid",
    reason: ""
  },
  {
    id: "SCN-003",
    name: "Unknown",
    passId: "BP-2025-009",
    route: "-",
    date: "2026-03-09",
    dateDisplay: "9 Mar 2026",
    time: "09:10 AM",
    result: "invalid",
    reason: "Pass not found"
  },
  {
    id: "SCN-004",
    name: "Amit Shah",
    passId: "BP-2025-003",
    route: "Surat → Bharuch",
    date: "2026-03-09",
    dateDisplay: "9 Mar 2026",
    time: "08:55 AM",
    result: "invalid",
    reason: "Pass expired"
  },
  {
    id: "SCN-005",
    name: "Kiran Modi",
    passId: "BP-2025-006",
    route: "Surat → Bharuch",
    date: "2026-03-09",
    dateDisplay: "9 Mar 2026",
    time: "08:30 AM",
    result: "valid",
    reason: ""
  },
  {
    id: "SCN-006",
    name: "Sneha Desai",
    passId: "BP-2025-007",
    route: "Surat → Songadh",
    date: "2026-03-08",
    dateDisplay: "8 Mar 2026",
    time: "10:15 AM",
    result: "valid",
    reason: ""
  },
  {
    id: "SCN-007",
    name: "Vikram Rana",
    passId: "BP-2025-008",
    route: "Surat → Navsari",
    date: "2026-03-08",
    dateDisplay: "8 Mar 2026",
    time: "09:50 AM",
    result: "valid",
    reason: ""
  },
  {
    id: "SCN-008",
    name: "Neha Joshi",
    passId: "BP-2025-004",
    route: "Surat → Navsari",
    date: "2026-03-08",
    dateDisplay: "8 Mar 2026",
    time: "09:20 AM",
    result: "invalid",
    reason: "Pass revoked"
  },
  {
    id: "SCN-009",
    name: "Rahul Sharma",
    passId: "BP-2025-001",
    route: "Surat → Songadh",
    date: "2026-03-08",
    dateDisplay: "8 Mar 2026",
    time: "08:45 AM",
    result: "valid",
    reason: ""
  },
  {
    id: "SCN-010",
    name: "Priya Patel",
    passId: "BP-2025-002",
    route: "Surat → Navsari",
    date: "2026-03-07",
    dateDisplay: "7 Mar 2026",
    time: "11:00 AM",
    result: "valid",
    reason: ""
  },
  {
    id: "SCN-011",
    name: "Kiran Modi",
    passId: "BP-2025-006",
    route: "Surat → Bharuch",
    date: "2026-03-07",
    dateDisplay: "7 Mar 2026",
    time: "10:30 AM",
    result: "valid",
    reason: ""
  },
  {
    id: "SCN-012",
    name: "Unknown",
    passId: "BP-2025-099",
    route: "-",
    date: "2026-03-07",
    dateDisplay: "7 Mar 2026",
    time: "10:00 AM",
    result: "invalid",
    reason: "Pass not found"
  }
];

var currentFilter = "all";
var currentDate = "";
var currentSearch = "";

window.onload = function() {
  updateStats();
  renderHistory();
};

function updateStats() {
  var today = "2026-03-09";
  var valid = 0;
  var invalid = 0;
  var todayCount = 0;

  for(var i = 0; i < allScans.length; i++) {
    if(allScans[i].result === "valid") valid++;
    else invalid++;
    if(allScans[i].date === today) todayCount++;
  }

  setText("hTotalScans", allScans.length);
  setText("hValidScans", valid);
  setText("hInvalidScans", invalid);
  setText("hTodayScans", todayCount);
}

function setFilter(filter, el) {
  currentFilter = filter;
  var tabs = document.querySelectorAll(".filter-tab");
  for(var i = 0; i < tabs.length; i++) tabs[i].classList.remove("active");
  if(el) el.classList.add("active");
  renderHistory();
}

function filterHistory() {
  currentSearch = document.getElementById("historySearch").value.toLowerCase().trim();
  currentDate = document.getElementById("dateFilter").value;
  renderHistory();
}

function clearDate() {
  document.getElementById("dateFilter").value = "";
  currentDate = "";
  renderHistory();
}

function getFiltered() {
  var filtered = [];
  var today = "2026-03-09";

  for(var i = 0; i < allScans.length; i++) {
    var s = allScans[i];

    if(currentFilter === "valid" && s.result !== "valid") continue;
    if(currentFilter === "invalid" && s.result !== "invalid") continue;
    if(currentFilter === "today" && s.date !== today) continue;
    if(currentDate && s.date !== currentDate) continue;

    if(currentSearch) {
      var match = s.name.toLowerCase().indexOf(currentSearch) !== -1 ||
                  s.passId.toLowerCase().indexOf(currentSearch) !== -1;
      if(!match) continue;
    }

    filtered.push(s);
  }
  return filtered;
}

function groupByDate(scans) {
  var groups = {};
  var order = [];

  for(var i = 0; i < scans.length; i++) {
    var s = scans[i];
    if(!groups[s.date]) {
      groups[s.date] = {
        date: s.date,
        display: s.dateDisplay,
        scans: []
      };
      order.push(s.date);
    }
    groups[s.date].scans.push(s);
  }

  var result = [];
  for(var i = 0; i < order.length; i++) {
    result.push(groups[order[i]]);
  }
  return result;
}

function renderHistory() {
  var list = document.getElementById("historyList");
  if(!list) return;

  var filtered = getFiltered();
  if(filtered.length === 0) {
    list.innerHTML =
      '<div class="c-empty">' +
      '<div class="c-empty-icon"><i data-lucide="inbox"></i></div>' +
      '<p>No scan records found</p>' +
      '</div>';
    if(typeof lucide !== 'undefined') lucide.createIcons();
    return;
  }

  var groups = groupByDate(filtered);
  var html = "";

  for(var i = 0; i < groups.length; i++) {
    var g = groups[i];
    var valid = 0;
    var invalid = 0;

    for(var j = 0; j < g.scans.length; j++) {
      if(g.scans[j].result === "valid") valid++;
      else invalid++;
    }

    var parts = g.display.split(" ");
    var day = parts[0];
    var mon = parts[1];

    html += '<div class="history-item" onclick="openModal(\'' + g.date + '\')">';
    html += '<div class="history-item-top">';
    html += '<div class="history-item-left">';
    html += '<div class="history-date-badge">';
    html += '<div class="history-date-day">' + day + '</div>';
    html += '<div class="history-date-mon">' + mon + '</div>';
    html += '</div>';
    html += '<div>';
    html += '<div style="font-size:14px;font-weight:700;color:#111827;margin-bottom:6px">' + g.display + '</div>';
    html += '<div class="history-stats-row">';
    html += '<span class="history-stat-chip chip-total">' + g.scans.length + ' Scans</span>';
    html += '<span class="history-stat-chip chip-valid"><i data-lucide="check-circle" style="width:12px;height:12px;vertical-align:middle;margin-right:2px"></i>' + valid + '</span>';
    if(invalid > 0) html += '<span class="history-stat-chip chip-invalid"><i data-lucide="x-circle" style="width:12px;height:12px;vertical-align:middle;margin-right:2px"></i>' + invalid + '</span>';
    html += '</div></div></div>';
    html += '<span style="font-size:20px;color:#9CA3AF">›</span>';
    html += '</div></div>';
  }

  list.innerHTML = html;
  if(typeof lucide !== 'undefined') lucide.createIcons();
}

function openModal(date) {
  var filtered = [];
  for(var i = 0; i < allScans.length; i++) {
    if(allScans[i].date === date) filtered.push(allScans[i]);
  }

  if(filtered.length === 0) return;

  setText("modalDate", filtered[0].dateDisplay);
  setText("modalSub", filtered.length + " scans on this day");

  var html = "";
  for(var i = 0; i < filtered.length; i++) {
    var s = filtered[i];
    var isValid = s.result === "valid";

    html += '<div class="scan-log-item">';
    html += '<div style="display:flex;align-items:center;gap:10px">';
    html += '<div class="c-scan-avatar" style="width:36px;height:36px;font-size:13px">' + s.name.charAt(0) + '</div>';
    html += '<div>';
    html += '<div style="font-size:13px;font-weight:700;color:#111827">' + s.name + '</div>';
    html += '<div style="font-size:11px;color:#6B7280;font-family:monospace">' + s.passId + '</div>';
    if(s.reason) html += '<div style="font-size:11px;color:#DC2626">' + s.reason + '</div>';
    html += '</div></div>';
    html += '<div style="text-align:right">';
    html += '<div style="font-size:11px;color:#6B7280">' + s.time + '</div>';
    html += isValid
      ? '<span class="c-result-valid"><i data-lucide="check-circle" style="width:12px;height:12px;vertical-align:middle;margin-right:3px"></i>Valid</span>'
      : '<span class="c-result-invalid"><i data-lucide="x-circle" style="width:12px;height:12px;vertical-align:middle;margin-right:3px"></i>Invalid</span>';
    html += '</div>';
    html += '</div>';
  }

  document.getElementById("modalScanList").innerHTML = html;
  if(typeof lucide !== 'undefined') lucide.createIcons();
  document.getElementById("detailModal").classList.add("open");
}

function closeModal(e) {
  if(e.target.id === "detailModal") closeDetailModal();
}

function closeDetailModal() {
  document.getElementById("detailModal").classList.remove("open");
}

function exportCSV() {
  var filtered = getFiltered();
  if(filtered.length === 0) {
    showToast("warning", "No data to export!");
    return;
  }

  var csv = "Scan ID,Name,Pass ID,Route,Date,Time,Result,Reason\n";
  for(var i = 0; i < filtered.length; i++) {
    var s = filtered[i];
    csv += s.id + "," + s.name + "," + s.passId + "," + s.route + "," + s.dateDisplay + "," + s.time + "," + s.result + "," + (s.reason || "-") + "\n";
  }

  var blob = new Blob([csv], {type: "text/csv"});
  var url = URL.createObjectURL(blob);
  var a = document.createElement("a");
  a.href = url;
  a.download = "scan-history.csv";
  a.click();
  URL.revokeObjectURL(url);
  showToast("success", "CSV exported successfully!");
}

function setText(id, val) {
  var el = document.getElementById(id);
  if(el) el.textContent = val;
}

function showToast(type, msg) {
  var c = document.getElementById("toastContainer");
  if(!c) return;
  var icons = {success: "check-circle", error: "x-circle", warning: "alert-triangle"};
  var t = document.createElement("div");
  t.className = "c-toast " + type;
  t.innerHTML =
    '<i data-lucide="' + (icons[type] || "check-circle") + '" style="width:18px;height:18px;flex-shrink:0"></i>' +
    '<div class="c-toast-msg">' + msg + "</div>";
  c.appendChild(t);
  if(typeof lucide !== 'undefined') lucide.createIcons();
  setTimeout(function() { t.remove(); }, 3000);
}
