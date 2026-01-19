/**
 * Pro Subscription Storage
 * Simulated Pro status for MVP (no real IAP yet)
 * 
 * QA Locks:
 * - Simulated purchase only works in __DEV__
 * - Release builds show "Yakında" / disabled
 */

import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@ramadan_companion/pro_status';

export interface ProStatus {
    isPro: boolean;
    purchaseDate: string | null;
    expiryDate: string | null;
}

const DEFAULT_STATUS: ProStatus = {
    isPro: false,
    purchaseDate: null,
    expiryDate: null,
};

/**
 * Check if dev mode allows simulated purchases
 */
export const isDevPurchaseEnabled = (): boolean => {
    return __DEV__;
};

/**
 * Get Pro status
 */
export const getProStatus = async (): Promise<ProStatus> => {
    try {
        const data = await AsyncStorage.getItem(STORAGE_KEY);
        if (data) {
            return { ...DEFAULT_STATUS, ...JSON.parse(data) };
        }
        return DEFAULT_STATUS;
    } catch (error) {
        console.error('Error getting Pro status:', error);
        return DEFAULT_STATUS;
    }
};

/**
 * Simulated purchase - only works in __DEV__
 */
export const purchasePro = async (): Promise<boolean> => {
    if (!isDevPurchaseEnabled()) {
        console.log('Simulated purchase disabled in release builds');
        return false;
    }

    try {
        const status: ProStatus = {
            isPro: true,
            purchaseDate: new Date().toISOString(),
            expiryDate: null, // Lifetime for demo
        };
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(status));
        return true;
    } catch (error) {
        console.error('Error purchasing Pro:', error);
        return false;
    }
};

/**
 * Simulated restore - only works in __DEV__
 */
export const restorePurchase = async (): Promise<boolean> => {
    if (!isDevPurchaseEnabled()) {
        console.log('Simulated restore disabled in release builds');
        return false;
    }

    try {
        // In dev mode, simulate a successful restore if there was a previous purchase
        const current = await getProStatus();
        if (current.isPro) {
            return true;
        }
        // For demo, allow restore to activate Pro
        return await purchasePro();
    } catch (error) {
        console.error('Error restoring purchase:', error);
        return false;
    }
};

/**
 * Reset Pro status (for testing)
 */
export const resetProStatus = async (): Promise<void> => {
    try {
        await AsyncStorage.removeItem(STORAGE_KEY);
    } catch (error) {
        console.error('Error resetting Pro status:', error);
    }
};
