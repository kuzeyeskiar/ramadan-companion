/**
 * Notification Settings Storage
 * Persists notification preferences using AsyncStorage
 */

import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@ramadan_companion/notification_settings';

export interface NotificationSettings {
    enabled: boolean;
    sahurEnabled: boolean;
    sahurOffsetMinutes: number;  // minutes before sahur (default: 30)
    iftarEnabled: boolean;
    iftarOffsetMinutes: number;  // minutes before iftar (default: 15)
}

export const DEFAULT_NOTIFICATION_SETTINGS: NotificationSettings = {
    enabled: false,
    sahurEnabled: true,
    sahurOffsetMinutes: 30,
    iftarEnabled: true,
    iftarOffsetMinutes: 15,
};

/**
 * Get notification settings from storage
 */
export const getNotificationSettings = async (): Promise<NotificationSettings> => {
    try {
        const data = await AsyncStorage.getItem(STORAGE_KEY);
        if (data) {
            return { ...DEFAULT_NOTIFICATION_SETTINGS, ...JSON.parse(data) };
        }
        return DEFAULT_NOTIFICATION_SETTINGS;
    } catch (error) {
        console.error('Error getting notification settings:', error);
        return DEFAULT_NOTIFICATION_SETTINGS;
    }
};

/**
 * Save notification settings to storage
 */
export const saveNotificationSettings = async (
    settings: NotificationSettings
): Promise<void> => {
    try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch (error) {
        console.error('Error saving notification settings:', error);
        throw error;
    }
};

/**
 * Clear notification settings (for testing/reset)
 */
export const clearNotificationSettings = async (): Promise<void> => {
    try {
        await AsyncStorage.removeItem(STORAGE_KEY);
    } catch (error) {
        console.error('Error clearing notification settings:', error);
        throw error;
    }
};
