// Login Page Logic

let currentRole = 'passenger';

// Demo credentials
const demoCredentials = {
  passenger: {
    email: 'user@buspass.in',
    password: 'User@1234',
    redirect: 'dashboard.html'
  },
  conductor: {
    email: 'conductor@buspass.in',
    password: 'Conductor@1234',
    redirect: '../conductor/dashboard.html'
  },
  admin: {
    email: 'admin@buspass.in',
    password: 'Admin@1234',
    redirect: '../admin/dashboard.html'
  }
};

// Initialize login form
function initLoginForm() {
  const emailInput = document.getElementById('loginEmail');
  const passwordInput = document.getElementById('loginPassword');
  const loginBtn = document.getElementById('loginBtn');
  const roleTabs = document.querySelectorAll('.role-tab');
  const demoHint = document.getElementById('demoHint');

  // Role tab switching
  roleTabs.forEach(tab => {
    tab.addEventListener('click', function() {
      // Remove active from all tabs
      roleTabs.forEach(t => t.classList.remove('active'));
      
      // Add active to clicked tab
      this.classList.add('active');
      
      // Update current role
      currentRole = this.getAttribute('data-role');
      
      // Update demo hint
      updateDemoHint(currentRole);
    });
  });

  // Email validation
  emailInput.addEventListener('input', function() {
    validateLoginForm();
  });

  emailInput.addEventListener('blur', function() {
    if (this.value.trim().length > 0) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(this.value.trim())) {
        this.classList.add('error');
        this.classList.remove('success');
      } else {
        this.classList.remove('error');
        this.classList.add('success');
      }
    }
  });

  // Password validation
  passwordInput.addEventListener('input', function() {
    validateLoginForm();
  });

  passwordInput.addEventListener('blur', function() {
    if (this.value.length > 0) {
      if (this.value.length < 8) {
        this.classList.add('error');
        this.classList.remove('success');
      } else {
        this.classList.remove('error');
        this.classList.add('success');
      }
    }
  });

  // Form submission
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
      e.preventDefault();
      handleLogin();
    });
  }
}

// Update demo hint based on role
function updateDemoHint(role) {
  const demoHint = document.getElementById('demoHint');
  const creds = demoCredentials[role];
  
  demoHint.innerHTML = `
    <div><i data-lucide="mail" style="width:18px;height:18px;vertical-align:middle;flex-shrink:0"></i> Demo: ${creds.email}</div>
    <div><i data-lucide="lock" style="width:18px;height:18px;vertical-align:middle;flex-shrink:0"></i> Password: ${creds.password}</div>
  `;
  
  if(typeof lucide !== 'undefined') lucide.createIcons();
}

// Validate login form
function validateLoginForm() {
  const emailInput = document.getElementById('loginEmail');
  const passwordInput = document.getElementById('loginPassword');
  const loginBtn = document.getElementById('loginBtn');

  const email = emailInput.value.trim();
  const password = passwordInput.value;

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const emailValid = email.length > 0 && emailRegex.test(email);

  // Password validation
  const passwordValid = password.length >= 8;

  // Enable/disable button
  if (emailValid && passwordValid) {
    loginBtn.disabled = false;
    loginBtn.classList.remove('btn-disabled');
  } else {
    loginBtn.disabled = true;
    loginBtn.classList.add('btn-disabled');
  }
}

// Handle login
function handleLogin() {
  const emailInput = document.getElementById('loginEmail');
  const passwordInput = document.getElementById('loginPassword');
  const loginBtn = document.getElementById('loginBtn');
  const loginCard = document.getElementById('loginCard');
  const errorBanner = document.getElementById('errorBanner');

  const email = emailInput.value.trim();
  const password = passwordInput.value;

  // Hide error banner
  errorBanner.classList.remove('show');

  // Show loading spinner
  loginBtn.disabled = true;
  loginBtn.innerHTML = '<span style="opacity: 0;">Signing in...</span>';
  loginBtn.style.position = 'relative';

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
  loginBtn.appendChild(spinner);

  // Simulate login after 1.5 seconds
  setTimeout(() => {
    // Remove spinner
    loginBtn.removeChild(spinner);
    loginBtn.style.position = '';

    // Check credentials
    const creds = demoCredentials[currentRole];
    
    if (email === creds.email && password === creds.password) {
      // SUCCESS
      loginBtn.style.background = '#16A34A';
      loginBtn.innerHTML = '✓ Redirecting...';
      
      showToast('success', 'Login Successful', `Welcome back!`);

      // Redirect after 2 seconds
      setTimeout(() => {
        window.location.href = creds.redirect;
      }, 2000);

    } else {
      // ERROR
      loginBtn.disabled = false;
      loginBtn.innerHTML = 'Sign In →';
      loginBtn.style.background = '';

      // Shake animation
      loginCard.classList.add('form-shake');
      setTimeout(() => {
        loginCard.classList.remove('form-shake');
      }, 400);

      // Show error banner
      errorBanner.classList.add('show');

      // Show error toast
      showToast('error', 'Login Failed', 'Invalid email or password. Please try again.');

      // Add error state to inputs
      emailInput.classList.add('error');
      passwordInput.classList.add('error');
    }
  }, 1500);
}

// Toggle password visibility
function togglePassword() {
  const passwordInput = document.getElementById('loginPassword');
  const toggleBtn = document.getElementById('togglePasswordBtn');
  
  if (passwordInput.type === 'password') {
    passwordInput.type = 'text';
    toggleBtn.innerHTML = '<i data-lucide="eye" style="width:18px;height:18px;color:#2563EB;vertical-align:middle;flex-shrink:0"></i>';
  } else {
    passwordInput.type = 'password';
    toggleBtn.innerHTML = '<i data-lucide="eye-off" style="width:18px;height:18px;vertical-align:middle;flex-shrink:0"></i>';
  }
  
  if(typeof lucide !== 'undefined') {
    lucide.createIcons({els: toggleBtn.querySelectorAll('[data-lucide]')});
  }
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

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
  initLoginForm();
  updateDemoHint('passenger');
});
