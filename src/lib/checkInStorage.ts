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
 * Uses an in-memory cache and initialization promise to prevent redundant
 * AsyncStorage reads and JSON.parse overhead across multiple concurrent component mounts.
 */
export const getAllCheckIns = async (): Promise<CheckInData> => {
    if (checkInCache) return { ...checkInCache };

    if (!initPromise) {
        initPromise = (async () => {
            try {
                const data = await AsyncStorage.getItem(STORAGE_KEY);
                checkInCache = data ? (JSON.parse(data) as CheckInData) : {};
                return { ...checkInCache };
            } catch (error) {
                console.error('Error getting all check-ins:', error);
                checkInCache = {};
                return {};
            }
        })();
    }

    return await initPromise;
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
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(checkIns));
        checkInCache = { ...checkIns }; // Update cache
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
        await AsyncStorage.removeItem(STORAGE_KEY);
        checkInCache = {}; // Clear cache
        initPromise = null;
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
