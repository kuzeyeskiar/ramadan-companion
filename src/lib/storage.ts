/**
 * AsyncStorage wrapper for app settings
 */

import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEYS = {
    SELECTED_CITY: '@ramadan_companion/selected_city',
} as const;

/**
 * Save selected city ID to storage
 */
export const saveSelectedCity = async (cityId: string): Promise<void> => {
    try {
        await AsyncStorage.setItem(STORAGE_KEYS.SELECTED_CITY, cityId);
    } catch (error) {
        console.error('Error saving selected city:', error);
        throw error;
    }
};

/**
 * Get selected city ID from storage
 */
export const getSelectedCity = async (): Promise<string | null> => {
    try {
        return await AsyncStorage.getItem(STORAGE_KEYS.SELECTED_CITY);
    } catch (error) {
        console.error('Error getting selected city:', error);
        return null;
    }
};

/**
 * Clear selected city from storage
 */
export const clearSelectedCity = async (): Promise<void> => {
    try {
        await AsyncStorage.removeItem(STORAGE_KEYS.SELECTED_CITY);
    } catch (error) {
        console.error('Error clearing selected city:', error);
        throw error;
    }
};
