/**
 * NotificationSettings Component
 * Settings UI for managing sahur/iftar notification preferences
 */

import React from 'react';
import {
    StyleSheet,
    View,
    Text,
    Switch,
    TouchableOpacity,
    useColorScheme,
} from 'react-native';
import Colors from '../theme/colors';
import { spacing, typography, borderRadius } from '../theme';
import { useNotificationSettings } from '../lib';

export default function NotificationSettings() {
    const colorScheme = useColorScheme() ?? 'light';
    const colors = Colors[colorScheme];

    const {
        settings,
        isLoading,
        isSupported,
        hasPermission,
        updateSettings,
        requestPermission,
    } = useNotificationSettings();

    if (isLoading) {
        return (
            <View style={styles.container}>
                <Text style={[styles.loadingText, { color: colors.textSecondary }]}>
                    Yükleniyor...
                </Text>
            </View>
        );
    }

    // Web/unsupported device message
    if (!isSupported) {
        return (
            <View style={[styles.container, styles.infoBox, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <Text style={[styles.infoText, { color: colors.textSecondary }]}>
                    📱 Bildirimler sadece mobil cihazlarda desteklenmektedir.
                </Text>
            </View>
        );
    }

    // Permission not granted
    if (!hasPermission) {
        return (
            <View style={[styles.container, styles.permissionBox, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <Text style={[styles.permissionText, { color: colors.text }]}>
                    Bildirim almak için izin gerekiyor
                </Text>
                <TouchableOpacity
                    style={[styles.permissionButton, { backgroundColor: colors.primary }]}
                    onPress={requestPermission}
                >
                    <Text style={styles.permissionButtonText}>İzin Ver</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            {/* Master Toggle */}
            <View style={[styles.settingRow, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <View style={styles.settingInfo}>
                    <Text style={[styles.settingLabel, { color: colors.text }]}>Bildirimleri Aç</Text>
                    <Text style={[styles.settingDesc, { color: colors.textSecondary }]}>
                        Sahur ve iftar hatırlatmaları
                    </Text>
                </View>
                <Switch
                    value={settings.enabled}
                    onValueChange={(value) => updateSettings({ enabled: value })}
                    trackColor={{ false: colors.border, true: colors.primary + '80' }}
                    thumbColor={settings.enabled ? colors.primary : colors.gray[300]}
                />
            </View>

            {settings.enabled && (
                <>
                    {/* Sahur Settings */}
                    <View style={[styles.settingGroup, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                        <View style={styles.settingRow}>
                            <View style={styles.settingInfo}>
                                <Text style={[styles.settingLabel, { color: colors.text }]}>🌅 Sahur Bildirimi</Text>
                            </View>
                            <Switch
                                value={settings.sahurEnabled}
                                onValueChange={(value) => updateSettings({ sahurEnabled: value })}
                                trackColor={{ false: colors.border, true: colors.primary + '80' }}
                                thumbColor={settings.sahurEnabled ? colors.primary : colors.gray[300]}
                            />
                        </View>
                        {settings.sahurEnabled && (
                            <View style={styles.offsetContainer}>
                                <Text style={[styles.offsetLabel, { color: colors.textSecondary }]}>
                                    {settings.sahurOffsetMinutes} dakika önce bildir
                                </Text>
                                <View style={styles.sliderContainer}>
                                    <Text style={[styles.sliderLabel, { color: colors.textTertiary }]}>5</Text>
                                    <View style={styles.slider}>
                                        <Text style={[styles.sliderTrack, { color: colors.textTertiary }]}>
                                            ⏱️ {settings.sahurOffsetMinutes} dk
                                        </Text>
                                    </View>
                                    <Text style={[styles.sliderLabel, { color: colors.textTertiary }]}>60</Text>
                                </View>
                                <View style={styles.offsetButtons}>
                                    {[15, 30, 45, 60].map((mins) => (
                                        <TouchableOpacity
                                            key={mins}
                                            style={[
                                                styles.offsetButton,
                                                {
                                                    backgroundColor: settings.sahurOffsetMinutes === mins
                                                        ? colors.primary
                                                        : colors.gray[100],
                                                },
                                            ]}
                                            onPress={() => updateSettings({ sahurOffsetMinutes: mins })}
                                        >
                                            <Text
                                                style={[
                                                    styles.offsetButtonText,
                                                    {
                                                        color: settings.sahurOffsetMinutes === mins
                                                            ? '#FFFFFF'
                                                            : colors.text,
                                                    },
                                                ]}
                                            >
                                                {mins}dk
                                            </Text>
                                        </TouchableOpacity>
                                    ))}
                                </View>
                            </View>
                        )}
                    </View>

                    {/* Iftar Settings */}
                    <View style={[styles.settingGroup, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                        <View style={styles.settingRow}>
                            <View style={styles.settingInfo}>
                                <Text style={[styles.settingLabel, { color: colors.text }]}>🌙 İftar Bildirimi</Text>
                            </View>
                            <Switch
                                value={settings.iftarEnabled}
                                onValueChange={(value) => updateSettings({ iftarEnabled: value })}
                                trackColor={{ false: colors.border, true: colors.secondary + '80' }}
                                thumbColor={settings.iftarEnabled ? colors.secondary : colors.gray[300]}
                            />
                        </View>
                        {settings.iftarEnabled && (
                            <View style={styles.offsetContainer}>
                                <Text style={[styles.offsetLabel, { color: colors.textSecondary }]}>
                                    {settings.iftarOffsetMinutes} dakika önce bildir
                                </Text>
                                <View style={styles.offsetButtons}>
                                    {[5, 10, 15, 30].map((mins) => (
                                        <TouchableOpacity
                                            key={mins}
                                            style={[
                                                styles.offsetButton,
                                                {
                                                    backgroundColor: settings.iftarOffsetMinutes === mins
                                                        ? colors.secondary
                                                        : colors.gray[100],
                                                },
                                            ]}
                                            onPress={() => updateSettings({ iftarOffsetMinutes: mins })}
                                        >
                                            <Text
                                                style={[
                                                    styles.offsetButtonText,
                                                    {
                                                        color: settings.iftarOffsetMinutes === mins
                                                            ? '#FFFFFF'
                                                            : colors.text,
                                                    },
                                                ]}
                                            >
                                                {mins}dk
                                            </Text>
                                        </TouchableOpacity>
                                    ))}
                                </View>
                            </View>
                        )}
                    </View>
                </>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        gap: spacing.sm,
    },
    loadingText: {
        ...typography.styles.bodyMedium,
        textAlign: 'center',
        padding: spacing.md,
    },
    infoBox: {
        padding: spacing.md,
        borderRadius: borderRadius.lg,
        borderWidth: 1,
    },
    infoText: {
        ...typography.styles.bodyMedium,
        textAlign: 'center',
    },
    permissionBox: {
        padding: spacing.lg,
        borderRadius: borderRadius.lg,
        borderWidth: 1,
        alignItems: 'center',
    },
    permissionText: {
        ...typography.styles.bodyMedium,
        marginBottom: spacing.md,
        textAlign: 'center',
    },
    permissionButton: {
        paddingVertical: spacing.sm,
        paddingHorizontal: spacing.xl,
        borderRadius: borderRadius.full,
    },
    permissionButtonText: {
        ...typography.styles.labelLarge,
        color: '#FFFFFF',
        fontWeight: '600',
    },
    settingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: spacing.md,
        borderRadius: borderRadius.lg,
        borderWidth: 1,
    },
    settingGroup: {
        padding: spacing.md,
        borderRadius: borderRadius.lg,
        borderWidth: 1,
    },
    settingInfo: {
        flex: 1,
    },
    settingLabel: {
        ...typography.styles.bodyLarge,
    },
    settingDesc: {
        ...typography.styles.bodySmall,
        marginTop: 2,
    },
    offsetContainer: {
        marginTop: spacing.md,
        paddingTop: spacing.md,
        borderTopWidth: 1,
        borderTopColor: '#E5E7EB',
    },
    offsetLabel: {
        ...typography.styles.bodySmall,
        marginBottom: spacing.sm,
    },
    sliderContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: spacing.sm,
    },
    slider: {
        flex: 1,
        marginHorizontal: spacing.sm,
    },
    sliderTrack: {
        ...typography.styles.labelMedium,
        textAlign: 'center',
    },
    sliderLabel: {
        ...typography.styles.labelSmall,
    },
    offsetButtons: {
        flexDirection: 'row',
        gap: spacing.sm,
    },
    offsetButton: {
        flex: 1,
        paddingVertical: spacing.sm,
        borderRadius: borderRadius.md,
        alignItems: 'center',
    },
    offsetButtonText: {
        ...typography.styles.labelMedium,
        fontWeight: '600',
    },
});
