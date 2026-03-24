// Dashboard JavaScript

// Initialize dashboard
function initDashboard() {
  // Animate stat counters
  const daysCounter = document.getElementById('daysCounter');
  const renewalsCounter = document.getElementById('renewalsCounter');

  if (daysCounter) {
    animateCounter(daysCounter, 47, 1500);
  }

  if (renewalsCounter) {
    animateCounter(renewalsCounter, 2, 1000);
  }

  // Show welcome toast
  setTimeout(() => {
    showToast('success', 'Welcome Back!', 'Your pass is active and valid');
  }, 500);
}

// Animate counter
function animateCounter(element, target, duration) {
  const start = 0;
  const increment = target / (duration / 16); // 60fps
  let current = start;

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = target;
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(current);
    }
  }, 16);
}

// Toggle sidebar (mobile)
function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');

  if (sidebar && overlay) {
    sidebar.classList.toggle('open');
    overlay.classList.toggle('show');
  }
}

// Toggle notifications dropdown
function toggleNotifications() {
  const dropdown = document.getElementById('notifDropdown');
  if (!dropdown) return;
  const isOpen = dropdown.classList.contains('open');
  if (isOpen) {
    dropdown.style.opacity = '0';
    dropdown.style.transform = 'translateY(-8px) scale(0.97)';
    setTimeout(() => {
      dropdown.classList.remove('open');
      dropdown.style.opacity = '';
      dropdown.style.transform = '';
    }, 200);
  } else {
    dropdown.classList.add('open');
  }
}

// Toggle user dropdown
function toggleUserDropdown() {
  const dropdown = document.getElementById('userDropdown')
  const user = document.getElementById('topbarUser')
  const isOpen = dropdown.classList.contains('dropdown-visible')
  if (isOpen) {
    dropdown.classList.remove('dropdown-visible')
    dropdown.classList.add('dropdown-hidden')
    user && user.classList.remove('open')
    setTimeout(() => { dropdown.style.display = 'none' }, 200)
  } else {
    dropdown.style.display = 'block'
    requestAnimationFrame(() => {
      dropdown.classList.remove('dropdown-hidden')
      dropdown.classList.add('dropdown-visible')
      user && user.classList.add('open')
    })
  }
}

// Set active page
function setActivePage(pageName) {
  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach(item => {
    item.classList.remove('active');
    if (item.getAttribute('href') === pageName) {
      item.classList.add('active');
    }
  });
}

// Show toast notification
function showToast(type, title, message) {
  const container = document.getElementById('toastContainer');

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;

  const icons = {
    success: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#16A34A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
    error: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#DC2626" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
    warning: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    info: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563EB" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>'
  };

  toast.innerHTML = `
    <span style="display:flex;align-items:center;flex-shrink:0;margin-top:2px">${icons[type] || icons.info}</span>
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

// Mark all notifications as read
function markAllNotificationsRead() {
  const unreadItems = document.querySelectorAll('.notif-item.unread');
  unreadItems.forEach(item => {
    item.classList.remove('unread');
  });

  const notifDot = document.querySelector('.notif-dot');
  if (notifDot) {
    notifDot.style.display = 'none';
  }

  showToast('success', 'Notifications', 'All notifications marked as read');
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
  initDashboard();

  // Hamburger menu (mobile)
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', toggleSidebar);
  }

  // Sidebar overlay (mobile)
  const sidebarOverlay = document.getElementById('sidebarOverlay');
  if (sidebarOverlay) {
    sidebarOverlay.addEventListener('click', toggleSidebar);
  }

  // Notification button
  const notifBtn = document.getElementById('notifBtn');
  if (notifBtn) {
    notifBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      toggleNotifications();
    });
  }

  // Mark all read button
  const markAllRead = document.getElementById('markAllRead');
  if (markAllRead) {
    markAllRead.addEventListener('click', function(e) {
      e.stopPropagation();
      markAllNotificationsRead();
    });
  }

  // Close notification dropdown when clicking outside
  document.addEventListener('click', function(e) {
    const notifDropdown = document.getElementById('notifDropdown');
    const notifBtn = document.getElementById('notifBtn');

    if (notifDropdown && notifBtn) {
      if (!notifDropdown.contains(e.target) && !notifBtn.contains(e.target)) {
        if (notifDropdown.classList.contains('open')) {
          notifDropdown.style.opacity = '0';
          notifDropdown.style.transform = 'translateY(-8px) scale(0.97)';
          setTimeout(() => {
            notifDropdown.classList.remove('open');
            notifDropdown.style.opacity = '';
            notifDropdown.style.transform = '';
          }, 200);
        }
      }
    }
    
    // Close user dropdown when clicking outside
    const userDropdown = document.getElementById('userDropdown')
    const topbarUser = document.getElementById('topbarUser')
    
    if (userDropdown && topbarUser) {
      if (!userDropdown.contains(e.target) && !topbarUser.contains(e.target)) {
        userDropdown.classList.remove('dropdown-visible')
        userDropdown.classList.add('dropdown-hidden')
        topbarUser.classList.remove('open')
        setTimeout(() => { userDropdown.style.display = 'none' }, 200)
      }
    }
  });

  // Update topbar date
  const topbarSubtitle = document.querySelector('.topbar-subtitle');
  if (topbarSubtitle) {
    const now = new Date();
    const options = { weekday: 'long', day: 'numeric', month: 'short', year: 'numeric' };
    const dateStr = now.toLocaleDateString('en-US', options);
    topbarSubtitle.textContent = dateStr;
  }
});
