// ── PASS DATA ─────────────────────────────────────────
const passData = {
  passId: "BP-2025-00842",
  name: "Rahul Sharma",
  route: "Surat → Songadh",
  from: "Surat",
  to: "Songadh",
  busType: "Express",
  duration: "3 Months",
  type: "Student",
  college: "SVNIT Surat",
  validFrom: "1 Mar 2026",
  validTo: "31 May 2026",
  issueDate: "10 Jan 2026",
  status: "active"
};

// ── INIT ───────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', function() {
  loadPassData();
  generateQRManual();
  startValidityCountdown();
});

// ── LOAD PASS DATA ─────────────────────────────────────
function loadPassData() {
  setEl('passName', passData.name);
  setEl('passType', passData.type + ' Pass');
  setEl('passCollege', passData.college);
  setEl('passFrom', passData.from);
  setEl('passTo', passData.to);
  setEl('passBusType', passData.busType.toUpperCase());
  setEl('passCategory', passData.type);
  setEl('passDuration', passData.duration);
  setEl('passIssueDate', passData.issueDate);
  setEl('passValidity', passData.validFrom + ' – ' + passData.validTo);
  setEl('passIdText', passData.passId);
}

function setEl(id, val) {
  const el = document.getElementById(id);
  if(el) el.textContent = val;
}

// ── MANUAL QR CODE (No Library Needed) ────────────────
function generateQRManual() {
  const qrDiv = document.getElementById('passQRCode');
  if(!qrDiv) return;

  // QR data string
  const data = passData.passId + '|' + passData.name + '|' +
    passData.route + '|' + passData.validTo + '|active';

  // Generate QR using canvas manually
  const size = 180;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  canvas.style.borderRadius = '8px';
  canvas.style.display = 'block';

  const ctx = canvas.getContext('2d');

  // Background
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, size, size);

  // Generate pseudo-QR pattern based on data
  const cellSize = 6;
  const cols = Math.floor(size / cellSize);
  const rows = Math.floor(size / cellSize);

  ctx.fillStyle = '#1E3A5F';

  // Seed from data string for consistent pattern
  let seed = 0;
  for(let i = 0; i < data.length; i++) {
    seed = ((seed << 5) - seed) + data.charCodeAt(i);
    seed = seed & seed;
  }

  function seededRandom(s) {
    let x = Math.sin(s) * 10000;
    return x - Math.floor(x);
  }

  // Draw QR-like pattern
  for(let r = 0; r < rows; r++) {
    for(let c = 0; c < cols; c++) {
      const val = seededRandom(seed + r * cols + c);
      if(val > 0.45) {
        ctx.fillRect(c * cellSize, r * cellSize, cellSize - 1, cellSize - 1);
      }
    }
  }

  // Draw 3 corner finder patterns (QR standard look)
  drawFinder(ctx, 1, 1, cellSize);
  drawFinder(ctx, cols - 8, 1, cellSize);
  drawFinder(ctx, 1, rows - 8, cellSize);

  // Center logo
  const logoSize = 32;
  const logoX = (size - logoSize) / 2;
  const logoY = (size - logoSize) / 2;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(logoX - 2, logoY - 2, logoSize + 4, logoSize + 4);
  ctx.fillStyle = '#1E3A5F';
  ctx.font = '20px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('B', size / 2, size / 2 + 8);

  qrDiv.innerHTML = '';
  qrDiv.appendChild(canvas);
}

function drawFinder(ctx, x, y, cell) {
  // Outer black square
  ctx.fillStyle = '#1E3A5F';
  ctx.fillRect(x * cell, y * cell, 7 * cell, 7 * cell);
  // Inner white square
  ctx.fillStyle = '#ffffff';
  ctx.fillRect((x + 1) * cell, (y + 1) * cell, 5 * cell, 5 * cell);
  // Center black square
  ctx.fillStyle = '#1E3A5F';
  ctx.fillRect((x + 2) * cell, (y + 2) * cell, 3 * cell, 3 * cell);
}

// ── VALIDITY COUNTDOWN ─────────────────────────────────
function startValidityCountdown() {
  const today = new Date();
  const endDate = new Date('2026-05-31');
  const startDate = new Date('2026-03-01');

  // Calculate ONCE
  const diffTime = endDate - today;
  const days = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  // Apply to ALL elements
  const daysText = days > 0 ? days + ' days remaining' : 'EXPIRED';
  const colorClass = days > 30 ? 'days-safe' : days > 7 ? 'days-warning' : 'days-danger';

  // 1. Pass card days
  const daysEl = document.getElementById('daysRemaining');
  if (daysEl) {
    daysEl.textContent = daysText;
    daysEl.className = 'pass-days-remaining ' + colorClass;
  }

  // 2. Pass validity section days
  const validityDaysEl = document.getElementById('validityDaysText');
  if (validityDaysEl) {
    validityDaysEl.textContent = daysText;
    validityDaysEl.className = 'pass-days-remaining ' + colorClass;
  }

  // Progress bar
  const total = endDate - startDate;
  const used = today - startDate;
  const percent = Math.min(100, Math.max(0, Math.round((used / total) * 100)));

  const bar = document.getElementById('validityBar');
  if (bar) bar.style.width = percent + '%';

  const pct = document.getElementById('validityPercent');
  if (pct) pct.textContent = percent + '%';

  // Expired check
  if (days <= 0) {
    const overlay = document.getElementById('expiredOverlay');
    if (overlay) overlay.classList.add('show');
  }
}

// ── DOWNLOAD PASS ──────────────────────────────────────
function downloadPass() {
  const card = document.getElementById('passCardFull');
  if(!card) return;

  // Use html2canvas if available
  if(typeof html2canvas !== 'undefined') {
    showToast('success', 'Downloading...', 'Preparing your pass image');
    html2canvas(card, {
      scale: 2,
      backgroundColor: null,
      useCORS: true
    }).then(function(canvas) {
      const link = document.createElement('a');
      link.download = 'BusPass-' + passData.passId + '.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
      showToast('success', 'Downloaded!', 'Pass saved as PNG image');
    });
  } else {
    showToast('warning', 'Download', 'Please use Print option to save pass');
  }
}

// ── PRINT PASS ─────────────────────────────────────────
function printPass() {
  window.print();
}

// ── SHARE PASS ─────────────────────────────────────────
function sharePass() {
  if(navigator.share) {
    navigator.share({
      title: 'BusPass - ' + passData.passId,
      text: 'My Bus Pass: ' + passData.route + '\nValid: ' + passData.validFrom + ' – ' + passData.validTo,
      url: window.location.href
    });
  } else {
    navigator.clipboard.writeText(window.location.href).then(function() {
      showToast('success', 'Link Copied!', 'Pass link copied to clipboard');
    });
  }
}

// ── TOAST ──────────────────────────────────────────────
function showToast(type, title, message) {
  const container = document.getElementById('toastContainer');
  if(!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast toast-' + type;
  const icons = {
    success: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#16A34A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
    error: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#DC2626" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
    warning: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    info: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563EB" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>'
  };
  toast.innerHTML =
    '<span style="display:flex;align-items:center;flex-shrink:0;margin-top:2px">' + (icons[type] || icons.info) + '</span>' +
    '<div>' +
      '<div class="toast-title">' + title + '</div>' +
      '<div class="toast-msg">' + message + '</div>' +
    '</div>' +
    '<button onclick="this.parentElement.remove()" class="toast-close">✕</button>';

  container.appendChild(toast);
  setTimeout(function() {
    toast.style.animation = 'slideOut .3s ease forwards';
    setTimeout(function() { toast.remove(); }, 300);
  }, 3000);
}