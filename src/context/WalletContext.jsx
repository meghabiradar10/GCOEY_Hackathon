import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { toast } from 'react-toastify';
import { useAuth } from './AuthContext';
import {
    getUserWallet,
    addWalletCredit,
    addWalletDebit,
    processRentalPayment,
    saveUserWallet
} from '../data/platformStore';

const WalletContext = createContext();

export const WalletProvider = ({ children }) => {
    const { user } = useAuth();
    const activeUserId = user?.id || 'guest';
    const activeRole = user?.role || 'farmer';

    const [balance, setBalance] = useState(0);
    const [transactions, setTransactions] = useState([]);

    // Sync wallet state when active user changes
    const syncWalletFromStore = useCallback(() => {
        if (!user) {
            setBalance(0);
            setTransactions([]);
            return;
        }

        // Backward compatibility: If it's farmer_1 and old localStorage keys exist, migrate once
        const oldBalance = localStorage.getItem('gramai_wallet_balance');
        const oldTx = localStorage.getItem('gramai_wallet_tx');
        const wallet = getUserWallet(user.id, user.role);

        if (user.id === 'farmer_1' && oldBalance && (!wallet || wallet.transactions.length === 0)) {
            const parsedOldTx = oldTx ? JSON.parse(oldTx) : [];
            const migrated = {
                balance: parseFloat(oldBalance) || 500,
                transactions: parsedOldTx.length > 0 ? parsedOldTx : wallet.transactions
            };
            saveUserWallet('farmer_1', migrated);
            setBalance(migrated.balance);
            setTransactions(migrated.transactions);
            return;
        }

        setBalance(wallet.balance || 0);
        setTransactions(wallet.transactions || []);
    }, [user]);

    useEffect(() => {
        syncWalletFromStore();
    }, [syncWalletFromStore, activeUserId]);

    const addFunds = (amount, title = 'Deposit', metadata = {}) => {
        if (!user) {
            toast.error("Please log in first!");
            return false;
        }
        if (amount <= 0 || isNaN(Number(amount))) {
            toast.error("Enter a valid amount!");
            return false;
        }

        const numAmount = Number(amount);
        const updated = addWalletCredit(user.id, numAmount, title, {
            category: user.role === 'provider' ? 'Deposit' : 'Wallet Refill',
            ...metadata
        });

        if (updated) {
            setBalance(updated.balance);
            setTransactions(updated.transactions);
            toast.success(`₹${numAmount.toLocaleString()} Added to Wallet!`);
            return true;
        }
        return false;
    };

    const spendFunds = (amount, title = 'Service Payment', metadata = {}) => {
        if (!user) {
            toast.error("Please log in first!");
            return false;
        }
        const numAmount = Number(amount);
        if (numAmount > balance) {
            toast.error("Insufficient Wallet Balance!");
            return false;
        }

        const updated = addWalletDebit(user.id, numAmount, title, {
            category: 'Service Payment',
            ...metadata
        });

        if (updated) {
            setBalance(updated.balance);
            setTransactions(updated.transactions);
            toast.info(`₹${numAmount.toLocaleString()} Deducted from Wallet.`);
            return true;
        }
        return false;
    };

    // Provider withdrawal / payout request
    const requestPayout = (amount, details = 'HDFC Bank ****4102') => {
        if (!user || user.role !== 'provider') {
            toast.error("Only providers can request bank payouts!");
            return false;
        }
        const numAmount = Number(amount);
        if (numAmount <= 0 || isNaN(numAmount)) {
            toast.error("Enter a valid payout amount!");
            return false;
        }
        if (numAmount > balance) {
            toast.error("Requested amount exceeds available balance!");
            return false;
        }

        const updated = addWalletDebit(user.id, numAmount, `Bank Payout (${details})`, {
            category: 'Payout',
            status: 'Processing'
        });

        if (updated) {
            setBalance(updated.balance);
            setTransactions(updated.transactions);
            toast.success(`Payout of ₹${numAmount.toLocaleString()} initiated successfully!`);
            return true;
        }
        return false;
    };

    // Execute atomic rental payment from Farmer to Provider
    const executeRentalPayment = ({
        farmerId,
        farmerName,
        providerId,
        providerName,
        equipmentId,
        equipmentName,
        bookingId,
        amount
    }) => {
        const result = processRentalPayment({
            farmerId,
            farmerName,
            providerId,
            providerName,
            equipmentId,
            equipmentName,
            bookingId,
            amount: Number(amount)
        });

        if (result.success) {
            syncWalletFromStore();
            return true;
        } else {
            toast.error(result.error || "Payment processing failed");
            return false;
        }
    };

    return (
        <WalletContext.Provider
            value={{
                balance,
                transactions,
                addFunds,
                spendFunds,
                requestPayout,
                executeRentalPayment,
                refreshWallet: syncWalletFromStore,
            }}
        >
            {children}
        </WalletContext.Provider>
    );
};

export const useWallet = () => {
    const context = useContext(WalletContext);
    if (!context) throw new Error("useWallet must be used within WalletProvider");
    return context;
};
