var conductor = {
  id: "CON-001",
  name: "Ramesh Patel",
  mobile: "9876543210",
  email: "ramesh@buspasspro.com",
  username: "ramesh_patel",
  password: "ramesh123",
  route: "Surat → Songadh",
  shift: "morning",
  status: "active"
};

window.onload = function() {
  loadProfile();
};

function loadProfile() {
  var initial = conductor.name.charAt(0).toUpperCase();
  setText('profileAvatar', initial);
  setText('profileName', conductor.name);
  setText('profileIdText', conductor.id);
  setText('infoName', conductor.name);
  setText('infoMobile', conductor.mobile);
  setText('infoEmail', conductor.email);
  setText('infoRoute', conductor.route);

  var shiftEl = document.getElementById('profileShift');
  var infoShiftEl = document.getElementById('infoShift');

  if(conductor.shift === 'morning') {
    if(shiftEl) {
      shiftEl.innerHTML = '<i data-lucide="sunrise" style="width:13px;height:13px;vertical-align:middle;margin-right:3px"></i>Morning Shift';
      if(typeof lucide !== 'undefined') lucide.createIcons();
    }
    if(infoShiftEl) infoShiftEl.textContent = 'Morning (6AM–2PM)';
  } else if(conductor.shift === 'evening') {
    if(shiftEl) {
      shiftEl.innerHTML = '<i data-lucide="sunset" style="width:13px;height:13px;vertical-align:middle;margin-right:3px"></i>Evening Shift';
      if(typeof lucide !== 'undefined') lucide.createIcons();
    }
    if(infoShiftEl) infoShiftEl.textContent = 'Evening (2PM–10PM)';
  } else {
    if(shiftEl) {
      shiftEl.innerHTML = '<i data-lucide="sun" style="width:13px;height:13px;vertical-align:middle;margin-right:3px"></i>Full Day';
      if(typeof lucide !== 'undefined') lucide.createIcons();
    }
    if(infoShiftEl) infoShiftEl.textContent = 'Full Day (6AM–10PM)';
  }

  var statusEl = document.getElementById('profileStatus');
  if(statusEl) {
    if(conductor.status === 'active') {
      statusEl.innerHTML = '<i data-lucide="check-circle" style="width:13px;height:13px;vertical-align:middle;margin-right:3px"></i>Active';
      statusEl.style.background = 'rgba(22,163,74,.2)';
    } else {
      statusEl.innerHTML = '<i data-lucide="ban" style="width:13px;height:13px;vertical-align:middle;margin-right:3px"></i>Blocked';
      statusEl.style.background = 'rgba(220,38,38,.2)';
    }
    if(typeof lucide !== 'undefined') lucide.createIcons();
  }
}

function openPassModal() {
  document.getElementById('passModal').classList.add('open');
  clearPassFields();
}

function closePassModal(e) {
  if(e.target.id === 'passModal') closePassModalDirect();
}

function closePassModalDirect() {
  document.getElementById('passModal').classList.remove('open');
  clearPassFields();
}

function clearPassFields() {
  var ids = ['currentPass', 'newPass', 'confirmPass'];
  for(var i = 0; i < ids.length; i++) {
    var el = document.getElementById(ids[i]);
    if(el) {
      el.value = '';
      el.type = 'password';
    }
  }
  var eyes = document.querySelectorAll('.pass-eye');
  for(var i = 0; i < eyes.length; i++) {
    eyes[i].innerHTML = '<i data-lucide="eye" style="width:16px;height:16px"></i>';
  }
  if(typeof lucide !== 'undefined') lucide.createIcons();
  hidePassError();
}

function changePassword() {
  var current = document.getElementById('currentPass').value.trim();
  var newP = document.getElementById('newPass').value.trim();
  var confirm = document.getElementById('confirmPass').value.trim();

  hidePassError();

  if(!current) {
    showPassError('Please enter current password!');
    return;
  }

  if(current !== conductor.password) {
    showPassError('Current password is incorrect!');
    return;
  }

  if(!newP) {
    showPassError('Please enter new password!');
    return;
  }

  if(newP.length < 6) {
    showPassError('New password must be at least 6 characters!');
    return;
  }

  if(/^\d+$/.test(newP)) {
    showPassError('Password cannot be numbers only!');
    return;
  }

  if(newP === conductor.id || newP === conductor.username) {
    showPassError('Password cannot be your ID or username!');
    return;
  }

  if(newP === current) {
    showPassError('New password must be different from current!');
    return;
  }

  if(!confirm) {
    showPassError('Please confirm new password!');
    return;
  }

  if(newP !== confirm) {
    showPassError('Passwords do not match!');
    return;
  }

  conductor.password = newP;
  closePassModalDirect();
  showToast('success', 'Password updated successfully!');
}

function showPassError(msg) {
  var el = document.getElementById('passError');
  if(el) {
    el.innerHTML = '<i data-lucide="alert-triangle" style="width:13px;height:13px;vertical-align:middle;margin-right:4px"></i>' + msg;
    el.style.display = 'block';
    if(typeof lucide !== 'undefined') lucide.createIcons();
  }
}

function hidePassError() {
  var el = document.getElementById('passError');
  if(el) el.style.display = 'none';
}

function toggleEye(inputId, btn) {
  var inp = document.getElementById(inputId);
  if(!inp) return;
  if(inp.type === 'password') {
    inp.type = 'text';
    btn.innerHTML = '<i data-lucide="eye-off" style="width:16px;height:16px"></i>';
  } else {
    inp.type = 'password';
    btn.innerHTML = '<i data-lucide="eye" style="width:16px;height:16px"></i>';
  }
  if(typeof lucide !== 'undefined') lucide.createIcons();
}

function confirmLogout() {
  var confirmed = confirm('Are you sure you want to logout?');
  if(confirmed) {
    showToast('success', 'Logged out!');
    setTimeout(function() {
      window.location.href = '../index.html';
    }, 1500);
  }
}

function setText(id, val) {
  var el = document.getElementById(id);
  if(el) el.textContent = val;
}

function showToast(type, msg) {
  var c = document.getElementById('toastContainer');
  if(!c) return;
  var icons = {success: 'check-circle', error: 'x-circle', warning: 'alert-triangle'};
  var t = document.createElement('div');
  t.className = 'c-toast ' + type;
  t.innerHTML =
    '<i data-lucide="' + (icons[type] || 'check-circle') + '" style="width:18px;height:18px;flex-shrink:0"></i>' +
    '<div class="c-toast-msg">' + msg + '</div>';
  c.appendChild(t);
  if(typeof lucide !== 'undefined') lucide.createIcons();
  setTimeout(function() { t.remove(); }, 3000);
}
