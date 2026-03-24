// Form Validation with Sequential Input Filling

// Validation state tracker
const validationState = {
  fullName: false,
  mobile: false,
  email: false,
  loginEmail: false,
  loginPassword: false,
  applyEmail: false,
  password: false,
  confirmPassword: false,
  address: false
};

// Taken emails for demo
const takenEmails = ['test@test.com', 'admin@buspass.in'];

// ═══════════════════════════════════════════════════════════════
// VALIDATION FUNCTIONS
// ═══════════════════════════════════════════════════════════════

// Validate Name (Full Name)
function validateName(value) {
  if (value.length === 0) {
    return { valid: false, message: '', empty: true };
  } else if (value.length < 2) {
    return { valid: false, message: '⚠ Min 2 characters required' };
  } else if (!/^[a-zA-Z\s]+$/.test(value)) {
    return { valid: false, message: '⚠ Letters only' };
  } else {
    return { valid: true, message: '✓ Looks good' };
  }
}

// Validate Email
function validateEmail(value) {
  if (value.length === 0) {
    return { valid: false, message: '', empty: true };
  }
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  if (!emailRegex.test(value)) {
    return { valid: false, message: '⚠ Enter a valid email' };
  }
  
  return { valid: true, message: '✓ Email is available', needsCheck: true };
}

// Check email availability (simulated)
function checkEmailAvailability(email, callback) {
  setTimeout(function() {
    if (takenEmails.includes(email.toLowerCase())) {
      callback({ 
        available: false, 
        message: '✗ Already registered. <a href="login.html">Login?</a>' 
      });
    } else {
      callback({ 
        available: true, 
        message: '✓ Email is available' 
      });
    }
  }, 800);
}

// Validate Mobile
function validateMobile(value) {
  if (value.length === 0) {
    return { valid: false, message: '', empty: true };
  } else if (!/^\d+$/.test(value)) {
    return { valid: false, message: '⚠ Numbers only' };
  } else if (value.length !== 10) {
    return { valid: false, message: '⚠ Enter 10 digit number' };
  } else {
    return { valid: true, message: '✓ Valid mobile number' };
  }
}

// Validate Address
function validateAddress(value) {
  if (value.length === 0) {
    return { valid: false, message: '', empty: true };
  } else if (value.length < 10) {
    return { valid: false, message: '⚠ Min 10 characters required' };
  } else {
    return { valid: true, message: '✓ Valid address' };
  }
}

// Validate Password
function validatePassword(value) {
  const hasLength = value.length >= 8;
  const hasUpper = /[A-Z]/.test(value);
  const hasNumber = /[0-9]/.test(value);

  let strength = '';
  let valid = false;

  if (value.length === 0) {
    strength = '';
    valid = false;
  } else if (value.length <= 5) {
    strength = 'weak';
    valid = false;
  } else if (value.length <= 7) {
    strength = 'medium';
    valid = false;
  } else if (hasLength && hasUpper && hasNumber) {
    strength = 'strong';
    valid = true;
  } else {
    strength = 'medium';
    valid = false;
  }

  // Update strength UI if elements exist
  updatePasswordStrength(value, strength, { hasLength, hasUpper, hasNumber });

  return {
    valid: valid,
    strength: strength,
    requirements: {
      hasLength: hasLength,
      hasUpper: hasUpper,
      hasNumber: hasNumber
    },
    empty: value.length === 0
  };
}

// Validate Confirm Password
function validateConfirmPassword(password, confirmPassword) {
  if (confirmPassword.length === 0) {
    return { valid: false, message: '', empty: true };
  } else if (confirmPassword !== password) {
    return { valid: false, message: '⚠ Passwords don\'t match' };
  } else {
    return { valid: true, message: '✓ Passwords match' };
  }
}

// ═══════════════════════════════════════════════════════════════
// UI FEEDBACK FUNCTIONS
// ═══════════════════════════════════════════════════════════════

// Show Error
function showError(inputEl, message) {
  inputEl.classList.add('error');
  inputEl.classList.remove('success', 'checking');
  
  const feedbackId = inputEl.id + 'Feedback';
  const feedback = document.getElementById(feedbackId);
  
  if (feedback) {
    // Only show message if input has value
    if (inputEl.value.trim().length > 0) {
      feedback.innerHTML = message;
      feedback.className = 'feedback error';
    } else {
      // Empty input - just red border, no message
      feedback.innerHTML = '';
      feedback.className = 'feedback';
    }
  }
}

// Show Success
function showSuccess(inputEl, message = '✓') {
  inputEl.classList.remove('error', 'checking');
  inputEl.classList.add('success');
  
  const feedbackId = inputEl.id + 'Feedback';
  const feedback = document.getElementById(feedbackId);
  
  if (feedback) {
    feedback.innerHTML = '<small style="color: var(--success); font-size: 12px;">' + message + '</small>';
    feedback.className = 'feedback success';
  }
}

// Show Checking
function showChecking(inputEl, message = '⏳ Checking...') {
  inputEl.classList.remove('error', 'success');
  inputEl.classList.add('checking');
  
  const feedbackId = inputEl.id + 'Feedback';
  const feedback = document.getElementById(feedbackId);
  
  if (feedback) {
    feedback.innerHTML = message;
    feedback.className = 'feedback checking';
  }
}

// Clear Error (on focus)
function clearError(inputEl) {
  const feedbackId = inputEl.id + 'Feedback';
  const feedback = document.getElementById(feedbackId);
  
  if (feedback) {
    feedback.innerHTML = '';
    feedback.className = 'feedback';
  }
}

// ═══════════════════════════════════════════════════════════════
// SEQUENTIAL INPUT HELPERS
// ═══════════════════════════════════════════════════════════════

// Enable next input
function enableNextInput(nextInputId) {
  const nextInput = document.getElementById(nextInputId);
  if (nextInput) {
    nextInput.disabled = false;
    nextInput.style.opacity = '1';
    nextInput.style.cursor = 'text';
  }
}

// Disable input
function disableInput(inputId) {
  const input = document.getElementById(inputId);
  if (input) {
    input.disabled = true;
    input.style.opacity = '0.45';
    input.style.cursor = 'not-allowed';
    input.value = '';
    validationState[inputId] = false;
  }
}

// ═══════════════════════════════════════════════════════════════
// REGISTER PAGE VALIDATION
// ═══════════════════════════════════════════════════════════════

// Validate Full Name (Register)
function validateFullName() {
  const input = document.getElementById('fullName');
  if (!input) return;
  
  const value = input.value.trim();
  const result = validateName(value);
  
  if (result.empty) {
    showError(input, '');
    validationState.fullName = false;
    disableInput('mobile');
  } else if (result.valid) {
    showSuccess(input, '✓ Verified');
    validationState.fullName = true;
    enableNextInput('mobile');
  } else {
    showError(input, result.message);
    validationState.fullName = false;
    disableInput('mobile');
  }
  
  updateFormValidity();
}

// Validate Mobile (Register)
function validateMobileInput() {
  const input = document.getElementById('mobile');
  if (!input) return;
  
  const value = input.value.trim();
  const result = validateMobile(value);
  
  if (result.empty) {
    showError(input, '');
    validationState.mobile = false;
    disableInput('email');
  } else if (result.valid) {
    showSuccess(input, '✓ Valid mobile');
    validationState.mobile = true;
    enableNextInput('email');
  } else {
    showError(input, result.message);
    validationState.mobile = false;
    disableInput('email');
  }
  
  updateFormValidity();
}

// Validate Email (Register)
function validateEmailInput() {
  const input = document.getElementById('email');
  if (!input) return;
  
  const value = input.value.trim();
  const result = validateEmail(value);
  
  if (result.empty) {
    showError(input, '');
    validationState.email = false;
    disableInput('password');
  } else if (result.valid && result.needsCheck) {
    showChecking(input, '⏳ Checking availability...');
    checkEmailAvailability(value, function(availResult) {
      if (availResult.available) {
        showSuccess(input, '✓ Available');
        validationState.email = true;
        enableNextInput('password');
      } else {
        showError(input, availResult.message);
        validationState.email = false;
        disableInput('password');
      }
      updateFormValidity();
    });
  } else {
    showError(input, result.message);
    validationState.email = false;
    disableInput('password');
    updateFormValidity();
  }
}

// Validate Password (Register)
function validatePasswordInput() {
  const input = document.getElementById('password');
  if (!input) return;
  
  const value = input.value;
  const result = validatePassword(value);
  
  if (result.empty) {
    showError(input, '');
    validationState.password = false;
    disableInput('confirmPassword');
  } else if (result.valid) {
    showSuccess(input, '✓ Strong');
    validationState.password = true;
    enableNextInput('confirmPassword');
  } else {
    showError(input, '⚠ Must meet all requirements');
    validationState.password = false;
    disableInput('confirmPassword');
  }
  
  updateFormValidity();
}

// Validate Confirm Password (Register)
function validateConfirmPasswordInput() {
  const input = document.getElementById('confirmPassword');
  const passwordInput = document.getElementById('password');
  if (!input || !passwordInput) return;
  
  const value = input.value;
  const password = passwordInput.value;
  const result = validateConfirmPassword(password, value);
  
  if (result.empty) {
    showError(input, '');
    validationState.confirmPassword = false;
  } else if (result.valid) {
    showSuccess(input, '✓ Match');
    validationState.confirmPassword = true;
  } else {
    showError(input, result.message);
    validationState.confirmPassword = false;
  }
  
  updateFormValidity();
}

// ═══════════════════════════════════════════════════════════════
// LOGIN PAGE VALIDATION
// ═══════════════════════════════════════════════════════════════

// Validate Login Email
function validateLoginEmail() {
  const input = document.getElementById('loginEmail');
  if (!input) return;
  
  const value = input.value.trim();
  const result = validateEmail(value);
  
  if (result.empty) {
    showError(input, '');
    validationState.loginEmail = false;
    disableInput('loginPassword');
  } else if (result.valid) {
    showSuccess(input, '✓ Valid');
    validationState.loginEmail = true;
    enableNextInput('loginPassword');
  } else {
    showError(input, result.message);
    validationState.loginEmail = false;
    disableInput('loginPassword');
  }
  
  updateFormValidity();
}

// Validate Login Password
function validateLoginPassword() {
  const input = document.getElementById('loginPassword');
  if (!input) return;
  
  const value = input.value;
  
  if (value.length === 0) {
    showError(input, '');
    validationState.loginPassword = false;
  } else if (value.length >= 6) {
    showSuccess(input, '✓');
    validationState.loginPassword = true;
  } else {
    showError(input, '⚠ Too short');
    validationState.loginPassword = false;
  }
  
  updateFormValidity();
}

// ═══════════════════════════════════════════════════════════════
// APPLY PASS PAGE VALIDATION (Step 1)
// ═══════════════════════════════════════════════════════════════

// Validate Apply Full Name
function validateApplyFullName() {
  const input = document.getElementById('fullName');
  if (!input) return;
  
  const value = input.value.trim();
  const result = validateName(value);
  
  if (result.empty) {
    showError(input, '');
    validationState.fullName = false;
    disableInput('mobile');
  } else if (result.valid) {
    showSuccess(input, '✓');
    validationState.fullName = true;
    enableNextInput('mobile');
  } else {
    showError(input, result.message);
    validationState.fullName = false;
    disableInput('mobile');
  }
}

// Validate Apply Mobile
function validateApplyMobile() {
  const input = document.getElementById('mobile');
  if (!input) return;
  
  const value = input.value.trim();
  const result = validateMobile(value);
  
  if (result.empty) {
    showError(input, '');
    validationState.mobile = false;
    disableInput('applyEmail');
  } else if (result.valid) {
    showSuccess(input, '✓');
    validationState.mobile = true;
    enableNextInput('applyEmail');
  } else {
    showError(input, result.message);
    validationState.mobile = false;
    disableInput('applyEmail');
  }
}

// Validate Apply Email
function validateApplyEmail() {
  const input = document.getElementById('applyEmail');
  if (!input) return;
  
  const value = input.value.trim();
  const result = validateEmail(value);
  
  if (result.empty) {
    showError(input, '');
    validationState.applyEmail = false;
    disableInput('address');
  } else if (result.valid) {
    showSuccess(input, '✓');
    validationState.applyEmail = true;
    enableNextInput('address');
  } else {
    showError(input, result.message);
    validationState.applyEmail = false;
    disableInput('address');
  }
}

// Validate Apply Address
function validateApplyAddress() {
  const input = document.getElementById('address');
  if (!input) return;
  
  const value = input.value.trim();
  const result = validateAddress(value);
  
  if (result.empty) {
    showError(input, '');
    validationState.address = false;
  } else if (result.valid) {
    showSuccess(input, '✓');
    validationState.address = true;
  } else {
    showError(input, result.message);
    validationState.address = false;
  }
}

// ═══════════════════════════════════════════════════════════════
// PASSWORD STRENGTH UI
// ═══════════════════════════════════════════════════════════════

// Update Password Strength UI
function updatePasswordStrength(value, strength, requirements) {
  const strengthFill = document.getElementById('strengthFill');
  const strengthText = document.getElementById('strengthText');
  const req1 = document.getElementById('req1');
  const req2 = document.getElementById('req2');
  const req3 = document.getElementById('req3');

  if (!strengthFill || !strengthText) return;

  // Update requirement indicators
  if (req1) {
    if (requirements.hasLength) {
      req1.classList.add('met');
      const icon = req1.querySelector('.icon');
      if (icon) icon.textContent = '✓';
    } else {
      req1.classList.remove('met');
      const icon = req1.querySelector('.icon');
      if (icon) icon.textContent = '✗';
    }
  }

  if (req2) {
    if (requirements.hasUpper) {
      req2.classList.add('met');
      const icon = req2.querySelector('.icon');
      if (icon) icon.textContent = '✓';
    } else {
      req2.classList.remove('met');
      const icon = req2.querySelector('.icon');
      if (icon) icon.textContent = '✗';
    }
  }

  if (req3) {
    if (requirements.hasNumber) {
      req3.classList.add('met');
      const icon = req3.querySelector('.icon');
      if (icon) icon.textContent = '✓';
    } else {
      req3.classList.remove('met');
      const icon = req3.querySelector('.icon');
      if (icon) icon.textContent = '✗';
    }
  }

  // Update strength bar
  if (strength === '') {
    strengthFill.className = 'strength-fill';
    strengthText.textContent = '';
    strengthText.className = 'strength-text';
  } else if (strength === 'weak') {
    strengthFill.className = 'strength-fill weak';
    strengthText.textContent = 'Weak';
    strengthText.className = 'strength-text weak';
  } else if (strength === 'medium') {
    strengthFill.className = 'strength-fill medium';
    strengthText.textContent = 'Medium';
    strengthText.className = 'strength-text medium';
  } else if (strength === 'strong') {
    strengthFill.className = 'strength-fill strong';
    strengthText.textContent = 'Strong';
    strengthText.className = 'strength-text strong';
  }
}

// ═══════════════════════════════════════════════════════════════
// FORM VALIDITY
// ═══════════════════════════════════════════════════════════════

// Update form validity and submit button
function updateFormValidity() {
  const submitBtn = document.getElementById('submitBtn');
  const btnHelper = document.getElementById('btnHelper');
  
  if (!submitBtn) return;
  
  // Check which form we're on
  const isRegister = document.getElementById('fullName') && document.getElementById('email');
  const isLogin = document.getElementById('loginEmail') && document.getElementById('loginPassword');
  
  let allValid = false;
  
  if (isRegister) {
    allValid = validationState.fullName && 
               validationState.mobile && 
               validationState.email && 
               validationState.password && 
               validationState.confirmPassword;
  } else if (isLogin) {
    allValid = validationState.loginEmail && validationState.loginPassword;
  }
  
  if (allValid) {
    submitBtn.disabled = false;
    submitBtn.classList.remove('btn-disabled');
    if (btnHelper) btnHelper.style.display = 'none';
  } else {
    submitBtn.disabled = true;
    submitBtn.classList.add('btn-disabled');
    if (btnHelper) btnHelper.style.display = 'block';
  }
}

// Check Form Validity (legacy support)
function checkFormValidity(submitBtn, btnHelper) {
  updateFormValidity();
}


// ═══════════════════════════════════════════════════════════════
// REGISTER PAGE VALIDATION (New Design)
// ═══════════════════════════════════════════════════════════════

// Validation state for register page
validationState.firstName = false;
validationState.lastName = false;
validationState.regEmail = false;
validationState.regMobile = false;
validationState.regGender = false;
validationState.regDob = false;
validationState.regCity = false;
validationState.regPassword = false;
validationState.regConfirm = false;
validationState.termsCheck = false;

// Validate First Name
function validateFirstName() {
  const input = document.getElementById('firstName');
  if (!input) return;
  
  const value = input.value.trim();
  const result = validateName(value);
  
  if (result.empty) {
    showError(input, '');
    validationState.firstName = false;
    disableInput('lastName');
  } else if (result.valid) {
    showSuccess(input, '✓');
    validationState.firstName = true;
    enableNextInput('lastName');
  } else {
    showError(input, 'Enter valid name (letters only)');
    validationState.firstName = false;
    disableInput('lastName');
  }
  
  checkFormComplete();
}

// Validate Last Name
function validateLastName() {
  const input = document.getElementById('lastName');
  if (!input) return;
  
  const value = input.value.trim();
  const result = validateName(value);
  
  if (result.empty) {
    showError(input, '');
    validationState.lastName = false;
    disableInput('regEmail');
  } else if (result.valid) {
    showSuccess(input, '✓');
    validationState.lastName = true;
    enableNextInput('regEmail');
  } else {
    showError(input, 'Enter valid name (letters only)');
    validationState.lastName = false;
    disableInput('regEmail');
  }
  
  checkFormComplete();
}

// Validate Register Email
function validateRegEmail() {
  const input = document.getElementById('regEmail');
  if (!input) return;
  
  const value = input.value.trim();
  const result = validateEmail(value);
  
  if (result.empty) {
    showError(input, '');
    validationState.regEmail = false;
    disableInput('regMobile');
  } else if (result.valid && result.needsCheck) {
    showChecking(input, '⏳ Checking...');
    checkEmailAvailability(value, function(availResult) {
      if (availResult.available) {
        showSuccess(input, '✓ Available');
        validationState.regEmail = true;
        enableNextInput('regMobile');
      } else {
        showError(input, '✗ Already registered');
        validationState.regEmail = false;
        disableInput('regMobile');
      }
      checkFormComplete();
    });
  } else {
    showError(input, 'Enter valid email address');
    validationState.regEmail = false;
    disableInput('regMobile');
    checkFormComplete();
  }
}

// Validate Register Mobile
function validateRegMobile() {
  const input = document.getElementById('regMobile');
  if (!input) return;
  
  const value = input.value.trim();
  const result = validateMobile(value);
  
  if (result.empty) {
    showError(input, '');
    validationState.regMobile = false;
    disableInput('regGender');
    disableInput('regDob');
    disableInput('regCity');
  } else if (result.valid) {
    showSuccess(input, '✓');
    validationState.regMobile = true;
    // Unlock all 3 together
    enableNextInput('regGender');
    enableNextInput('regDob');
    enableNextInput('regCity');
  } else {
    showError(input, 'Enter valid 10-digit number');
    validationState.regMobile = false;
    disableInput('regGender');
    disableInput('regDob');
    disableInput('regCity');
  }
  
  checkFormComplete();
}

// Validate Register Gender
function validateRegGender() {
  const input = document.getElementById('regGender');
  if (!input) return;
  
  const value = input.value;
  
  if (value === '') {
    validationState.regGender = false;
  } else {
    validationState.regGender = true;
  }
  
  checkAllThreeFields();
}

// Validate Register DOB
function validateRegDob() {
  const input = document.getElementById('regDob');
  if (!input) return;
  
  const value = input.value;
  
  if (value === '') {
    showError(input, '');
    validationState.regDob = false;
  } else {
    // Check if at least 10 years old
    const dob = new Date(value);
    const today = new Date();
    const age = today.getFullYear() - dob.getFullYear();
    const monthDiff = today.getMonth() - dob.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
      age--;
    }
    
    if (age < 10) {
      showError(input, 'Must be at least 10 years old');
      validationState.regDob = false;
    } else {
      showSuccess(input, '✓');
      validationState.regDob = true;
    }
  }
  
  checkAllThreeFields();
}

// Validate Register City
function validateRegCity() {
  const input = document.getElementById('regCity');
  if (!input) return;
  
  const value = input.value.trim();
  
  if (value === '') {
    showError(input, '');
    validationState.regCity = false;
  } else if (value.length < 3) {
    showError(input, 'Min 3 characters');
    validationState.regCity = false;
  } else {
    showSuccess(input, '✓');
    validationState.regCity = true;
  }
  
  checkAllThreeFields();
}

// Check if all 3 fields (gender, dob, city) are filled
function checkAllThreeFields() {
  if (validationState.regGender && validationState.regDob && validationState.regCity) {
    enableNextInput('regPassword');
  } else {
    disableInput('regPassword');
  }
  checkFormComplete();
}

// Update Register Password Strength
function checkRegPasswordStrength(value) {
  const hasLength = value.length >= 8;
  const hasUpper = /[A-Z]/.test(value);
  const hasNumber = /[0-9]/.test(value);
  const hasSpecial = /[^A-Za-z0-9]/.test(value);
  
  // Update requirements
  updateReqIndicator('req-length', hasLength);
  updateReqIndicator('req-upper', hasUpper);
  updateReqIndicator('req-number', hasNumber);
  updateReqIndicator('req-special', hasSpecial);
  
  // Calculate strength
  let count = 0;
  if (hasLength) count++;
  if (hasUpper) count++;
  if (hasNumber) count++;
  if (hasSpecial) count++;
  
  const bar = document.getElementById('regStrengthBar');
  const text = document.getElementById('regStrengthText');
  
  if (!bar || !text) return count;
  
  let strength = '';
  let color = '';
  let width = '';
  
  if (count === 0) {
    strength = '';
    color = '';
    width = '0%';
  } else if (count === 1) {
    strength = 'Weak';
    color = '#DC2626';
    width = '25%';
  } else if (count === 2) {
    strength = 'Fair';
    color = '#F59E0B';
    width = '50%';
  } else if (count === 3) {
    strength = 'Good';
    color = '#3B82F6';
    width = '75%';
  } else {
    strength = 'Strong';
    color = '#16A34A';
    width = '100%';
  }
  
  bar.style.width = width;
  bar.style.background = color;
  text.textContent = strength;
  text.style.color = color;
  
  // Store strength level
  validationState.regPasswordStrength = count;
  
  return count;
}

function updateRegPasswordStrength() {
  checkRegPasswordStrength(document.getElementById('regPassword').value);
}

// Update requirement indicator
function updateReqIndicator(id, met) {
  const el = document.getElementById(id);
  if (!el) return;
  
  if (met) {
    el.classList.add('met');
  } else {
    el.classList.remove('met');
  }
}

// Validate Register Password
function validateRegPassword() {
  const input = document.getElementById('regPassword');
  if (!input) return;
  
  const value = input.value;
  
  if (value === '') {
    showError(input, '');
    validationState.regPassword = false;
    disableInput('regConfirm');
  } else if (validationState.regPasswordStrength >= 3) {
    // Good or Strong
    showSuccess(input, '✓');
    validationState.regPassword = true;
    enableNextInput('regConfirm');
  } else {
    showError(input, 'Password too weak');
    validationState.regPassword = false;
    disableInput('regConfirm');
  }
  
  checkFormComplete();
}

// Validate Register Confirm
function validateRegConfirm() {
  const input = document.getElementById('regConfirm');
  const passwordInput = document.getElementById('regPassword');
  if (!input || !passwordInput) return;
  
  const value = input.value;
  const password = passwordInput.value;
  
  if (value === '') {
    showError(input, '');
    validationState.regConfirm = false;
  } else if (value !== password) {
    showError(input, 'Passwords do not match');
    validationState.regConfirm = false;
  } else {
    showSuccess(input, '✓ Match');
    validationState.regConfirm = true;
  }
  
  checkFormComplete();
}

// Check if form is complete
function checkFormComplete() {
  const termsCheck = document.getElementById('termsCheck');
  const registerBtn = document.getElementById('registerBtn');
  const btnHelper = document.getElementById('btnHelper');
  
  if (!registerBtn) return;
  
  // Update terms state
  validationState.termsCheck = termsCheck ? termsCheck.checked : false;
  
  // Check if all fields are valid
  const allValid = validationState.firstName &&
                   validationState.lastName &&
                   validationState.regEmail &&
                   validationState.regMobile &&
                   validationState.regGender &&
                   validationState.regDob &&
                   validationState.regCity &&
                   validationState.regPassword &&
                   validationState.regConfirm &&
                   validationState.termsCheck;
  
  if (allValid) {
    registerBtn.disabled = false;
    registerBtn.classList.remove('btn-disabled');
    if (btnHelper) btnHelper.style.display = 'none';
  } else {
    registerBtn.disabled = true;
    registerBtn.classList.add('btn-disabled');
    if (btnHelper) btnHelper.style.display = 'block';
  }
}


// ═══════════════════════════════════════════════════════════════
// UPDATED REGISTER PASSWORD STRENGTH (FIX)
// ═══════════════════════════════════════════════════════════════

// Override checkRegPasswordStrength with fixed version
function checkRegPasswordStrength(value) {
  const wrap = document.getElementById('strengthWrap');
  const reqWrap = document.getElementById('pwdReqWrap');
  
  // Show bars when typing
  if (wrap) wrap.style.display = value.length > 0 ? 'block' : 'none';
  if (reqWrap) reqWrap.style.display = value.length > 0 ? 'block' : 'none';
  
  // Check conditions
  const hasLength = value.length >= 8;
  const hasUpper = /[A-Z]/.test(value);
  const hasNumber = /[0-9]/.test(value);
  const hasSpecial = /[^A-Za-z0-9]/.test(value);
  
  // Update requirement items
  updateReq('req-length', hasLength);
  updateReq('req-upper', hasUpper);
  updateReq('req-number', hasNumber);
  updateReq('req-special', hasSpecial);
  
  // Calculate strength
  let count = 0;
  if (hasLength) count++;
  if (hasUpper) count++;
  if (hasNumber) count++;
  if (hasSpecial) count++;
  
  const bar = document.getElementById('regStrengthBar');
  const text = document.getElementById('regStrengthText');
  
  let width, color, label;
  if (count <= 1) {
    width = '25%';
    color = '#DC2626';
    label = 'Weak';
  } else if (count === 2) {
    width = '50%';
    color = '#F59E0B';
    label = 'Fair';
  } else if (count === 3) {
    width = '75%';
    color = '#3B82F6';
    label = 'Good';
  } else {
    width = '100%';
    color = '#16A34A';
    label = 'Strong';
  }
  
  if (bar) {
    bar.style.width = width;
    bar.style.background = color;
  }
  
  if (text) {
    text.textContent = 'Password strength: ' + label;
    text.style.color = color;
  }
  
  // Unlock confirm if Good or Strong
  const confirm = document.getElementById('regConfirm');
  if (confirm && count >= 3) {
    confirm.disabled = false;
    confirm.style.background = 'white';
    confirm.style.cursor = 'text';
    confirm.style.opacity = '1';
  } else if (confirm) {
    confirm.disabled = true;
    confirm.style.background = '#E9ECEF';
    confirm.style.cursor = 'not-allowed';
    confirm.style.opacity = '1';
  }
  
  return count;
}

function updateReq(id, met) {
  const el = document.getElementById(id);
  if (!el) return;
  
  if (met) el.classList.add('met');
  else el.classList.remove('met');
}

// Check Register Form Validity
function checkRegisterFormValidity() {
  const firstName = document.getElementById('firstName');
  const lastName = document.getElementById('lastName');
  const email = document.getElementById('regEmail');
  const mobile = document.getElementById('regMobile');
  const password = document.getElementById('regPassword');
  const confirm = document.getElementById('regConfirm');
  const terms = document.getElementById('termsCheck');
  const btn = document.getElementById('registerBtn');
  
  if (!btn) return;
  
  const allValid =
    firstName && firstName.value.trim().length >= 2 &&
    lastName && lastName.value.trim().length >= 2 &&
    email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value) &&
    mobile && /^[0-9]{10}$/.test(mobile.value) &&
    password && password.value.length >= 8 &&
    confirm && confirm.value === password.value &&
    terms && terms.checked;
  
  btn.disabled = !allValid;
  if (allValid) {
    btn.classList.remove('btn-disabled');
  } else {
    btn.classList.add('btn-disabled');
  }
}

