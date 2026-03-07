/**
 * AsyncStorage wrapper for app settings
 */

import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEYS = {
    SELECTED_CITY: '@ramadan_companion/selected_city',
} as const;

// ⚡ Bolt Optimization: In-memory cache for selected city
// Prevents redundant AsyncStorage reads across multiple component mounts (e.g., GunScreen, AyarlarScreen)
// which can block the React Native bridge and delay startup time.
let cachedSelectedCity: string | null = null;
let initPromise: Promise<string | null> | null = null;
let isInitialized = false;

/**
 * Save selected city ID to storage
 */
export const saveSelectedCity = async (cityId: string): Promise<void> => {
    try {
        await AsyncStorage.setItem(STORAGE_KEYS.SELECTED_CITY, cityId);
        cachedSelectedCity = cityId;
        isInitialized = true;
    } catch (error) {
        console.error('Error saving selected city:', error);
        throw error;
    }
};

/**
 * Get selected city ID from storage
 */
export const getSelectedCity = async (): Promise<string | null> => {
    if (isInitialized) {
        return cachedSelectedCity;
    }

    if (initPromise) {
        return initPromise;
    }

    initPromise = (async () => {
        try {
            const cityId = await AsyncStorage.getItem(STORAGE_KEYS.SELECTED_CITY);
            cachedSelectedCity = cityId;
            isInitialized = true;
            return cityId;
        } catch (error) {
            console.error('Error getting selected city:', error);
            return null;
        } finally {
            initPromise = null; // Clean up promise after resolution
        }
    })();

    return initPromise;
};

/**
 * Clear selected city from storage
 */
export const clearSelectedCity = async (): Promise<void> => {
    try {
        await AsyncStorage.removeItem(STORAGE_KEYS.SELECTED_CITY);
        cachedSelectedCity = null;
        isInitialized = true;
    } catch (error) {
        console.error('Error clearing selected city:', error);
        throw error;
    }
};
