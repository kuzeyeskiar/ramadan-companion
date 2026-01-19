/**
 * Onboarding Storage
 * Tracks whether onboarding has been completed
 */

import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@ramadan_companion/onboarding_complete';

/**
 * Check if onboarding has been completed
 */
export const getOnboardingComplete = async (): Promise<boolean> => {
    try {
        const value = await AsyncStorage.getItem(STORAGE_KEY);
        return value === 'true';
    } catch (error) {
        console.error('Error getting onboarding status:', error);
        return false;
    }
};

/**
 * Mark onboarding as complete
 */
export const setOnboardingComplete = async (): Promise<void> => {
    try {
        await AsyncStorage.setItem(STORAGE_KEY, 'true');
    } catch (error) {
        console.error('Error setting onboarding complete:', error);
        throw error;
    }
};

/**
 * Reset onboarding (for testing)
 */
export const resetOnboarding = async (): Promise<void> => {
    try {
        await AsyncStorage.removeItem(STORAGE_KEY);
    } catch (error) {
        console.error('Error resetting onboarding:', error);
        throw error;
    }
};
