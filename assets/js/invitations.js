/* ============================================
   SAMA KHÉWE - Invitations JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    if (isInvitationsPage()) {
        initInvitationsPage();
    }
});

// === Check if Current Page is Invitations Page ===
function isInvitationsPage() {
    const path = window.location.pathname;
    return path.includes('invitations') || path.includes('reservations');
}

// === Initialize Invitations Page ===
function initInvitationsPage() {
    loadInvitations();
    initSearch();
    initFilters();
    initAddInvitationModal();
}

// === Load Invitations ===
function loadInvitations() {
    const eventId = getUrlParameter('eventId');
    const currentUser = DataService.getCurrentUser();
    
    let invitations;
    if (eventId) {
        invitations = DataService.getInvitationsByEvent(parseInt(eventId));
    } else {
        // Load invitations for all user's events
        const userEvents = DataService.getEventsByOrganizer(currentUser.id);
        invitations = [];
        userEvents.forEach(event => {
            const eventInvitations = DataService.getInvitationsByEvent(event.id);
            invitations = [...invitations, ...eventInvitations.map(inv => ({...inv, eventName: event.name}))];
        });
    }
    
    renderInvitationsTable(invitations);
    updateInvitationStats(invitations);
}

// === Render Invitations Table ===
function renderInvitationsTable(invitations) {
    const container = document.getElementById('invitationsTableContainer');
    if (!container) return;
    
    if (invitations.length === 0) {
        container.innerHTML = `
            <div class="dashboard-empty-state">
                <div class="dashboard-empty-state-icon">
                    <i class="bi bi-envelope-x"></i>
                </div>
                <h5 class="dashboard-empty-state-title">Aucune invitation</h5>
                <p class="dashboard-empty-state-text">Vous n'avez pas encore envoyé d'invitations</p>
                <button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#addInvitationModal">
                    <i class="bi bi-plus-circle"></i> Ajouter un invité
                </button>
            </div>
        `;
        return;
    }
    
    let html = '<div class="table-responsive"><table class="table dashboard-table"><thead><tr><th>Invité</th><th>Téléphone</th><th>Statut</th><th>Accompagnants</th><th>Réponse</th><th>Actions</th></tr></thead><tbody>';
    
    invitations.forEach(invitation => {
        const statusClass = invitation.status === 'confirmed' ? 'success' : 
                           invitation.status === 'declined' ? 'danger' : 'warning';
        const statusLabel = invitation.status === 'confirmed' ? 'Confirmé' : 
                           invitation.status === 'declined' ? 'Refusé' : 'En attente';
        
        html += `
            <tr>
                <td>
                    <div class="fw-bold">${invitation.firstName} ${invitation.lastName}</div>
                    ${invitation.eventName ? `<small class="text-muted">${invitation.eventName}</small>` : ''}
                </td>
                <td>${invitation.phone}</td>
                <td><span class="badge badge-${statusClass}">${statusLabel}</span></td>
                <td>${invitation.plusOnes || 0}</td>
                <td>${invitation.respondedAt ? formatDate(invitation.respondedAt, 'short') : '-'}</td>
                <td>
                    <div class="btn-group">
                        <button onclick="editInvitation(${invitation.id})" class="btn btn-sm btn-outline" title="Modifier">
                            <i class="bi bi-pencil"></i>
                        </button>
                        <button onclick="deleteInvitation(${invitation.id})" class="btn btn-sm btn-danger" title="Supprimer">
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

// === Update Invitation Stats ===
function updateInvitationStats(invitations) {
    const total = invitations.length;
    const confirmed = invitations.filter(i => i.status === 'confirmed').length;
    const declined = invitations.filter(i => i.status === 'declined').length;
    const pending = invitations.filter(i => i.status === 'pending').length;
    const plusOnes = invitations.reduce((sum, i) => sum + (i.plusOnes || 0), 0);
    
    updateStatValue('statTotalInvitations', total);
    updateStatValue('statConfirmedInvitations', confirmed);
    updateStatValue('statDeclinedInvitations', declined);
    updateStatValue('statPendingInvitations', pending);
    updateStatValue('statPlusOnes', plusOnes);
}

// === Initialize Search ===
function initSearch() {
    const searchInput = document.getElementById('searchInvitations');
    if (searchInput) {
        searchInput.addEventListener('input', debounce(function() {
            const searchTerm = this.value;
            filterInvitations(searchTerm);
        }, 300));
    }
}

// === Initialize Filters ===
function initFilters() {
    const statusFilter = document.getElementById('statusFilter');
    if (statusFilter) {
        statusFilter.addEventListener('change', function() {
            filterInvitationsByStatus(this.value);
        });
    }
}

// === Filter Invitations ===
function filterInvitations(searchTerm) {
    const eventId = getUrlParameter('eventId');
    const currentUser = DataService.getCurrentUser();
    
    let invitations;
    if (eventId) {
        invitations = DataService.getInvitationsByEvent(parseInt(eventId));
    } else {
        const userEvents = DataService.getEventsByOrganizer(currentUser.id);
        invitations = [];
        userEvents.forEach(event => {
            const eventInvitations = DataService.getInvitationsByEvent(event.id);
            invitations = [...invitations, ...eventInvitations.map(inv => ({...inv, eventName: event.name}))];
        });
    }
    
    const filtered = filterItems(invitations, searchTerm, ['firstName', 'lastName', 'phone']);
    renderInvitationsTable(filtered);
}

// === Filter Invitations by Status ===
function filterInvitationsByStatus(status) {
    const eventId = getUrlParameter('eventId');
    const currentUser = DataService.getCurrentUser();
    
    let invitations;
    if (eventId) {
        invitations = DataService.getInvitationsByEvent(parseInt(eventId));
    } else {
        const userEvents = DataService.getEventsByOrganizer(currentUser.id);
        invitations = [];
        userEvents.forEach(event => {
            const eventInvitations = DataService.getInvitationsByEvent(event.id);
            invitations = [...invitations, ...eventInvitations.map(inv => ({...inv, eventName: event.name}))];
        });
    }
    
    const filtered = status === 'all' ? invitations : invitations.filter(i => i.status === status);
    renderInvitationsTable(filtered);
}

// === Initialize Add Invitation Modal ===
function initAddInvitationModal() {
    const form = document.getElementById('addInvitationForm');
    if (form) {
        form.addEventListener('submit', handleAddInvitation);
    }
}

// === Handle Add Invitation ===
function handleAddInvitation(e) {
    e.preventDefault();
    
    const eventId = getUrlParameter('eventId') || document.getElementById('invitationEventId')?.value;
    
    if (!eventId) {
        showToast('Veuillez sélectionner un événement', 'warning');
        return;
    }
    
    const invitationData = {
        eventId: parseInt(eventId),
        firstName: document.getElementById('invFirstName').value,
        lastName: document.getElementById('invLastName').value,
        phone: document.getElementById('invPhone').value,
        status: 'pending',
        plusOnes: parseInt(document.getElementById('invPlusOnes').value) || 0,
        respondedAt: null
    };
    
    const result = DataService.createInvitation(invitationData);
    
    if (result) {
        showToast('Invitation ajoutée avec succès', 'success');
        hideModal('addInvitationModal');
        document.getElementById('addInvitationForm').reset();
        loadInvitations();
    } else {
        showToast('Erreur lors de l\'ajout', 'danger');
    }
}

// === Edit Invitation ===
function editInvitation(invitationId) {
    const invitation = DataService.getById(DataService.KEYS.INVITATIONS, invitationId);
    
    if (!invitation) {
        showToast('Invitation non trouvée', 'danger');
        return;
    }
    
    // Fill edit form
    document.getElementById('editInvitationId').value = invitation.id;
    document.getElementById('editInvFirstName').value = invitation.firstName;
    document.getElementById('editInvLastName').value = invitation.lastName;
    document.getElementById('editInvPhone').value = invitation.phone;
    document.getElementById('editInvStatus').value = invitation.status;
    document.getElementById('editInvPlusOnes').value = invitation.plusOnes || 0;
    
    showModal('editInvitationModal');
}

// === Handle Edit Invitation ===
function handleEditInvitation(e) {
    e.preventDefault();
    
    const invitationId = parseInt(document.getElementById('editInvitationId').value);
    
    const updates = {
        firstName: document.getElementById('editInvFirstName').value,
        lastName: document.getElementById('editInvLastName').value,
        phone: document.getElementById('editInvPhone').value,
        status: document.getElementById('editInvStatus').value,
        plusOnes: parseInt(document.getElementById('editInvPlusOnes').value) || 0
    };
    
    const result = DataService.updateInvitation(invitationId, updates);
    
    if (result) {
        showToast('Invitation modifiée avec succès', 'success');
        hideModal('editInvitationModal');
        loadInvitations();
    } else {
        showToast('Erreur lors de la modification', 'danger');
    }
}

// === Delete Invitation ===
function deleteInvitation(invitationId) {
    confirmAction('Êtes-vous sûr de vouloir supprimer cette invitation ?', function() {
        const result = DataService.deleteInvitation(invitationId);
        
        if (result) {
            showToast('Invitation supprimée avec succès', 'success');
            loadInvitations();
        } else {
            showToast('Erreur lors de la suppression', 'danger');
        }
    });
}

// === Export Invitations to CSV ===
function exportInvitationsToCSV() {
    const eventId = getUrlParameter('eventId');
    const currentUser = DataService.getCurrentUser();
    
    let invitations;
    if (eventId) {
        invitations = DataService.getInvitationsByEvent(parseInt(eventId));
    } else {
        const userEvents = DataService.getEventsByOrganizer(currentUser.id);
        invitations = [];
        userEvents.forEach(event => {
            const eventInvitations = DataService.getInvitationsByEvent(event.id);
            invitations = [...invitations, ...eventInvitations.map(inv => ({...inv, eventName: event.name}))];
        });
    }
    
    const exportData = invitations.map(inv => ({
        Prénom: inv.firstName,
        Nom: inv.lastName,
        Téléphone: inv.phone,
        Statut: inv.status,
        Accompagnants: inv.plusOnes || 0,
        'Date de réponse': inv.respondedAt ? formatDate(inv.respondedAt, 'short') : ''
    }));
    
    exportToCSV(exportData, 'invitations.csv');
    showToast('Export réussi', 'success');
}

// === Copy Invitation Link ===
function copyInvitationLink() {
    const eventId = getUrlParameter('eventId');
    const event = DataService.getEventById(parseInt(eventId));
    
    if (event && event.publicLink) {
        copyToClipboard(event.publicLink);
    } else {
        showToast('Lien non disponible', 'warning');
    }
}

// === Send Reminder ===
function sendReminder(invitationId) {
    showToast('Rappel envoyé par WhatsApp', 'success');
}
