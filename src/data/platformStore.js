// Centralized Data Store for GramAI Platform
// Provides role-based data isolation, persistence via localStorage, and seed data.

const STORAGE_KEYS = {
    EQUIPMENTS: 'gramai_equipments_v2',
    BOOKINGS: 'gramai_bookings_v2',
    NOTIFICATIONS: 'gramai_notifications_v2',
    WALLETS: 'gramai_wallets_v2',
};

// Initial Seed Equipments (owned by Provider A & Provider B)
const SEED_EQUIPMENTS = [
    {
        id: 'eq_p1_1',
        name: 'Mahindra Yuvo 575 DI',
        category: 'Tractor',
        hp: '45 HP',
        pricePerHour: 750,
        priceUnit: 'per hour',
        ownerId: 'provider_1',
        ownerName: 'Raju Patil Farm Services',
        ownerPhone: '9876543211',
        availability: true,
        location: 'Kothrud, Pune',
        coordinates: { lat: 18.5074, lng: 73.8077 },
        rating: 4.8,
        reviewsCount: 38,
        description: 'Heavy duty 45 HP 4WD tractor ideal for deep ploughing, rotavator, and wet land paddy fields.',
        img: 'https://images.unsplash.com/photo-1594487730598-a6691c29e1eb?auto=format&fit=crop&q=80&w=600',
        status: 'Ready',
        createdAt: '2026-01-15T09:00:00.000Z',
    },
    {
        id: 'eq_p1_2',
        name: 'Rotavator (7ft Heavy Duty)',
        category: 'Rotavator',
        hp: '45 HP Compatible',
        pricePerHour: 800,
        priceUnit: 'per hour',
        ownerId: 'provider_1',
        ownerName: 'Raju Patil Farm Services',
        ownerPhone: '9876543211',
        availability: true,
        location: 'Kothrud, Pune',
        coordinates: { lat: 18.5120, lng: 73.8150 },
        rating: 4.9,
        reviewsCount: 42,
        description: 'Multi-speed gear box with boron steel blades. Perfect for fine seedbed preparation in single pass.',
        img: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&q=80&w=600',
        status: 'Ready',
        createdAt: '2026-01-20T11:30:00.000Z',
    },
    {
        id: 'eq_p1_3',
        name: 'Laser Land Leveller',
        category: 'Leveller',
        hp: '55 HP Compatible',
        pricePerHour: 1200,
        priceUnit: 'per hour',
        ownerId: 'provider_1',
        ownerName: 'Raju Patil Farm Services',
        ownerPhone: '9876543211',
        availability: true,
        location: 'Haveli, Pune',
        coordinates: { lat: 18.4900, lng: 73.8500 },
        rating: 4.7,
        reviewsCount: 19,
        description: 'High precision laser transmitter and dual mast receiver for 30% water saving and uniform crop growth.',
        img: 'https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&q=80&w=600',
        status: 'Ready',
        createdAt: '2026-02-05T14:15:00.000Z',
    },
    {
        id: 'eq_p1_4',
        name: 'John Deere 5050D',
        category: 'Tractor',
        hp: '50 HP',
        pricePerHour: 900,
        priceUnit: 'per hour',
        ownerId: 'provider_1',
        ownerName: 'Raju Patil Farm Services',
        ownerPhone: '9876543211',
        availability: false,
        location: 'Baramati, Pune',
        coordinates: { lat: 18.1517, lng: 74.5771 },
        rating: 4.6,
        reviewsCount: 27,
        description: 'Fuel-efficient workhorse with Collarshift transmission. Currently undergoing scheduled 500-hour servicing.',
        img: 'https://images.unsplash.com/photo-1594487730598-a6691c29e1eb?auto=format&fit=crop&q=80&w=600',
        status: 'Maintenance',
        createdAt: '2026-02-12T10:00:00.000Z',
    },
    // Provider B Equipments
    {
        id: 'eq_p2_1',
        name: 'Swaraj 744 FE Power Pro',
        category: 'Tractor',
        hp: '48 HP',
        pricePerHour: 850,
        priceUnit: 'per hour',
        ownerId: 'provider_2',
        ownerName: 'Sanjay Deshmukh Rentals',
        ownerPhone: '9876543212',
        availability: true,
        location: 'Nashik Rural',
        coordinates: { lat: 19.9975, lng: 73.7898 },
        rating: 4.9,
        reviewsCount: 51,
        description: 'High fuel efficiency and dual clutch power. Equipped with digital hour meter and GPS telemetry.',
        img: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&q=80&w=600',
        status: 'Ready',
        createdAt: '2026-01-10T08:00:00.000Z',
    },
    {
        id: 'eq_p2_2',
        name: 'Kartar 4000 Combine Harvester',
        category: 'Harvester',
        hp: '75 HP',
        pricePerHour: 2200,
        priceUnit: 'per hour',
        ownerId: 'provider_2',
        ownerName: 'Sanjay Deshmukh Rentals',
        ownerPhone: '9876543212',
        availability: true,
        location: 'Dindori, Nashik',
        coordinates: { lat: 20.2000, lng: 73.8300 },
        rating: 4.8,
        reviewsCount: 34,
        description: 'Suitable for wheat, paddy, soybean and grams with minimal grain loss (<1.5%).',
        img: 'https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&q=80&w=600',
        status: 'Ready',
        createdAt: '2026-02-01T12:00:00.000Z',
    }
];

// Initial Seed Bookings
const SEED_BOOKINGS = [
    // Bookings for Provider A
    {
        id: 'book_p1_101',
        farmerId: 'farmer_1',
        farmerName: 'Rajesh Farmer',
        farmerPhone: '9876543210',
        providerId: 'provider_1',
        providerName: 'Raju Patil Farm Services',
        equipmentId: 'eq_p1_1',
        equipmentName: 'Mahindra Yuvo 575 DI',
        category: 'Tractor',
        amount: 2250,
        hours: 3,
        date: '2026-03-22T09:30:00.000Z',
        location: 'Kothrud Farm Plot #12, Pune',
        status: 'Completed',
        paymentStatus: 'Paid',
        notes: 'Deep tilling completed for sugarcane planting.',
    },
    {
        id: 'book_p1_102',
        farmerId: 'farmer_2',
        farmerName: 'Suresh More',
        farmerPhone: '9822334455',
        providerId: 'provider_1',
        providerName: 'Raju Patil Farm Services',
        equipmentId: 'eq_p1_2',
        equipmentName: 'Rotavator (7ft Heavy Duty)',
        category: 'Rotavator',
        amount: 1600,
        hours: 2,
        date: '2026-03-24T14:00:00.000Z',
        location: 'Bavdhan Ghat, Pune',
        status: 'Pending',
        paymentStatus: 'Pending',
        notes: 'Requested for soil pulverization before monsoon.',
    },
    {
        id: 'book_p1_103',
        farmerId: 'farmer_3',
        farmerName: 'Anil Shinde',
        farmerPhone: '9855667788',
        providerId: 'provider_1',
        providerName: 'Raju Patil Farm Services',
        equipmentId: 'eq_p1_3',
        equipmentName: 'Laser Land Leveller',
        category: 'Leveller',
        amount: 3600,
        hours: 3,
        date: '2026-03-25T11:00:00.000Z',
        location: 'Hadapsar Farm Zone B, Pune',
        status: 'In Progress',
        paymentStatus: 'Paid',
        notes: 'Active field operation currently ongoing.',
    },
    {
        id: 'book_p1_104',
        farmerId: 'farmer_4',
        farmerName: 'Deepak Jadhav',
        farmerPhone: '9766554433',
        providerId: 'provider_1',
        providerName: 'Raju Patil Farm Services',
        equipmentId: 'eq_p1_1',
        equipmentName: 'Mahindra Yuvo 575 DI',
        category: 'Tractor',
        amount: 1500,
        hours: 2,
        date: '2026-03-20T08:00:00.000Z',
        location: 'Pirangut, Pune',
        status: 'Completed',
        paymentStatus: 'Paid',
        notes: 'Seed bed preparation.',
    },
    // Bookings for Provider B
    {
        id: 'book_p2_201',
        farmerId: 'farmer_5',
        farmerName: 'Snehal Pawar',
        farmerPhone: '9811223344',
        providerId: 'provider_2',
        providerName: 'Sanjay Deshmukh Rentals',
        equipmentId: 'eq_p2_2',
        equipmentName: 'Kartar 4000 Combine Harvester',
        category: 'Harvester',
        amount: 4400,
        hours: 2,
        date: '2026-03-21T10:00:00.000Z',
        location: 'Dindori Valley, Nashik',
        status: 'Completed',
        paymentStatus: 'Paid',
        notes: 'Wheat harvest 4 acres.',
    }
];

// Initial Seed Wallets (Strictly Isolated by User ID)
const SEED_WALLETS = {
    // Farmer's Wallet
    'farmer_1': {
        balance: 5500.00,
        transactions: [
            {
                id: 'tx_f1_1',
                type: 'credit',
                amount: 500,
                title: 'Welcome Bonus',
                date: '2026-03-01T10:00:00.000Z',
                category: 'Bonus',
                status: 'Success'
            },
            {
                id: 'tx_f1_2',
                type: 'credit',
                amount: 5000,
                title: 'Wallet Refill (Razorpay)',
                date: '2026-03-15T14:30:00.000Z',
                category: 'Deposit',
                status: 'Success'
            },
            {
                id: 'tx_f1_3',
                type: 'debit',
                amount: 2250,
                title: 'Tractor Rental: Mahindra Yuvo 575 DI (Raju Patil Services)',
                bookingId: 'book_p1_101',
                date: '2026-03-22T09:30:00.000Z',
                category: 'Rental Service',
                status: 'Success'
            }
        ]
    },
    // Provider A's Wallet (Only Provider A's earnings, payouts, debits/credits)
    'provider_1': {
        balance: 18450.00,
        transactions: [
            {
                id: 'tx_p1_1',
                type: 'credit',
                amount: 2250,
                title: 'Rental Payment: Mahindra Yuvo 575 DI (Farmer: Rajesh Farmer)',
                bookingId: 'book_p1_101',
                date: '2026-03-22T09:35:00.000Z',
                category: 'Equipment Rental',
                status: 'Success'
            },
            {
                id: 'tx_p1_2',
                type: 'credit',
                amount: 1500,
                title: 'Rental Payment: Mahindra Yuvo 575 DI (Farmer: Deepak Jadhav)',
                bookingId: 'book_p1_104',
                date: '2026-03-20T08:05:00.000Z',
                category: 'Equipment Rental',
                status: 'Success'
            },
            {
                id: 'tx_p1_3',
                type: 'credit',
                amount: 3600,
                title: 'Rental Payment: Laser Land Leveller (Farmer: Anil Shinde)',
                bookingId: 'book_p1_103',
                date: '2026-03-25T11:05:00.000Z',
                category: 'Equipment Rental',
                status: 'Success'
            },
            {
                id: 'tx_p1_4',
                type: 'debit',
                amount: 5000,
                title: 'Bank Withdrawal Payout (HDFC Bank A/c ****4102)',
                date: '2026-03-23T16:00:00.000Z',
                category: 'Payout',
                status: 'Success'
            },
            {
                id: 'tx_p1_5',
                type: 'credit',
                amount: 16100,
                title: 'Previous Fleet Earnings Settlement (Feb 2026)',
                date: '2026-03-01T00:00:00.000Z',
                category: 'Settlement',
                status: 'Success'
            }
        ]
    },
    // Provider B's Wallet (Only Provider B's transactions)
    'provider_2': {
        balance: 4400.00,
        transactions: [
            {
                id: 'tx_p2_1',
                type: 'credit',
                amount: 4400,
                title: 'Rental Payment: Kartar 4000 Harvester (Farmer: Snehal Pawar)',
                bookingId: 'book_p2_201',
                date: '2026-03-21T10:05:00.000Z',
                category: 'Equipment Rental',
                status: 'Success'
            }
        ]
    }
};

// Initial Seed Notifications
const SEED_NOTIFICATIONS = [
    // Provider A Notifications
    {
        id: 'notif_p1_1',
        userId: 'provider_1',
        role: 'provider',
        title: 'New Booking Request',
        message: 'Suresh More requested Rotavator (7ft Heavy Duty) for 2 hours in Bavdhan Ghat.',
        time: '2026-03-24T14:02:00.000Z',
        read: false,
        type: 'warning',
        link: '/provider-hub',
        bookingId: 'book_p1_102',
    },
    {
        id: 'notif_p1_2',
        userId: 'provider_1',
        role: 'provider',
        title: 'Payment Received: ₹3,600',
        message: 'Rental charge for Laser Land Leveller credited to your wallet from Anil Shinde.',
        time: '2026-03-25T11:05:00.000Z',
        read: false,
        type: 'success',
        link: '/wallet',
        bookingId: 'book_p1_103',
    },
    {
        id: 'notif_p1_3',
        userId: 'provider_1',
        role: 'provider',
        title: 'Service Completed & Signed',
        message: 'Rajesh Farmer marked Mahindra Yuvo 575 DI service as Completed in Kothrud.',
        time: '2026-03-22T12:00:00.000Z',
        read: true,
        type: 'info',
        link: '/provider-hub',
        bookingId: 'book_p1_101',
    },
    // Provider B Notifications
    {
        id: 'notif_p2_1',
        userId: 'provider_2',
        role: 'provider',
        title: 'Payment Received: ₹4,400',
        message: 'Payment received for Kartar 4000 Combine Harvester from Snehal Pawar.',
        time: '2026-03-21T10:05:00.000Z',
        read: true,
        type: 'success',
        link: '/wallet',
        bookingId: 'book_p2_201',
    },
    // Farmer Notifications
    {
        id: 'notif_f1_1',
        userId: 'farmer_1',
        role: 'farmer',
        title: 'Booking Confirmed',
        message: 'Your tractor booking for Mahindra Yuvo 575 DI has been accepted by Raju Patil.',
        time: '2026-03-22T09:32:00.000Z',
        read: true,
        type: 'success',
        link: '/tractors',
        bookingId: 'book_p1_101',
    },
    {
        id: 'notif_f1_2',
        userId: 'farmer_1',
        role: 'farmer',
        title: 'Wallet Refill Success',
        message: '₹5,000 has been added to your GramAI wallet via Razorpay.',
        time: '2026-03-15T14:31:00.000Z',
        read: true,
        type: 'info',
        link: '/wallet',
    }
];

// Helper: safe JSON parse
function getFromStorage(key, fallback) {
    try {
        const item = localStorage.getItem(key);
        if (!item) return fallback;
        return JSON.parse(item);
    } catch (e) {
        console.error(`Error loading ${key} from localStorage:`, e);
        return fallback;
    }
}

function setToStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
        console.error(`Error saving ${key} to localStorage:`, e);
    }
}

/* ─────────────────────────────────────────────────────────────
   EQUIPMENT OPERATIONS
───────────────────────────────────────────────────────────── */

export function getAllEquipments() {
    return getFromStorage(STORAGE_KEYS.EQUIPMENTS, SEED_EQUIPMENTS);
}

export function getEquipmentsByProvider(providerId) {
    const list = getAllEquipments();
    return list.filter(eq => eq.ownerId === providerId);
}

export function getAvailableEquipments() {
    const list = getAllEquipments();
    return list.filter(eq => eq.availability === true);
}

export function addEquipment(newEq) {
    const list = getAllEquipments();
    const equipment = {
        ...newEq,
        id: newEq.id || `eq_${Date.now()}`,
        availability: newEq.availability !== false,
        status: newEq.status || 'Ready',
        rating: newEq.rating || 4.8,
        reviewsCount: newEq.reviewsCount || 0,
        createdAt: newEq.createdAt || new Date().toISOString(),
    };
    const updated = [equipment, ...list];
    setToStorage(STORAGE_KEYS.EQUIPMENTS, updated);
    return equipment;
}

export function updateEquipment(id, updates) {
    const list = getAllEquipments();
    const updated = list.map(eq => {
        if (eq.id === id) {
            return { ...eq, ...updates };
        }
        return eq;
    });
    setToStorage(STORAGE_KEYS.EQUIPMENTS, updated);
    return updated.find(eq => eq.id === id);
}

export function toggleEquipmentAvailability(id) {
    const list = getAllEquipments();
    const updated = list.map(eq => {
        if (eq.id === id) {
            const nextAvail = !eq.availability;
            return {
                ...eq,
                availability: nextAvail,
                status: nextAvail ? 'Ready' : 'Maintenance'
            };
        }
        return eq;
    });
    setToStorage(STORAGE_KEYS.EQUIPMENTS, updated);
    return updated.find(eq => eq.id === id);
}

export function deleteEquipment(id) {
    const list = getAllEquipments();
    const updated = list.filter(eq => eq.id !== id);
    setToStorage(STORAGE_KEYS.EQUIPMENTS, updated);
    return updated;
}

/* ─────────────────────────────────────────────────────────────
   BOOKING OPERATIONS
───────────────────────────────────────────────────────────── */

export function getAllBookings() {
    return getFromStorage(STORAGE_KEYS.BOOKINGS, SEED_BOOKINGS);
}

export function getBookingsByProvider(providerId) {
    const list = getAllBookings();
    return list.filter(b => b.providerId === providerId);
}

export function getBookingsByFarmer(farmerId) {
    const list = getAllBookings();
    return list.filter(b => b.farmerId === farmerId);
}

export function createBooking(bookingData) {
    const list = getAllBookings();
    const newBooking = {
        id: bookingData.id || `book_${Date.now()}`,
        status: bookingData.status || 'Pending',
        paymentStatus: bookingData.paymentStatus || 'Pending',
        date: bookingData.date || new Date().toISOString(),
        ...bookingData,
    };
    const updated = [newBooking, ...list];
    setToStorage(STORAGE_KEYS.BOOKINGS, updated);

    // Also trigger a notification to the provider
    addNotification({
        userId: newBooking.providerId,
        role: 'provider',
        title: 'New Booking Request',
        message: `${newBooking.farmerName} requested ${newBooking.equipmentName} (${newBooking.location}).`,
        type: 'warning',
        link: '/provider-hub',
        bookingId: newBooking.id
    });

    return newBooking;
}

export function updateBookingStatus(bookingId, status) {
    const list = getAllBookings();
    let targetBooking = null;
    const normalizedStatus = status ? status.toUpperCase() : 'PENDING';

    const updated = list.map(b => {
        if (b.id === bookingId) {
            targetBooking = { ...b, status: normalizedStatus };
            // If completed, ensure payment status is marked Paid
            if ((normalizedStatus === 'COMPLETED' || normalizedStatus === 'Completed') && b.paymentStatus !== 'Paid') {
                targetBooking.paymentStatus = 'Paid';
            }
            return targetBooking;
        }
        return b;
    });
    setToStorage(STORAGE_KEYS.BOOKINGS, updated);

    if (targetBooking) {
        // Exact user-specified notifications
        if (normalizedStatus === 'ACCEPTED') {
            addNotification({
                userId: targetBooking.farmerId,
                role: 'farmer',
                title: 'Booking Accepted',
                message: 'Your booking request has been accepted by the provider.',
                type: 'success',
                link: '/tractors',
                bookingId: targetBooking.id
            });
        } else if (normalizedStatus === 'REJECTED') {
            addNotification({
                userId: targetBooking.farmerId,
                role: 'farmer',
                title: 'Booking Rejected',
                message: 'Your booking request has been rejected by the provider.',
                type: 'error',
                link: '/tractors',
                bookingId: targetBooking.id
            });
        } else if (normalizedStatus === 'IN PROGRESS') {
            addNotification({
                userId: targetBooking.farmerId,
                role: 'farmer',
                title: 'Service Started',
                message: `Tractor service has started for ${targetBooking.equipmentName}.`,
                type: 'info',
                link: '/tractors',
                bookingId: targetBooking.id
            });
        } else if (normalizedStatus === 'COMPLETED') {
            addNotification({
                userId: targetBooking.farmerId,
                role: 'farmer',
                title: 'Service Completed',
                message: `Tractor service successfully completed for ${targetBooking.equipmentName}.`,
                type: 'success',
                link: '/tractors',
                bookingId: targetBooking.id
            });
        }
    }

    return targetBooking;
}

export function updateBooking(bookingId, updates) {
    const list = getAllBookings();
    let targetBooking = null;
    const updated = list.map(b => {
        if (b.id === bookingId) {
            targetBooking = { ...b, ...updates };
            return targetBooking;
        }
        return b;
    });
    setToStorage(STORAGE_KEYS.BOOKINGS, updated);
    return targetBooking;
}

/* ─────────────────────────────────────────────────────────────
   WALLET OPERATIONS (STRICT ROLE & USER ISOLATION)
───────────────────────────────────────────────────────────── */

export function getAllWallets() {
    return getFromStorage(STORAGE_KEYS.WALLETS, SEED_WALLETS);
}

export function getUserWallet(userId, role = 'farmer') {
    if (!userId) {
        return { balance: 0, transactions: [] };
    }
    const wallets = getAllWallets();
    if (wallets[userId]) {
        return wallets[userId];
    }
    // Return empty wallet for new or unknown user
    return { balance: 0, transactions: [] };
}

export function saveUserWallet(userId, walletData) {
    if (!userId) return;
    const wallets = getAllWallets();
    wallets[userId] = walletData;
    setToStorage(STORAGE_KEYS.WALLETS, wallets);
}

export function addWalletCredit(userId, amount, title, metadata = {}) {
    if (!userId || amount <= 0) return false;
    const wallet = getUserWallet(userId);
    const newTx = {
        id: metadata.id || `tx_${Date.now()}`,
        type: 'credit',
        amount: Math.abs(amount),
        title,
        date: new Date().toISOString(),
        status: 'Success',
        ...metadata,
    };
    const updatedWallet = {
        balance: wallet.balance + amount,
        transactions: [newTx, ...wallet.transactions],
    };
    saveUserWallet(userId, updatedWallet);
    return updatedWallet;
}

export function addWalletDebit(userId, amount, title, metadata = {}) {
    if (!userId || amount <= 0) return false;
    const wallet = getUserWallet(userId);
    if (wallet.balance < amount) {
        return false; // Insufficient funds
    }
    const newTx = {
        id: metadata.id || `tx_${Date.now()}`,
        type: 'debit',
        amount: Math.abs(amount),
        title,
        date: new Date().toISOString(),
        status: 'Success',
        ...metadata,
    };
    const updatedWallet = {
        balance: wallet.balance - amount,
        transactions: [newTx, ...wallet.transactions],
    };
    saveUserWallet(userId, updatedWallet);
    return updatedWallet;
}

// Atomically transfer rental payment from Farmer to Provider
export function processRentalPayment({
    farmerId,
    farmerName,
    providerId,
    providerName,
    equipmentId,
    equipmentName,
    bookingId,
    amount
}) {
    if (amount <= 0) return { success: false, error: 'Invalid amount' };

    // 1. Debit Farmer
    const farmerWallet = getUserWallet(farmerId);
    if (farmerWallet.balance < amount) {
        return { success: false, error: 'Insufficient Farmer Wallet Balance' };
    }

    addWalletDebit(farmerId, amount, `Tractor Rental: ${equipmentName} (${providerName})`, {
        bookingId,
        equipmentId,
        providerId,
        category: 'Rental Service'
    });

    // 2. Credit Provider
    addWalletCredit(providerId, amount, `Rental Payment: ${equipmentName} (Farmer: ${farmerName})`, {
        bookingId,
        equipmentId,
        farmerId,
        category: 'Equipment Rental'
    });

    // 3. Add notifications
    addNotification({
        userId: providerId,
        role: 'provider',
        title: `Payment Received: ₹${amount}`,
        message: `Rental payment received from ${farmerName} for ${equipmentName}.`,
        type: 'success',
        link: '/wallet',
        bookingId
    });

    return { success: true };
}

/* ─────────────────────────────────────────────────────────────
   NOTIFICATION OPERATIONS
───────────────────────────────────────────────────────────── */

export function getAllNotifications() {
    return getFromStorage(STORAGE_KEYS.NOTIFICATIONS, SEED_NOTIFICATIONS);
}

export function getNotificationsForUser(user) {
    if (!user) return [];
    const list = getAllNotifications();
    return list.filter(n => {
        // User-specific or role-wide notification for their role
        if (n.userId && n.userId === user.id) return true;
        if (!n.userId && n.role && n.role === user.role) return true;
        return false;
    });
}

export function addNotification(notif) {
    const list = getAllNotifications();
    const newNotif = {
        id: `notif_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
        time: new Date().toISOString(),
        read: false,
        type: 'info',
        ...notif,
    };
    const updated = [newNotif, ...list];
    setToStorage(STORAGE_KEYS.NOTIFICATIONS, updated);
    return newNotif;
}

export function clearNotificationsForUser(user) {
    if (!user) return [];
    const list = getAllNotifications();
    const updated = list.filter(n => {
        if (n.userId && n.userId === user.id) return false;
        if (!n.userId && n.role && n.role === user.role) return false;
        return true;
    });
    setToStorage(STORAGE_KEYS.NOTIFICATIONS, updated);
    return updated;
}

export function markNotificationAsRead(id) {
    const list = getAllNotifications();
    const updated = list.map(n => n.id === id ? { ...n, read: true } : n);
    setToStorage(STORAGE_KEYS.NOTIFICATIONS, updated);
    return updated;
}
