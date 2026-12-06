import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const DEMO_USERS = {
    FARMER: {
        id: 'farmer_1',
        name: 'Rajesh Farmer',
        role: 'farmer',
        phone: '9876543210',
        village: 'Kothrud, Pune',
        tier: 'Gold Member',
        token: 'mock_jwt_farmer_1',
        lastLogin: new Date().toISOString(),
    },
    PROVIDER_A: {
        id: 'provider_1',
        name: 'Raju Patil Farm Services',
        role: 'provider',
        phone: '9876543211',
        village: 'Kothrud, Pune',
        tier: 'Verified Fleet Partner',
        token: 'mock_jwt_provider_1',
        lastLogin: new Date().toISOString(),
    },
    PROVIDER_B: {
        id: 'provider_2',
        name: 'Sanjay Deshmukh Rentals',
        role: 'provider',
        phone: '9876543212',
        village: 'Nashik Rural',
        tier: 'Verified Fleet Partner',
        token: 'mock_jwt_provider_2',
        lastLogin: new Date().toISOString(),
    },
    ADMIN: {
        id: 'admin_1',
        name: 'System Admin',
        role: 'admin',
        phone: '9876543213',
        tier: 'Super Admin',
        token: 'mock_jwt_admin_1',
        lastLogin: new Date().toISOString(),
    }
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const savedSession = localStorage.getItem('gramai_session');
        if (savedSession) {
            try {
                const sessionData = JSON.parse(savedSession);
                setUser(sessionData);
            } catch (e) {
                console.error("Failed to parse saved session", e);
            }
        }
        setLoading(false);
    }, []);

    const login = async (role, phone = '', name = '', customId = null) => {
        setLoading(true);
        // Brief simulated API delay
        await new Promise(resolve => setTimeout(resolve, 500));

        let resolvedId = customId;
        let resolvedName = name;
        let resolvedPhone = phone;

        if (role === 'farmer') {
            resolvedId = customId || (phone === '9876543210' || !phone ? 'farmer_1' : `farmer_${phone.replace(/\D/g, '')}`);
            resolvedName = name || (resolvedId === 'farmer_1' ? 'Rajesh Farmer' : 'Farmer User');
            resolvedPhone = phone || '9876543210';
        } else if (role === 'provider') {
            if (customId === 'provider_2' || phone === '9876543212' || (name && name.toLowerCase().includes('sanjay'))) {
                resolvedId = 'provider_2';
                resolvedName = name || 'Sanjay Deshmukh Rentals';
                resolvedPhone = phone || '9876543212';
            } else if (customId === 'provider_1' || phone === '9876543211' || !phone || (name && name.toLowerCase().includes('raju'))) {
                resolvedId = 'provider_1';
                resolvedName = name || 'Raju Patil Farm Services';
                resolvedPhone = phone || '9876543211';
            } else {
                resolvedId = customId || `provider_${phone.replace(/\D/g, '')}`;
                resolvedName = name || 'Equipment Partner';
                resolvedPhone = phone;
            }
        } else if (role === 'admin' || role === 'superadmin') {
            resolvedId = 'admin_1';
            resolvedName = name || 'System Admin';
            resolvedPhone = phone || '9876543213';
        }

        const mockUser = {
            id: resolvedId,
            name: resolvedName,
            role: role,
            phone: resolvedPhone,
            tier: role === 'admin' ? 'Super Admin' : role === 'provider' ? 'Verified Fleet Partner' : 'Gold Member',
            token: `mock_jwt_${resolvedId}`,
            lastLogin: new Date().toISOString(),
        };

        setUser(mockUser);
        localStorage.setItem('gramai_session', JSON.stringify(mockUser));
        setLoading(false);
        return mockUser;
    };

    const switchUser = (targetUser) => {
        setUser(targetUser);
        localStorage.setItem('gramai_session', JSON.stringify(targetUser));
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('gramai_session');
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, switchUser, loading, role: user?.role }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
