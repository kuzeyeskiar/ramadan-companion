import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, useColorScheme } from 'react-native';
import Colors from '../theme/colors';
import { spacing, typography, borderRadius } from '../theme';

export default function AyarlarScreen() {
    const colorScheme = useColorScheme() ?? 'light';
    const colors = Colors[colorScheme];

    const SettingItem = ({ icon, label }: { icon: string; label: string }) => (
        <TouchableOpacity
            style={[styles.settingItem, { backgroundColor: colors.surface, borderColor: colors.border }]}
        >
            <Text style={styles.settingIcon}>{icon}</Text>
            <Text style={[styles.settingLabel, { color: colors.text }]}>{label}</Text>
            <Text style={[styles.arrow, { color: colors.textTertiary }]}>›</Text>
        </TouchableOpacity>
    );

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <View style={styles.content}>
                <Text style={[styles.icon, { color: colors.textSecondary }]}>⚙️</Text>
                <Text style={[styles.title, { color: colors.text }]}>Ayarlar</Text>
                <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
                    Uygulama tercihlerinizi buradan yönetin
                </Text>

                <View style={styles.settingsList}>
                    <SettingItem icon="👤" label="Profil" />
                    <SettingItem icon="🔔" label="Bildirimler" />
                    <SettingItem icon="🎨" label="Tema" />
                    <SettingItem icon="🌐" label="Dil" />
                    <SettingItem icon="ℹ️" label="Hakkında" />
                </View>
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
        alignItems: 'center',
        padding: spacing.lg,
        paddingTop: spacing.xxl,
    },
    icon: {
        fontSize: 64,
        marginBottom: spacing.md,
    },
    title: {
        ...typography.styles.displayMedium,
        marginBottom: spacing.sm,
    },
    subtitle: {
        ...typography.styles.bodyLarge,
        textAlign: 'center',
        marginBottom: spacing.xl,
    },
    settingsList: {
        width: '100%',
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
    settingLabel: {
        ...typography.styles.bodyLarge,
        flex: 1,
    },
    arrow: {
        fontSize: 24,
        fontWeight: '300',
    },
});
