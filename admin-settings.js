var adminPassword = 'admin123';

window.onload = function() {
  updateDiscountPreview();
};

function showSection(id, el) {
  var cards = document.querySelectorAll('.settings-card');
  for(var i = 0; i < cards.length; i++) cards[i].classList.remove('active');
  var items = document.querySelectorAll('.settings-menu-item');
  for(var i = 0; i < items.length; i++) items[i].classList.remove('active');
  var card = document.getElementById('section-' + id);
  if(card) card.classList.add('active');
  if(el) el.classList.add('active');
  var sysinfo = document.getElementById('section-sysinfo');
  if(sysinfo) sysinfo.style.display = 'block';
}

function updateDiscountPreview() {
  var discount = parseInt(document.getElementById('studentDiscount').value) || 0;
  var base = 380;
  var student = Math.round(base * (1 - discount/100));
  var save = base - student;
  var amt = document.getElementById('discountPreviewAmt');
  var sav = document.getElementById('discountSaveAmt');
  if(amt) amt.textContent = '₹' + student;
  if(sav) sav.textContent = '₹' + save;
}

function saveGeneral() {
  var name = document.getElementById('appName').value.trim();
  var email = document.getElementById('contactEmail').value.trim();
  var phone = document.getElementById('contactPhone').value.trim();
  if(!name || !email) {
    showToast('warning','Missing Fields!','App name and email required!');
    return;
  }
  showToast('success','General Settings Saved!','Changes applied successfully');
}

function saveFare() {
  var discount = document.getElementById('studentDiscount').value;
  var minFare = document.getElementById('minFare').value;
  if(discount < 0 || discount > 100) {
    showToast('warning','Invalid Discount!','Discount must be 0-100%');
    return;
  }
  showToast('success','Fare Settings Saved!','Student discount set to ' + discount + '%');
}

function saveNotifications() {
  showToast('success','Notifications Saved!','Notification preferences updated');
}

function saveProfile() {
  var name = document.getElementById('adminName').value.trim();
  var email = document.getElementById('adminEmail').value.trim();
  var mobile = document.getElementById('adminMobile').value.trim();
  
  clearErrors();
  var hasError = false;
  
  if(!name) {
    setError('adminName', 'Name is required!');
    hasError = true;
  } else if(!/^[a-zA-Z\s]+$/.test(name)) {
    setError('adminName', 'Name must contain letters only!');
    hasError = true;
  }
  if(!email) {
    setError('adminEmail', 'Email is required!');
    hasError = true;
  } else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    setError('adminEmail', 'Invalid email format!');
    hasError = true;
  }
  if(mobile && !/^[0-9]{10}$/.test(mobile)) {
    setError('adminMobile', 'Must be 10 digits only!');
    hasError = true;
  }
  
  if(hasError) return;
  
  showToast('success','Profile Updated!','Your profile has been saved');
}

function changePassword() {
  var current = document.getElementById('currentPass').value;
  var newP = document.getElementById('newPass').value;
  var confirm = document.getElementById('confirmPass').value;
  var err = document.getElementById('securityError');
  if(!current || !newP || !confirm) {
    showSecError('Please fill all fields!');
    return;
  }
  if(current !== adminPassword) {
    showSecError('Current password is wrong!');
    return;
  }
  if(newP.length < 6) {
    showSecError('New password min 6 characters!');
    return;
  }
  if(newP !== confirm) {
    showSecError('Passwords do not match!');
    return;
  }
  adminPassword = newP;
  document.getElementById('currentPass').value = '';
  document.getElementById('newPass').value = '';
  document.getElementById('confirmPass').value = '';
  if(err) err.style.display = 'none';
  showToast('success','Password Changed!','Your password has been updated');
}

function showSecError(msg) {
  var err = document.getElementById('securityError');
  if(err) {
    err.textContent = '⚠️ ' + msg;
    err.style.display = 'block';
  }
}

function showToast(type, title, msg) {
  var c = document.getElementById('toastContainer');
  if(!c) return;
  var icons = {success:'✅',error:'❌',warning:'⚠️'};
  var t = document.createElement('div');
  t.className = 'toast toast-' + type;
  t.innerHTML = '<span style="font-size:20px">' + (icons[type]||'✅') + '</span>' + '<div><div class="toast-title">' + title + '</div>' + '<div class="toast-msg">' + msg + '</div></div>' + '<button onclick="this.parentElement.remove()" class="toast-close">×</button>';
  c.appendChild(t);
  setTimeout(function() {
    t.remove();
  }, 3000);
}


function setError(id, msg) {
  var el = document.getElementById(id);
  if(!el) return;
  el.classList.add('error');
  var old = el.parentNode.querySelector('.field-error');
  if(old) old.remove();
  var err = document.createElement('p');
  err.className = 'field-error';
  err.textContent = '⚠️ ' + msg;
  el.parentNode.appendChild(err);
}

function clearErrors() {
  var errors = document.querySelectorAll('.field-error');
  for(var i=0; i<errors.length; i++) errors[i].remove();
  var inputs = document.querySelectorAll('.input.error');
  for(var i=0; i<inputs.length; i++) inputs[i].classList.remove('error');
}
