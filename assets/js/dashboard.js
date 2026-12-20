/* ============================================
   SAMA KHÉWE - Dashboard JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    // Check if we're on a dashboard page
    if (isDashboardPage()) {
        initDashboard();
    }
});

// === Check if Current Page is Dashboard Page ===
function isDashboardPage() {
    const path = window.location.pathname;
    return path.includes('evenements') || path.includes('dashboard');
}

// === Initialize Dashboard ===
function initDashboard() {
    loadDashboardStats();
    loadRecentEvents();
    loadRecentActivity();
    initCharts();
    initQuickActions();
}

// === Load Dashboard Statistics ===
function loadDashboardStats() {
    const currentUser = DataService.getCurrentUser();
    if (!currentUser) return;
    
    const stats = DataService.getDashboardStats(currentUser.id);
    
    // Update stat cards
    updateStatCard('totalEvents', stats.totalEvents);
    updateStatCard('activeEvents', stats.activeEvents);
    updateStatCard('totalInvitations', stats.totalInvitations);
    updateStatCard('confirmedInvitations', stats.confirmedInvitations);
    updateStatCard('totalMedia', stats.totalMedia);
    updateStatCard('totalOrders', stats.totalOrders);
    updateStatCard('totalSpent', formatCurrency(stats.totalSpent));
}

// === Update Stat Card ===
function updateStatCard(elementId, value) {
    const element = document.getElementById(elementId);
    if (element) {
        element.textContent = value;
    }
}

// === Load Recent Events ===
function loadRecentEvents() {
    const currentUser = DataService.getCurrentUser();
    if (!currentUser) return;
    
    const events = DataService.getEventsByOrganizer(currentUser.id);
    const recentEvents = events.slice(0, 5);
    
    const container = document.getElementById('recentEventsContainer');
    if (!container) return;
    
    if (recentEvents.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">
                    <i class="bi bi-calendar-x"></i>
                </div>
                <h5 class="empty-state-title">Aucun événement</h5>
                <p class="empty-state-text">Créez votre premier événement pour commencer</p>
                <a href="creer-evenement.html" class="btn btn-primary">
                    <i class="bi bi-plus-circle"></i> Créer un événement
                </a>
            </div>
        `;
        return;
    }
    
    let html = '<div class="row g-3">';
    recentEvents.forEach(event => {
        const statusClass = event.status === 'active' ? 'active' : 
                           event.status === 'draft' ? 'draft' : 'ended';
        const statusLabel = event.status === 'active' ? 'Actif' : 
                           event.status === 'draft' ? 'Brouillon' : 'Terminé';
        
        html += `
            <div class="col-md-6 col-lg-4">
                <div class="event-card">
                    <div class="event-card-image">
                        <i class="bi bi-calendar-event"></i>
                    </div>
                    <div class="event-card-body">
                        <h6 class="event-card-title">${event.name}</h6>
                        <p class="event-card-date">
                            <i class="bi bi-calendar"></i> ${formatDate(event.date, 'short')}
                            <span class="ms-2"><i class="bi bi-clock"></i> ${event.time}</span>
                        </p>
                        <span class="event-card-status ${statusClass}">${statusLabel}</span>
                    </div>
                    <div class="event-card-footer">
                        <a href="details-evenement.html?id=${event.id}" class="btn btn-sm btn-outline">
                            <i class="bi bi-eye"></i> Voir
                        </a>
                        <a href="modifier-evenement.html?id=${event.id}" class="btn btn-sm btn-primary">
                            <i class="bi bi-pencil"></i> Modifier
                        </a>
                    </div>
                </div>
            </div>
        `;
    });
    html += '</div>';
    
    container.innerHTML = html;
}

// === Load Recent Activity ===
function loadRecentActivity() {
    const container = document.getElementById('recentActivityContainer');
    if (!container) return;
    
    // Demo activity data
    const activities = [
        { icon: 'bi-calendar-plus', text: 'Nouvel événement créé', time: 'Il y a 2 heures', color: 'primary' },
        { icon: 'bi-person-check', text: '3 nouvelles confirmations', time: 'Il y a 5 heures', color: 'success' },
        { icon: 'bi-image', text: '15 photos ajoutées', time: 'Hier', color: 'info' },
        { icon: 'bi-cart-check', text: 'Album commandé', time: 'Il y a 2 jours', color: 'warning' }
    ];
    
    let html = '';
    activities.forEach(activity => {
        html += `
            <div class="activity-item">
                <div class="activity-icon bg-${activity.color}">
                    <i class="bi ${activity.icon}"></i>
                </div>
                <div class="activity-content">
                    <p class="activity-text mb-1">${activity.text}</p>
                    <span class="activity-time">${activity.time}</span>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// === Initialize Charts ===
function initCharts() {
    // Confirmations Chart
    const confirmationsCtx = document.getElementById('confirmationsChart');
    if (confirmationsCtx) {
        new Chart(confirmationsCtx, {
            type: 'doughnut',
            data: {
                labels: ['Confirmés', 'En attente', 'Refusés'],
                datasets: [{
                    data: [65, 20, 15],
                    backgroundColor: [
                        '#15966A',
                        '#FFC107',
                        '#DC3545'
                    ],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }
    
    // Events Timeline Chart
    const timelineCtx = document.getElementById('timelineChart');
    if (timelineCtx) {
        new Chart(timelineCtx, {
            type: 'bar',
            data: {
                labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin'],
                datasets: [{
                    label: 'Événements',
                    data: [2, 3, 1, 4, 2, 5],
                    backgroundColor: '#174A75',
                    borderRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            stepSize: 1
                        }
                    }
                }
            }
        });
    }
}

// === Initialize Quick Actions ===
function initQuickActions() {
    const quickActions = document.querySelectorAll('.quick-action-card');
    quickActions.forEach(card => {
        card.addEventListener('click', function() {
            const action = this.dataset.action;
            if (action === 'create-event') {
                window.location.href = 'creer-evenement.html';
            } else if (action === 'view-events') {
                window.location.href = 'evenements.html';
            } else if (action === 'view-invitations') {
                window.location.href = 'invitations.html';
            } else if (action === 'view-gallery') {
                window.location.href = 'galerie.html';
            }
        });
    });
}

// === Load Events List ===
function loadEventsList() {
    const currentUser = DataService.getCurrentUser();
    if (!currentUser) return;
    
    const events = DataService.getEventsByOrganizer(currentUser.id);
    const container = document.getElementById('eventsListContainer');
    if (!container) return;
    
    if (events.length === 0) {
        container.innerHTML = `
            <div class="dashboard-empty-state">
                <div class="dashboard-empty-state-icon">
                    <i class="bi bi-calendar-x"></i>
                </div>
                <h5 class="dashboard-empty-state-title">Aucun événement</h5>
                <p class="dashboard-empty-state-text">Vous n'avez pas encore créé d'événement</p>
                <a href="creer-evenement.html" class="btn btn-primary">
                    <i class="bi bi-plus-circle"></i> Créer mon premier événement
                </a>
            </div>
        `;
        return;
    }
    
    let html = '<div class="table-responsive"><table class="table dashboard-table"><thead><tr><th>Événement</th><th>Date</th><th>Lieu</th><th>Statut</th><th>Actions</th></tr></thead><tbody>';
    
    events.forEach(event => {
        const statusClass = event.status === 'active' ? 'success' : 
                           event.status === 'draft' ? 'warning' : 'secondary';
        const statusLabel = event.status === 'active' ? 'Actif' : 
                           event.status === 'draft' ? 'Brouillon' : 'Terminé';
        
        html += `
            <tr>
                <td>
                    <div class="d-flex align-items-center">
                        <div class="event-thumbnail me-3">
                            <i class="bi bi-calendar-event text-primary fs-4"></i>
                        </div>
                        <div>
                            <div class="fw-bold">${event.name}</div>
                            <small class="text-muted">${event.type}</small>
                        </div>
                    </div>
                </td>
                <td>${formatDate(event.date, 'short')}<br><small class="text-muted">${event.time}</small></td>
                <td>${event.city}</td>
                <td><span class="badge badge-${statusClass}">${statusLabel}</span></td>
                <td>
                    <div class="btn-group">
                        <a href="details-evenement.html?id=${event.id}" class="btn btn-sm btn-outline" title="Voir">
                            <i class="bi bi-eye"></i>
                        </a>
                        <a href="modifier-evenement.html?id=${event.id}" class="btn btn-sm btn-primary" title="Modifier">
                            <i class="bi bi-pencil"></i>
                        </a>
                        <button onclick="deleteEvent(${event.id})" class="btn btn-sm btn-danger" title="Supprimer">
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

// === Delete Event ===
function deleteEvent(eventId) {
    confirmAction('Êtes-vous sûr de vouloir supprimer cet événement ?', function() {
        const result = DataService.deleteEvent(eventId);
        if (result) {
            showToast('Événement supprimé avec succès', 'success');
            loadEventsList();
            loadDashboardStats();
        } else {
            showToast('Erreur lors de la suppression', 'danger');
        }
    });
}

// === Search Events ===
function searchEvents(searchTerm) {
    const currentUser = DataService.getCurrentUser();
    if (!currentUser) return;
    
    const events = DataService.getEventsByOrganizer(currentUser.id);
    const filtered = filterItems(events, searchTerm, ['name', 'type', 'city', 'description']);
    
    // Update the events list with filtered results
    const container = document.getElementById('eventsListContainer');
    if (container) {
        // Re-render with filtered events
        renderEventsTable(filtered);
    }
}

// === Render Events Table ===
function renderEventsTable(events) {
    const container = document.getElementById('eventsListContainer');
    if (!container) return;
    
    if (events.length === 0) {
        container.innerHTML = `
            <div class="dashboard-empty-state">
                <div class="dashboard-empty-state-icon">
                    <i class="bi bi-search"></i>
                </div>
                <h5 class="dashboard-empty-state-title">Aucun résultat</h5>
                <p class="dashboard-empty-state-text">Aucun événement ne correspond à votre recherche</p>
            </div>
        `;
        return;
    }
    
    let html = '<div class="table-responsive"><table class="table dashboard-table"><thead><tr><th>Événement</th><th>Date</th><th>Lieu</th><th>Statut</th><th>Actions</th></tr></thead><tbody>';
    
    events.forEach(event => {
        const statusClass = event.status === 'active' ? 'success' : 
                           event.status === 'draft' ? 'warning' : 'secondary';
        const statusLabel = event.status === 'active' ? 'Actif' : 
                           event.status === 'draft' ? 'Brouillon' : 'Terminé';
        
        html += `
            <tr>
                <td>
                    <div class="d-flex align-items-center">
                        <div class="event-thumbnail me-3">
                            <i class="bi bi-calendar-event text-primary fs-4"></i>
                        </div>
                        <div>
                            <div class="fw-bold">${event.name}</div>
                            <small class="text-muted">${event.type}</small>
                        </div>
                    </div>
                </td>
                <td>${formatDate(event.date, 'short')}<br><small class="text-muted">${event.time}</small></td>
                <td>${event.city}</td>
                <td><span class="badge badge-${statusClass}">${statusLabel}</span></td>
                <td>
                    <div class="btn-group">
                        <a href="details-evenement.html?id=${event.id}" class="btn btn-sm btn-outline" title="Voir">
                            <i class="bi bi-eye"></i>
                        </a>
                        <a href="modifier-evenement.html?id=${event.id}" class="btn btn-sm btn-primary" title="Modifier">
                            <i class="bi bi-pencil"></i>
                        </a>
                        <button onclick="deleteEvent(${event.id})" class="btn btn-sm btn-danger" title="Supprimer">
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

// === Filter Events by Status ===
function filterEventsByStatus(status) {
    const currentUser = DataService.getCurrentUser();
    if (!currentUser) return;
    
    const events = DataService.getEventsByOrganizer(currentUser.id);
    const filtered = status === 'all' ? events : events.filter(e => e.status === status);
    
    renderEventsTable(filtered);
}

// === Export Events to CSV ===
function exportEventsToCSV() {
    const currentUser = DataService.getCurrentUser();
    if (!currentUser) return;
    
    const events = DataService.getEventsByOrganizer(currentUser.id);
    const exportData = events.map(e => ({
        Nom: e.name,
        Type: e.type,
        Date: e.date,
        Heure: e.time,
        Lieu: e.location,
        Ville: e.city,
        Statut: e.status
    }));
    
    exportToCSV(exportData, 'evenements.csv');
    showToast('Export réussi', 'success');
}
