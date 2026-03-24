// Track changes
let hasChanges = false

// User type (for testing - change to false to test passenger view)
const isStudentUser = true

// Demo correct password
const DEMO_CORRECT_PASSWORD = 'User@1234'

// User data
const userData = {
  firstName: 'Rahul',
  lastName: 'Sharma',
  email: 'rahul@gmail.com',
  mobile: '+91 9876543210',
  address: '123, Ring Road, Surat, Gujarat',
  gender: 'Male',
  dob: '2003-05-15',
  college: 'SVNIT Surat',
  studentId: '21CE001',
  course: 'B.Tech CSE',
  year: '3rd Year'
}

// Init
document.addEventListener('DOMContentLoaded', function() {
  initProfile()
})

function initProfile() {
  loadProfileData()
  
  // Hide student tab if not a student
  if (!isStudentUser) {
    document.querySelectorAll('.profile-tab').forEach(function(tab) {
      if (tab.textContent.includes('Student')) {
        tab.style.display = 'none'
      }
    })
    
    const studentTab = document.getElementById('tab-student')
    if (studentTab) {
      studentTab.style.display = 'none'
    }
  }
}

// Load profile data into sidebar card
function loadProfileData() {
  setEl('profileName', userData.firstName + ' ' + userData.lastName)
  setEl('profileEmail', userData.email)
}

// Mark form as changed (exclude email)
function markChanged() {
  hasChanges = true
  const btn = document.getElementById('saveProfileBtn')
  if(btn) {
    btn.disabled = false
    btn.classList.remove('btn-disabled')
    btn.textContent = 'Save Changes'
  }
}

// Validate name fields (First Name / Last Name)
function validateName(fieldId) {
  const input = document.getElementById(fieldId)
  if (!input) return
  
  const value = input.value.trim()
  
  // Clear previous error
  clearFieldError(fieldId)
  
  if (value.length === 0) {
    return
  }
  
  // Check for letters and spaces only
  if (!/^[a-zA-Z\s]+$/.test(value)) {
    showFieldError(fieldId, 'Name can only contain letters')
    input.style.borderColor = '#DC2626'
    input.style.background = '#FEF2F2'
    return
  }
  
  // Check minimum length
  if (value.length < 3) {
    showFieldError(fieldId, 'Min 3 characters')
    input.style.borderColor = '#DC2626'
    input.style.background = '#FEF2F2'
    return
  }
  
  // Valid
  input.style.borderColor = '#16A34A'
  input.style.background = '#F0FDF4'
}

// Validate mobile number
function validateMobile() {
  const input = document.getElementById('mobileField')
  if (!input) return
  
  let value = input.value.trim()
  
  // Clear previous error
  clearFieldError('mobileField')
  
  if (value.length === 0) {
    return
  }
  
  // Remove +91 prefix if present
  value = value.replace(/^\+91\s*/, '')
  
  // Check for 10 digits
  if (!/^[0-9]{10}$/.test(value)) {
    showFieldError('mobileField', 'Enter valid 10-digit number')
    input.style.borderColor = '#DC2626'
    input.style.background = '#FEF2F2'
    return
  }
  
  // Valid
  input.style.borderColor = '#16A34A'
  input.style.background = '#F0FDF4'
}

// Show field error
function showFieldError(id, msg) {
  const el = document.getElementById(id)
  if (!el) return
  
  const errId = id + 'Error'
  let errEl = document.getElementById(errId)
  
  if (!errEl) {
    errEl = document.createElement('p')
    errEl.id = errId
    errEl.style.cssText = 'font-size:12px;color:#DC2626;margin-top:4px'
    el.parentNode.insertBefore(errEl, el.nextSibling)
  }
  
  errEl.textContent = msg
  errEl.style.display = 'block'
}

// Show field success
function showFieldSuccess(id, msg) {
  const el = document.getElementById(id)
  if (!el) return
  
  const errId = id + 'Error'
  let errEl = document.getElementById(errId)
  
  if (!errEl) {
    errEl = document.createElement('p')
    errEl.id = errId
    errEl.style.cssText = 'font-size:12px;color:#16A34A;margin-top:4px'
    el.parentNode.insertBefore(errEl, el.nextSibling)
  }
  
  errEl.textContent = msg
  errEl.style.display = 'block'
  errEl.style.color = '#16A34A'
}

// Clear field error
function clearFieldError(id) {
  const errEl = document.getElementById(id + 'Error')
  if (errEl) {
    errEl.style.display = 'none'
  }
}

// Verify current password
function verifyCurrentPassword() {
  const pwd = getVal('currentPwd')
  const btn = document.getElementById('verifyPwdBtn')
  
  if (pwd === '') {
    showFieldError('currentPwd', 'Enter your current password')
    return
  }
  
  btn.textContent = 'Verifying...'
  btn.disabled = true
  
  setTimeout(function() {
    if (pwd === DEMO_CORRECT_PASSWORD) {
      // Correct password
      const currentPwdInput = document.getElementById('currentPwd')
      currentPwdInput.style.borderColor = '#16A34A'
      currentPwdInput.style.background = '#F0FDF4'
      
      // Hide verify button
      btn.style.display = 'none'
      
      // Show success message
      showFieldSuccess('currentPwd', '✓ Password verified')
      
      // Show new password section
      const newPasswordSection = document.getElementById('newPasswordSection')
      if (newPasswordSection) {
        newPasswordSection.style.display = 'block'
        // Smooth scroll to new section
        newPasswordSection.scrollIntoView({behavior: 'smooth'})
      }
      
      showToast('success', 'Verified!', 'You can now set a new password')
    } else {
      // Wrong password
      const currentPwdInput = document.getElementById('currentPwd')
      currentPwdInput.style.borderColor = '#DC2626'
      currentPwdInput.style.background = '#FEF2F2'
      
      btn.textContent = 'Verify Password'
      btn.disabled = false
      
      showFieldError('currentPwd', 'Incorrect password')
      showToast('error', 'Wrong Password', 'Current password is incorrect')
    }
  }, 1000)
}

// Switch tabs
function switchTab(tabName) {
  // Remove active from all tabs
  document.querySelectorAll('.profile-tab').forEach(t => t.classList.remove('active'))
  document.querySelectorAll('.profile-tab-content').forEach(c => c.classList.remove('active'))
  
  // Add active to selected
  document.getElementById('tab-' + tabName).classList.add('active')
  
  // Find and activate tab button
  document.querySelectorAll('.profile-tab').forEach(function(t) {
    if(t.getAttribute('onclick').includes(tabName)) {
      t.classList.add('active')
    }
  })
}

// Save profile
function saveProfile() {
  if(!hasChanges) return
  
  const btn = document.getElementById('saveProfileBtn')
  btn.textContent = 'Saving...'
  btn.disabled = true
  
  setTimeout(function() {
    // Update userData
    userData.firstName = getVal('firstName')
    userData.lastName = getVal('lastName')
    userData.email = getVal('emailField')
    userData.mobile = getVal('mobileField')
    userData.address = getVal('addressField')
    userData.college = getVal('collegeField')
    userData.studentId = getVal('studentIdField')
    userData.course = getVal('courseField')
    
    // Update sidebar display
    loadProfileData()
    
    // Update avatar initial
    const avatar = document.getElementById('profileAvatar')
    if(avatar && !avatar.querySelector('img')) {
      avatar.textContent = userData.firstName.charAt(0).toUpperCase()
    }
    
    // Reset button
    hasChanges = false
    btn.disabled = true
    btn.classList.add('btn-disabled')
    btn.textContent = 'Save Changes'
    
    showToast('success', 'Profile Updated!', 'Your changes have been saved')
  }, 1500)
}

// Avatar upload
function triggerAvatarUpload() {
  document.getElementById('avatarInput').click()
}

function handleAvatarChange(input) {
  const file = input.files[0]
  if(!file) return
  
  // Validate
  if(file.size > 2 * 1024 * 1024) {
    showToast('error', 'File Too Large', 'Photo must be under 2MB')
    return
  }
  
  if(!file.type.startsWith('image/')) {
    showToast('error', 'Invalid File', 'Please upload an image file')
    return
  }
  
  const reader = new FileReader()
  reader.onload = function(e) {
    const avatar = document.getElementById('profileAvatar')
    avatar.innerHTML = '<img src="' + e.target.result + '" alt="Profile Photo">'
    showToast('success', 'Photo Updated!', 'Profile photo changed successfully')
    markChanged()
  }
  reader.readAsDataURL(file)
}

// Password strength checker
function checkPwdStrength(password) {
  const bar = document.getElementById('pwdStrengthBar')
  const text = document.getElementById('pwdStrengthText')
  
  let strength = 0
  let label = ''
  let color = ''
  let width = ''
  
  const hasLength = password.length >= 8
  const hasUpper = /[A-Z]/.test(password)
  const hasNumber = /[0-9]/.test(password)
  const hasSpecial = /[^A-Za-z0-9]/.test(password)
  
  if (hasLength) strength++
  if (hasUpper) strength++
  if (hasNumber) strength++
  if (hasSpecial) strength++
  
  if (strength <= 1) {
    label = 'Weak'
    color = '#DC2626'
    width = '25%'
  } else if (strength === 2) {
    label = 'Fair'
    color = '#F59E0B'
    width = '50%'
  } else if (strength === 3) {
    label = 'Good'
    color = '#3B82F6'
    width = '75%'
  } else {
    label = 'Strong'
    color = '#16A34A'
    width = '100%'
  }
  
  if (bar) {
    bar.style.width = width
    bar.style.background = color
  }
  
  if (text) {
    text.textContent = password ? 'Strength: ' + label : ''
    text.style.color = color
  }
  
  // Update requirements
  updateReq('req-length', hasLength)
  updateReq('req-upper', hasUpper)
  updateReq('req-number', hasNumber)
  updateReq('req-special', hasSpecial)
  
  // Return strength count
  return strength
}

function updateReq(id, met) {
  const el = document.getElementById(id)
  if (!el) return
  
  if (met) {
    el.classList.add('met')
    el.textContent = el.textContent.replace('✗', '✓')
  } else {
    el.classList.remove('met')
    el.textContent = el.textContent.replace('✓', '✗')
  }
}

// Validate new password on blur
function validateNewPassword() {
  const newPwd = getVal('newPwd')
  const strength = checkPwdStrength(newPwd)
  
  if (newPwd.length === 0) {
    return
  }
  
  const confirmPwd = document.getElementById('confirmPwd')
  
  if (strength >= 3) {
    // Good or Strong - enable confirm password
    if (confirmPwd) {
      confirmPwd.disabled = false
      confirmPwd.style.background = 'white'
      confirmPwd.style.opacity = '1'
      confirmPwd.style.cursor = 'text'
    }
  } else {
    // Weak or Fair - keep confirm disabled
    if (confirmPwd) {
      confirmPwd.disabled = true
      confirmPwd.value = ''
      confirmPwd.style.background = '#E9ECEF'
      confirmPwd.style.opacity = '1'
      confirmPwd.style.cursor = 'not-allowed'
    }
  }
  
  validatePasswordForm()
}

// Validate confirm password on blur
function validateConfirmPassword() {
  const newPwd = getVal('newPwd')
  const confirmPwd = getVal('confirmPwd')
  const confirmInput = document.getElementById('confirmPwd')
  
  if (confirmPwd.length === 0) {
    return
  }
  
  clearFieldError('confirmPwd')
  
  if (newPwd !== confirmPwd) {
    // Passwords don't match
    confirmInput.style.borderColor = '#DC2626'
    confirmInput.style.background = '#FEF2F2'
    showFieldError('confirmPwd', 'Passwords do not match')
  } else {
    // Passwords match
    confirmInput.style.borderColor = '#16A34A'
    confirmInput.style.background = '#F0FDF4'
    clearFieldError('confirmPwd')
  }
  
  validatePasswordForm()
}

function validatePasswordForm() {
  const current = getVal('currentPwd')
  const newPwd = getVal('newPwd')
  const confirm = getVal('confirmPwd')
  const btn = document.getElementById('changePwdBtn')
  
  const strength = checkPwdStrength(newPwd)
  
  const valid = current.length >= 1 &&
    strength >= 3 &&
    newPwd === confirm &&
    confirm.length > 0
  
  if (btn) {
    btn.disabled = !valid
    if (valid) btn.classList.remove('btn-disabled')
    else btn.classList.add('btn-disabled')
  }
}

// Change password
function changePassword() {
  const btn = document.getElementById('changePwdBtn')
  btn.textContent = 'Updating...'
  btn.disabled = true
  
  setTimeout(function() {
    // Clear fields
    setVal('currentPwd', '')
    setVal('newPwd', '')
    setVal('confirmPwd', '')
    
    // Reset strength bar
    const bar = document.getElementById('pwdStrengthBar')
    if(bar) bar.style.width = '0'
    
    const text = document.getElementById('pwdStrengthText')
    if(text) text.textContent = ''
    
    // Reset requirements
    document.querySelectorAll('.pwd-req').forEach(r => r.classList.remove('met'))
    
    btn.textContent = 'Update Password'
    btn.disabled = true
    btn.classList.add('btn-disabled')
    
    showToast('success', 'Password Updated!', 'Your password has been changed')
  }, 1500)
}

// Toggle password visibility
function togglePassword(inputId, btnId) {
  const input = document.getElementById(inputId)
  const btn = document.getElementById(btnId)
  if(!input || !btn) return
  
  if(input.type === 'password') {
    input.type = 'text'
    btn.textContent = '🙈'
  } else {
    input.type = 'password'
    btn.textContent = '👁'
  }
}

// Logout all sessions
function logoutAllSessions() {
  showToast('success', 'Sessions Cleared!', 'All other sessions logged out')
}

// Update document
function updateDocument() {
  showToast('warning', 'Coming Soon', 'Document update available in next version')
}

// Deactivate account
function deactivateAccount() {
  if(confirm('Are you sure you want to deactivate your account?\nYou can reactivate by logging in again.')) {
    showToast('warning', 'Account Deactivated', 'Contact admin to reactivate')
    setTimeout(function() {
      window.location = '../index.html'
    }, 2000)
  }
}

// Delete account
function deleteAccount() {
  if(confirm('PERMANENT ACTION!\n\nThis will delete your account and ALL data permanently.\n\nAre you absolutely sure?')) {
    if(confirm('Last warning!\nType "DELETE" to confirm.\n\nThis cannot be undone!')) {
      showToast('error', 'Account Deleted', 'Your account has been removed')
      setTimeout(function() {
        window.location = '../index.html'
      }, 2000)
    }
  }
}

// Helper functions
function getVal(id) {
  const el = document.getElementById(id)
  return el ? el.value : ''
}

function setVal(id, val) {
  const el = document.getElementById(id)
  if(el) el.value = val
}

function setEl(id, val) {
  const el = document.getElementById(id)
  if(el) el.textContent = val
}

// Toast
function showToast(type, title, message) {
  const container = document.getElementById('toastContainer')
  if(!container) return
  
  const icons = {
    success: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#16A34A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
    error: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#DC2626" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
    warning: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    info: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563EB" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>'
  }
  
  const toast = document.createElement('div')
  toast.className = 'toast toast-' + type
  toast.innerHTML = '<span style="display:flex;align-items:center;flex-shrink:0;margin-top:2px">' + (icons[type] || icons.info) + '</span>' +
    '<div>' +
    '<div class="toast-title">' + title + '</div>' +
    '<div class="toast-msg">' + message + '</div>' +
    '</div>' +
    '<button onclick="this.parentElement.remove()" class="toast-close">✕</button>'
  
  container.appendChild(toast)
  
  setTimeout(function() {
    toast.style.animation = 'slideOut .3s ease forwards'
    setTimeout(function() {
      toast.remove()
    }, 300)
  }, 3000)
}

// Add input listeners for password
document.addEventListener('DOMContentLoaded', function() {
  const confirmPwd = document.getElementById('confirmPwd')
  if(confirmPwd) {
    confirmPwd.addEventListener('input', validatePasswordForm)
  }
  
  const currentPwd = document.getElementById('currentPwd')
  if(currentPwd) {
    currentPwd.addEventListener('input', validatePasswordForm)
  }
})
