// Payment Page JavaScript

let selectedFile = null;

// Initialize payment page
function initPayment() {
  // Load pass details (demo data)
  loadPassDetails();
  
  // Initialize file upload
  initFileUpload();
  
  // Mobile sidebar toggle
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const sidebarOverlay = document.getElementById('sidebarOverlay');
  
  if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', toggleSidebar);
  }
  
  if (sidebarOverlay) {
    sidebarOverlay.addEventListener('click', toggleSidebar);
  }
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

// Load pass details
function loadPassDetails() {
  // Demo data - in real app, this would come from URL params or API
  const passData = {
    id: 'BP-2025-00756',
    route: 'Surat → Navsari',
    busType: 'Local',
    duration: '1 Month',
    validPeriod: '1 Jan 2025 – 31 Jan 2025',
    type: 'Student',
    amount: '₹140'
  };
  
  // Populate pass details
  document.getElementById('passId').textContent = passData.id;
  document.getElementById('passRoute').textContent = passData.route;
  document.getElementById('passBusType').textContent = passData.busType;
  document.getElementById('passDuration').textContent = passData.duration;
  document.getElementById('passValidPeriod').textContent = passData.validPeriod;
  document.getElementById('passType').textContent = passData.type;
  document.getElementById('passAmount').textContent = passData.amount;
  
  // Set QR amount display
  const qrAmount = document.getElementById('qrAmount');
  if (qrAmount) {
    qrAmount.textContent = passData.amount;
  }
  
  // Also set in success screen
  document.getElementById('successPassId').textContent = passData.id;
  document.getElementById('successAmount').textContent = passData.amount;
}

// Initialize file upload
function initFileUpload() {
  const uploadArea = document.getElementById('uploadArea');
  
  // Drag and drop support
  uploadArea.addEventListener('dragover', function(e) {
    e.preventDefault();
    uploadArea.classList.add('dragover');
  });
  
  uploadArea.addEventListener('dragleave', function(e) {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
  });
  
  uploadArea.addEventListener('drop', function(e) {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      const fileInput = document.getElementById('screenshotInput');
      fileInput.files = files;
      handleFileSelect(fileInput);
    }
  });
}

// Handle file selection
function handleFileSelect(input) {
  const file = input.files[0];
  
  if (!file) return;
  
  // Validate file type
  const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'application/pdf'];
  if (!validTypes.includes(file.type)) {
    showToast('error', 'Invalid File Type', 'Please upload JPG, PNG, or PDF only');
    input.value = '';
    return;
  }
  
  // Validate file size (max 5MB)
  const maxSize = 5 * 1024 * 1024; // 5MB in bytes
  if (file.size > maxSize) {
    showToast('error', 'File Too Large', 'Maximum file size is 5MB');
    input.value = '';
    return;
  }
  
  // File is valid
  selectedFile = file;
  showFilePreview(file);
  
  // Enable submit button
  const submitBtn = document.getElementById('submitPaymentBtn');
  submitBtn.disabled = false;
  submitBtn.classList.remove('btn-disabled');
  
  // Update upload area to uploaded state
  const uploadArea = document.getElementById('uploadArea');
  uploadArea.classList.add('uploaded');
  
  showToast('success', 'File Selected', 'Screenshot ready to upload');
}

// Show file preview
function showFilePreview(file) {
  const preview = document.getElementById('filePreview');
  const fileName = document.getElementById('fileName');
  const fileSize = document.getElementById('fileSize');
  const previewImg = document.getElementById('previewImg');
  const pdfIcon = document.getElementById('pdfIcon');
  
  // Set file name and size
  fileName.textContent = file.name;
  fileSize.textContent = formatFileSize(file.size);
  
  // Show preview
  if (file.type.startsWith('image/')) {
    // Image preview
    const reader = new FileReader();
    reader.onload = function(e) {
      previewImg.src = e.target.result;
      previewImg.style.display = 'block';
      pdfIcon.style.display = 'none';
    };
    reader.readAsDataURL(file);
  } else if (file.type === 'application/pdf') {
    // PDF icon
    previewImg.style.display = 'none';
    pdfIcon.style.display = 'block';
  }
  
  preview.classList.add('show');
}

// Remove file
function removeFile() {
  selectedFile = null;
  
  // Clear file input
  const fileInput = document.getElementById('screenshotInput');
  fileInput.value = '';
  
  // Hide preview
  const preview = document.getElementById('filePreview');
  preview.classList.remove('show');
  
  // Reset upload area
  const uploadArea = document.getElementById('uploadArea');
  uploadArea.classList.remove('uploaded');
  
  // Disable submit button
  const submitBtn = document.getElementById('submitPaymentBtn');
  submitBtn.disabled = true;
  submitBtn.classList.add('btn-disabled');
  
  showToast('info', 'File Removed', 'Please select another file');
}

// Submit payment
function submitPayment() {
  if (!selectedFile) {
    showToast('error', 'No File Selected', 'Please upload payment screenshot');
    return;
  }
  
  const submitBtn = document.getElementById('submitPaymentBtn');
  
  // Show loading state
  submitBtn.disabled = true;
  submitBtn.innerHTML = 'Submitting...';
  
  // Simulate upload (2 seconds)
  setTimeout(function() {
    // Hide payment form
    document.getElementById('paymentForm').style.display = 'none';
    
    // Show success screen
    const successScreen = document.getElementById('paymentSuccess');
    successScreen.classList.add('show');
    
    // Set current time
    const now = new Date();
    const timeStr = 'Today, ' + now.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });
    document.getElementById('successTime').textContent = timeStr;
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    showToast('success', 'Payment Submitted', 'Your payment is under review');
  }, 2000);
}

// Copy UPI ID
function copyUPI() {
  const upiId = '9638085337@nyes';
  
  // Copy to clipboard
  navigator.clipboard.writeText(upiId).then(function() {
    showToast('success', 'UPI ID Copied!', 'UPI ID copied to clipboard');
    
    // Change button text
    const btn = document.getElementById('copyUpiBtn');
    const originalText = btn.innerHTML;
    btn.innerHTML = '✓ Copied!';
    btn.style.background = '#16A34A';
    btn.style.color = 'white';
    btn.style.borderColor = '#16A34A';
    
    // Reset after 2 seconds
    setTimeout(function() {
      btn.innerHTML = originalText;
      btn.style.background = 'white';
      btn.style.color = '#16A34A';
      btn.style.borderColor = '#16A34A';
    }, 2000);
  }).catch(function(err) {
    showToast('error', 'Copy Failed', 'Please try again or scan QR code');
  });
}

// Generate UPI QR Code String
function generateUPIQR() {
  const upiId = "9638085337@nyes";
  const name = "BusPass Pro";
  
  // Get amount from page
  const amountElement = document.getElementById('passAmount');
  const passIdElement = document.getElementById('passId');
  
  if (!amountElement || !passIdElement) return;
  
  const amount = amountElement.textContent.replace('₹', '').replace(',', '').trim();
  const passId = passIdElement.textContent.trim();
  
  // Generate UPI string
  const upiString = "upi://pay?pa=" + upiId + 
    "&pn=" + encodeURIComponent(name) + 
    "&am=" + amount + 
    "&cu=INR" + 
    "&tn=" + encodeURIComponent("Payment for " + passId);
  
  // Generate QR code
  const qrDiv = document.getElementById("upiQRCode");
  if (qrDiv && typeof QRCode !== 'undefined') {
    qrDiv.innerHTML = "";
    new QRCode(qrDiv, {
      text: upiString,
      width: 200,
      height: 200,
      colorDark: "#1E3A5F",
      colorLight: "#ffffff",
      correctLevel: QRCode.CorrectLevel.H
    });
  }
}

// Format file size
function formatFileSize(bytes) {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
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
  initPayment();
  
  // Generate QR code after a short delay to ensure DOM is ready
  setTimeout(function() {
    generateUPIQR();
  }, 100);
});
