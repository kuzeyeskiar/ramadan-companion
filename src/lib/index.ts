/**
 * Library utilities index
 */

// Storage
export { saveSelectedCity, getSelectedCity, clearSelectedCity } from './storage';
export {
    saveCheckIn,
    getCheckIn,
    getAllCheckIns,
    clearAllCheckIns,
    getTodayDateString,
    getYesterdayDateString,
} from './checkInStorage';
export {
    getNotificationSettings,
    saveNotificationSettings,
    clearNotificationSettings,
    DEFAULT_NOTIFICATION_SETTINGS,
} from './notificationStorage';
export type { NotificationSettings } from './notificationStorage';
export {
    getOnboardingComplete,
    setOnboardingComplete,
    resetOnboarding,
} from './onboardingStorage';
export {
    getGroups,
    createGroup,
    deleteGroup,
    generateInviteCode,
    generateDemoMembers,
    getGroupCompletion,
} from './groupStorage';
export type { Group, DemoMember } from './groupStorage';
export {
    getProStatus,
    purchasePro,
    restorePurchase,
    resetProStatus,
    isDevPurchaseEnabled,
} from './proStorage';
export type { ProStatus } from './proStorage';

// Hooks
export { useSelectedCity } from './useSelectedCity';
export { useTodayImsakiye } from './useTodayImsakiye';
export { useCheckIn } from './useCheckIn';
export { useStreakStats } from './useStreakStats';
export { useNotificationSettings } from './useNotificationSettings';
export { useGroups } from './useGroups';
export { usePro } from './usePro';

// Services
export {
    isNotificationSupported,
    requestNotificationPermissions,
    getNotificationPermissionStatus,
    cancelAllNotifications,
    scheduleAllNotifications,
    rescheduleNotifications,
} from './notificationService';

// Share
export { generateStreakShareText, getStreakEmoji } from './streakShareText';
