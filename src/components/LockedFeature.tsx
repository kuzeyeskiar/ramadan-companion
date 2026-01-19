/**
 * LockedFeature Component
 * Wrapper for Pro-gated features with lock overlay
 */

import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, useColorScheme } from 'react-native';
import Colors from '../theme/colors';
import { spacing, typography, borderRadius } from '../theme';

interface LockedFeatureProps {
    children: React.ReactNode;
    isLocked: boolean;
    onUnlock: () => void;
    title?: string;
}

export default function LockedFeature({
    children,
    isLocked,
    onUnlock,
    title = 'Pro Özelliği',
}: LockedFeatureProps) {
    const colorScheme = useColorScheme() ?? 'light';
    const colors = Colors[colorScheme];

    if (!isLocked) {
        return <>{children}</>;
    }

    return (
        <View style={styles.container}>
            {/* Blurred/Dimmed Content */}
            <View style={styles.contentWrapper} pointerEvents="none">
                <View style={styles.dimmed}>
                    {children}
                </View>
            </View>

            {/* Lock Overlay */}
            <View style={[styles.overlay, { backgroundColor: colors.background + 'E0' }]}>
                <TouchableOpacity
                    style={[styles.lockCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
                    onPress={onUnlock}
                >
                    <Text style={styles.lockEmoji}>🔒</Text>
                    <Text style={[styles.lockTitle, { color: colors.text }]}>{title}</Text>
                    <Text style={[styles.lockDesc, { color: colors.textSecondary }]}>
                        Bu özelliği kullanmak için Pro'ya yükseltin
                    </Text>
                    <View style={[styles.unlockButton, { backgroundColor: colors.primary }]}>
                        <Text style={styles.unlockButtonText}>Pro'ya Yükselt</Text>
                    </View>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        position: 'relative',
    },
    contentWrapper: {
        opacity: 0.3,
    },
    dimmed: {
        // Content is visible but dimmed
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        alignItems: 'center',
        justifyContent: 'center',
        padding: spacing.lg,
    },
    lockCard: {
        alignItems: 'center',
        padding: spacing.xl,
        borderRadius: borderRadius.xl,
        borderWidth: 1,
        maxWidth: 280,
    },
    lockEmoji: {
        fontSize: 40,
        marginBottom: spacing.sm,
    },
    lockTitle: {
        ...typography.styles.titleMedium,
        marginBottom: spacing.xs,
    },
    lockDesc: {
        ...typography.styles.bodySmall,
        textAlign: 'center',
        marginBottom: spacing.md,
    },
    unlockButton: {
        paddingVertical: spacing.sm,
        paddingHorizontal: spacing.lg,
        borderRadius: borderRadius.full,
    },
    unlockButtonText: {
        ...typography.styles.labelMedium,
        color: '#FFFFFF',
        fontWeight: '600',
    },
});
