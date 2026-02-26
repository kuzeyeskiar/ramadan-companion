/**
 * Check-in Storage for Fasting Streak
 * Stores per-date check-in status using AsyncStorage
 */

import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@ramadan_companion/check_ins';

type CheckInData = Record<string, boolean>;

// In-memory cache
let cachedCheckIns: CheckInData | null = null;
const listeners = new Set<() => void>();

/**
 * Subscribe to changes in check-in storage
 */
export const subscribeToCheckIns = (callback: () => void) => {
    listeners.add(callback);
    return () => {
        listeners.delete(callback);
    };
};

const notifyListeners = () => {
    listeners.forEach((listener) => listener());
};

/**
 * Get all check-ins from storage
 */
export const getAllCheckIns = async (): Promise<CheckInData> => {
    // Return cached data if available
    if (cachedCheckIns) {
        return cachedCheckIns;
    }

    try {
        const data = await AsyncStorage.getItem(STORAGE_KEY);
        if (data) {
            cachedCheckIns = JSON.parse(data) as CheckInData;
        } else {
            cachedCheckIns = {};
        }
        return cachedCheckIns;
    } catch (error) {
        console.error('Error getting all check-ins:', error);
        return {};
    }
};

/**
 * Get check-in status for a specific date
 * Returns false when missing (QA lock)
 */
export const getCheckIn = async (date: string): Promise<boolean> => {
    try {
        const checkIns = await getAllCheckIns();
        return checkIns[date] ?? false; // Return false when missing
    } catch (error) {
        console.error('Error getting check-in:', error);
        return false;
    }
};

/**
 * Save check-in status for a specific date
 */
export const saveCheckIn = async (date: string, checked: boolean): Promise<void> => {
    try {
        // Ensure cache is loaded
        const checkIns = await getAllCheckIns();

        if (checked) {
            checkIns[date] = true;
        } else {
            delete checkIns[date]; // Remove unchecked dates to save space
        }

        // Update cache reference
        cachedCheckIns = checkIns;

        // Persist to storage
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(checkIns));

        // Notify listeners
        notifyListeners();
    } catch (error) {
        console.error('Error saving check-in:', error);
        throw error;
    }
};

/**
 * Clear all check-ins (for testing/reset)
 */
export const clearAllCheckIns = async (): Promise<void> => {
    try {
        cachedCheckIns = {};
        await AsyncStorage.removeItem(STORAGE_KEY);
        notifyListeners();
    } catch (error) {
        console.error('Error clearing check-ins:', error);
        throw error;
    }
};

/**
 * Get today's date string in YYYY-MM-DD format
 */
export const getTodayDateString = (): string => {
    return new Date().toISOString().split('T')[0];
};

/**
 * Get yesterday's date string in YYYY-MM-DD format
 */
export const getYesterdayDateString = (): string => {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    return yesterday.toISOString().split('T')[0];
};
