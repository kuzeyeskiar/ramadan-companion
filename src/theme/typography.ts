import { Platform } from 'react-native';

/**
 * Typography system for the app
 */

const fontFamily = Platform.select({
    ios: 'System',
    android: 'Roboto',
    default: 'System',
});

export const typography = {
    // Font families
    fontFamily: {
        regular: fontFamily,
        medium: fontFamily,
        semibold: fontFamily,
        bold: fontFamily,
    },

    // Font sizes
    fontSize: {
        xs: 12,
        sm: 14,
        md: 16,
        lg: 18,
        xl: 20,
        xxl: 24,
        xxxl: 32,
        display: 40,
    },

    // Line heights
    lineHeight: {
        tight: 1.2,
        normal: 1.5,
        relaxed: 1.75,
    },

    // Font weights (as string for RN)
    fontWeight: {
        regular: '400' as const,
        medium: '500' as const,
        semibold: '600' as const,
        bold: '700' as const,
    },

    // Pre-defined text styles
    styles: {
        displayLarge: {
            fontSize: 40,
            fontWeight: '700' as const,
            lineHeight: 48,
        },
        displayMedium: {
            fontSize: 32,
            fontWeight: '700' as const,
            lineHeight: 40,
        },
        headlineLarge: {
            fontSize: 24,
            fontWeight: '600' as const,
            lineHeight: 32,
        },
        headlineMedium: {
            fontSize: 20,
            fontWeight: '600' as const,
            lineHeight: 28,
        },
        titleLarge: {
            fontSize: 18,
            fontWeight: '600' as const,
            lineHeight: 24,
        },
        titleMedium: {
            fontSize: 16,
            fontWeight: '500' as const,
            lineHeight: 22,
        },
        bodyLarge: {
            fontSize: 16,
            fontWeight: '400' as const,
            lineHeight: 24,
        },
        bodyMedium: {
            fontSize: 14,
            fontWeight: '400' as const,
            lineHeight: 20,
        },
        bodySmall: {
            fontSize: 12,
            fontWeight: '400' as const,
            lineHeight: 16,
        },
        labelLarge: {
            fontSize: 14,
            fontWeight: '500' as const,
            lineHeight: 20,
        },
        labelMedium: {
            fontSize: 12,
            fontWeight: '500' as const,
            lineHeight: 16,
        },
        labelSmall: {
            fontSize: 10,
            fontWeight: '500' as const,
            lineHeight: 14,
        },
    },
} as const;

export type TextStyle = keyof typeof typography.styles;
