import React from 'react';
import { StyleSheet, View, Text, useColorScheme } from 'react-native';
import Colors from '../theme/colors';
import { spacing, typography } from '../theme';

export default function IstatistikScreen() {
    const colorScheme = useColorScheme() ?? 'light';
    const colors = Colors[colorScheme];

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <View style={styles.content}>
                <Text style={[styles.icon, { color: colors.accent }]}>📊</Text>
                <Text style={[styles.title, { color: colors.text }]}>İstatistik</Text>
                <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
                    Performansınızı detaylı grafiklerle analiz edin
                </Text>
                <View style={styles.statsGrid}>
                    <View style={[styles.statCard, { backgroundColor: colors.surface }]}>
                        <Text style={[styles.statNumber, { color: colors.primary }]}>0</Text>
                        <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Toplam</Text>
                    </View>
                    <View style={[styles.statCard, { backgroundColor: colors.surface }]}>
                        <Text style={[styles.statNumber, { color: colors.secondary }]}>0%</Text>
                        <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Başarı</Text>
                    </View>
                </View>
                <View style={[styles.placeholder, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                    <Text style={[styles.placeholderText, { color: colors.textTertiary }]}>
                        Haftalık/aylık grafikler burada görünecek
                    </Text>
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
        justifyContent: 'center',
        padding: spacing.lg,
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
    statsGrid: {
        flexDirection: 'row',
        gap: spacing.md,
        marginBottom: spacing.xl,
    },
    statCard: {
        padding: spacing.lg,
        borderRadius: 16,
        alignItems: 'center',
        minWidth: 100,
    },
    statNumber: {
        ...typography.styles.headlineLarge,
        fontWeight: '700',
    },
    statLabel: {
        ...typography.styles.bodySmall,
    },
    placeholder: {
        width: '100%',
        padding: spacing.xl,
        borderRadius: 12,
        borderWidth: 2,
        borderStyle: 'dashed',
        alignItems: 'center',
    },
    placeholderText: {
        ...typography.styles.bodyMedium,
    },
});
