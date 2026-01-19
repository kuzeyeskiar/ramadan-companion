import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, useColorScheme, ScrollView } from 'react-native';
import Colors from '../theme/colors';
import { spacing, typography, borderRadius } from '../theme';
import { useSelectedCity, rescheduleNotifications, getNotificationSettings, usePro } from '../lib';
import { CityPicker, NotificationSettings, PaywallModal, ProBadge } from '../components';

export default function AyarlarScreen() {
    const colorScheme = useColorScheme() ?? 'light';
    const colors = Colors[colorScheme];
    const [showCityPicker, setShowCityPicker] = useState(false);
    const [showNotificationSettings, setShowNotificationSettings] = useState(false);
    const [showPaywall, setShowPaywall] = useState(false);

    const { selectedCity, cityName, setCity, isLoading } = useSelectedCity();
    const { isPro, isLoading: proLoading } = usePro();

    const handleCitySelect = async (cityId: string) => {
        await setCity(cityId);
        const settings = await getNotificationSettings();
        await rescheduleNotifications(cityId, settings);
    };

    const SettingItem = ({
        icon,
        label,
        subtitle,
        onPress,
        showArrow = true,
        rightElement,
    }: {
        icon: string;
        label: string;
        subtitle?: string;
        onPress?: () => void;
        showArrow?: boolean;
        rightElement?: React.ReactNode;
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
            {rightElement}
            {onPress && showArrow && !rightElement && (
                <Text style={[styles.arrow, { color: colors.textTertiary }]}>›</Text>
            )}
        </TouchableOpacity>
    );

    return (
        <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
            <View style={styles.content}>
                {/* Pro Section */}
                <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>
                    PRO
                </Text>
                <View style={styles.settingsList}>
                    {isPro ? (
                        <View style={[styles.proActiveCard, { backgroundColor: colors.secondary + '15', borderColor: colors.secondary }]}>
                            <Text style={styles.proEmoji}>👑</Text>
                            <View style={styles.proInfo}>
                                <View style={styles.proTitleRow}>
                                    <Text style={[styles.proTitle, { color: colors.text }]}>Pro Aktif</Text>
                                    <ProBadge />
                                </View>
                                <Text style={[styles.proSubtitle, { color: colors.textSecondary }]}>
                                    Tüm özelliklere erişiminiz var
                                </Text>
                            </View>
                        </View>
                    ) : (
                        <TouchableOpacity
                            style={[styles.upgradeCard, { backgroundColor: colors.primary + '10', borderColor: colors.primary }]}
                            onPress={() => setShowPaywall(true)}
                        >
                            <Text style={styles.proEmoji}>👑</Text>
                            <View style={styles.proInfo}>
                                <Text style={[styles.proTitle, { color: colors.text }]}>Pro'ya Yükselt</Text>
                                <Text style={[styles.proSubtitle, { color: colors.textSecondary }]}>
                                    Detaylı istatistikler, temalar ve daha fazlası
                                </Text>
                            </View>
                            <Text style={[styles.arrow, { color: colors.primary }]}>›</Text>
                        </TouchableOpacity>
                    )}
                </View>

                {/* İmsakiye Settings */}
                <Text style={[styles.sectionTitle, { color: colors.textSecondary, marginTop: spacing.xl }]}>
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
                    <SettingItem
                        icon="🎨"
                        label="Tema"
                        subtitle={isPro ? 'Açık/Koyu' : 'Pro ile kullanılabilir'}
                        onPress={isPro ? undefined : () => setShowPaywall(true)}
                        rightElement={!isPro && <Text style={styles.lockIcon}>🔒</Text>}
                    />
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

            <PaywallModal
                visible={showPaywall}
                onClose={() => setShowPaywall(false)}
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
    lockIcon: {
        fontSize: 16,
    },
    notificationSettingsContainer: {
        marginTop: spacing.sm,
        paddingLeft: spacing.sm,
    },
    proActiveCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: spacing.md,
        borderRadius: borderRadius.lg,
        borderWidth: 2,
    },
    upgradeCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: spacing.md,
        borderRadius: borderRadius.lg,
        borderWidth: 2,
    },
    proEmoji: {
        fontSize: 32,
        marginRight: spacing.md,
    },
    proInfo: {
        flex: 1,
    },
    proTitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.sm,
    },
    proTitle: {
        ...typography.styles.titleMedium,
    },
    proSubtitle: {
        ...typography.styles.bodySmall,
        marginTop: 2,
    },
});
