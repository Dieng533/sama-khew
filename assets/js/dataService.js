/* ============================================
   SAMA KHÉWE - Data Service Layer
   Simulates API calls with localStorage
   ============================================ */

const DataService = {
    // === Storage Keys ===
    KEYS: {
        USERS: 'sama_khewe_users',
        EVENTS: 'sama_khewe_events',
        INVITATIONS: 'sama_khewe_invitations',
        RESERVATIONS: 'sama_khewe_reservations',
        PHOTOGRAPHERS: 'sama_khewe_photographers',
        MEDIA: 'sama_khewe_media',
        ALBUMS: 'sama_khewe_albums',
        ORDERS: 'sama_khewe_orders',
        TRANSACTIONS: 'sama_khewe_transactions',
        CURRENT_USER: 'sama_khewe_current_user'
    },

    // === Initialize Demo Data ===
    initDemoData() {
        if (!localStorage.getItem(this.KEYS.USERS)) {
            const demoUsers = [
                {
                    id: 1,
                    firstName: 'Amadou',
                    lastName: 'Diop',
                    phone: '221771234567',
                    email: 'amadou.diop@example.com',
                    password: 'password123',
                    role: 'organizer',
                    createdAt: new Date().toISOString()
                },
                {
                    id: 2,
                    firstName: 'Fatou',
                    lastName: 'Sow',
                    phone: '221782345678',
                    email: 'fatou.sow@example.com',
                    password: 'password123',
                    role: 'organizer',
                    createdAt: new Date().toISOString()
                },
                {
                    id: 3,
                    firstName: 'Admin',
                    lastName: 'GOUP',
                    phone: '221760000000',
                    email: 'admin@goup.sn',
                    password: 'admin123',
                    role: 'admin',
                    createdAt: new Date().toISOString()
                },
                {
                    id: 4,
                    firstName: 'Cheikh',
                    lastName: 'Ndiaye',
                    phone: '221773456789',
                    email: 'photographe@example.com',
                    password: 'photo123',
                    role: 'photographer',
                    createdAt: new Date().toISOString()
                }
            ];
            localStorage.setItem(this.KEYS.USERS, JSON.stringify(demoUsers));
        }

        if (!localStorage.getItem(this.KEYS.EVENTS)) {
            const demoEvents = [
                {
                    id: 1,
                    organizerId: 1,
                    name: 'Mariage de Amadou & Fatou',
                    type: 'mariage',
                    description: 'Célébration de notre union',
                    date: '2025-06-15',
                    time: '14:00',
                    location: 'Salle des Fêtes, Dakar',
                    city: 'Dakar',
                    coverImage: '',
                    status: 'active',
                    maxGuests: 200,
                    allowPlusOnes: true,
                    requireConfirmation: true,
                    publicLink: 'https://sama-khew.com/e/mariage-amadou-fatou',
                    qrCode: 'QR-MARIAGE-001',
                    createdAt: new Date().toISOString()
                },
                {
                    id: 2,
                    organizerId: 1,
                    name: 'Anniversaire 30 ans',
                    type: 'anniversaire',
                    description: 'Fête d\'anniversaire',
                    date: '2025-04-20',
                    time: '19:00',
                    location: 'Restaurant Le Baobab',
                    city: 'Dakar',
                    coverImage: '',
                    status: 'active',
                    maxGuests: 50,
                    allowPlusOnes: false,
                    requireConfirmation: true,
                    publicLink: 'https://sama-khew.com/e/anniv-30-ans',
                    qrCode: 'QR-ANNIV-002',
                    createdAt: new Date().toISOString()
                },
                {
                    id: 3,
                    organizerId: 2,
                    name: 'Baptême de Baby',
                    type: 'bapteme',
                    description: 'Cérémonie de baptême',
                    date: '2025-05-10',
                    time: '10:00',
                    location: 'Église Saint-Paul',
                    city: 'Thiès',
                    coverImage: '',
                    status: 'draft',
                    maxGuests: 100,
                    allowPlusOnes: true,
                    requireConfirmation: true,
                    publicLink: 'https://sama-khew.com/e/bapteme-baby',
                    qrCode: 'QR-BAPTEME-003',
                    createdAt: new Date().toISOString()
                }
            ];
            localStorage.setItem(this.KEYS.EVENTS, JSON.stringify(demoEvents));
        }

        if (!localStorage.getItem(this.KEYS.INVITATIONS)) {
            const demoInvitations = [
                { id: 1, eventId: 1, firstName: 'Ibrahima', lastName: 'Fall', phone: '221775555555', status: 'confirmed', plusOnes: 2, respondedAt: new Date().toISOString() },
                { id: 2, eventId: 1, firstName: 'Awa', lastName: 'Diagne', phone: '221786666666', status: 'confirmed', plusOnes: 1, respondedAt: new Date().toISOString() },
                { id: 3, eventId: 1, firstName: 'Moussa', lastName: 'Ba', phone: '221797777777', status: 'pending', plusOnes: 0, respondedAt: null },
                { id: 4, eventId: 1, firstName: 'Mariama', lastName: 'Cisse', phone: '221778888888', status: 'declined', plusOnes: 0, respondedAt: new Date().toISOString() },
                { id: 5, eventId: 2, firstName: 'Ousmane', lastName: 'Kane', phone: '221779999999', status: 'confirmed', plusOnes: 0, respondedAt: new Date().toISOString() }
            ];
            localStorage.setItem(this.KEYS.INVITATIONS, JSON.stringify(demoInvitations));
        }

        if (!localStorage.getItem(this.KEYS.PHOTOGRAPHERS)) {
            const demoPhotographers = [
                { id: 1, eventId: 1, userId: 4, name: 'Cheikh Ndiaye', email: 'photographe@example.com', status: 'active', invitedAt: new Date().toISOString() },
                { id: 2, eventId: 2, userId: 4, name: 'Cheikh Ndiaye', email: 'photographe@example.com', status: 'invited', invitedAt: new Date().toISOString() }
            ];
            localStorage.setItem(this.KEYS.PHOTOGRAPHERS, JSON.stringify(demoPhotographers));
        }

        if (!localStorage.getItem(this.KEYS.MEDIA)) {
            const demoMedia = [];
            for (let i = 1; i <= 20; i++) {
                demoMedia.push({
                    id: i,
                    eventId: 1,
                    photographerId: 1,
                    type: 'photo',
                    category: i <= 10 ? 'shooting' : 'event',
                    url: `https://via.placeholder.com/400x400/102A43/FFFFFF?text=Photo+${i}`,
                    status: i <= 15 ? 'validated' : 'pending',
                    uploadedAt: new Date().toISOString()
                });
            }
            localStorage.setItem(this.KEYS.MEDIA, JSON.stringify(demoMedia));
        }

        if (!localStorage.getItem(this.KEYS.ORDERS)) {
            const demoOrders = [
                { id: 1, userId: 1, eventId: 1, type: 'event_space', amount: 10000, status: 'paid', createdAt: new Date().toISOString() },
                { id: 2, userId: 1, eventId: 1, type: 'shooting_photos', amount: 2000, quantity: 20, status: 'paid', createdAt: new Date().toISOString() },
                { id: 3, userId: 2, eventId: 3, type: 'event_space', amount: 10000, status: 'pending', createdAt: new Date().toISOString() }
            ];
            localStorage.setItem(this.KEYS.ORDERS, JSON.stringify(demoOrders));
        }

        if (!localStorage.getItem(this.KEYS.TRANSACTIONS)) {
            const demoTransactions = [
                { id: 1, orderId: 1, reference: 'TXN-001-001', amount: 10000, method: 'wave', status: 'completed', createdAt: new Date().toISOString() },
                { id: 2, orderId: 2, reference: 'TXN-002-001', amount: 2000, method: 'orange_money', status: 'completed', createdAt: new Date().toISOString() }
            ];
            localStorage.setItem(this.KEYS.TRANSACTIONS, JSON.stringify(demoTransactions));
        }

        if (!localStorage.getItem(this.KEYS.ALBUMS)) {
            const demoAlbums = [
                { id: 1, eventId: 1, userId: 1, name: 'Album Mariage', photoCount: 30, status: 'completed', createdAt: new Date().toISOString() }
            ];
            localStorage.setItem(this.KEYS.ALBUMS, JSON.stringify(demoAlbums));
        }
    },

    // === Generic CRUD Operations ===
    getAll(key) {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : [];
    },

    save(key, data) {
        localStorage.setItem(key, JSON.stringify(data));
    },

    getById(key, id) {
        const items = this.getAll(key);
        return items.find(item => item.id === id);
    },

    create(key, item) {
        const items = this.getAll(key);
        item.id = items.length > 0 ? Math.max(...items.map(i => i.id)) + 1 : 1;
        item.createdAt = new Date().toISOString();
        items.push(item);
        this.save(key, items);
        return item;
    },

    update(key, id, updates) {
        const items = this.getAll(key);
        const index = items.findIndex(item => item.id === id);
        if (index !== -1) {
            items[index] = { ...items[index], ...updates, updatedAt: new Date().toISOString() };
            this.save(key, items);
            return items[index];
        }
        return null;
    },

    delete(key, id) {
        const items = this.getAll(key);
        const filtered = items.filter(item => item.id !== id);
        this.save(key, filtered);
        return filtered.length < items.length;
    },

    // === User Operations ===
    getUsers() {
        return this.getAll(this.KEYS.USERS);
    },

    getUserById(id) {
        return this.getById(this.KEYS.USERS, id);
    },

    getUserByEmail(email) {
        const users = this.getUsers();
        return users.find(user => user.email === email);
    },

    getUserByPhone(phone) {
        const users = this.getUsers();
        return users.find(user => user.phone === phone);
    },

    createUser(userData) {
        return this.create(this.KEYS.USERS, userData);
    },

    updateUser(id, updates) {
        return this.update(this.KEYS.USERS, id, updates);
    },

    deleteUser(id) {
        return this.delete(this.KEYS.USERS, id);
    },

    getCurrentUser() {
        const userJson = localStorage.getItem(this.KEYS.CURRENT_USER);
        return userJson ? JSON.parse(userJson) : null;
    },

    setCurrentUser(user) {
        if (user) {
            localStorage.setItem(this.KEYS.CURRENT_USER, JSON.stringify(user));
        } else {
            localStorage.removeItem(this.KEYS.CURRENT_USER);
        }
    },

    // === Authentication ===
    login(identifier, password) {
        const user = this.getUserByEmail(identifier) || this.getUserByPhone(identifier);
        if (user && user.password === password) {
            this.setCurrentUser(user);
            return { success: true, user };
        }
        return { success: false, message: 'Identifiants incorrects' };
    },

    logout() {
        this.setCurrentUser(null);
        return { success: true };
    },

    register(userData) {
        const existingUser = this.getUserByEmail(userData.email) || this.getUserByPhone(userData.phone);
        if (existingUser) {
            return { success: false, message: 'Cet utilisateur existe déjà' };
        }
        const newUser = this.createUser(userData);
        this.setCurrentUser(newUser);
        return { success: true, user: newUser };
    },

    // === Event Operations ===
    getEvents() {
        return this.getAll(this.KEYS.EVENTS);
    },

    getEventsByOrganizer(organizerId) {
        const events = this.getEvents();
        return events.filter(event => event.organizerId === organizerId);
    },

    getEventById(id) {
        return this.getById(this.KEYS.EVENTS, id);
    },

    createEvent(eventData) {
        return this.create(this.KEYS.EVENTS, eventData);
    },

    updateEvent(id, updates) {
        return this.update(this.KEYS.EVENTS, id, updates);
    },

    deleteEvent(id) {
        return this.delete(this.KEYS.EVENTS, id);
    },

    // === Invitation Operations ===
    getInvitations() {
        return this.getAll(this.KEYS.INVITATIONS);
    },

    getInvitationsByEvent(eventId) {
        const invitations = this.getInvitations();
        return invitations.filter(inv => inv.eventId === eventId);
    },

    createInvitation(invitationData) {
        return this.create(this.KEYS.INVITATIONS, invitationData);
    },

    updateInvitation(id, updates) {
        return this.update(this.KEYS.INVITATIONS, id, updates);
    },

    deleteInvitation(id) {
        return this.delete(this.KEYS.INVITATIONS, id);
    },

    getInvitationStats(eventId) {
        const invitations = this.getInvitationsByEvent(eventId);
        return {
            total: invitations.length,
            confirmed: invitations.filter(i => i.status === 'confirmed').length,
            declined: invitations.filter(i => i.status === 'declined').length,
            pending: invitations.filter(i => i.status === 'pending').length,
            plusOnes: invitations.reduce((sum, i) => sum + (i.plusOnes || 0), 0)
        };
    },

    // === Photographer Operations ===
    getPhotographers() {
        return this.getAll(this.KEYS.PHOTOGRAPHERS);
    },

    getPhotographersByEvent(eventId) {
        const photographers = this.getPhotographers();
        return photographers.filter(p => p.eventId === eventId);
    },

    createPhotographer(photographerData) {
        return this.create(this.KEYS.PHOTOGRAPHERS, photographerData);
    },

    updatePhotographer(id, updates) {
        return this.update(this.KEYS.PHOTOGRAPHERS, id, updates);
    },

    deletePhotographer(id) {
        return this.delete(this.KEYS.PHOTOGRAPHERS, id);
    },

    // === Media Operations ===
    getMedia() {
        return this.getAll(this.KEYS.MEDIA);
    },

    getMediaByEvent(eventId) {
        const media = this.getMedia();
        return media.filter(m => m.eventId === eventId);
    },

    getMediaByPhotographer(photographerId) {
        const media = this.getMedia();
        return media.filter(m => m.photographerId === photographerId);
    },

    getMediaByCategory(eventId, category) {
        const media = this.getMediaByEvent(eventId);
        return media.filter(m => m.category === category);
    },

    createMedia(mediaData) {
        return this.create(this.KEYS.MEDIA, mediaData);
    },

    updateMedia(id, updates) {
        return this.update(this.KEYS.MEDIA, id, updates);
    },

    deleteMedia(id) {
        return this.delete(this.KEYS.MEDIA, id);
    },

    // === Order Operations ===
    getOrders() {
        return this.getAll(this.KEYS.ORDERS);
    },

    getOrdersByUser(userId) {
        const orders = this.getOrders();
        return orders.filter(o => o.userId === userId);
    },

    getOrdersByEvent(eventId) {
        const orders = this.getOrders();
        return orders.filter(o => o.eventId === eventId);
    },

    createOrder(orderData) {
        return this.create(this.KEYS.ORDERS, orderData);
    },

    updateOrder(id, updates) {
        return this.update(this.KEYS.ORDERS, id, updates);
    },

    // === Transaction Operations ===
    getTransactions() {
        return this.getAll(this.KEYS.TRANSACTIONS);
    },

    getTransactionsByOrder(orderId) {
        const transactions = this.getTransactions();
        return transactions.filter(t => t.orderId === orderId);
    },

    createTransaction(transactionData) {
        return this.create(this.KEYS.TRANSACTIONS, transactionData);
    },

    updateTransaction(id, updates) {
        return this.update(this.KEYS.TRANSACTIONS, id, updates);
    },

    // === Album Operations ===
    getAlbums() {
        return this.getAll(this.KEYS.ALBUMS);
    },

    getAlbumsByUser(userId) {
        const albums = this.getAlbums();
        return albums.filter(a => a.userId === userId);
    },

    getAlbumsByEvent(eventId) {
        const albums = this.getAlbums();
        return albums.filter(a => a.eventId === eventId);
    },

    createAlbum(albumData) {
        return this.create(this.KEYS.ALBUMS, albumData);
    },

    updateAlbum(id, updates) {
        return this.update(this.KEYS.ALBUMS, id, updates);
    },

    deleteAlbum(id) {
        return this.delete(this.KEYS.ALBUMS, id);
    },

    // === Statistics ===
    getDashboardStats(userId) {
        const events = this.getEventsByOrganizer(userId);
        const invitations = this.getInvitations();
        const media = this.getMedia();
        const orders = this.getOrdersByUser(userId);

        let totalInvitations = 0;
        let confirmedInvitations = 0;
        let totalMedia = 0;

        events.forEach(event => {
            const eventInvitations = invitations.filter(i => i.eventId === event.id);
            totalInvitations += eventInvitations.length;
            confirmedInvitations += eventInvitations.filter(i => i.status === 'confirmed').length;
            totalMedia += media.filter(m => m.eventId === event.id).length;
        });

        return {
            totalEvents: events.length,
            activeEvents: events.filter(e => e.status === 'active').length,
            totalInvitations,
            confirmedInvitations,
            totalMedia,
            totalOrders: orders.length,
            totalSpent: orders.reduce((sum, o) => sum + (o.amount || 0), 0)
        };
    },

    getAdminStats() {
        const users = this.getUsers();
        const events = this.getEvents();
        const orders = this.getOrders();
        const transactions = this.getTransactions();
        const media = this.getMedia();
        const albums = this.getAlbums();

        return {
            totalUsers: users.length,
            totalEvents: events.length,
            totalOrders: orders.length,
            totalRevenue: orders.reduce((sum, o) => sum + (o.amount || 0), 0),
            totalMedia: media.length,
            totalAlbums: albums.length,
            pendingTransactions: transactions.filter(t => t.status === 'pending').length
        };
    },

    getPhotographerStats(photographerId) {
        const photographers = this.getPhotographers();
        const assignedEvents = photographers.filter(p => p.userId === photographerId);
        const media = this.getMedia().filter(m => m.photographerId === photographerId);

        return {
            assignedEvents: assignedEvents.length,
            totalMedia: media.length,
            validatedMedia: media.filter(m => m.status === 'validated').length,
            pendingMedia: media.filter(m => m.status === 'pending').length,
            rejectedMedia: media.filter(m => m.status === 'rejected').length
        };
    },

    // === Reset Demo Data ===
    resetDemoData() {
        Object.values(this.KEYS).forEach(key => {
            localStorage.removeItem(key);
        });
        this.initDemoData();
        return { success: true };
    }
};

// Initialize demo data on load
DataService.initDemoData();
