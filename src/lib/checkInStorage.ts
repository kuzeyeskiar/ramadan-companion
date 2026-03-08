/**
 * Check-in Storage for Fasting Streak
 * Stores per-date check-in status using AsyncStorage
 */

import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@ramadan_companion/check_ins';

type CheckInData = Record<string, boolean>;

let checkInCache: CheckInData | null = null;
let initPromise: Promise<CheckInData> | null = null;

/**
 * Get all check-ins from storage
 * ⚡ Bolt: Caches the check-ins in memory to reduce AsyncStorage I/O and JSON.parse overhead.
 * Uses initPromise to coalesce concurrent calls during startup.
 */
export const getAllCheckIns = async (): Promise<CheckInData> => {
    if (checkInCache) {
        return { ...checkInCache }; // Return shallow copy to prevent mutation bugs
    }

    if (!initPromise) {
        initPromise = (async () => {
            try {
                const data = await AsyncStorage.getItem(STORAGE_KEY);
                if (data) {
                    checkInCache = JSON.parse(data) as CheckInData;
                } else {
                    checkInCache = {};
                }
                return { ...checkInCache };
            } catch (error) {
                console.error('Error getting all check-ins:', error);
                return {};
            } finally {
                initPromise = null;
            }
        })();
    }

    return initPromise;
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
        const checkIns = await getAllCheckIns();
        if (checked) {
            checkIns[date] = true;
        } else {
            delete checkIns[date]; // Remove unchecked dates to save space
        }

        // Update cache immediately
        checkInCache = { ...checkIns };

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
        checkInCache = null;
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
