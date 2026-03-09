/**
 * AsyncStorage wrapper for app settings
 */

import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEYS = {
    SELECTED_CITY: '@ramadan_companion/selected_city',
} as const;

let selectedCityCache: string | null = null;
let cityInitPromise: Promise<string | null> | null = null;
let isCityCacheInitialized = false;

/**
 * Save selected city ID to storage
 */
export const saveSelectedCity = async (cityId: string): Promise<void> => {
    try {
        await AsyncStorage.setItem(STORAGE_KEYS.SELECTED_CITY, cityId);
        selectedCityCache = cityId; // Update cache
        isCityCacheInitialized = true;
    } catch (error) {
        console.error('Error saving selected city:', error);
        throw error;
    }
};

/**
 * Get selected city ID from storage
 * Uses an in-memory cache and initialization promise to prevent redundant
 * AsyncStorage reads across multiple concurrent component mounts.
 */
export const getSelectedCity = async (): Promise<string | null> => {
    if (isCityCacheInitialized) return selectedCityCache;

    if (!cityInitPromise) {
        cityInitPromise = (async () => {
            try {
                const city = await AsyncStorage.getItem(STORAGE_KEYS.SELECTED_CITY);
                selectedCityCache = city;
                isCityCacheInitialized = true;
                return city;
            } catch (error) {
                console.error('Error getting selected city:', error);
                return null;
            }
        })();
    }

    return await cityInitPromise;
};

/**
 * Clear selected city from storage
 */
export const clearSelectedCity = async (): Promise<void> => {
    try {
        await AsyncStorage.removeItem(STORAGE_KEYS.SELECTED_CITY);
        selectedCityCache = null; // Update cache
        isCityCacheInitialized = true;
        cityInitPromise = null;
    } catch (error) {
        console.error('Error clearing selected city:', error);
        throw error;
    }
};
