/* ============================================
   SAMA KHÉWE - Gallery JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    if (isGalleryPage()) {
        initGalleryPage();
    }
});

// === Check if Current Page is Gallery Page ===
function isGalleryPage() {
    const path = window.location.pathname;
    return path.includes('galerie') || path.includes('albums');
}

// === Initialize Gallery Page ===
function initGalleryPage() {
    loadGallery();
    initFilters();
    initSelection();
}

// === Load Gallery ===
function loadGallery() {
    const eventId = getUrlParameter('eventId');
    const currentUser = DataService.getCurrentUser();
    
    let media;
    if (eventId) {
        media = DataService.getMediaByEvent(parseInt(eventId));
    } else {
        const userEvents = DataService.getEventsByOrganizer(currentUser.id);
        media = [];
        userEvents.forEach(event => {
            const eventMedia = DataService.getMediaByEvent(event.id);
            media = [...media, ...eventMedia];
        });
    }
    
    renderGallery(media);
}

// === Render Gallery ===
function renderGallery(media) {
    const container = document.getElementById('galleryContainer');
    if (!container) return;
    
    if (media.length === 0) {
        container.innerHTML = `
            <div class="dashboard-empty-state">
                <div class="dashboard-empty-state-icon">
                    <i class="bi bi-images"></i>
                </div>
                <h5 class="dashboard-empty-state-title">Aucun média</h5>
                <p class="dashboard-empty-state-text">Aucune photo n'a encore été déposée</p>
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
            <div class="gallery-item" data-id="${m.id}" data-category="${m.category}">
                <img src="${m.url}" alt="Photo" style="width: 100%; height: 100%; object-fit: cover;">
                <div class="gallery-overlay">
                    <div class="gallery-actions">
                        <span class="badge badge-${statusClass}">${statusLabel}</span>
                        <button class="gallery-action-btn" onclick="previewMedia(${m.id})" title="Aperçu">
                            <i class="bi bi-eye"></i>
                        </button>
                        <button class="gallery-action-btn" onclick="downloadMedia(${m.id})" title="Télécharger">
                            <i class="bi bi-download"></i>
                        </button>
                        ${m.status === 'pending' ? `
                            <button class="gallery-action-btn bg-success" onclick="validateMedia(${m.id})" title="Valider">
                                <i class="bi bi-check"></i>
                            </button>
                            <button class="gallery-action-btn bg-danger" onclick="rejectMedia(${m.id})" title="Refuser">
                                <i class="bi bi-x"></i>
                            </button>
                        ` : ''}
                    </div>
                </div>
            </div>
        `;
    });
    html += '</div>';
    
    container.innerHTML = html;
}

// === Initialize Filters ===
function initFilters() {
    const categoryFilter = document.getElementById('categoryFilter');
    if (categoryFilter) {
        categoryFilter.addEventListener('change', function() {
            filterGalleryByCategory(this.value);
        });
    }
}

// === Filter Gallery by Category ===
function filterGalleryByCategory(category) {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        if (category === 'all' || item.dataset.category === category) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
}

// === Initialize Selection (for album creation) ===
function initSelection() {
    const selectAllBtn = document.getElementById('selectAllBtn');
    const deselectAllBtn = document.getElementById('deselectAllBtn');
    
    if (selectAllBtn) {
        selectAllBtn.addEventListener('click', selectAllPhotos);
    }
    
    if (deselectAllBtn) {
        deselectAllBtn.addEventListener('click', deselectAllPhotos);
    }
}

// === Select All Photos ===
function selectAllPhotos() {
    const checkboxes = document.querySelectorAll('.photo-checkbox');
    checkboxes.forEach(cb => cb.checked = true);
    updateSelectionCount();
}

// === Deselect All Photos ===
function deselectAllPhotos() {
    const checkboxes = document.querySelectorAll('.photo-checkbox');
    checkboxes.forEach(cb => cb.checked = false);
    updateSelectionCount();
}

// === Update Selection Count ===
function updateSelectionCount() {
    const checkboxes = document.querySelectorAll('.photo-checkbox:checked');
    const countElement = document.getElementById('selectedCount');
    const totalElement = document.getElementById('selectionTotal');
    
    if (countElement) {
        countElement.textContent = checkboxes.length;
    }
    
    if (totalElement) {
        const pricePerPhoto = 100;
        const total = checkboxes.length * pricePerPhoto;
        totalElement.textContent = formatCurrency(total);
    }
}

// === Preview Media ===
function previewMedia(mediaId) {
    const media = DataService.getById(DataService.KEYS.MEDIA, mediaId);
    
    if (!media) return;
    
    const previewContainer = document.getElementById('mediaPreviewContainer');
    if (previewContainer) {
        previewContainer.innerHTML = `
            <img src="${media.url}" class="img-fluid" alt="Preview">
        `;
        showModal('mediaPreviewModal');
    }
}

// === Download Media ===
function downloadMedia(mediaId) {
    showToast('Téléchargement en cours...', 'info');
    setTimeout(() => {
        showToast('Téléchargement terminé', 'success');
    }, 1000);
}

// === Validate Media ===
function validateMedia(mediaId) {
    const result = DataService.updateMedia(mediaId, { status: 'validated' });
    
    if (result) {
        showToast('Média validé', 'success');
        loadGallery();
    } else {
        showToast('Erreur lors de la validation', 'danger');
    }
}

// === Reject Media ===
function rejectMedia(mediaId) {
    const result = DataService.updateMedia(mediaId, { status: 'rejected' });
    
    if (result) {
        showToast('Média refusé', 'success');
        loadGallery();
    } else {
        showToast('Erreur lors du refus', 'danger');
    }
}

// === Delete Media ===
function deleteMedia(mediaId) {
    confirmAction('Êtes-vous sûr de vouloir supprimer ce média ?', function() {
        const result = DataService.deleteMedia(mediaId);
        
        if (result) {
            showToast('Média supprimé', 'success');
            loadGallery();
        } else {
            showToast('Erreur lors de la suppression', 'danger');
        }
    });
}

// === Album Selection ===
function initAlbumSelection() {
    const checkboxes = document.querySelectorAll('.photo-checkbox');
    checkboxes.forEach(cb => {
        cb.addEventListener('change', updateSelectionCount);
    });
}

// === Validate Album Selection ===
function validateAlbumSelection() {
    const checkboxes = document.querySelectorAll('.photo-checkbox:checked');
    const requiredCount = 30;
    
    if (checkboxes.length !== requiredCount) {
        showToast(`Vous devez sélectionner exactement ${requiredCount} photos (${checkboxes.length} sélectionnées)`, 'warning');
        return false;
    }
    
    return true;
}

// === Create Album ===
function createAlbum() {
    if (!validateAlbumSelection()) return;
    
    const eventId = getUrlParameter('eventId');
    const currentUser = DataService.getCurrentUser();
    
    const albumData = {
        eventId: parseInt(eventId),
        userId: currentUser.id,
        name: `Album ${new Date().toLocaleDateString('fr-FR')}`,
        photoCount: 30,
        status: 'completed'
    };
    
    const result = DataService.createAlbum(albumData);
    
    if (result) {
        showToast('Album créé avec succès', 'success');
        window.location.href = 'albums.html';
    } else {
        showToast('Erreur lors de la création', 'danger');
    }
}

// === Load Albums ===
function loadAlbums() {
    const currentUser = DataService.getCurrentUser();
    const albums = DataService.getAlbumsByUser(currentUser.id);
    
    const container = document.getElementById('albumsContainer');
    if (!container) return;
    
    if (albums.length === 0) {
        container.innerHTML = `
            <div class="dashboard-empty-state">
                <div class="dashboard-empty-state-icon">
                    <i class="bi bi-book"></i>
                </div>
                <h5 class="dashboard-empty-state-title">Aucun album</h5>
                <p class="dashboard-empty-state-text">Vous n'avez pas encore créé d'album numérique</p>
                <a href="galerie.html" class="btn btn-primary">
                    <i class="bi bi-plus-circle"></i> Créer un album
                </a>
            </div>
        `;
        return;
    }
    
    let html = '<div class="row g-4">';
    albums.forEach(album => {
        const event = DataService.getEventById(album.eventId);
        
        html += `
            <div class="col-md-6 col-lg-4">
                <div class="card h-100">
                    <div class="card-body">
                        <div class="d-flex align-items-center mb-3">
                            <div class="album-cover me-3">
                                <i class="bi bi-book fs-1 text-primary"></i>
                            </div>
                            <div>
                                <h6 class="fw-bold mb-1">${album.name}</h6>
                                <small class="text-muted">${event ? event.name : 'Événement inconnu'}</small>
                            </div>
                        </div>
                        <p class="text-muted small mb-2">
                            <i class="bi bi-images"></i> ${album.photoCount} photos
                        </p>
                        <span class="badge badge-success">${album.status === 'completed' ? 'Terminé' : album.status}</span>
                    </div>
                    <div class="card-footer">
                        <a href="#" class="btn btn-primary btn-sm w-100">
                            <i class="bi bi-eye"></i> Voir l'album
                        </a>
                    </div>
                </div>
            </div>
        `;
    });
    html += '</div>';
    
    container.innerHTML = html;
}
