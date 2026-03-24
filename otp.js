// OTP Verification Logic

let timerInterval;
let timeRemaining = 60; // 1 minute in seconds
let attemptsRemaining = 3;

// Initialize OTP boxes
function initOTPBoxes() {
  const boxes = document.querySelectorAll('.otp-box');
  
  // Auto focus first box on load
  if (boxes.length > 0) {
    boxes[0].focus();
  }

  boxes.forEach((box, index) => {
    // Type digit → move to next box
    box.addEventListener('input', function(e) {
      const value = this.value;
      
      // Only accept numbers
      if (!/^\d$/.test(value)) {
        this.value = '';
        return;
      }

      // Add filled class
      if (value) {
        this.classList.add('filled');
      } else {
        this.classList.remove('filled');
      }

      // Move to next box
      if (value && index < boxes.length - 1) {
        boxes[index + 1].focus();
      }

      // Check if all boxes filled
      checkOTPComplete();
    });

    // Backspace → move to previous box
    box.addEventListener('keydown', function(e) {
      if (e.key === 'Backspace' && !this.value && index > 0) {
        boxes[index - 1].focus();
        boxes[index - 1].value = '';
        boxes[index - 1].classList.remove('filled');
      }
    });

    // Paste → fill all 6 boxes
    box.addEventListener('paste', function(e) {
      e.preventDefault();
      const pastedData = e.clipboardData.getData('text');
      const digits = pastedData.replace(/\D/g, '').slice(0, 6);
      
      digits.split('').forEach((digit, i) => {
        if (boxes[i]) {
          boxes[i].value = digit;
          boxes[i].classList.add('filled');
        }
      });

      // Focus last filled box or first empty
      const lastIndex = Math.min(digits.length, boxes.length) - 1;
      if (boxes[lastIndex]) {
        boxes[lastIndex].focus();
      }

      checkOTPComplete();
    });

    // Only accept 0-9 numbers
    box.addEventListener('keypress', function(e) {
      if (!/^\d$/.test(e.key)) {
        e.preventDefault();
      }
    });
  });
}

// Check if all OTP boxes are filled
function checkOTPComplete() {
  const boxes = document.querySelectorAll('.otp-box');
  const allFilled = Array.from(boxes).every(box => box.value.length === 1);
  const verifyBtn = document.getElementById('verifyBtn');
  
  if (allFilled && attemptsRemaining > 0) {
    verifyBtn.disabled = false;
    verifyBtn.classList.remove('btn-disabled');
  } else {
    verifyBtn.disabled = true;
    verifyBtn.classList.add('btn-disabled');
  }
}

// Start timer
function startTimer(seconds) {
  timeRemaining = seconds;
  const timerText = document.querySelector('.timer-text');
  const timerRing = document.querySelector('.timer-ring');
  const resendBtn = document.getElementById('resendBtn');
  const expiredBanner = document.querySelector('.otp-expired-banner');
  
  // Hide expired banner
  if (expiredBanner) {
    expiredBanner.classList.remove('show');
  }

  // Disable resend button
  resendBtn.disabled = true;
  
  clearInterval(timerInterval);
  
  timerInterval = setInterval(() => {
    timeRemaining--;
    
    // Update display
    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;
    const display = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    timerText.textContent = display;
    
    // Update resend button text
    resendBtn.textContent = `Resend OTP (${display})`;
    
    // Update circular SVG stroke animation
    const totalSeconds = 60;
    const circumference = 226;
    const offset = circumference - (timeRemaining / totalSeconds) * circumference;
    timerRing.style.strokeDashoffset = offset;
    
    // Update color based on time remaining
    if (timeRemaining > 30) {
      timerRing.classList.remove('timer-orange', 'timer-red');
      timerRing.classList.add('timer-blue');
    } else if (timeRemaining > 15) {
      timerRing.classList.remove('timer-blue', 'timer-red');
      timerRing.classList.add('timer-orange');
    } else {
      timerRing.classList.remove('timer-blue', 'timer-orange');
      timerRing.classList.add('timer-red');
    }
    
    // Show warning toast at 15 seconds
    if (timeRemaining === 15) {
      showToast('warning', 'Time Running Out', 'OTP expires in 15 seconds');
    }
    
    // Timer expired
    if (timeRemaining <= 0) {
      clearInterval(timerInterval);
      timerText.textContent = '00:00';
      resendBtn.disabled = false;
      resendBtn.textContent = 'Resend OTP';
      
      // Show expired banner
      if (expiredBanner) {
        expiredBanner.classList.add('show');
      }
      
      // Disable verify button
      const verifyBtn = document.getElementById('verifyBtn');
      verifyBtn.disabled = true;
      verifyBtn.classList.add('btn-disabled');
      
      showToast('error', 'OTP Expired', 'Please request a new OTP');
    }
  }, 1000);
}

// Reset timer
function resetTimer() {
  // Clear all OTP boxes
  const boxes = document.querySelectorAll('.otp-box');
  boxes.forEach(box => {
    box.value = '';
    box.classList.remove('filled', 'error', 'success-state');
  });
  
  // Focus first box
  if (boxes.length > 0) {
    boxes[0].focus();
  }
  
  // Restart timer
  startTimer(60);
  
  // Show success toast
  showToast('success', 'OTP Sent!', 'Check your email for the new code');
  
  // Hide expired banner
  const expiredBanner = document.querySelector('.otp-expired-banner');
  if (expiredBanner) {
    expiredBanner.classList.remove('show');
  }
}

// Verify OTP
function verifyOTP() {
  const boxes = document.querySelectorAll('.otp-box');
  const verifyBtn = document.getElementById('verifyBtn');
  const successBanner = document.querySelector('.otp-success-banner');
  
  // Get all 6 digits
  const otp = Array.from(boxes).map(box => box.value).join('');
  
  if (otp.length !== 6) {
    showToast('error', 'Invalid OTP', 'Please enter all 6 digits');
    return;
  }
  
  // Show loading spinner on button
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
  
  // Simulate verification after 1.5 seconds
  setTimeout(() => {
    // Remove spinner
    verifyBtn.removeChild(spinner);
    verifyBtn.style.position = '';
    
    // Simulate success/error (for demo, "123456" is correct)
    if (otp === '123456') {
      // SUCCESS
      verifyBtn.style.background = '#16A34A';
      verifyBtn.innerHTML = '✓ Verified Successfully';
      
      // Add success state to boxes
      boxes.forEach(box => {
        box.classList.remove('error');
        box.classList.add('success-state');
      });
      
      // Show success banner
      if (successBanner) {
        successBanner.classList.add('show');
      }
      
      // Stop timer
      clearInterval(timerInterval);
      
      // Redirect to login after 2 seconds
      setTimeout(() => {
        window.location.href = 'login.html';
      }, 2000);
      
    } else {
      // ERROR
      attemptsRemaining--;
      updateAttemptsText(attemptsRemaining);
      
      // Shake animation on boxes
      boxes.forEach(box => {
        box.classList.add('error');
        setTimeout(() => {
          box.classList.remove('error');
        }, 400);
      });
      
      // Show error banner
      showToast('error', 'Invalid OTP', `Incorrect code. ${attemptsRemaining} attempts remaining`);
      
      // Reset button
      verifyBtn.disabled = false;
      verifyBtn.innerHTML = 'Verify & Continue →';
      verifyBtn.style.background = '';
      
      // Clear boxes
      boxes.forEach(box => {
        box.value = '';
        box.classList.remove('filled');
      });
      
      // Focus first box
      boxes[0].focus();
      
      // Check if attempts exhausted
      if (attemptsRemaining <= 0) {
        verifyBtn.disabled = true;
        verifyBtn.classList.add('btn-disabled');
        showToast('error', 'Too Many Attempts', 'Please request a new OTP');
      }
    }
  }, 1500);
}

// Show toast notification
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
  
  // Close button
  const closeBtn = toast.querySelector('.toast-close');
  closeBtn.addEventListener('click', () => {
    removeToast(toast);
  });
  
  // Auto dismiss after 3 seconds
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

// Update attempts text
function updateAttemptsText(count) {
  const attemptsText = document.getElementById('attemptsText');
  
  if (count <= 0) {
    attemptsText.innerHTML = '<span class="attempts-warning">No attempts remaining</span>';
  } else if (count === 1) {
    attemptsText.innerHTML = '<span class="attempts-warning">1 attempt remaining</span>';
  } else {
    attemptsText.textContent = `${count} attempts remaining`;
  }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
  initOTPBoxes();
  startTimer(60);
  
  // Get email from sessionStorage
  const email = sessionStorage.getItem('pendingEmail') || 'your@email.com';
  const emailElements = document.querySelectorAll('.otp-email');
  emailElements.forEach(el => {
    el.textContent = email;
  });
});
