/* ============================================
   SAMA KHÉWE - Authentication JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    // Check if we're on an auth page
    if (isAuthPage()) {
        initAuthForms();
        initPasswordToggle();
        initPasswordStrength();
    }
});

// === Check if Current Page is Auth Page ===
function isAuthPage() {
    const path = window.location.pathname;
    return path.includes('connexion') || path.includes('inscription') || path.includes('mot-de-passe-oublie');
}

// === Initialize Auth Forms ===
function initAuthForms() {
    // Login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // Register form
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
    
    // Forgot password form
    const forgotPasswordForm = document.getElementById('forgotPasswordForm');
    if (forgotPasswordForm) {
        forgotPasswordForm.addEventListener('submit', handleForgotPassword);
    }
}

// === Handle Login ===
function handleLogin(e) {
    e.preventDefault();
    
    const form = e.target;
    const identifier = form.querySelector('#identifier').value.trim();
    const password = form.querySelector('#password').value;
    const rememberMe = form.querySelector('#rememberMe')?.checked || false;
    const submitBtn = form.querySelector('button[type="submit"]');
    
    // Validation
    if (!identifier || !password) {
        showToast('Veuillez remplir tous les champs', 'warning');
        return;
    }
    
    showLoading(submitBtn, 'Connexion');
    
    // Simulate API call
    setTimeout(function() {
        const result = DataService.login(identifier, password);
        
        if (result.success) {
            if (rememberMe) {
                localStorage.setItem('sama_khewe_remember', 'true');
            }
            
            showToast('Connexion réussie', 'success');
            
            // Redirect based on role
            if (result.user.role === 'admin') {
                window.location.href = 'administrateur/dashboard.html';
            } else if (result.user.role === 'photographer') {
                window.location.href = 'photographe/dashboard.html';
            } else {
                window.location.href = 'evenements.html';
            }
        } else {
            showToast(result.message, 'danger');
            hideLoading(submitBtn);
        }
    }, 1000);
}

// === Handle Registration ===
function handleRegister(e) {
    e.preventDefault();
    
    const form = e.target;
    const firstName = form.querySelector('#firstName').value.trim();
    const lastName = form.querySelector('#lastName').value.trim();
    const phone = form.querySelector('#phone').value.trim();
    const email = form.querySelector('#email').value.trim();
    const password = form.querySelector('#password').value;
    const confirmPassword = form.querySelector('#confirmPassword').value;
    const termsAccepted = form.querySelector('#termsAccepted')?.checked || false;
    const submitBtn = form.querySelector('button[type="submit"]');
    
    // Validation
    if (!firstName || !lastName || !phone || !email || !password || !confirmPassword) {
        showToast('Veuillez remplir tous les champs', 'warning');
        return;
    }
    
    if (!validateEmail(email)) {
        showToast('Adresse e-mail invalide', 'warning');
        return;
    }
    
    if (!validatePhone(phone)) {
        showToast('Numéro de téléphone invalide', 'warning');
        return;
    }
    
    if (password !== confirmPassword) {
        showToast('Les mots de passe ne correspondent pas', 'warning');
        return;
    }
    
    if (checkPasswordStrength(password) < 3) {
        showToast('Le mot de passe doit contenir au moins 8 caractères, une majuscule, une minuscule et un chiffre', 'warning');
        return;
    }
    
    if (!termsAccepted) {
        showToast('Vous devez accepter les conditions d\'utilisation', 'warning');
        return;
    }
    
    showLoading(submitBtn, 'Inscription');
    
    // Simulate API call
    setTimeout(function() {
        const userData = {
            firstName,
            lastName,
            phone,
            email,
            password,
            role: 'organizer'
        };
        
        const result = DataService.register(userData);
        
        if (result.success) {
            showToast('Inscription réussie', 'success');
            window.location.href = 'evenements.html';
        } else {
            showToast(result.message, 'danger');
            hideLoading(submitBtn);
        }
    }, 1000);
}

// === Handle Forgot Password ===
function handleForgotPassword(e) {
    e.preventDefault();
    
    const form = e.target;
    const identifier = form.querySelector('#identifier').value.trim();
    const submitBtn = form.querySelector('button[type="submit"]');
    
    // Validation
    if (!identifier) {
        showToast('Veuillez entrer votre adresse e-mail ou numéro de téléphone', 'warning');
        return;
    }
    
    showLoading(submitBtn, 'Envoyer');
    
    // Simulate API call
    setTimeout(function() {
        const user = DataService.getUserByEmail(identifier) || DataService.getUserByPhone(identifier);
        
        if (user) {
            showToast('Un lien de réinitialisation a été envoyé à votre adresse', 'success');
            form.reset();
            
            // Show confirmation screen
            const formSection = document.querySelector('.forgot-password-form');
            const confirmationSection = document.querySelector('.forgot-password-confirmation');
            
            if (formSection && confirmationSection) {
                formSection.classList.add('d-none');
                confirmationSection.classList.remove('d-none');
            }
        } else {
            showToast('Aucun compte trouvé avec cet identifiant', 'danger');
        }
        
        hideLoading(submitBtn);
    }, 1000);
}

// === Initialize Password Toggle ===
function initPasswordToggle() {
    const toggleButtons = document.querySelectorAll('.password-toggle');
    
    toggleButtons.forEach(button => {
        button.addEventListener('click', function() {
            const passwordInput = this.previousElementSibling;
            const icon = this.querySelector('i');
            
            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                icon.classList.remove('bi-eye');
                icon.classList.add('bi-eye-slash');
            } else {
                passwordInput.type = 'password';
                icon.classList.remove('bi-eye-slash');
                icon.classList.add('bi-eye');
            }
        });
    });
}

// === Initialize Password Strength Indicator ===
function initPasswordStrength() {
    const passwordInputs = document.querySelectorAll('input[type="password"][id="password"]');
    
    passwordInputs.forEach(input => {
        input.addEventListener('input', function() {
            const strength = checkPasswordStrength(this.value);
            const strengthInfo = getPasswordStrengthLabel(strength);
            
            const strengthBar = document.querySelector('.password-strength-bar');
            const strengthText = document.querySelector('.password-strength-text');
            
            if (strengthBar) {
                strengthBar.className = 'progress-bar password-strength-bar';
                strengthBar.style.width = (strength * 20) + '%';
                
                if (strengthInfo.color) {
                    strengthBar.classList.add('bg-' + strengthInfo.color);
                }
            }
            
            if (strengthText) {
                strengthText.textContent = strengthInfo.label;
                strengthText.className = 'password-strength-text text-' + (strengthInfo.color || 'muted');
            }
        });
    });
}

// === Logout ===
function logout() {
    confirmAction('Êtes-vous sûr de vouloir vous déconnecter ?', function() {
        DataService.logout();
        localStorage.removeItem('sama_khewe_remember');
        showToast('Déconnexion réussie', 'success');
        window.location.href = 'index.html';
    });
}

// === Check Remember Me ===
function checkRememberMe() {
    const remember = localStorage.getItem('sama_khewe_remember');
    if (remember === 'true') {
        const currentUser = DataService.getCurrentUser();
        if (currentUser) {
            // Auto-redirect to dashboard
            const path = window.location.pathname;
            if (path.includes('connexion') || path.includes('inscription')) {
                if (currentUser.role === 'admin') {
                    window.location.href = 'administrateur/dashboard.html';
                } else if (currentUser.role === 'photographer') {
                    window.location.href = 'photographe/dashboard.html';
                } else {
                    window.location.href = 'evenements.html';
                }
            }
        }
    }
}

// Initialize remember me check
checkRememberMe();
