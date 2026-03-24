// Forgot Password Logic

let currentStep = 1;
let forgotTimerInterval;
let forgotTimeRemaining = 120; // 2 minutes
let forgotAttemptsRemaining = 3;
let userEmail = '';

const DEMO_OTP = '123456';

// Show specific step
function showStep(stepNumber) {
  currentStep = stepNumber;

  // Hide ALL step contents first
  document.querySelectorAll('.step-content').forEach(el => {
    el.classList.remove('active');
  });

  // Show only the target step
  const targetStep = document.getElementById('step-' + stepNumber);
  if (targetStep) {
    targetStep.classList.add('active');
  }

  // Update stepper UI
  for (let i = 1; i <= 4; i++) {
    const circle = document.getElementById('stepCircle' + i);
    const label = document.getElementById('stepLabel' + i);
    const line = document.getElementById('stepLine' + i);

    if (i < stepNumber) {
      // Done - steps before current
      if (circle) {
        circle.classList.remove('active');
        circle.classList.add('done');
        circle.textContent = '✓';
      }
      if (label) {
        label.classList.remove('active');
        label.classList.add('done');
      }
      if (line) {
        line.classList.add('done');
      }
    } else if (i === stepNumber) {
      // Active - current step
      if (circle) {
        circle.classList.remove('done');
        circle.classList.add('active');
        circle.textContent = i;
      }
      if (label) {
        label.classList.remove('done');
        label.classList.add('active');
      }
    } else {
      // Default - steps after current
      if (circle) {
        circle.classList.remove('active', 'done');
        circle.textContent = i;
      }
      if (label) {
        label.classList.remove('active', 'done');
      }
      if (line) {
        line.classList.remove('done');
      }
    }
  }

  // Step-specific initialization
  if (stepNumber === 1) {
    // Re-validate email when returning to step 1
    const emailInput = document.getElementById('forgotEmail');
    if (emailInput && emailInput.value.trim()) {
      validateEmailStep();
    }
  } else if (stepNumber === 2) {
    initForgotOTPBoxes();
    startForgotTimer(120);
  } else if (stepNumber === 3) {
    // Focus on new password field
    const newPasswordInput = document.getElementById('newPassword');
    if (newPasswordInput) {
      setTimeout(() => newPasswordInput.focus(), 100);
    }
  } else if (stepNumber === 4) {
    startRedirectCountdown();
  }
}

// Validate Email Step (while typing - only show success, no errors)
function validateEmailStep() {
  const emailInput = document.getElementById('forgotEmail');
  const sendOTPBtn = document.getElementById('sendOTPBtn');
  const feedback = document.getElementById('forgotEmailFeedback');

  const email = emailInput.value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (email.length === 0) {
    // Empty field - clear everything
    emailInput.classList.remove('error', 'success');
    feedback.textContent = '';
    feedback.className = 'feedback';
    sendOTPBtn.disabled = true;
    sendOTPBtn.classList.add('btn-disabled');
  } else if (emailRegex.test(email)) {
    // Valid email - show success and enable button
    emailInput.classList.remove('error');
    emailInput.classList.add('success');
    feedback.innerHTML = '<i data-lucide="check" style="width:16px;height:16px;color:#16A34A;vertical-align:middle;flex-shrink:0"></i> Valid email';
    feedback.className = 'feedback success';
    sendOTPBtn.disabled = false;
    sendOTPBtn.classList.remove('btn-disabled');
    if(typeof lucide !== 'undefined') lucide.createIcons();
  } else {
    // Invalid format - clear error styling but don't show error message
    emailInput.classList.remove('error', 'success');
    feedback.textContent = '';
    feedback.className = 'feedback';
    sendOTPBtn.disabled = true;
    sendOTPBtn.classList.add('btn-disabled');
  }
}

// Validate Email on Blur (when user leaves the field)
function validateEmailOnBlur() {
  const emailInput = document.getElementById('forgotEmail');
  const feedback = document.getElementById('forgotEmailFeedback');
  const email = emailInput.value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Only show error if user has typed something and it's invalid
  if (email.length > 0 && !emailRegex.test(email)) {
    emailInput.classList.add('error');
    emailInput.classList.remove('success');
    feedback.innerHTML = '<i data-lucide="alert-triangle" style="width:16px;height:16px;color:#F59E0B;vertical-align:middle;flex-shrink:0"></i> Please enter a valid email';
    feedback.className = 'feedback error';
    if(typeof lucide !== 'undefined') lucide.createIcons();
  } else if (email.length > 0 && emailRegex.test(email)) {
    // Revalidate to show success on blur
    validateEmailStep();
  }
}

// Send OTP
function sendOTP() {
  const emailInput = document.getElementById('forgotEmail');
  const sendOTPBtn = document.getElementById('sendOTPBtn');

  userEmail = emailInput.value.trim();

  // Show loading
  sendOTPBtn.disabled = true;
  sendOTPBtn.innerHTML = '<span style="opacity: 0;">Sending...</span>';
  sendOTPBtn.style.position = 'relative';

  const spinner = document.createElement('div');
  spinner.style.cssText = `
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 20px;
    height: 20px;
    border: 2px solid white;
    border-top-color: transparent;
    border-radius: 50%;
    animation: spin 0.6s linear infinite;
  `;
  sendOTPBtn.appendChild(spinner);

  // Simulate API call
  setTimeout(() => {
    sendOTPBtn.removeChild(spinner);
    sendOTPBtn.style.position = '';
    sendOTPBtn.innerHTML = 'Send OTP →';

    // Update display email with the entered email value
    const displayEmail = document.getElementById('displayEmail');
    const enteredEmail = document.getElementById('forgotEmail').value.trim();
    if (displayEmail) {
      displayEmail.textContent = enteredEmail;
    }

    showToast('success', 'OTP Sent!', 'Check your email for the verification code');
    
    // Move to step 2
    showStep(2);
  }, 1500);
}

// Initialize OTP boxes for forgot password
function initForgotOTPBoxes() {
  const boxes = document.querySelectorAll('#step-2 .otp-box');

  // Clear all boxes
  boxes.forEach(box => {
    box.value = '';
    box.classList.remove('filled', 'error', 'success-state');
  });

  // Auto focus first box
  if (boxes.length > 0) {
    boxes[0].focus();
  }

  boxes.forEach((box, index) => {
    // Remove old listeners by cloning
    const newBox = box.cloneNode(true);
    box.parentNode.replaceChild(newBox, box);
  });

  // Re-query after cloning
  const freshBoxes = document.querySelectorAll('#step-2 .otp-box');

  freshBoxes.forEach((box, index) => {
    // Type digit → move to next
    box.addEventListener('input', function(e) {
      const value = this.value;

      if (!/^\d$/.test(value)) {
        this.value = '';
        return;
      }

      if (value) {
        this.classList.add('filled');
      } else {
        this.classList.remove('filled');
      }

      if (value && index < freshBoxes.length - 1) {
        freshBoxes[index + 1].focus();
      }

      checkForgotOTPComplete();
    });

    // Backspace → move to previous
    box.addEventListener('keydown', function(e) {
      if (e.key === 'Backspace' && !this.value && index > 0) {
        freshBoxes[index - 1].focus();
        freshBoxes[index - 1].value = '';
        freshBoxes[index - 1].classList.remove('filled');
      }
    });

    // Paste support
    box.addEventListener('paste', function(e) {
      e.preventDefault();
      const pastedData = e.clipboardData.getData('text');
      const digits = pastedData.replace(/\D/g, '').slice(0, 6);

      digits.split('').forEach((digit, i) => {
        if (freshBoxes[i]) {
          freshBoxes[i].value = digit;
          freshBoxes[i].classList.add('filled');
        }
      });

      const lastIndex = Math.min(digits.length, freshBoxes.length) - 1;
      if (freshBoxes[lastIndex]) {
        freshBoxes[lastIndex].focus();
      }

      checkForgotOTPComplete();
    });

    // Only numbers
    box.addEventListener('keypress', function(e) {
      if (!/^\d$/.test(e.key)) {
        e.preventDefault();
      }
    });
  });
}

// Check if all OTP boxes filled
function checkForgotOTPComplete() {
  const boxes = document.querySelectorAll('#step-2 .otp-box');
  const allFilled = Array.from(boxes).every(box => box.value.length === 1);
  const verifyBtn = document.getElementById('verifyForgotBtn');

  if (allFilled && forgotAttemptsRemaining > 0) {
    verifyBtn.disabled = false;
    verifyBtn.classList.remove('btn-disabled');
  } else {
    verifyBtn.disabled = true;
    verifyBtn.classList.add('btn-disabled');
  }
}

// Start timer
function startForgotTimer(seconds) {
  forgotTimeRemaining = seconds;
  const timerText = document.getElementById('forgotTimerText');
  const timerRing = document.getElementById('forgotTimerRing');
  const resendBtn = document.getElementById('forgotResendBtn');
  const expiredBanner = document.getElementById('forgotExpiredBanner');

  // Hide expired banner
  if (expiredBanner) {
    expiredBanner.classList.remove('show');
  }

  // Disable resend
  resendBtn.disabled = true;

  clearInterval(forgotTimerInterval);

  forgotTimerInterval = setInterval(() => {
    forgotTimeRemaining--;

    const minutes = Math.floor(forgotTimeRemaining / 60);
    const secs = forgotTimeRemaining % 60;
    const display = `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    timerText.textContent = display;

    resendBtn.textContent = `Resend OTP (${display})`;

    // Update SVG ring
    const totalSeconds = 120;
    const circumference = 226;
    const offset = circumference - (forgotTimeRemaining / totalSeconds) * circumference;
    timerRing.style.strokeDashoffset = offset;

    // Color changes
    if (forgotTimeRemaining > 60) {
      timerRing.classList.remove('timer-orange', 'timer-red');
      timerRing.classList.add('timer-blue');
    } else if (forgotTimeRemaining > 30) {
      timerRing.classList.remove('timer-blue', 'timer-red');
      timerRing.classList.add('timer-orange');
    } else {
      timerRing.classList.remove('timer-blue', 'timer-orange');
      timerRing.classList.add('timer-red');
    }

    // Warning at 30 seconds
    if (forgotTimeRemaining === 30) {
      showToast('warning', 'Time Running Out', 'OTP expires in 30 seconds');
    }

    // Expired
    if (forgotTimeRemaining <= 0) {
      clearInterval(forgotTimerInterval);
      timerText.textContent = '00:00';
      resendBtn.disabled = false;
      resendBtn.textContent = 'Resend OTP';

      if (expiredBanner) {
        expiredBanner.classList.add('show');
      }

      const verifyBtn = document.getElementById('verifyForgotBtn');
      verifyBtn.disabled = true;
      verifyBtn.classList.add('btn-disabled');

      showToast('error', 'OTP Expired', 'Please request a new OTP');
    }
  }, 1000);
}

// Resend OTP
function resendForgotOTP() {
  // Clear boxes
  const boxes = document.querySelectorAll('#step-2 .otp-box');
  boxes.forEach(box => {
    box.value = '';
    box.classList.remove('filled', 'error', 'success-state');
  });

  if (boxes.length > 0) {
    boxes[0].focus();
  }

  // Reset attempts
  forgotAttemptsRemaining = 3;
  updateForgotAttempts(3);

  // Restart timer
  startForgotTimer(120);

  showToast('success', 'OTP Sent!', 'Check your email for the new code');

  const expiredBanner = document.getElementById('forgotExpiredBanner');
  if (expiredBanner) {
    expiredBanner.classList.remove('show');
  }
}

// Verify OTP
function verifyForgotOTP() {
  const boxes = document.querySelectorAll('#step-2 .otp-box');
  const verifyBtn = document.getElementById('verifyForgotBtn');

  const otp = Array.from(boxes).map(box => box.value).join('');

  if (otp.length !== 6) {
    showToast('error', 'Invalid OTP', 'Please enter all 6 digits');
    return;
  }

  // Show loading
  verifyBtn.disabled = true;
  verifyBtn.innerHTML = '<span style="opacity: 0;">Verifying...</span>';
  verifyBtn.style.position = 'relative';

  const spinner = document.createElement('div');
  spinner.style.cssText = `
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 20px;
    height: 20px;
    border: 2px solid white;
    border-top-color: transparent;
    border-radius: 50%;
    animation: spin 0.6s linear infinite;
  `;
  verifyBtn.appendChild(spinner);

  setTimeout(() => {
    verifyBtn.removeChild(spinner);
    verifyBtn.style.position = '';

    if (otp === DEMO_OTP) {
      // SUCCESS
      verifyBtn.style.background = '#16A34A';
      verifyBtn.innerHTML = '✓ Verified Successfully';

      boxes.forEach(box => {
        box.classList.remove('error');
        box.classList.add('success-state');
      });

      clearInterval(forgotTimerInterval);

      showToast('success', 'OTP Verified!', 'Now set your new password');

      setTimeout(() => {
        showStep(3);
      }, 1000);

    } else {
      // ERROR
      forgotAttemptsRemaining--;
      updateForgotAttempts(forgotAttemptsRemaining);

      boxes.forEach(box => {
        box.classList.add('error');
        setTimeout(() => {
          box.classList.remove('error');
        }, 400);
      });

      showToast('error', 'Invalid OTP', `Incorrect code. ${forgotAttemptsRemaining} attempts remaining`);

      verifyBtn.disabled = false;
      verifyBtn.innerHTML = 'Verify OTP →';
      verifyBtn.style.background = '';

      boxes.forEach(box => {
        box.value = '';
        box.classList.remove('filled');
      });

      boxes[0].focus();

      if (forgotAttemptsRemaining <= 0) {
        verifyBtn.disabled = true;
        verifyBtn.classList.add('btn-disabled');
        showToast('error', 'Too Many Attempts', 'Please request a new OTP');
      }
    }
  }, 1500);
}

// Update attempts text
function updateForgotAttempts(count) {
  const attemptsText = document.getElementById('forgotAttempts');

  if (count <= 0) {
    attemptsText.innerHTML = '<span class="attempts-warning">No attempts remaining</span>';
  } else if (count === 1) {
    attemptsText.innerHTML = '<span class="attempts-warning">1 attempt remaining</span>';
  } else {
    attemptsText.textContent = `${count} attempts remaining`;
  }
}

// Validate Password Step
function validatePasswordStep() {
  const newPassword = document.getElementById('newPassword').value;
  const confirmPassword = document.getElementById('confirmNewPassword').value;
  const resetBtn = document.getElementById('resetBtn');

  // Check new password strength
  const hasLength = newPassword.length >= 8;
  const hasUpper = /[A-Z]/.test(newPassword);
  const hasNumber = /[0-9]/.test(newPassword);

  // Update requirements
  const reqLength = document.getElementById('req-length');
  const reqUpper = document.getElementById('req-upper');
  const reqNumber = document.getElementById('req-number');

  if (hasLength) {
    reqLength.classList.add('met');
  } else {
    reqLength.classList.remove('met');
  }

  if (hasUpper) {
    reqUpper.classList.add('met');
  } else {
    reqUpper.classList.remove('met');
  }

  if (hasNumber) {
    reqNumber.classList.add('met');
  } else {
    reqNumber.classList.remove('met');
  }

  // Update strength bar
  const strengthBar = document.getElementById('newPasswordStrengthBar');
  const strengthText = document.getElementById('newPasswordStrengthText');

  let strength = '';
  if (newPassword.length === 0) {
    strength = '';
  } else if (newPassword.length <= 5) {
    strength = 'weak';
  } else if (newPassword.length <= 7) {
    strength = 'medium';
  } else if (hasLength && hasUpper && hasNumber) {
    strength = 'strong';
  } else {
    strength = 'medium';
  }

  strengthBar.className = 'strength-bar';
  strengthText.className = 'strength-text';

  if (strength) {
    strengthBar.classList.add(strength);
    strengthText.classList.add(strength);
    strengthText.textContent = strength.charAt(0).toUpperCase() + strength.slice(1);
  } else {
    strengthText.textContent = '';
  }

  // Check if passwords match
  const confirmFeedback = document.getElementById('confirmNewPasswordFeedback');
  const confirmInput = document.getElementById('confirmNewPassword');

  let passwordsMatch = false;

  if (confirmPassword.length > 0) {
    if (confirmPassword === newPassword) {
      confirmInput.classList.remove('error');
      confirmInput.classList.add('success');
      confirmFeedback.innerHTML = '<i data-lucide="check" style="width:16px;height:16px;color:#16A34A;vertical-align:middle;flex-shrink:0"></i> Passwords match';
      confirmFeedback.className = 'feedback success';
      passwordsMatch = true;
      if(typeof lucide !== 'undefined') lucide.createIcons();
    } else {
      confirmInput.classList.add('error');
      confirmInput.classList.remove('success');
      confirmFeedback.innerHTML = '<i data-lucide="alert-triangle" style="width:16px;height:16px;color:#F59E0B;vertical-align:middle;flex-shrink:0"></i> Passwords do not match';
      confirmFeedback.className = 'feedback error';
      passwordsMatch = false;
      if(typeof lucide !== 'undefined') lucide.createIcons();
    }
  } else {
    confirmInput.classList.remove('error', 'success');
    confirmFeedback.textContent = '';
    confirmFeedback.className = 'feedback';
  }

  // Enable/disable reset button
  const newPasswordValid = hasLength && hasUpper && hasNumber;

  if (newPasswordValid && passwordsMatch) {
    resetBtn.disabled = false;
    resetBtn.classList.remove('btn-disabled');
  } else {
    resetBtn.disabled = true;
    resetBtn.classList.add('btn-disabled');
  }
}

// Reset Password
function resetPassword() {
  const resetBtn = document.getElementById('resetBtn');

  // Show loading
  resetBtn.disabled = true;
  resetBtn.innerHTML = '<span style="opacity: 0;">Resetting...</span>';
  resetBtn.style.position = 'relative';

  const spinner = document.createElement('div');
  spinner.style.cssText = `
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 20px;
    height: 20px;
    border: 2px solid white;
    border-top-color: transparent;
    border-radius: 50%;
    animation: spin 0.6s linear infinite;
  `;
  resetBtn.appendChild(spinner);

  setTimeout(() => {
    resetBtn.removeChild(spinner);
    resetBtn.style.position = '';

    showToast('success', 'Password Reset!', 'Your password has been successfully reset');
    showStep(4);
  }, 1500);
}

// Start redirect countdown
function startRedirectCountdown() {
  let countdown = 3;
  const countdownEl = document.getElementById('redirectCountdown');

  const countdownInterval = setInterval(() => {
    countdown--;
    if (countdown > 0) {
      countdownEl.innerHTML = `Redirecting to login in <strong>${countdown}</strong> seconds...`;
    } else {
      clearInterval(countdownInterval);
      window.location.href = 'login.html';
    }
  }, 1000);
}

// Toggle password visibility
function toggleForgotPassword(inputId, btnId) {
  const input = document.getElementById(inputId);
  const btn = document.getElementById(btnId);

  if (input.type === 'password') {
    input.type = 'text';
    btn.innerHTML = '<i data-lucide="eye" style="width:18px;height:18px;color:#2563EB;vertical-align:middle;flex-shrink:0"></i>';
  } else {
    input.type = 'password';
    btn.innerHTML = '<i data-lucide="eye-off" style="width:18px;height:18px;vertical-align:middle;flex-shrink:0"></i>';
  }
  
  if(typeof lucide !== 'undefined') {
    lucide.createIcons({els: btn.querySelectorAll('[data-lucide]')});
  }
}

// Show toast
function showToast(type, title, message) {
  const container = document.getElementById('toastContainer');

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;

  const icons = {
    success: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#16A34A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
    error: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#DC2626" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
    warning: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>'
  };

  toast.innerHTML = `
    <span style="display:flex;align-items:center;flex-shrink:0;margin-top:2px">${icons[type] || icons.warning}</span>
    <div class="toast-content">
      <div class="toast-title">${title}</div>
      <div class="toast-msg">${message}</div>
    </div>
    <button class="toast-close">×</button>
  `;

  container.appendChild(toast);

  const closeBtn = toast.querySelector('.toast-close');
  closeBtn.addEventListener('click', () => {
    removeToast(toast);
  });

  setTimeout(() => {
    removeToast(toast);
  }, 3000);
}

// Remove toast
function removeToast(toast) {
  toast.classList.add('removing');
  setTimeout(() => {
    if (toast.parentNode) {
      toast.parentNode.removeChild(toast);
    }
  }, 300);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
  // Initialize to step 1
  showStep(1);

  // Step 1: Email validation
  const forgotEmail = document.getElementById('forgotEmail');
  if (forgotEmail) {
    forgotEmail.addEventListener('input', validateEmailStep);
    forgotEmail.addEventListener('blur', validateEmailOnBlur);
  }

  // Step 1: Send OTP button
  const sendOTPBtn = document.getElementById('sendOTPBtn');
  if (sendOTPBtn) {
    sendOTPBtn.addEventListener('click', sendOTP);
  }

  // Step 2: Resend button
  const forgotResendBtn = document.getElementById('forgotResendBtn');
  if (forgotResendBtn) {
    forgotResendBtn.addEventListener('click', resendForgotOTP);
  }

  // Step 2: Verify OTP button
  const verifyForgotBtn = document.getElementById('verifyForgotBtn');
  if (verifyForgotBtn) {
    verifyForgotBtn.addEventListener('click', verifyForgotOTP);
  }

  // Step 2: Edit email link
  const editEmailLink = document.getElementById('editEmailLink');
  if (editEmailLink) {
    editEmailLink.addEventListener('click', function(e) {
      e.preventDefault();
      showStep(1);
    });
  }

  // Step 3: Password validation
  const newPassword = document.getElementById('newPassword');
  const confirmNewPassword = document.getElementById('confirmNewPassword');

  if (newPassword) {
    newPassword.addEventListener('input', validatePasswordStep);
  }

  if (confirmNewPassword) {
    confirmNewPassword.addEventListener('input', validatePasswordStep);
  }

  // Step 3: Reset password button
  const resetBtn = document.getElementById('resetBtn');
  if (resetBtn) {
    resetBtn.addEventListener('click', resetPassword);
  }

  // Step 4: Back to login button
  const backToLoginBtn = document.getElementById('backToLoginBtn');
  if (backToLoginBtn) {
    backToLoginBtn.addEventListener('click', function() {
      window.location.href = 'login.html';
    });
  }

  // Password toggles
  const toggleNewPassword = document.getElementById('toggleNewPassword');
  if (toggleNewPassword) {
    toggleNewPassword.addEventListener('click', function() {
      toggleForgotPassword('newPassword', 'toggleNewPassword');
    });
  }

  const toggleConfirmNewPassword = document.getElementById('toggleConfirmNewPassword');
  if (toggleConfirmNewPassword) {
    toggleConfirmNewPassword.addEventListener('click', function() {
      toggleForgotPassword('confirmNewPassword', 'toggleConfirmNewPassword');
    });
  }
});
