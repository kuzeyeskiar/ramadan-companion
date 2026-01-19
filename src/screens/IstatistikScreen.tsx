import React, { useState } from 'react';
import { StyleSheet, View, Text, ScrollView, useColorScheme } from 'react-native';
import Colors from '../theme/colors';
import { spacing, typography, borderRadius } from '../theme';
import { useStreakStats, usePro } from '../lib';
import { LockedFeature, PaywallModal } from '../components';

export default function IstatistikScreen() {
    const colorScheme = useColorScheme() ?? 'light';
    const colors = Colors[colorScheme];
    const { currentStreak, totalDays, isLoading } = useStreakStats();
    const { isPro } = usePro();
    const [showPaywall, setShowPaywall] = useState(false);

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
                        {/* Basic Stats (Free) */}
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

                        {/* Current Streak (Free) */}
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

                        {/* Detailed Charts (Pro-gated) */}
                        <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>
                            DETAYLI ANALİZ
                        </Text>

                        <LockedFeature
                            isLocked={!isPro}
                            onUnlock={() => setShowPaywall(true)}
                            title="Detaylı İstatistikler"
                        >
                            <View style={[styles.chartCard, { backgroundColor: colors.surface }]}>
                                <Text style={[styles.chartTitle, { color: colors.text }]}>
                                    📈 Haftalık Performans
                                </Text>
                                <View style={styles.chartPlaceholder}>
                                    <Text style={[styles.chartPlaceholderText, { color: colors.textTertiary }]}>
                                        Haftalık oruç grafiği
                                    </Text>
                                </View>
                            </View>

                            <View style={[styles.chartCard, { backgroundColor: colors.surface, marginTop: spacing.md }]}>
                                <Text style={[styles.chartTitle, { color: colors.text }]}>
                                    📊 Aylık Trend
                                </Text>
                                <View style={styles.chartPlaceholder}>
                                    <Text style={[styles.chartPlaceholderText, { color: colors.textTertiary }]}>
                                        Aylık başarı trendi
                                    </Text>
                                </View>
                            </View>
                        </LockedFeature>
                    </>
                )}
            </View>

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
        marginBottom: spacing.xl,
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
    sectionTitle: {
        ...typography.styles.labelMedium,
        letterSpacing: 1,
        marginBottom: spacing.sm,
    },
    chartCard: {
        padding: spacing.md,
        borderRadius: borderRadius.lg,
    },
    chartTitle: {
        ...typography.styles.titleMedium,
        marginBottom: spacing.md,
    },
    chartPlaceholder: {
        height: 120,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#F3F4F6',
        borderRadius: borderRadius.md,
    },
    chartPlaceholderText: {
        ...typography.styles.bodyMedium,
    },
});
