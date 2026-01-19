/**
 * Theme constants for the Ramadan Companion app
 * Supports both light and dark color schemes
 */

// Primary brand colors
export const colors = {
    // Primary palette
    primary: '#6366F1',      // Indigo
    primaryLight: '#818CF8',
    primaryDark: '#4338CA',

    // Secondary palette  
    secondary: '#10B981',    // Emerald (for streaks/success)
    secondaryLight: '#34D399',
    secondaryDark: '#059669',

    // Accent colors
    accent: '#F59E0B',       // Amber (for highlights)
    accentLight: '#FBBF24',
    accentDark: '#D97706',

    // Status colors
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
    info: '#3B82F6',

    // Neutral palette
    white: '#FFFFFF',
    black: '#000000',

    // Gray scale
    gray: {
        50: '#F9FAFB',
        100: '#F3F4F6',
        200: '#E5E7EB',
        300: '#D1D5DB',
        400: '#9CA3AF',
        500: '#6B7280',
        600: '#4B5563',
        700: '#374151',
        800: '#1F2937',
        900: '#111827',
    },
};

// Color scheme specific colors
export const lightColors = {
    background: '#F9FAFB',
    surface: '#FFFFFF',
    text: '#111827',
    textSecondary: '#6B7280',
    textTertiary: '#9CA3AF',
    border: '#E5E7EB',
    divider: '#F3F4F6',
    tabBar: '#FFFFFF',
    tabBarInactive: '#9CA3AF',
    tabBarActive: colors.primary,
    ...colors,
};

export const darkColors = {
    background: '#111827',
    surface: '#1F2937',
    text: '#F9FAFB',
    textSecondary: '#9CA3AF',
    textTertiary: '#6B7280',
    border: '#374151',
    divider: '#1F2937',
    tabBar: '#1F2937',
    tabBarInactive: '#6B7280',
    tabBarActive: colors.primaryLight,
    ...colors,
};

export type ColorScheme = typeof lightColors;

export default {
    light: lightColors,
    dark: darkColors,
};
