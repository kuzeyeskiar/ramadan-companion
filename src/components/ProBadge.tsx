/**
 * ProBadge Component
 * Small "PRO" badge indicator
 */

import React from 'react';
import { StyleSheet, View, Text, useColorScheme } from 'react-native';
import Colors from '../theme/colors';
import { typography, borderRadius, spacing } from '../theme';

interface ProBadgeProps {
    size?: 'small' | 'medium';
}

export default function ProBadge({ size = 'small' }: ProBadgeProps) {
    const colorScheme = useColorScheme() ?? 'light';
    const colors = Colors[colorScheme];

    const isSmall = size === 'small';

    return (
        <View
            style={[
                styles.badge,
                isSmall ? styles.badgeSmall : styles.badgeMedium,
                { backgroundColor: colors.secondary },
            ]}
        >
            <Text style={[styles.text, isSmall ? styles.textSmall : styles.textMedium]}>
                PRO
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    badge: {
        borderRadius: borderRadius.sm,
        alignItems: 'center',
        justifyContent: 'center',
    },
    badgeSmall: {
        paddingHorizontal: spacing.xs,
        paddingVertical: 2,
    },
    badgeMedium: {
        paddingHorizontal: spacing.sm,
        paddingVertical: spacing.xs,
    },
    text: {
        color: '#FFFFFF',
        fontWeight: '700',
    },
    textSmall: {
        fontSize: 10,
    },
    textMedium: {
        ...typography.styles.labelSmall,
    },
});
