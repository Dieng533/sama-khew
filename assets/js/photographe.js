/* ============================================
   SAMA KHÉWE - Photographer JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    if (isPhotographerPage()) {
        initPhotographerPages();
    }
});

// === Check if Current Page is Photographer Page ===
function isPhotographerPage() {
    const path = window.location.pathname;
    return path.includes('photographes') || path.includes('photographe');
}

// === Initialize Photographer Pages ===
function initPhotographerPages() {
    if (window.location.pathname.includes('photographe/dashboard')) {
        loadPhotographerDashboard();
    } else if (window.location.pathname.includes('photographes')) {
        loadPhotographers();
        initAddPhotographerModal();
    }
}

// === Load Photographer Dashboard ===
function loadPhotographerDashboard() {
    const currentUser = DataService.getCurrentUser();
    if (!currentUser || currentUser.role !== 'photographer') {
        window.location.href = 'connexion.html';
        return;
    }
    
    const stats = DataService.getPhotographerStats(currentUser.id);
    
    updateStatValue('assignedEvents', stats.assignedEvents);
    updateStatValue('totalMedia', stats.totalMedia);
    updateStatValue('validatedMedia', stats.validatedMedia);
    updateStatValue('pendingMedia', stats.pendingMedia);
    
    loadPhotographerEvents(currentUser.id);
    loadPhotographerMedia(currentUser.id);
}

// === Load Photographer Events ===
function loadPhotographerEvents(photographerId) {
    const photographers = DataService.getPhotographers();
    const assignedPhotographers = photographers.filter(p => p.userId === photographerId);
    
    const container = document.getElementById('photographerEventsContainer');
    if (!container) return;
    
    if (assignedPhotographers.length === 0) {
        container.innerHTML = `
            <div class="dashboard-empty-state">
                <div class="dashboard-empty-state-icon">
                    <i class="bi bi-calendar-x"></i>
                </div>
                <h5 class="dashboard-empty-state-title">Aucun événement assigné</h5>
                <p class="dashboard-empty-state-text">Vous n'avez pas encore été assigné à un événement</p>
            </div>
        `;
        return;
    }
    
    let html = '<div class="row g-3">';
    assignedPhotographers.forEach(ph => {
        const event = DataService.getEventById(ph.eventId);
        if (event) {
            const statusClass = ph.status === 'active' ? 'success' : 
                               ph.status === 'invited' ? 'warning' : 'danger';
            const statusLabel = ph.status === 'active' ? 'Actif' : 
                               ph.status === 'invited' ? 'Invité' : 'Suspendu';
            
            html += `
                <div class="col-md-6 col-lg-4">
                    <div class="card h-100">
                        <div class="card-body">
                            <h6 class="fw-bold">${event.name}</h6>
                            <p class="text-muted small mb-2">
                                <i class="bi bi-calendar"></i> ${formatDate(event.date, 'short')}
                            </p>
                            <p class="text-muted small mb-2">
                                <i class="bi bi-geo-alt"></i> ${event.city}
                            </p>
                            <span class="badge badge-${statusClass}">${statusLabel}</span>
                        </div>
                        <div class="card-footer">
                            <a href="depot-medias.html?eventId=${event.id}" class="btn btn-primary btn-sm w-100">
                                <i class="bi bi-upload"></i> Déposer des médias
                            </a>
                        </div>
                    </div>
                </div>
            `;
        }
    });
    html += '</div>';
    
    container.innerHTML = html;
}

// === Load Photographer Media ===
function loadPhotographerMedia(photographerId) {
    const media = DataService.getMediaByPhotographer(photographerId);
    
    const container = document.getElementById('photographerMediaContainer');
    if (!container) return;
    
    if (media.length === 0) {
        container.innerHTML = `
            <div class="dashboard-empty-state">
                <div class="dashboard-empty-state-icon">
                    <i class="bi bi-images"></i>
                </div>
                <h5 class="dashboard-empty-state-title">Aucun média</h5>
                <p class="dashboard-empty-state-text">Vous n'avez pas encore déposé de médias</p>
            </div>
        `;
        return;
    }
    
    let html = '<div class="gallery-grid">';
    media.forEach(m => {
        const statusClass = m.status === 'validated' ? 'success' : 
                           m.status === 'rejected' ? 'danger' : 'warning';
        const statusLabel = m.status === 'validated' ? 'Validé' : 
                           m.status === 'rejected' ? 'Refusé' : 'En attente';
        
        html += `
            <div class="gallery-item">
                <img src="${m.url}" alt="Photo" style="width: 100%; height: 100%; object-fit: cover;">
                <div class="gallery-overlay">
                    <div class="gallery-actions">
                        <span class="badge badge-${statusClass}">${statusLabel}</span>
                    </div>
                </div>
            </div>
        `;
    });
    html += '</div>';
    
    container.innerHTML = html;
}

// === Load Photographers (Organizer View) ===
function loadPhotographers() {
    const eventId = getUrlParameter('eventId');
    
    let photographers;
    if (eventId) {
        photographers = DataService.getPhotographersByEvent(parseInt(eventId));
    } else {
        photographers = DataService.getPhotographers();
    }
    
    const container = document.getElementById('photographersTableContainer');
    if (!container) return;
    
    if (photographers.length === 0) {
        container.innerHTML = `
            <div class="dashboard-empty-state">
                <div class="dashboard-empty-state-icon">
                    <i class="bi bi-camera"></i>
                </div>
                <h5 class="dashboard-empty-state-title">Aucun photographe</h5>
                <p class="dashboard-empty-state-text">Aucun photographe n'a été invité</p>
                <button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#addPhotographerModal">
                    <i class="bi bi-plus-circle"></i> Inviter un photographe
                </button>
            </div>
        `;
        return;
    }
    
    let html = '<div class="table-responsive"><table class="table dashboard-table"><thead><tr><th>Nom</th><th>E-mail</th><th>Événement</th><th>Statut</th><th>Actions</th></tr></thead><tbody>';
    
    photographers.forEach(ph => {
        const event = DataService.getEventById(ph.eventId);
        const statusClass = ph.status === 'active' ? 'success' : 
                           ph.status === 'invited' ? 'warning' : 'danger';
        const statusLabel = ph.status === 'active' ? 'Actif' : 
                           ph.status === 'invited' ? 'Invité' : 'Suspendu';
        
        html += `
            <tr>
                <td>${ph.name}</td>
                <td>${ph.email}</td>
                <td>${event ? event.name : '-'}</td>
                <td><span class="badge badge-${statusClass}">${statusLabel}</span></td>
                <td>
                    <div class="btn-group">
                        <button onclick="viewPhotographerDeposits(${ph.id})" class="btn btn-sm btn-outline" title="Voir les dépôts">
                            <i class="bi bi-images"></i>
                        </button>
                        ${ph.status === 'active' ? `
                            <button onclick="suspendPhotographer(${ph.id})" class="btn btn-sm btn-warning" title="Suspendre">
                                <i class="bi bi-pause"></i>
                            </button>
                        ` : `
                            <button onclick="activatePhotographer(${ph.id})" class="btn btn-sm btn-success" title="Activer">
                                <i class="bi bi-play"></i>
                            </button>
                        `}
                        <button onclick="deletePhotographer(${ph.id})" class="btn btn-sm btn-danger" title="Supprimer">
                            <i class="bi bi-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    });
    
    html += '</tbody></table></div>';
    container.innerHTML = html;
}

// === Initialize Add Photographer Modal ===
function initAddPhotographerModal() {
    const form = document.getElementById('addPhotographerForm');
    if (form) {
        form.addEventListener('submit', handleAddPhotographer);
        
        // Load events in select
        const currentUser = DataService.getCurrentUser();
        const events = DataService.getEventsByOrganizer(currentUser.id);
        const eventSelect = document.getElementById('photographerEventId');
        
        events.forEach(event => {
            const option = document.createElement('option');
            option.value = event.id;
            option.textContent = event.name;
            eventSelect.appendChild(option);
        });
    }
}

// === Handle Add Photographer ===
function handleAddPhotographer(e) {
    e.preventDefault();
    
    const photographerData = {
        eventId: parseInt(document.getElementById('photographerEventId').value),
        name: document.getElementById('photographerName').value,
        email: document.getElementById('photographerEmail').value,
        status: 'invited',
        invitedAt: new Date().toISOString()
    };
    
    const result = DataService.createPhotographer(photographerData);
    
    if (result) {
        showToast('Photographe invité avec succès', 'success');
        hideModal('addPhotographerModal');
        document.getElementById('addPhotographerForm').reset();
        loadPhotographers();
    } else {
        showToast('Erreur lors de l\'invitation', 'danger');
    }
}

// === Suspend Photographer ===
function suspendPhotographer(photographerId) {
    confirmAction('Êtes-vous sûr de vouloir suspendre cet accès ?', function() {
        const result = DataService.updatePhotographer(photographerId, { status: 'suspended' });
        
        if (result) {
            showToast('Accès suspendu', 'success');
            loadPhotographers();
        } else {
            showToast('Erreur lors de la suspension', 'danger');
        }
    });
}

// === Activate Photographer ===
function activatePhotographer(photographerId) {
    const result = DataService.updatePhotographer(photographerId, { status: 'active' });
    
    if (result) {
        showToast('Accès activé', 'success');
        loadPhotographers();
    } else {
        showToast('Erreur lors de l\'activation', 'danger');
    }
}

// === Delete Photographer ===
function deletePhotographer(photographerId) {
    confirmAction('Êtes-vous sûr de vouloir supprimer ce photographe ?', function() {
        const result = DataService.deletePhotographer(photographerId);
        
        if (result) {
            showToast('Photographe supprimé', 'success');
            loadPhotographers();
        } else {
            showToast('Erreur lors de la suppression', 'danger');
        }
    });
}

// === View Photographer Deposits ===
function viewPhotographerDeposits(photographerId) {
    const photographer = DataService.getById(DataService.KEYS.PHOTOGRAPHERS, photographerId);
    const media = DataService.getMedia().filter(m => m.photographerId === photographerId);
    
    // Show modal with media
    const container = document.getElementById('photographerDepositsContainer');
    if (container) {
        if (media.length === 0) {
            container.innerHTML = '<p class="text-center text-muted">Aucun dépôt</p>';
        } else {
            let html = '<div class="gallery-grid">';
            media.forEach(m => {
                html += `
                    <div class="gallery-item">
                        <img src="${m.url}" alt="Photo" style="width: 100%; height: 100%; object-fit: cover;">
                    </div>
                `;
            });
            html += '</div>';
            container.innerHTML = html;
        }
        showModal('photographerDepositsModal');
    }
}

// === Media Upload ===
function initMediaUpload() {
    const dropZone = document.getElementById('mediaDropZone');
    const fileInput = document.getElementById('mediaInput');
    const previewContainer = document.getElementById('mediaPreviewContainer');
    
    if (dropZone && fileInput) {
        dropZone.addEventListener('click', () => fileInput.click());
        
        fileInput.addEventListener('change', (e) => {
            handleFileSelection(e.target.files, previewContainer);
        });
        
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
            handleFileSelection(e.dataTransfer.files, previewContainer);
        });
    }
}

function handleFileSelection(files, container) {
    if (!container) return;
    
    Array.from(files).forEach(file => {
        if (!file.type.startsWith('image/') && !file.type.startsWith('video/')) {
            showToast('Veuillez sélectionner des images ou vidéos', 'warning');
            return;
        }
        
        const reader = new FileReader();
        reader.onload = (e) => {
            const previewItem = document.createElement('div');
            previewItem.className = 'media-preview-item position-relative';
            previewItem.innerHTML = `
                <img src="${e.target.result}" class="img-fluid rounded" style="max-height: 150px;">
                <button type="button" class="btn btn-danger btn-sm position-absolute top-0 end-0" onclick="this.parentElement.remove()">
                    <i class="bi bi-x"></i>
                </button>
            `;
            container.appendChild(previewItem);
        };
        reader.readAsDataURL(file);
    });
}

// === Handle Media Upload Submit ===
function handleMediaUpload(e) {
    e.preventDefault();
    
    const eventId = getUrlParameter('eventId');
    const currentUser = DataService.getCurrentUser();
    
    if (!eventId) {
        showToast('Événement non spécifié', 'warning');
        return;
    }
    
    const category = document.getElementById('mediaCategory').value;
    const previewContainer = document.getElementById('mediaPreviewContainer');
    const previewItems = previewContainer.querySelectorAll('.media-preview-item img');
    
    if (previewItems.length === 0) {
        showToast('Veuillez sélectionner au moins un fichier', 'warning');
        return;
    }
    
    const submitBtn = e.target.querySelector('button[type="submit"]');
    showLoading(submitBtn, 'Dépôt en cours');
    
    // Simulate upload
    setTimeout(() => {
        previewItems.forEach((img, index) => {
            const mediaData = {
                eventId: parseInt(eventId),
                photographerId: currentUser.id,
                type: img.src.startsWith('data:video') ? 'video' : 'photo',
                category: category,
                url: img.src,
                status: 'pending',
                uploadedAt: new Date().toISOString()
            };
            DataService.createMedia(mediaData);
        });
        
        showToast(`${previewItems.length} média(s) déposé(s) avec succès`, 'success');
        hideModal('uploadMediaModal');
        e.target.reset();
        previewContainer.innerHTML = '';
        hideLoading(submitBtn);
        loadPhotographerMedia(currentUser.id);
    }, 2000);
}
