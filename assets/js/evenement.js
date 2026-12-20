/* ============================================
   SAMA KHÉWE - Event JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    if (isEventPage()) {
        initEventPages();
    }
});

// === Check if Current Page is Event Page ===
function isEventPage() {
    const path = window.location.pathname;
    return path.includes('creer-evenement') || path.includes('modifier-evenement') || path.includes('details-evenement');
}

// === Initialize Event Pages ===
function initEventPages() {
    if (window.location.pathname.includes('creer-evenement')) {
        initCreateEventForm();
    } else if (window.location.pathname.includes('modifier-evenement')) {
        initEditEventForm();
    } else if (window.location.pathname.includes('details-evenement')) {
        loadEventDetails();
    }
}

// === Initialize Create Event Form ===
function initCreateEventForm() {
    const form = document.getElementById('createEventForm');
    if (form) {
        form.addEventListener('submit', handleCreateEvent);
    }
    
    // Initialize step navigation
    initStepNavigation();
    
    // Initialize file upload
    initFileUpload();
}

// === Initialize Edit Event Form ===
function initEditEventForm() {
    const eventId = getUrlParameter('id');
    if (eventId) {
        loadEventData(eventId);
    }
    
    const form = document.getElementById('editEventForm');
    if (form) {
        form.addEventListener('submit', handleEditEvent);
    }
}

// === Step Navigation ===
let currentStep = 1;
const totalSteps = 5;

function initStepNavigation() {
    // Next buttons
    const nextButtons = document.querySelectorAll('.btn-next-step');
    nextButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            if (validateCurrentStep()) {
                goToStep(currentStep + 1);
            }
        });
    });
    
    // Previous buttons
    const prevButtons = document.querySelectorAll('.btn-prev-step');
    prevButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            goToStep(currentStep - 1);
        });
    });
}

function goToStep(step) {
    if (step < 1 || step > totalSteps) return;
    
    // Hide all steps
    for (let i = 1; i <= totalSteps; i++) {
        const stepElement = document.getElementById(`step${i}`);
        if (stepElement) {
            stepElement.classList.add('d-none');
        }
        
        const stepItem = document.querySelector(`.step-item:nth-child(${i})`);
        if (stepItem) {
            stepItem.classList.remove('active', 'completed');
            if (i < step) {
                stepItem.classList.add('completed');
            } else if (i === step) {
                stepItem.classList.add('active');
            }
        }
    }
    
    // Show current step
    const currentStepElement = document.getElementById(`step${step}`);
    if (currentStepElement) {
        currentStepElement.classList.remove('d-none');
    }
    
    currentStep = step;
    
    // Update progress bar
    const progressBar = document.getElementById('formProgress');
    if (progressBar) {
        progressBar.style.width = `${(step / totalSteps) * 100}%`;
    }
}

function validateCurrentStep() {
    const currentStepElement = document.getElementById(`step${currentStep}`);
    const requiredFields = currentStepElement.querySelectorAll('[required]');
    
    for (const field of requiredFields) {
        if (!field.value.trim()) {
            field.classList.add('is-invalid');
            showToast('Veuillez remplir tous les champs obligatoires', 'warning');
            return false;
        }
        field.classList.remove('is-invalid');
    }
    
    return true;
}

// === Handle Create Event ===
function handleCreateEvent(e) {
    e.preventDefault();
    
    const form = e.target;
    const submitBtn = form.querySelector('button[type="submit"]');
    
    // Collect form data
    const eventData = {
        organizerId: DataService.getCurrentUser().id,
        name: document.getElementById('eventName').value,
        type: document.getElementById('eventType').value,
        description: document.getElementById('eventDescription').value,
        organizerName: document.getElementById('organizerName').value,
        date: document.getElementById('eventDate').value,
        time: document.getElementById('eventTime').value,
        location: document.getElementById('eventLocation').value,
        city: document.getElementById('eventCity').value,
        locationDescription: document.getElementById('locationDescription').value,
        coverImage: '',
        status: 'active',
        maxGuests: parseInt(document.getElementById('maxGuests').value) || 200,
        allowPlusOnes: document.getElementById('allowPlusOnes').checked,
        requireConfirmation: document.getElementById('requireConfirmation').checked,
        visibility: document.getElementById('eventVisibility').value,
        publicLink: '',
        qrCode: ''
    };
    
    showLoading(submitBtn, 'Création en cours');
    
    // Simulate API call
    setTimeout(function() {
        const newEvent = DataService.createEvent(eventData);
        
        // Generate public link and QR code
        const publicLink = `https://sama-khew.com/e/${generateId('EVT').toLowerCase()}`;
        const qrCode = `QR-${newEvent.id}-${Date.now().toString(36).toUpperCase()}`;
        
        DataService.updateEvent(newEvent.id, { publicLink, qrCode });
        
        showToast('Événement créé avec succès', 'success');
        
        // Redirect to payment or details
        window.location.href = `details-evenement.html?id=${newEvent.id}`;
    }, 1500);
}

// === Handle Edit Event ===
function handleEditEvent(e) {
    e.preventDefault();
    
    const form = e.target;
    const eventId = getUrlParameter('id');
    const submitBtn = form.querySelector('button[type="submit"]');
    
    const updates = {
        name: document.getElementById('eventName').value,
        type: document.getElementById('eventType').value,
        description: document.getElementById('eventDescription').value,
        date: document.getElementById('eventDate').value,
        time: document.getElementById('eventTime').value,
        location: document.getElementById('eventLocation').value,
        city: document.getElementById('eventCity').value,
        maxGuests: parseInt(document.getElementById('maxGuests').value),
        allowPlusOnes: document.getElementById('allowPlusOnes').checked,
        requireConfirmation: document.getElementById('requireConfirmation').checked,
        visibility: document.getElementById('eventVisibility').value
    };
    
    showLoading(submitBtn, 'Modification en cours');
    
    setTimeout(function() {
        const updatedEvent = DataService.updateEvent(parseInt(eventId), updates);
        
        if (updatedEvent) {
            showToast('Événement modifié avec succès', 'success');
            window.location.href = `details-evenement.html?id=${eventId}`;
        } else {
            showToast('Erreur lors de la modification', 'danger');
            hideLoading(submitBtn);
        }
    }, 1000);
}

// === Load Event Data for Editing ===
function loadEventData(eventId) {
    const event = DataService.getEventById(parseInt(eventId));
    
    if (!event) {
        showToast('Événement non trouvé', 'danger');
        window.location.href = 'evenements.html';
        return;
    }
    
    // Fill form fields
    document.getElementById('eventName').value = event.name || '';
    document.getElementById('eventType').value = event.type || '';
    document.getElementById('eventDescription').value = event.description || '';
    document.getElementById('eventDate').value = event.date || '';
    document.getElementById('eventTime').value = event.time || '';
    document.getElementById('eventLocation').value = event.location || '';
    document.getElementById('eventCity').value = event.city || '';
    document.getElementById('maxGuests').value = event.maxGuests || 200;
    document.getElementById('allowPlusOnes').checked = event.allowPlusOnes || false;
    document.getElementById('requireConfirmation').checked = event.requireConfirmation !== false;
    document.getElementById('eventVisibility').value = event.visibility || 'public';
}

// === Load Event Details ===
function loadEventDetails() {
    const eventId = getUrlParameter('id');
    if (!eventId) {
        showToast('ID d\'événement manquant', 'danger');
        window.location.href = 'evenements.html';
        return;
    }
    
    const event = DataService.getEventById(parseInt(eventId));
    
    if (!event) {
        showToast('Événement non trouvé', 'danger');
        window.location.href = 'evenements.html';
        return;
    }
    
    // Update event details
    document.getElementById('detailEventName').textContent = event.name;
    document.getElementById('detailEventType').textContent = event.type;
    document.getElementById('detailEventDate').textContent = formatDate(event.date, 'long');
    document.getElementById('detailEventTime').textContent = event.time;
    document.getElementById('detailEventLocation').textContent = event.location;
    document.getElementById('detailEventCity').textContent = event.city;
    document.getElementById('detailEventDescription').textContent = event.description;
    
    const statusClass = event.status === 'active' ? 'success' : 
                       event.status === 'draft' ? 'warning' : 'secondary';
    const statusLabel = event.status === 'active' ? 'Actif' : 
                       event.status === 'draft' ? 'Brouillon' : 'Terminé';
    
    const statusBadge = document.getElementById('detailEventStatus');
    if (statusBadge) {
        statusBadge.className = `badge badge-${statusClass}`;
        statusBadge.textContent = statusLabel;
    }
    
    // Update public link
    const publicLinkElement = document.getElementById('publicLink');
    if (publicLinkElement) {
        publicLinkElement.textContent = event.publicLink || 'Non généré';
    }
    
    // Load invitation stats
    loadInvitationStats(event.id);
    
    // Start countdown if event is in the future
    const eventDate = new Date(`${event.date}T${event.time}`);
    if (eventDate > new Date()) {
        startCountdown(eventDate, 'countdownTimer');
    }
}

// === Load Invitation Stats ===
function loadInvitationStats(eventId) {
    const stats = DataService.getInvitationStats(eventId);
    
    updateStatValue('totalInvitationsCount', stats.total);
    updateStatValue('confirmedInvitationsCount', stats.confirmed);
    updateStatValue('declinedInvitationsCount', stats.declined);
    updateStatValue('pendingInvitationsCount', stats.pending);
    updateStatValue('plusOnesCount', stats.plusOnes);
}

function updateStatValue(elementId, value) {
    const element = document.getElementById(elementId);
    if (element) {
        element.textContent = value;
    }
}

// === Copy Public Link ===
function copyPublicLink() {
    const link = document.getElementById('publicLink')?.textContent;
    if (link) {
        copyToClipboard(link);
    }
}

// === Share on WhatsApp ===
function shareOnWhatsApp() {
    const link = document.getElementById('publicLink')?.textContent;
    const eventName = document.getElementById('detailEventName')?.textContent;
    
    if (link && eventName) {
        const text = `Vous êtes invité à ${eventName} ! ${link}`;
        const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(text)}`;
        window.open(whatsappUrl, '_blank');
    }
}

// === Download QR Code ===
function downloadQRCode() {
    showToast('Téléchargement du QR code...', 'info');
    // In a real implementation, this would generate and download the QR code image
    setTimeout(() => {
        showToast('QR code téléchargé', 'success');
    }, 1000);
}

// === Preview Public Page ===
function previewPublicPage() {
    const eventId = getUrlParameter('id');
    window.open(`invitation/evenement.html?id=${eventId}`, '_blank');
}

// === Initialize File Upload ===
function initFileUpload() {
    const dropZone = document.getElementById('coverImageDropZone');
    const fileInput = document.getElementById('coverImageInput');
    const preview = document.getElementById('coverImagePreview');
    
    if (dropZone && fileInput) {
        // Click to upload
        dropZone.addEventListener('click', () => fileInput.click());
        
        // File selection
        fileInput.addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                handleFileSelect(e.target.files[0], preview);
            }
        });
        
        // Drag and drop
        dropZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            dropZone.classList.add('dragover');
        });
        
        dropZone.addEventListener('dragleave', () => {
            dropZone.classList.remove('dragover');
        });
        
        dropZone.addEventListener('drop', (e) => {
            e.preventDefault();
            dropZone.classList.remove('dragover');
            
            if (e.dataTransfer.files.length > 0) {
                handleFileSelect(e.dataTransfer.files[0], preview);
            }
        });
    }
}

function handleFileSelect(file, preview) {
    if (!file.type.startsWith('image/')) {
        showToast('Veuillez sélectionner une image', 'warning');
        return;
    }
    
    if (file.size > 5 * 1024 * 1024) {
        showToast('L\'image ne doit pas dépasser 5 Mo', 'warning');
        return;
    }
    
    const reader = new FileReader();
    reader.onload = (e) => {
        if (preview) {
            preview.src = e.target.result;
            preview.classList.remove('d-none');
        }
    };
    reader.readAsDataURL(file);
}

// === Delete Event ===
function deleteEventFromDetails() {
    const eventId = getUrlParameter('id');
    
    confirmAction('Êtes-vous sûr de vouloir supprimer cet événement ? Cette action est irréversible.', function() {
        const result = DataService.deleteEvent(parseInt(eventId));
        
        if (result) {
            showToast('Événement supprimé avec succès', 'success');
            window.location.href = 'evenements.html';
        } else {
            showToast('Erreur lors de la suppression', 'danger');
        }
    });
}

// === Change Event Status ===
function changeEventStatus(newStatus) {
    const eventId = getUrlParameter('id');
    
    const updates = { status: newStatus };
    const updatedEvent = DataService.updateEvent(parseInt(eventId), updates);
    
    if (updatedEvent) {
        showToast(`Statut changé en ${newStatus}`, 'success');
        loadEventDetails();
    } else {
        showToast('Erreur lors du changement de statut', 'danger');
    }
}
