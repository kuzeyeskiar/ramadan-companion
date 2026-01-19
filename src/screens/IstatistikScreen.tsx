import React from 'react';
import { StyleSheet, View, Text, ScrollView, useColorScheme } from 'react-native';
import Colors from '../theme/colors';
import { spacing, typography, borderRadius } from '../theme';
import { useStreakStats } from '../lib';

export default function IstatistikScreen() {
    const colorScheme = useColorScheme() ?? 'light';
    const colors = Colors[colorScheme];
    const { currentStreak, totalDays, isLoading } = useStreakStats();

    const hasData = totalDays > 0;
    const successRate = hasData ? Math.round((totalDays / 30) * 100) : 0;

    if (isLoading) {
        return (
            <View style={[styles.container, { backgroundColor: colors.background }]}>
                <View style={styles.centerContent}>
                    <Text style={[styles.loadingText, { color: colors.textSecondary }]}>
                        Yükleniyor...
                    </Text>
                </View>
            </View>
        );
    }

    return (
        <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
            <View style={styles.content}>
                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.emoji}>📊</Text>
                    <Text style={[styles.title, { color: colors.text }]}>İstatistikler</Text>
                </View>

                {!hasData ? (
                    /* Empty State */
                    <View style={[styles.emptyCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                        <Text style={styles.emptyEmoji}>📈</Text>
                        <Text style={[styles.emptyTitle, { color: colors.text }]}>
                            Henüz veri yok
                        </Text>
                        <Text style={[styles.emptyDesc, { color: colors.textSecondary }]}>
                            Oruç tuttuğunuz günleri işaretledikçe istatistikleriniz burada görünecek.
                        </Text>
                    </View>
                ) : (
                    /* Stats Content */
                    <>
                        {/* Stats Grid */}
                        <View style={styles.statsGrid}>
                            <View style={[styles.statCard, { backgroundColor: colors.surface }]}>
                                <Text style={[styles.statNumber, { color: colors.primary }]}>
                                    {totalDays}
                                </Text>
                                <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
                                    Toplam Gün
                                </Text>
                            </View>
                            <View style={[styles.statCard, { backgroundColor: colors.surface }]}>
                                <Text style={[styles.statNumber, { color: colors.secondary }]}>
                                    {successRate}%
                                </Text>
                                <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
                                    Başarı Oranı
                                </Text>
                            </View>
                        </View>

                        {/* Current Streak */}
                        <View style={[styles.streakCard, { backgroundColor: colors.secondary + '15' }]}>
                            <Text style={styles.streakEmoji}>🔥</Text>
                            <View style={styles.streakInfo}>
                                <Text style={[styles.streakNumber, { color: colors.secondary }]}>
                                    {currentStreak}
                                </Text>
                                <Text style={[styles.streakLabel, { color: colors.textSecondary }]}>
                                    günlük seri
                                </Text>
                            </View>
                        </View>

                        {/* Placeholder for future charts */}
                        <View style={[styles.chartPlaceholder, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                            <Text style={[styles.chartText, { color: colors.textTertiary }]}>
                                📈 Detaylı grafikler Pro sürümde
                            </Text>
                        </View>
                    </>
                )}
            </View>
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
    centerContent: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingText: {
        ...typography.styles.bodyMedium,
    },
    header: {
        alignItems: 'center',
        marginBottom: spacing.xl,
    },
    emoji: {
        fontSize: 48,
        marginBottom: spacing.sm,
    },
    title: {
        ...typography.styles.headlineLarge,
    },
    emptyCard: {
        alignItems: 'center',
        padding: spacing.xl,
        borderRadius: borderRadius.xl,
        borderWidth: 1,
    },
    emptyEmoji: {
        fontSize: 48,
        marginBottom: spacing.md,
    },
    emptyTitle: {
        ...typography.styles.titleMedium,
        marginBottom: spacing.sm,
    },
    emptyDesc: {
        ...typography.styles.bodyMedium,
        textAlign: 'center',
    },
    statsGrid: {
        flexDirection: 'row',
        gap: spacing.md,
        marginBottom: spacing.lg,
    },
    statCard: {
        flex: 1,
        padding: spacing.lg,
        borderRadius: borderRadius.xl,
        alignItems: 'center',
    },
    statNumber: {
        ...typography.styles.displayMedium,
        fontWeight: '700',
    },
    statLabel: {
        ...typography.styles.bodySmall,
        marginTop: spacing.xs,
    },
    streakCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: spacing.lg,
        borderRadius: borderRadius.xl,
        marginBottom: spacing.lg,
    },
    streakEmoji: {
        fontSize: 40,
        marginRight: spacing.md,
    },
    streakInfo: {
        flex: 1,
    },
    streakNumber: {
        ...typography.styles.displayMedium,
        fontWeight: '700',
    },
    streakLabel: {
        ...typography.styles.bodySmall,
    },
    chartPlaceholder: {
        padding: spacing.xl,
        borderRadius: borderRadius.lg,
        borderWidth: 1,
        borderStyle: 'dashed',
        alignItems: 'center',
    },
    chartText: {
        ...typography.styles.bodyMedium,
    },
});
