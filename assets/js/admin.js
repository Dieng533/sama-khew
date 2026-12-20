/* ============================================
   SAMA KHÉWE - Admin JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    if (isAdminPage()) {
        initAdminPages();
    }
});

// === Check if Current Page is Admin Page ===
function isAdminPage() {
    const path = window.location.pathname;
    return path.includes('administrateur');
}

// === Initialize Admin Pages ===
function initAdminPages() {
    const currentUser = DataService.getCurrentUser();
    if (!currentUser || currentUser.role !== 'admin') {
        window.location.href = 'connexion.html';
        return;
    }
    
    if (window.location.pathname.includes('dashboard')) {
        loadAdminDashboard();
    } else if (window.location.pathname.includes('utilisateurs')) {
        loadUsers();
    } else if (window.location.pathname.includes('evenements')) {
        loadAllEvents();
    } else if (window.location.pathname.includes('transactions')) {
        loadTransactions();
    } else if (window.location.pathname.includes('statistiques')) {
        loadStatistics();
    }
}

// === Load Admin Dashboard ===
function loadAdminDashboard() {
    const stats = DataService.getAdminStats();
    
    updateStatValue('adminTotalUsers', stats.totalUsers);
    updateStatValue('adminTotalEvents', stats.totalEvents);
    updateStatValue('adminTotalRevenue', formatCurrency(stats.totalRevenue));
    updateStatValue('adminTotalMedia', stats.totalMedia);
    updateStatValue('adminTotalAlbums', stats.totalAlbums);
    updateStatValue('adminPendingTransactions', stats.pendingTransactions);
    
    initAdminCharts();
    loadRecentActivity();
}

// === Initialize Admin Charts ===
function initAdminCharts() {
    // Revenue Chart
    const revenueCtx = document.getElementById('adminRevenueChart');
    if (revenueCtx) {
        new Chart(revenueCtx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin'],
                datasets: [{
                    label: 'Revenus (FCFA)',
                    data: [150000, 200000, 180000, 250000, 300000, 350000],
                    borderColor: '#174A75',
                    backgroundColor: 'rgba(23, 74, 117, 0.1)',
                    fill: true,
                    tension: 0.4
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
                        beginAtZero: true
                    }
                }
            }
        });
    }
    
    // Services Distribution Chart
    const servicesCtx = document.getElementById('adminServicesChart');
    if (servicesCtx) {
        new Chart(servicesCtx, {
            type: 'doughnut',
            data: {
                labels: ['Espace événementiel', 'Photos de shooting', 'Albums numériques'],
                datasets: [{
                    data: [60, 25, 15],
                    backgroundColor: ['#174A75', '#15966A', '#D6A84B'],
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
    
    // Events per Month Chart
    const eventsCtx = document.getElementById('adminEventsChart');
    if (eventsCtx) {
        new Chart(eventsCtx, {
            type: 'bar',
            data: {
                labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin'],
                datasets: [{
                    label: 'Événements',
                    data: [5, 8, 6, 10, 12, 15],
                    backgroundColor: '#15966A',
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
                            stepSize: 2
                        }
                    }
                }
            }
        });
    }
}

// === Load Recent Activity ===
function loadRecentActivity() {
    const container = document.getElementById('adminRecentActivity');
    if (!container) return;
    
    const activities = [
        { icon: 'bi-person-plus', text: 'Nouvel utilisateur inscrit', time: 'Il y a 5 minutes', color: 'success' },
        { icon: 'bi-calendar-plus', text: 'Nouvel événement créé', time: 'Il y a 15 minutes', color: 'primary' },
        { icon: bi-credit-card, text: 'Paiement reçu (10 000 FCFA)', time: 'Il y a 30 minutes', color: 'success' },
        { icon: 'bi-images', text: 'Album commandé', time: 'Il y a 1 heure', color: 'warning' }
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

// === Load Users ===
function loadUsers() {
    const users = DataService.getUsers();
    
    const container = document.getElementById('usersTableContainer');
    if (!container) return;
    
    let html = '<div class="table-responsive"><table class="table dashboard-table"><thead><tr><th>Nom</th><th>E-mail</th><th>Téléphone</th><th>Rôle</th><th>Date inscription</th><th>Actions</th></tr></thead><tbody>';
    
    users.forEach(user => {
        const roleClass = user.role === 'admin' ? 'danger' : 
                          user.role === 'photographer' ? 'warning' : 'primary';
        
        html += `
            <tr>
                <td>
                    <div class="fw-bold">${user.firstName} ${user.lastName}</div>
                </td>
                <td>${user.email}</td>
                <td>${user.phone}</td>
                <td><span class="badge badge-${roleClass}">${user.role}</span></td>
                <td>${formatDate(user.createdAt, 'short')}</td>
                <td>
                    <div class="btn-group">
                        <button class="btn btn-sm btn-outline"><i class="bi bi-eye"></i></button>
                        <button class="btn btn-sm btn-warning"><i class="bi bi-pause"></i></button>
                    </div>
                </td>
            </tr>
        `;
    });
    
    html += '</tbody></table></div>';
    container.innerHTML = html;
}

// === Load All Events ===
function loadAllEvents() {
    const events = DataService.getEvents();
    
    const container = document.getElementById('eventsTableContainer');
    if (!container) return;
    
    let html = '<div class="table-responsive"><table class="table dashboard-table"><thead><tr><th>Événement</th><th>Organisateur</th><th>Date</th><th>Type</th><th>Statut</th><th>Actions</th></tr></thead><tbody>';
    
    events.forEach(event => {
        const organizer = DataService.getUserById(event.organizerId);
        const statusClass = event.status === 'active' ? 'success' : 
                           event.status === 'draft' ? 'warning' : 'secondary';
        
        html += `
            <tr>
                <td>
                    <div class="fw-bold">${event.name}</div>
                </td>
                <td>${organizer ? `${organizer.firstName} ${organizer.lastName}` : '-'}</td>
                <td>${formatDate(event.date, 'short')}</td>
                <td>${event.type}</td>
                <td><span class="badge badge-${statusClass}">${event.status}</span></td>
                <td>
                    <div class="btn-group">
                        <button class="btn btn-sm btn-outline"><i class="bi bi-eye"></i></button>
                    </div>
                </td>
            </tr>
        `;
    });
    
    html += '</tbody></table></div>';
    container.innerHTML = html;
}

// === Load Transactions ===
function loadTransactions() {
    const transactions = DataService.getTransactions();
    const orders = DataService.getOrders();
    
    const container = document.getElementById('transactionsTableContainer');
    if (!container) return;
    
    let html = '<div class="table-responsive"><table class="table dashboard-table"><thead><tr><th>Référence</th><th>Client</th><th>Service</th><th>Montant</th><th>Méthode</th><th>Date</th><th>Statut</th></tr></thead><tbody>';
    
    transactions.forEach(tx => {
        const order = DataService.getById(DataService.KEYS.ORDERS, tx.orderId);
        const user = order ? DataService.getUserById(order.userId) : null;
        const statusClass = tx.status === 'completed' ? 'success' : 'warning';
        
        html += `
            <tr>
                <td><span class="font-mono">${tx.reference}</span></td>
                <td>${user ? `${user.firstName} ${user.lastName}` : '-'}</td>
                <td>${order ? order.type : '-'}</td>
                <td>${formatCurrency(tx.amount)}</td>
                <td>${tx.method}</td>
                <td>${formatDate(tx.createdAt, 'datetime')}</td>
                <td><span class="badge badge-${statusClass}">${tx.status}</span></td>
            </tr>
        `;
    });
    
    html += '</tbody></table></div>';
    container.innerHTML = html;
}

// === Load Statistics ===
function loadStatistics() {
    const stats = DataService.getAdminStats();
    
    // Update all stat cards
    updateStatValue('statUsers', stats.totalUsers);
    updateStatValue('statEvents', stats.totalEvents);
    updateStatValue('statRevenue', formatCurrency(stats.totalRevenue));
    updateStatValue('statPhotos', stats.totalMedia);
    updateStatValue('statAlbums', stats.totalAlbums);
    
    initStatisticsCharts();
}

// === Initialize Statistics Charts ===
function initStatisticsCharts() {
    // Revenue by Service
    const revenueByServiceCtx = document.getElementById('revenueByServiceChart');
    if (revenueByServiceCtx) {
        new Chart(revenueByServiceCtx, {
            type: 'bar',
            data: {
                labels: ['Espace événementiel', 'Photos de shooting', 'Albums numériques'],
                datasets: [{
                    label: 'Revenus (FCFA)',
                    data: [600000, 250000, 150000],
                    backgroundColor: ['#174A75', '#15966A', '#D6A84B'],
                    borderRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                indexAxis: 'y',
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        });
    }
    
    // User Growth
    const userGrowthCtx = document.getElementById('userGrowthChart');
    if (userGrowthCtx) {
        new Chart(userGrowthCtx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin'],
                datasets: [{
                    label: 'Utilisateurs',
                    data: [10, 25, 40, 55, 70, 85],
                    borderColor: '#15966A',
                    backgroundColor: 'rgba(21, 150, 106, 0.1)',
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        });
    }
}
