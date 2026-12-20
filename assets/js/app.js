/* ============================================
   SAMA KHÉWE - Main Application JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize tooltips
    initTooltips();
    
    // Initialize mobile menu
    initMobileMenu();
    
    // Initialize sidebar toggle
    initSidebarToggle();
    
    // Check authentication
    checkAuth();
    
    // Initialize toast notifications
    initToasts();
    
    // Initialize dropdowns
    initDropdowns();
});

// === Initialize Bootstrap Tooltips ===
function initTooltips() {
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function(tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
}

// === Mobile Menu Toggle ===
function initMobileMenu() {
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    if (mobileToggle && navbarCollapse) {
        mobileToggle.addEventListener('click', function() {
            navbarCollapse.classList.toggle('show');
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navbarCollapse.contains(e.target) && !mobileToggle.contains(e.target)) {
                navbarCollapse.classList.remove('show');
            }
        });
    }
}

// === Sidebar Toggle ===
function initSidebarToggle() {
    const sidebarToggle = document.querySelector('.sidebar-toggle');
    const sidebar = document.querySelector('.sidebar, .dashboard-sidebar');
    const overlay = document.querySelector('.sidebar-overlay');
    
    if (sidebarToggle && sidebar) {
        sidebarToggle.addEventListener('click', function() {
            sidebar.classList.toggle('show');
            if (overlay) {
                overlay.classList.toggle('show');
            }
        });
    }
    
    if (overlay) {
        overlay.addEventListener('click', function() {
            sidebar.classList.remove('show');
            overlay.classList.remove('show');
        });
    }
}

// === Check Authentication ===
function checkAuth() {
    const currentUser = DataService.getCurrentUser();
    const authRequiredPages = ['dashboard', 'creer-evenement', 'modifier-evenement', 'invitations', 'reservations', 'photographes', 'galerie', 'albums', 'commandes', 'paiements'];
    
    const currentPage = window.location.pathname.split('/').pop().replace('.html', '');
    
    if (authRequiredPages.some(page => currentPage.includes(page))) {
        if (!currentUser) {
            window.location.href = 'connexion.html';
        } else {
            updateUIForUser(currentUser);
        }
    }
    
    // Redirect logged-in users away from auth pages
    if (currentUser && (currentPage === 'connexion' || currentPage === 'inscription')) {
        window.location.href = 'evenements.html';
    }
}

// === Update UI for Current User ===
function updateUIForUser(user) {
    // Update user name in UI
    const userNameElements = document.querySelectorAll('.user-name');
    userNameElements.forEach(el => {
        el.textContent = `${user.firstName} ${user.lastName}`;
    });
    
    // Update user avatar
    const userAvatarElements = document.querySelectorAll('.user-avatar');
    userAvatarElements.forEach(el => {
        if (!el.querySelector('img')) {
            const initials = `${user.firstName[0]}${user.lastName[0]}`.toUpperCase();
            el.textContent = initials;
        }
    });
    
    // Show/hide elements based on role
    if (user.role === 'admin') {
        document.querySelectorAll('.admin-only').forEach(el => el.classList.remove('d-none'));
    }
}

// === Toast Notifications ===
function initToasts() {
    // Auto-hide toasts after 5 seconds
    const toastElList = [].slice.call(document.querySelectorAll('.toast'));
    toastElList.map(function(toastEl) {
        const toast = new bootstrap.Toast(toastEl, { delay: 5000 });
        toast.show();
    });
}

// === Show Toast Notification ===
function showToast(message, type = 'info') {
    const toastContainer = document.querySelector('.toast-container');
    if (!toastContainer) {
        // Create toast container if it doesn't exist
        const container = document.createElement('div');
        container.className = 'toast-container position-fixed bottom-0 end-0 p-3';
        container.style.zIndex = '1100';
        document.body.appendChild(container);
    }
    
    const toastId = 'toast-' + Date.now();
    const bgClass = type === 'success' ? 'text-bg-success' : 
                   type === 'danger' ? 'text-bg-danger' : 
                   type === 'warning' ? 'text-bg-warning' : 'text-bg-info';
    
    const toastHTML = `
        <div id="${toastId}" class="toast align-items-center ${bgClass} border-0" role="alert" aria-live="assertive" aria-atomic="true">
            <div class="d-flex">
                <div class="toast-body">
                    ${message}
                </div>
                <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
            </div>
        </div>
    `;
    
    document.querySelector('.toast-container').insertAdjacentHTML('beforeend', toastHTML);
    const toastElement = document.getElementById(toastId);
    const toast = new bootstrap.Toast(toastElement, { delay: 5000 });
    toast.show();
    
    // Remove toast element after it's hidden
    toastElement.addEventListener('hidden.bs.toast', function() {
        toastElement.remove();
    });
}

// === Initialize Dropdowns ===
function initDropdowns() {
    const dropdownTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="dropdown"]'));
    dropdownTriggerList.map(function(dropdownTriggerEl) {
        return new bootstrap.Dropdown(dropdownTriggerEl);
    });
}

// === Format Date ===
function formatDate(dateString, format = 'short') {
    const date = new Date(dateString);
    
    if (format === 'short') {
        return date.toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' });
    } else if (format === 'long') {
        return date.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    } else if (format === 'time') {
        return date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    } else if (format === 'datetime') {
        return date.toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    }
    
    return date.toLocaleDateString('fr-FR');
}

// === Format Currency ===
function formatCurrency(amount, currency = 'XOF') {
    return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: currency }).format(amount);
}

// === Copy to Clipboard ===
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(function() {
        showToast('Copié dans le presse-papiers', 'success');
    }).catch(function() {
        showToast('Erreur lors de la copie', 'danger');
    });
}

// === Debounce Function ===
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// === Generate Random ID ===
function generateId(prefix = 'ID') {
    return prefix + '-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
}

// === Validate Email ===
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// === Validate Phone ===
function validatePhone(phone) {
    const re = /^(\+221)?[0-9]{9}$/;
    return re.test(phone.replace(/\s/g, ''));
}

// === Password Strength Checker ===
function checkPasswordStrength(password) {
    let strength = 0;
    
    if (password.length >= 8) strength++;
    if (password.length >= 12) strength++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^a-zA-Z0-9]/.test(password)) strength++;
    
    return strength;
}

// === Get Password Strength Label ===
function getPasswordStrengthLabel(strength) {
    const labels = ['Très faible', 'Faible', 'Moyen', 'Fort', 'Très fort'];
    const colors = ['danger', 'danger', 'warning', 'success', 'success'];
    return { label: labels[strength - 1] || '', color: colors[strength - 1] || '' };
}

// === Show Loading State ===
function showLoading(element, originalText = '') {
    element.disabled = true;
    element.dataset.originalText = originalText || element.textContent;
    element.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Chargement...';
}

// === Hide Loading State ===
function hideLoading(element) {
    element.disabled = false;
    element.textContent = element.dataset.originalText || element.textContent;
}

// === Confirm Action ===
function confirmAction(message, callback) {
    if (confirm(message)) {
        callback();
    }
}

// === Show Modal ===
function showModal(modalId) {
    const modal = new bootstrap.Modal(document.getElementById(modalId));
    modal.show();
}

// === Hide Modal ===
function hideModal(modalId) {
    const modal = bootstrap.Modal.getInstance(document.getElementById(modalId));
    if (modal) {
        modal.hide();
    }
}

// === File Size Formatter ===
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

// === Image Preview ===
function previewImage(input, previewElement) {
    if (input.files && input.files[0]) {
        const reader = new FileReader();
        reader.onload = function(e) {
            previewElement.src = e.target.result;
            previewElement.classList.remove('d-none');
        };
        reader.readAsDataURL(input.files[0]);
    }
}

// === Countdown Timer ===
function startCountdown(targetDate, elementId) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    const target = new Date(targetDate).getTime();
    
    const interval = setInterval(function() {
        const now = new Date().getTime();
        const distance = target - now;
        
        if (distance < 0) {
            clearInterval(interval);
            element.innerHTML = '<div class="text-center">L\'événement est terminé</div>';
            return;
        }
        
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        element.innerHTML = `
            <div class="countdown">
                <div class="countdown-item">
                    <div class="countdown-value">${days}</div>
                    <div class="countdown-label">Jours</div>
                </div>
                <div class="countdown-item">
                    <div class="countdown-value">${hours}</div>
                    <div class="countdown-label">Heures</div>
                </div>
                <div class="countdown-item">
                    <div class="countdown-value">${minutes}</div>
                    <div class="countdown-label">Minutes</div>
                </div>
                <div class="countdown-item">
                    <div class="countdown-value">${seconds}</div>
                    <div class="countdown-label">Secondes</div>
                </div>
            </div>
        `;
    }, 1000);
}

// === Export to CSV ===
function exportToCSV(data, filename) {
    const headers = Object.keys(data[0]).join(',');
    const rows = data.map(row => Object.values(row).join(','));
    const csv = [headers, ...rows].join('\n');
    
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    link.click();
}

// === Search Filter ===
function filterItems(items, searchTerm, searchFields) {
    if (!searchTerm) return items;
    
    const term = searchTerm.toLowerCase();
    return items.filter(item => {
        return searchFields.some(field => {
            const value = item[field];
            return value && value.toString().toLowerCase().includes(term);
        });
    });
}

// === Sort Items ===
function sortItems(items, field, direction = 'asc') {
    return [...items].sort((a, b) => {
        const aVal = a[field];
        const bVal = b[field];
        
        if (aVal < bVal) return direction === 'asc' ? -1 : 1;
        if (aVal > bVal) return direction === 'asc' ? 1 : -1;
        return 0;
    });
}

// === Pagination ===
function paginateItems(items, page, itemsPerPage) {
    const start = (page - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    return {
        items: items.slice(start, end),
        totalPages: Math.ceil(items.length / itemsPerPage),
        currentPage: page
    };
}

// === Get URL Parameter ===
function getUrlParameter(name) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(name);
}

// === Set URL Parameter ===
function setUrlParameter(name, value) {
    const url = new URL(window.location);
    url.searchParams.set(name, value);
    window.history.replaceState({}, '', url);
}

// === Remove URL Parameter ===
function removeUrlParameter(name) {
    const url = new URL(window.location);
    url.searchParams.delete(name);
    window.history.replaceState({}, '', url);
}

// === Smooth Scroll ===
function smoothScrollTo(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// === Lazy Load Images ===
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading
lazyLoadImages();

// === Global Error Handler ===
window.addEventListener('error', function(e) {
    console.error('Global error:', e.error);
    showToast('Une erreur est survenue', 'danger');
});

// === Global Unhandled Rejection Handler ===
window.addEventListener('unhandledrejection', function(e) {
    console.error('Unhandled promise rejection:', e.reason);
    showToast('Une erreur est survenue', 'danger');
});
