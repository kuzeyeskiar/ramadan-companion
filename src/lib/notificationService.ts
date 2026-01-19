/**
 * Notification Service
 * Handles scheduling and cancellation of sahur/iftar notifications
 * 
 * QA Locks:
 * - Handle web/no-device gracefully
 * - Do not schedule outside Ramadan
 * - Always cancelAllNotifications before scheduling
 * - Reschedule on city/settings/permission changes
 */

import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import { Platform } from 'react-native';
import { NotificationSettings } from './notificationStorage';
import { getCityData, isRamadanPeriod, DayTimes } from '../data/imsakiye';

// Configure notification behavior
Notifications.setNotificationHandler({
    handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
        shouldShowBanner: true,
        shouldShowList: true,
    }),
});

/**
 * Check if notifications are supported on this device/platform
 */
export const isNotificationSupported = (): boolean => {
    // Web and non-device environments don't support push notifications reliably
    if (Platform.OS === 'web') {
        return false;
    }
    return Device.isDevice;
};

/**
 * Request notification permissions
 */
export const requestNotificationPermissions = async (): Promise<boolean> => {
    if (!isNotificationSupported()) {
        console.log('Notifications not supported on this device/platform');
        return false;
    }

    try {
        const { status: existingStatus } = await Notifications.getPermissionsAsync();
        let finalStatus = existingStatus;

        if (existingStatus !== 'granted') {
            const { status } = await Notifications.requestPermissionsAsync();
            finalStatus = status;
        }

        return finalStatus === 'granted';
    } catch (error) {
        console.error('Error requesting notification permissions:', error);
        return false;
    }
};

/**
 * Check current notification permission status
 */
export const getNotificationPermissionStatus = async (): Promise<boolean> => {
    if (!isNotificationSupported()) {
        return false;
    }

    try {
        const { status } = await Notifications.getPermissionsAsync();
        return status === 'granted';
    } catch (error) {
        console.error('Error checking notification permissions:', error);
        return false;
    }
};

/**
 * Cancel all scheduled notifications
 * Always called before scheduling new ones
 */
export const cancelAllNotifications = async (): Promise<void> => {
    if (!isNotificationSupported()) {
        return;
    }

    try {
        await Notifications.cancelAllScheduledNotificationsAsync();
    } catch (error) {
        console.error('Error cancelling notifications:', error);
    }
};

/**
 * Parse time string (HH:mm) and apply offset
 * Returns Date object for the given date with adjusted time
 */
const getNotificationTime = (
    date: Date,
    timeStr: string,
    offsetMinutes: number
): Date => {
    const [hours, minutes] = timeStr.split(':').map(Number);
    const notificationTime = new Date(date);
    notificationTime.setHours(hours, minutes, 0, 0);
    notificationTime.setMinutes(notificationTime.getMinutes() - offsetMinutes);
    return notificationTime;
};

/**
 * Schedule a single notification
 */
const scheduleNotification = async (
    title: string,
    body: string,
    triggerDate: Date,
    identifier: string
): Promise<void> => {
    try {
        // Don't schedule if the time has already passed
        if (triggerDate <= new Date()) {
            return;
        }

        await Notifications.scheduleNotificationAsync({
            content: {
                title,
                body,
                sound: true,
            },
            trigger: {
                type: Notifications.SchedulableTriggerInputTypes.DATE,
                date: triggerDate,
            },
            identifier,
        });
    } catch (error) {
        console.error(`Error scheduling notification ${identifier}:`, error);
    }
};

/**
 * Schedule all notifications for a city based on settings
 * 
 * QA Locks applied:
 * - Cancels all existing notifications first
 * - Only schedules during Ramadan period
 * - Respects individual sahur/iftar enable settings
 */
export const scheduleAllNotifications = async (
    cityId: string,
    settings: NotificationSettings
): Promise<void> => {
    // Always cancel existing notifications first (QA lock)
    await cancelAllNotifications();

    if (!isNotificationSupported()) {
        console.log('Notifications not supported, skipping schedule');
        return;
    }

    if (!settings.enabled) {
        console.log('Notifications disabled, skipping schedule');
        return;
    }

    // Don't schedule outside Ramadan (QA lock)
    if (!isRamadanPeriod()) {
        console.log('Not within Ramadan period, skipping schedule');
        return;
    }

    const hasPermission = await getNotificationPermissionStatus();
    if (!hasPermission) {
        console.log('No notification permission, skipping schedule');
        return;
    }

    const cityData = getCityData(cityId);
    if (!cityData) {
        console.log('Invalid city, skipping schedule');
        return;
    }

    const now = new Date();
    const today = now.toISOString().split('T')[0];

    // Schedule notifications for remaining Ramadan days
    for (const day of cityData.days) {
        // Skip past days
        if (day.date < today) {
            continue;
        }

        const dayDate = new Date(day.date);

        // Schedule sahur notification
        if (settings.sahurEnabled) {
            const sahurTime = getNotificationTime(
                dayDate,
                day.sahur,
                settings.sahurOffsetMinutes
            );

            await scheduleNotification(
                '🌅 Sahur Vakti Yaklaşıyor',
                `${cityData.name} için sahur: ${day.sahur}`,
                sahurTime,
                `sahur-${day.date}`
            );
        }

        // Schedule iftar notification
        if (settings.iftarEnabled) {
            const iftarTime = getNotificationTime(
                dayDate,
                day.iftar,
                settings.iftarOffsetMinutes
            );

            await scheduleNotification(
                '🌙 İftar Vakti Yaklaşıyor',
                `${cityData.name} için iftar: ${day.iftar}`,
                iftarTime,
                `iftar-${day.date}`
            );
        }
    }

    console.log(`Scheduled notifications for ${cityData.name}`);
};

/**
 * Reschedule notifications (convenience wrapper)
 * Use when city or settings change
 */
export const rescheduleNotifications = async (
    cityId: string | null,
    settings: NotificationSettings
): Promise<void> => {
    if (!cityId) {
        await cancelAllNotifications();
        return;
    }

    await scheduleAllNotifications(cityId, settings);
};
