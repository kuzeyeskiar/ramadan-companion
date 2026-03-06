/**
 * Check-in Storage for Fasting Streak
 * Stores per-date check-in status using AsyncStorage
 *
 * Performance Optimization:
 * Uses an in-memory cache and an initPromise to prevent redundant AsyncStorage
 * reads. This significantly speeds up initial app load when multiple hooks
 * (like useCheckIn, useStreakStats) request check-in data concurrently.
 */

import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@ramadan_companion/check_ins';

type CheckInData = Record<string, boolean>;

let cache: CheckInData | null = null;
let initPromise: Promise<void> | null = null;

const initCache = async (): Promise<void> => {
    if (cache) return;
    if (initPromise) return initPromise;

    initPromise = (async () => {
        try {
            const data = await AsyncStorage.getItem(STORAGE_KEY);
            if (data) {
                cache = JSON.parse(data) as CheckInData;
            } else {
                cache = {};
            }
        } catch (error) {
            console.error('Error getting all check-ins:', error);
            cache = {};
        }
    })();

    await initPromise;
};

/**
 * Get all check-ins from storage
 */
export const getAllCheckIns = async (): Promise<CheckInData> => {
    await initCache();
    // Return a shallow copy to prevent external mutations from affecting the cache directly
    return { ...cache! };
};

/**
 * Get check-in status for a specific date
 * Returns false when missing (QA lock)
 */
export const getCheckIn = async (date: string): Promise<boolean> => {
    try {
        await initCache();
        return cache![date] ?? false; // Return false when missing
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
        await initCache();
        const checkIns = { ...cache! };
        if (checked) {
            checkIns[date] = true;
        } else {
            delete checkIns[date]; // Remove unchecked dates to save space
        }

        // Update cache immediately
        cache = checkIns;

        // Persist to storage
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(checkIns));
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
        cache = {};
        await AsyncStorage.removeItem(STORAGE_KEY);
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
