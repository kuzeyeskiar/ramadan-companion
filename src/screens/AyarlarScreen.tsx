import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, useColorScheme } from 'react-native';
import Colors from '../theme/colors';
import { spacing, typography, borderRadius } from '../theme';
import { useSelectedCity } from '../lib';
import { CityPicker } from '../components';

export default function AyarlarScreen() {
    const colorScheme = useColorScheme() ?? 'light';
    const colors = Colors[colorScheme];
    const [showCityPicker, setShowCityPicker] = useState(false);

    const { selectedCity, cityName, setCity, isLoading } = useSelectedCity();

    const handleCitySelect = async (cityId: string) => {
        await setCity(cityId);
    };

    const SettingItem = ({
        icon,
        label,
        subtitle,
        onPress,
    }: {
        icon: string;
        label: string;
        subtitle?: string;
        onPress?: () => void;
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
            {onPress && <Text style={[styles.arrow, { color: colors.textTertiary }]}>›</Text>}
        </TouchableOpacity>
    );

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <View style={styles.content}>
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

                <Text style={[styles.sectionTitle, { color: colors.textSecondary, marginTop: spacing.xl }]}>
                    UYGULAMA
                </Text>
                <View style={styles.settingsList}>
                    <SettingItem icon="👤" label="Profil" />
                    <SettingItem icon="🔔" label="Bildirimler" />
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
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    content: {
        flex: 1,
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
        fontSize: 24,
        fontWeight: '300',
    },
});
