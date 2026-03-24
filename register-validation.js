// Register Page Validation - Clean Implementation

// Validation state
const regState = {
  firstName: false,
  lastName: false,
  email: false,
  mobile: false,
  password: false,
  confirm: false,
  terms: false
};

// Taken emails for demo
const takenEmails = ['test@test.com', 'admin@buspass.in'];

// ═══════════════════════════════════════════════════════════════
// VALIDATION HELPERS
// ═══════════════════════════════════════════════════════════════

function validateName(value) {
  if (value.length === 0) return { valid: false, message: '', empty: true };
  if (value.length < 2) return { valid: false, message: '<i data-lucide="alert-triangle" style="width:16px;height:16px;color:#F59E0B;vertical-align:middle;flex-shrink:0"></i> Min 2 characters required' };
  if (!/^[a-zA-Z\s]+$/.test(value)) return { valid: false, message: '<i data-lucide="alert-triangle" style="width:16px;height:16px;color:#F59E0B;vertical-align:middle;flex-shrink:0"></i> Letters only' };
  return { valid: true, message: '<i data-lucide="check" style="width:16px;height:16px;color:#16A34A;vertical-align:middle;flex-shrink:0"></i>' };
}

function validateEmailFormat(value) {
  if (value.length === 0) return { valid: false, message: '', empty: true };
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(value)) return { valid: false, message: '<i data-lucide="alert-triangle" style="width:16px;height:16px;color:#F59E0B;vertical-align:middle;flex-shrink:0"></i> Enter valid email' };
  return { valid: true, message: '<i data-lucide="check" style="width:16px;height:16px;color:#16A34A;vertical-align:middle;flex-shrink:0"></i> Available', needsCheck: true };
}

function validateMobileNumber(value) {
  if (value.length === 0) return { valid: false, message: '', empty: true };
  if (!/^\d+$/.test(value)) return { valid: false, message: '<i data-lucide="alert-triangle" style="width:16px;height:16px;color:#F59E0B;vertical-align:middle;flex-shrink:0"></i> Numbers only' };
  if (value.length !== 10) return { valid: false, message: '<i data-lucide="alert-triangle" style="width:16px;height:16px;color:#F59E0B;vertical-align:middle;flex-shrink:0"></i> Enter 10 digits' };
  return { valid: true, message: '<i data-lucide="check" style="width:16px;height:16px;color:#16A34A;vertical-align:middle;flex-shrink:0"></i>' };
}

function showError(input, message) {
  input.classList.add('error');
  input.classList.remove('success');
  const feedback = document.getElementById(input.id + 'Feedback');
  if (feedback) {
    feedback.innerHTML = message;
    feedback.className = 'feedback error';
    if(typeof lucide !== 'undefined') lucide.createIcons({els: feedback.querySelectorAll('[data-lucide]')});
  }
}

function showSuccess(input, message = '<i data-lucide="check" style="width:16px;height:16px;color:#16A34A;vertical-align:middle;flex-shrink:0"></i>') {
  input.classList.remove('error');
  input.classList.add('success');
  const feedback = document.getElementById(input.id + 'Feedback');
  if (feedback) {
    feedback.innerHTML = '<small style="color: #16A34A; font-size: 12px;">' + message + '</small>';
    feedback.className = 'feedback success';
    if(typeof lucide !== 'undefined') lucide.createIcons({els: feedback.querySelectorAll('[data-lucide]')});
  }
}

function showChecking(input) {
  input.classList.remove('error', 'success');
  const feedback = document.getElementById(input.id + 'Feedback');
  if (feedback) {
    feedback.innerHTML = '<i data-lucide="loader" style="width:16px;height:16px;vertical-align:middle;flex-shrink:0;animation:spin 1s linear infinite"></i> Checking...';
    feedback.className = 'feedback';
    if(typeof lucide !== 'undefined') lucide.createIcons({els: feedback.querySelectorAll('[data-lucide]')});
  }
}

function clearError(input) {
  const feedback = document.getElementById(input.id + 'Feedback');
  if (feedback) {
    feedback.innerHTML = '';
    feedback.className = 'feedback';
  }
}

function enableInput(id) {
  const input = document.getElementById(id);
  if (input) {
    input.disabled = false;
    input.style.background = 'white';
    input.style.cursor = 'text';
    input.style.opacity = '1';
  }
}

function disableInput(id) {
  const input = document.getElementById(id);
  if (input) {
    input.disabled = true;
    input.value = '';
    input.classList.remove('error', 'success');
    clearError(input);
  }
}

// ═══════════════════════════════════════════════════════════════
// FIELD VALIDATORS
// ═══════════════════════════════════════════════════════════════

function validateFirstName() {
  const input = document.getElementById('firstName');
  if (!input) return;
  
  const value = input.value.trim();
  const result = validateName(value);
  
  if (result.empty) {
    showError(input, '');
    regState.firstName = false;
    disableInput('lastName');
  } else if (result.valid) {
    showSuccess(input, result.message);
    regState.firstName = true;
    enableInput('lastName');
  } else {
    showError(input, result.message);
    regState.firstName = false;
    disableInput('lastName');
  }
  
  checkRegisterFormValidity();
}

function validateLastName() {
  const input = document.getElementById('lastName');
  if (!input) return;
  
  const value = input.value.trim();
  const result = validateName(value);
  
  if (result.empty) {
    showError(input, '');
    regState.lastName = false;
    disableInput('regEmail');
  } else if (result.valid) {
    showSuccess(input, result.message);
    regState.lastName = true;
    enableInput('regEmail');
  } else {
    showError(input, result.message);
    regState.lastName = false;
    disableInput('regEmail');
  }
  
  checkRegisterFormValidity();
}

function validateRegEmail() {
  const input = document.getElementById('regEmail');
  if (!input) return;
  
  const value = input.value.trim();
  const result = validateEmailFormat(value);
  
  if (result.empty) {
    showError(input, '');
    regState.email = false;
    disableInput('regMobile');
  } else if (result.valid && result.needsCheck) {
    showChecking(input);
    setTimeout(function() {
      if (takenEmails.includes(value.toLowerCase())) {
        showError(input, '<i data-lucide="x-circle" style="width:16px;height:16px;color:#DC2626;vertical-align:middle;flex-shrink:0"></i> Already registered');
        regState.email = false;
        disableInput('regMobile');
      } else {
        showSuccess(input, result.message);
        regState.email = true;
        enableInput('regMobile');
      }
      checkRegisterFormValidity();
    }, 800);
  } else {
    showError(input, result.message);
    regState.email = false;
    disableInput('regMobile');
    checkRegisterFormValidity();
  }
}

function validateRegMobile() {
  const input = document.getElementById('regMobile');
  if (!input) return;
  
  const value = input.value.trim();
  const result = validateMobileNumber(value);
  
  if (result.empty) {
    showError(input, '');
    regState.mobile = false;
    disableInput('regPassword');
  } else if (result.valid) {
    showSuccess(input, result.message);
    regState.mobile = true;
    enableInput('regPassword');
  } else {
    showError(input, result.message);
    regState.mobile = false;
    disableInput('regPassword');
  }
  
  checkRegisterFormValidity();
}

function validateRegPassword() {
  const input = document.getElementById('regPassword');
  if (!input) return;
  
  const value = input.value;
  const count = checkPasswordStrength(value);
  
  if (value === '') {
    showError(input, '');
    regState.password = false;
  } else if (count >= 3) {
    showSuccess(input, '<i data-lucide="check" style="width:16px;height:16px;color:#16A34A;vertical-align:middle;flex-shrink:0"></i>');
    regState.password = true;
  } else {
    showError(input, '<i data-lucide="alert-triangle" style="width:16px;height:16px;color:#F59E0B;vertical-align:middle;flex-shrink:0"></i> Password too weak');
    regState.password = false;
  }
  
  checkRegisterFormValidity();
}

function validateRegConfirm() {
  const input = document.getElementById('regConfirm');
  const password = document.getElementById('regPassword');
  if (!input || !password) return;
  
  const value = input.value;
  const passwordValue = password.value;
  
  if (value === '') {
    showError(input, '');
    regState.confirm = false;
  } else if (value !== passwordValue) {
    showError(input, '<i data-lucide="alert-triangle" style="width:16px;height:16px;color:#F59E0B;vertical-align:middle;flex-shrink:0"></i> Passwords do not match');
    regState.confirm = false;
  } else {
    showSuccess(input, '<i data-lucide="check" style="width:16px;height:16px;color:#16A34A;vertical-align:middle;flex-shrink:0"></i> Match');
    regState.confirm = true;
  }
  
  checkRegisterFormValidity();
}

// ═══════════════════════════════════════════════════════════════
// PASSWORD STRENGTH
// ═══════════════════════════════════════════════════════════════

function checkPasswordStrength(pwd) {
  var strengthDiv = document.getElementById('passwordStrength');
  if (!pwd || pwd.length === 0) {
    if (strengthDiv) strengthDiv.style.display = 'none';
    // Disable confirm if password cleared
    var confirm = document.getElementById('regConfirm');
    if (confirm) disableInput('regConfirm');
    return 0;
  }
  if (strengthDiv) strengthDiv.style.display = 'block';

  var len = pwd.length >= 8;
  var upper = /[A-Z]/.test(pwd);
  var lower = /[a-z]/.test(pwd);
  var number = /[0-9]/.test(pwd);
  var special = /[!@#$%^&*()_+\-=\[\]{}]/.test(pwd);

  var score = [len, upper, lower, number, special].filter(Boolean).length;

  var level = score <= 1 ? 1 : score === 2 ? 2 : score === 3 ? 3 : 4;

  var colors = { 1: '#EF4444', 2: '#F59E0B', 3: '#3B82F6', 4: '#16A34A' };
  var labels = { 1: 'Weak', 2: 'Fair', 3: 'Good', 4: 'Strong' };

  for (var i = 1; i <= 4; i++) {
    var bar = document.getElementById('bar' + i);
    if (bar) bar.style.background = i <= level ? colors[level] : '#E5E7EB';
  }

  var label = document.getElementById('strengthLabel');
  if (label) {
    label.textContent = labels[level];
    label.style.color = colors[level];
  }

  // Unlock confirm if Good or Strong (level >= 3)
  var confirmEl = document.getElementById('regConfirm');
  if (confirmEl && level >= 3) {
    enableInput('regConfirm');
  } else if (confirmEl && level < 3) {
    disableInput('regConfirm');
  }

  return score;
}

// Alias for backward compatibility
function checkRegPasswordStrength(value) {
  return checkPasswordStrength(value);
}

// ═══════════════════════════════════════════════════════════════
// FORM VALIDATION
// ═══════════════════════════════════════════════════════════════

function checkRegisterFormValidity() {
  const terms = document.getElementById('termsCheck');
  const btn = document.getElementById('registerBtn');
  
  if (!btn) return;
  
  regState.terms = terms ? terms.checked : false;
  
  const allValid =
    regState.firstName &&
    regState.lastName &&
    regState.email &&
    regState.mobile &&
    regState.password &&
    regState.confirm &&
    regState.terms;
  
  btn.disabled = !allValid;
  if (allValid) {
    btn.classList.remove('btn-disabled');
  } else {
    btn.classList.add('btn-disabled');
  }
}
