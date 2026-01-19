import React, { useEffect } from 'react';
import { StyleSheet, View, Text, useColorScheme, ScrollView } from 'react-native';
import Colors from '../theme/colors';
import { spacing, typography, borderRadius, shadows } from '../theme';
import { useStreakStats } from '../lib';

export default function StreakScreen() {
    const colorScheme = useColorScheme() ?? 'light';
    const colors = Colors[colorScheme];
    const { currentStreak, totalDays, isLoading, refresh } = useStreakStats();

    // Refresh stats when screen comes into focus
    useEffect(() => {
        refresh();
    }, [refresh]);

    const getMotivationalMessage = () => {
        if (currentStreak === 0) {
            return "Yeni bir başlangıç için bugün harika bir gün! 🌟";
        } else if (currentStreak === 1) {
            return "Harika bir başlangıç! Devam et! 💪";
        } else if (currentStreak < 7) {
            return `${currentStreak} gün üst üste! Muhteşem gidiyorsun! 🔥`;
        } else if (currentStreak < 15) {
            return "Bir haftayı geçtin! Azmin takdire şayan! 🌙";
        } else if (currentStreak < 30) {
            return "İnanılmaz bir seri! Ramazan'ın ruhunu yaşıyorsun! ✨";
        } else {
            return "Tüm Ramazan boyunca! Maşallah! 🎉";
        }
    };

    if (isLoading) {
        return (
            <View style={[styles.container, { backgroundColor: colors.background }]}>
                <View style={styles.content}>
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
                {/* Streak Display */}
                <View style={[styles.streakCard, { backgroundColor: colors.surface, ...shadows.lg }]}>
                    <Text style={styles.fireEmoji}>🔥</Text>
                    <Text style={[styles.streakNumber, { color: colors.secondary }]}>
                        {currentStreak}
                    </Text>
                    <Text style={[styles.streakLabel, { color: colors.textSecondary }]}>
                        günlük seri
                    </Text>
                </View>

                {/* Motivational Message */}
                <View style={[styles.messageBox, { backgroundColor: colors.secondary + '10' }]}>
                    <Text style={[styles.messageText, { color: colors.text }]}>
                        {getMotivationalMessage()}
                    </Text>
                </View>

                {/* Stats Grid */}
                <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>
                    İSTATİSTİKLER
                </Text>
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
                        <Text style={[styles.statNumber, { color: colors.accent }]}>
                            {currentStreak}
                        </Text>
                        <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
                            Mevcut Seri
                        </Text>
                    </View>
                </View>

                {/* Progress Info */}
                <View style={[styles.infoCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                    <Text style={[styles.infoTitle, { color: colors.text }]}>
                        📊 Ramazan İlerlemesi
                    </Text>
                    <Text style={[styles.infoText, { color: colors.textSecondary }]}>
                        {totalDays > 0
                            ? `${totalDays} gün oruç tuttunuz. ${30 - totalDays > 0 ? `${30 - totalDays} gün kaldı!` : 'Tebrikler!'}`
                            : 'Henüz oruç kaydı yok. Gün sekmesinden kayıt ekleyebilirsiniz.'
                        }
                    </Text>
                </View>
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
    loadingText: {
        ...typography.styles.bodyLarge,
        textAlign: 'center',
        marginTop: spacing.xxl,
    },
    streakCard: {
        alignItems: 'center',
        padding: spacing.xl,
        borderRadius: borderRadius.xxl,
        marginBottom: spacing.lg,
    },
    fireEmoji: {
        fontSize: 64,
        marginBottom: spacing.sm,
    },
    streakNumber: {
        fontSize: 72,
        fontWeight: '700',
        lineHeight: 80,
    },
    streakLabel: {
        ...typography.styles.titleMedium,
    },
    messageBox: {
        padding: spacing.md,
        borderRadius: borderRadius.lg,
        marginBottom: spacing.xl,
    },
    messageText: {
        ...typography.styles.bodyLarge,
        textAlign: 'center',
        fontWeight: '500',
    },
    sectionTitle: {
        ...typography.styles.labelMedium,
        letterSpacing: 1,
        marginBottom: spacing.sm,
        marginLeft: spacing.xs,
    },
    statsGrid: {
        flexDirection: 'row',
        gap: spacing.md,
        marginBottom: spacing.xl,
    },
    statCard: {
        flex: 1,
        alignItems: 'center',
        padding: spacing.lg,
        borderRadius: borderRadius.xl,
    },
    statNumber: {
        ...typography.styles.displayMedium,
        fontWeight: '700',
    },
    statLabel: {
        ...typography.styles.bodySmall,
        marginTop: spacing.xs,
    },
    infoCard: {
        padding: spacing.md,
        borderRadius: borderRadius.lg,
        borderWidth: 1,
    },
    infoTitle: {
        ...typography.styles.titleMedium,
        marginBottom: spacing.sm,
    },
    infoText: {
        ...typography.styles.bodyMedium,
    },
});
