import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, useColorScheme, Platform } from 'react-native';
import Colors from '../../theme/colors';
import { spacing, typography, borderRadius, shadows } from '../../theme';
import {
    isNotificationSupported,
    requestNotificationPermissions,
    getNotificationPermissionStatus,
} from '../../lib/notificationService';

interface NotificationPermissionScreenProps {
    onComplete: () => void;
}

export default function NotificationPermissionScreen({ onComplete }: NotificationPermissionScreenProps) {
    const colorScheme = useColorScheme() ?? 'light';
    const colors = Colors[colorScheme];
    const [isRequesting, setIsRequesting] = useState(false);

    const isSupported = isNotificationSupported();

    const handleEnable = async () => {
        setIsRequesting(true);
        try {
            await requestNotificationPermissions();
            // Proceed regardless of permission result (graceful handling)
            onComplete();
        } catch (error) {
            console.error('Error requesting permissions:', error);
            onComplete();
        } finally {
            setIsRequesting(false);
        }
    };

    const handleSkip = () => {
        onComplete();
    };

    // If notifications not supported (web), show different UI
    if (!isSupported) {
        return (
            <View style={[styles.container, { backgroundColor: colors.background }]}>
                <View style={styles.content}>
                    <Text style={styles.emoji}>🔔</Text>
                    <Text style={[styles.title, { color: colors.text }]}>
                        Bildirimler
                    </Text>
                    <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
                        Bildirimler şu anda bu platformda desteklenmiyor. Mobil uygulamada sahur ve iftar hatırlatmaları alabilirsiniz.
                    </Text>
                </View>

                <View style={styles.footer}>
                    <TouchableOpacity
                        style={[styles.button, { backgroundColor: colors.primary, ...shadows.md }]}
                        onPress={onComplete}
                    >
                        <Text style={styles.buttonText}>Devam Et</Text>
                    </TouchableOpacity>
                </View>
            </View>
        );
    }

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <View style={styles.content}>
                {/* Hero */}
                <View style={styles.hero}>
                    <Text style={styles.emoji}>🔔</Text>
                    <Text style={[styles.title, { color: colors.text }]}>
                        Hatırlatmalar
                    </Text>
                    <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
                        Sahur ve iftar vakitlerini kaçırmamak için bildirimleri açın
                    </Text>
                </View>

                {/* Benefits */}
                <View style={styles.benefits}>
                    <View style={[styles.benefitCard, { backgroundColor: colors.primary + '10' }]}>
                        <Text style={styles.benefitEmoji}>🌅</Text>
                        <View style={styles.benefitContent}>
                            <Text style={[styles.benefitTitle, { color: colors.text }]}>
                                Sahur Hatırlatması
                            </Text>
                            <Text style={[styles.benefitDesc, { color: colors.textSecondary }]}>
                                İmsak vaktinden önce uyarı alın
                            </Text>
                        </View>
                    </View>
                    <View style={[styles.benefitCard, { backgroundColor: colors.secondary + '10' }]}>
                        <Text style={styles.benefitEmoji}>🌙</Text>
                        <View style={styles.benefitContent}>
                            <Text style={[styles.benefitTitle, { color: colors.text }]}>
                                İftar Hatırlatması
                            </Text>
                            <Text style={[styles.benefitDesc, { color: colors.textSecondary }]}>
                                İftar vaktinden önce uyarı alın
                            </Text>
                        </View>
                    </View>
                </View>
            </View>

            {/* Action Buttons */}
            <View style={styles.footer}>
                <TouchableOpacity
                    style={[styles.button, { backgroundColor: colors.primary, ...shadows.md }]}
                    onPress={handleEnable}
                    disabled={isRequesting}
                >
                    <Text style={styles.buttonText}>
                        {isRequesting ? 'Yükleniyor...' : 'Bildirimleri Aç'}
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.skipButton}
                    onPress={handleSkip}
                    disabled={isRequesting}
                >
                    <Text style={[styles.skipText, { color: colors.textSecondary }]}>
                        Şimdilik Geç
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        padding: spacing.lg,
    },
    hero: {
        alignItems: 'center',
        marginBottom: spacing.xxl,
    },
    emoji: {
        fontSize: 64,
        marginBottom: spacing.md,
    },
    title: {
        ...typography.styles.headlineLarge,
        textAlign: 'center',
        marginBottom: spacing.sm,
    },
    subtitle: {
        ...typography.styles.bodyLarge,
        textAlign: 'center',
        paddingHorizontal: spacing.md,
    },
    benefits: {
        gap: spacing.md,
    },
    benefitCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: spacing.md,
        borderRadius: borderRadius.lg,
    },
    benefitEmoji: {
        fontSize: 32,
        marginRight: spacing.md,
    },
    benefitContent: {
        flex: 1,
    },
    benefitTitle: {
        ...typography.styles.titleMedium,
        marginBottom: 2,
    },
    benefitDesc: {
        ...typography.styles.bodySmall,
    },
    footer: {
        padding: spacing.lg,
        paddingBottom: spacing.xxl,
    },
    button: {
        paddingVertical: spacing.md,
        borderRadius: borderRadius.lg,
        alignItems: 'center',
        marginBottom: spacing.sm,
    },
    buttonText: {
        ...typography.styles.titleMedium,
        color: '#FFFFFF',
        fontWeight: '600',
    },
    skipButton: {
        paddingVertical: spacing.sm,
        alignItems: 'center',
    },
    skipText: {
        ...typography.styles.bodyMedium,
    },
});
