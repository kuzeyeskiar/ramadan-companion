import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, useColorScheme, ScrollView } from 'react-native';
import Colors from '../theme/colors';
import { spacing, typography, borderRadius } from '../theme';
import { useSelectedCity, rescheduleNotifications, getNotificationSettings } from '../lib';
import { CityPicker, NotificationSettings } from '../components';

export default function AyarlarScreen() {
    const colorScheme = useColorScheme() ?? 'light';
    const colors = Colors[colorScheme];
    const [showCityPicker, setShowCityPicker] = useState(false);
    const [showNotificationSettings, setShowNotificationSettings] = useState(false);

    const { selectedCity, cityName, setCity, isLoading } = useSelectedCity();

    const handleCitySelect = async (cityId: string) => {
        await setCity(cityId);
        // Reschedule notifications when city changes (QA lock)
        const settings = await getNotificationSettings();
        await rescheduleNotifications(cityId, settings);
    };

    const SettingItem = ({
        icon,
        label,
        subtitle,
        onPress,
        showArrow = true,
    }: {
        icon: string;
        label: string;
        subtitle?: string;
        onPress?: () => void;
        showArrow?: boolean;
    }) => (
        <TouchableOpacity
            style={[styles.settingItem, { backgroundColor: colors.surface, borderColor: colors.border }]}
            onPress={onPress}
            disabled={!onPress}
        >
            <Text style={styles.settingIcon}>{icon}</Text>
            <View style={styles.settingContent}>
                <Text style={[styles.settingLabel, { color: colors.text }]}>{label}</Text>
                {subtitle && (
                    <Text style={[styles.settingSubtitle, { color: colors.textSecondary }]}>{subtitle}</Text>
                )}
            </View>
            {onPress && showArrow && <Text style={[styles.arrow, { color: colors.textTertiary }]}>›</Text>}
        </TouchableOpacity>
    );

    return (
        <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
            <View style={styles.content}>
                {/* İmsakiye Settings */}
                <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>
                    İMSAKİYE AYARLARI
                </Text>
                <View style={styles.settingsList}>
                    <SettingItem
                        icon="📍"
                        label="Şehir Seçimi"
                        subtitle={isLoading ? 'Yükleniyor...' : (cityName || 'Şehir seçilmedi')}
                        onPress={() => setShowCityPicker(true)}
                    />
                </View>

                {/* Notification Settings */}
                <Text style={[styles.sectionTitle, { color: colors.textSecondary, marginTop: spacing.xl }]}>
                    BİLDİRİMLER
                </Text>
                <View style={styles.settingsList}>
                    <TouchableOpacity
                        style={[styles.settingItem, { backgroundColor: colors.surface, borderColor: colors.border }]}
                        onPress={() => setShowNotificationSettings(!showNotificationSettings)}
                    >
                        <Text style={styles.settingIcon}>🔔</Text>
                        <View style={styles.settingContent}>
                            <Text style={[styles.settingLabel, { color: colors.text }]}>Bildirim Ayarları</Text>
                            <Text style={[styles.settingSubtitle, { color: colors.textSecondary }]}>
                                Sahur ve iftar hatırlatmaları
                            </Text>
                        </View>
                        <Text style={[styles.arrow, { color: colors.textTertiary }]}>
                            {showNotificationSettings ? '▼' : '›'}
                        </Text>
                    </TouchableOpacity>

                    {showNotificationSettings && (
                        <View style={styles.notificationSettingsContainer}>
                            <NotificationSettings />
                        </View>
                    )}
                </View>

                {/* App Settings */}
                <Text style={[styles.sectionTitle, { color: colors.textSecondary, marginTop: spacing.xl }]}>
                    UYGULAMA
                </Text>
                <View style={styles.settingsList}>
                    <SettingItem icon="👤" label="Profil" />
                    <SettingItem icon="🎨" label="Tema" />
                    <SettingItem icon="🌐" label="Dil" />
                    <SettingItem icon="ℹ️" label="Hakkında" />
                </View>
            </View>

            <CityPicker
                visible={showCityPicker}
                selectedCity={selectedCity}
                onSelect={handleCitySelect}
                onClose={() => setShowCityPicker(false)}
            />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    content: {
        padding: spacing.lg,
    },
    sectionTitle: {
        ...typography.styles.labelMedium,
        letterSpacing: 1,
        marginBottom: spacing.sm,
        marginLeft: spacing.xs,
    },
    settingsList: {
        gap: spacing.sm,
    },
    settingItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: spacing.md,
        borderRadius: borderRadius.lg,
        borderWidth: 1,
    },
    settingIcon: {
        fontSize: 24,
        marginRight: spacing.md,
    },
    settingContent: {
        flex: 1,
    },
    settingLabel: {
        ...typography.styles.bodyLarge,
    },
    settingSubtitle: {
        ...typography.styles.bodySmall,
        marginTop: 2,
    },
    arrow: {
        fontSize: 20,
        fontWeight: '300',
    },
    notificationSettingsContainer: {
        marginTop: spacing.sm,
        paddingLeft: spacing.sm,
    },
});
