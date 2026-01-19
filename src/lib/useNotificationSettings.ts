/**
 * Hook for managing notification settings with auto-reschedule
 */

import { useState, useEffect, useCallback } from 'react';
import {
    NotificationSettings,
    DEFAULT_NOTIFICATION_SETTINGS,
    getNotificationSettings,
    saveNotificationSettings,
} from './notificationStorage';
import {
    isNotificationSupported,
    requestNotificationPermissions,
    getNotificationPermissionStatus,
    rescheduleNotifications,
    cancelAllNotifications,
} from './notificationService';
import { getSelectedCity } from './storage';

interface UseNotificationSettingsResult {
    settings: NotificationSettings;
    isLoading: boolean;
    isSupported: boolean;
    hasPermission: boolean | null;
    updateSettings: (partial: Partial<NotificationSettings>) => Promise<void>;
    requestPermission: () => Promise<boolean>;
}

export const useNotificationSettings = (): UseNotificationSettingsResult => {
    const [settings, setSettings] = useState<NotificationSettings>(DEFAULT_NOTIFICATION_SETTINGS);
    const [isLoading, setIsLoading] = useState(true);
    const [hasPermission, setHasPermission] = useState<boolean | null>(null);
    const isSupported = isNotificationSupported();

    // Load settings and check permission on mount
    useEffect(() => {
        const init = async () => {
            try {
                const savedSettings = await getNotificationSettings();
                setSettings(savedSettings);

                if (isSupported) {
                    const permission = await getNotificationPermissionStatus();
                    setHasPermission(permission);
                } else {
                    setHasPermission(false);
                }
            } catch (error) {
                console.error('Error initializing notification settings:', error);
            } finally {
                setIsLoading(false);
            }
        };

        init();
    }, [isSupported]);

    const requestPermission = useCallback(async (): Promise<boolean> => {
        if (!isSupported) {
            return false;
        }

        const granted = await requestNotificationPermissions();
        setHasPermission(granted);

        // If permission granted and notifications enabled, schedule them
        if (granted && settings.enabled) {
            const cityId = await getSelectedCity();
            if (cityId) {
                await rescheduleNotifications(cityId, settings);
            }
        }

        return granted;
    }, [isSupported, settings]);

    const updateSettings = useCallback(async (partial: Partial<NotificationSettings>) => {
        try {
            const newSettings = { ...settings, ...partial };
            setSettings(newSettings);
            await saveNotificationSettings(newSettings);

            // Reschedule notifications on settings change (QA lock)
            const cityId = await getSelectedCity();

            if (newSettings.enabled && hasPermission) {
                await rescheduleNotifications(cityId, newSettings);
            } else {
                // If disabled, cancel all notifications
                await cancelAllNotifications();
            }
        } catch (error) {
            console.error('Error updating notification settings:', error);
            throw error;
        }
    }, [settings, hasPermission]);

    return {
        settings,
        isLoading,
        isSupported,
        hasPermission,
        updateSettings,
        requestPermission,
    };
};
