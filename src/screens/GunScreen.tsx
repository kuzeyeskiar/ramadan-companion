import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, useColorScheme } from 'react-native';
import Colors from '../theme/colors';
import { spacing, typography, borderRadius, shadows } from '../theme';
import { useTodayImsakiye, useSelectedCity, useCheckIn, useStreakStats } from '../lib';
import { CityPicker } from '../components';

export default function GunScreen() {
    const colorScheme = useColorScheme() ?? 'light';
    const colors = Colors[colorScheme];
    const [showCityPicker, setShowCityPicker] = useState(false);

    const { selectedCity, setCity, isLoading: isCityLoading } = useSelectedCity();
    const { sahur, iftar, cityName, isRamadan, isLoading, hasCity, error } = useTodayImsakiye(selectedCity, isCityLoading);
    const { isCheckedIn, isLoading: checkInLoading, toggleCheckIn } = useCheckIn();
    const { currentStreak, refresh: refreshStreak } = useStreakStats();

    const handleCitySelect = async (cityId: string) => {
        await setCity(cityId);
    };

    const handleCheckIn = async () => {
        await toggleCheckIn();
        await refreshStreak();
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
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <View style={styles.content}>
                {/* Header with streak badge */}
                <View style={styles.headerRow}>
                    <Text style={[styles.greeting, { color: colors.textSecondary }]}>
                        {isRamadan ? 'Ramazan Mübarek 🌙' : 'Ramazan İmsakiyesi'}
                    </Text>
                    {currentStreak > 0 && (
                        <View style={[styles.streakBadge, { backgroundColor: colors.secondary + '20' }]}>
                            <Text style={[styles.streakText, { color: colors.secondary }]}>
                                🔥 {currentStreak}
                            </Text>
                        </View>
                    )}
                </View>

                {/* City Selection */}
                <TouchableOpacity
                    style={[styles.cityButton, { backgroundColor: colors.surface, borderColor: colors.border }]}
                    onPress={() => setShowCityPicker(true)}
                >
                    <Text style={styles.cityIcon}>📍</Text>
                    <Text style={[styles.cityText, { color: cityName ? colors.text : colors.textTertiary }]}>
                        {cityName || 'Şehir seçin'}
                    </Text>
                    <Text style={[styles.arrow, { color: colors.textTertiary }]}>›</Text>
                </TouchableOpacity>

                {/* Times Display */}
                {hasCity ? (
                    <>
                        <View style={styles.timesContainer}>
                            {/* Sahur Card */}
                            <View style={[styles.timeCard, { backgroundColor: colors.surface, ...shadows.md }]}>
                                <View style={[styles.timeIconContainer, { backgroundColor: colors.primary + '20' }]}>
                                    <Text style={styles.timeEmoji}>🌅</Text>
                                </View>
                                <Text style={[styles.timeLabel, { color: colors.textSecondary }]}>Sahur</Text>
                                <Text style={[styles.timeValue, { color: colors.primary }]}>{sahur || '--:--'}</Text>
                                <Text style={[styles.timeNote, { color: colors.textTertiary }]}>İmsak vakti</Text>
                            </View>

                            {/* Iftar Card */}
                            <View style={[styles.timeCard, { backgroundColor: colors.surface, ...shadows.md }]}>
                                <View style={[styles.timeIconContainer, { backgroundColor: colors.secondary + '20' }]}>
                                    <Text style={styles.timeEmoji}>🌙</Text>
                                </View>
                                <Text style={[styles.timeLabel, { color: colors.textSecondary }]}>İftar</Text>
                                <Text style={[styles.timeValue, { color: colors.secondary }]}>{iftar || '--:--'}</Text>
                                <Text style={[styles.timeNote, { color: colors.textTertiary }]}>Akşam vakti</Text>
                            </View>
                        </View>

                        {/* Check-in Button */}
                        <TouchableOpacity
                            style={[
                                styles.checkInButton,
                                {
                                    backgroundColor: isCheckedIn ? colors.secondary : colors.surface,
                                    borderColor: isCheckedIn ? colors.secondary : colors.border,
                                },
                            ]}
                            onPress={handleCheckIn}
                            disabled={checkInLoading}
                        >
                            <Text style={styles.checkInEmoji}>
                                {isCheckedIn ? '✅' : '⬜'}
                            </Text>
                            <Text
                                style={[
                                    styles.checkInText,
                                    { color: isCheckedIn ? '#FFFFFF' : colors.text },
                                ]}
                            >
                                {isCheckedIn ? 'Bugün oruç tuttum!' : 'Oruç tuttum'}
                            </Text>
                        </TouchableOpacity>
                    </>
                ) : (
                    <View style={[styles.noCity, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                        <Text style={styles.noCityEmoji}>🕌</Text>
                        <Text style={[styles.noCityTitle, { color: colors.text }]}>
                            Hoş Geldiniz
                        </Text>
                        <Text style={[styles.noCitySubtitle, { color: colors.textSecondary }]}>
                            İmsakiye vakitlerini görmek için şehrinizi seçin
                        </Text>
                        <TouchableOpacity
                            style={[styles.selectCityButton, { backgroundColor: colors.primary }]}
                            onPress={() => setShowCityPicker(true)}
                        >
                            <Text style={styles.selectCityButtonText}>Şehir Seç</Text>
                        </TouchableOpacity>
                    </View>
                )}

                {/* Ramadan Info */}
                {!isRamadan && hasCity && (
                    <View style={[styles.infoBox, { backgroundColor: colors.accent + '20', borderColor: colors.accent }]}>
                        <Text style={[styles.infoText, { color: colors.accent }]}>
                            ℹ️ Ramazan 2026: 18 Şubat - 19 Mart
                        </Text>
                        <Text style={[styles.infoSubtext, { color: colors.textSecondary }]}>
                            Yukarıdaki vakitler örnek olarak gösterilmektedir.
                        </Text>
                    </View>
                )}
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
    loadingText: {
        ...typography.styles.bodyLarge,
        textAlign: 'center',
        marginTop: spacing.xxl,
    },
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: spacing.lg,
        gap: spacing.sm,
    },
    greeting: {
        ...typography.styles.titleMedium,
        textAlign: 'center',
    },
    streakBadge: {
        paddingHorizontal: spacing.sm,
        paddingVertical: spacing.xs,
        borderRadius: borderRadius.full,
    },
    streakText: {
        ...typography.styles.labelMedium,
        fontWeight: '700',
    },
    cityButton: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: spacing.md,
        borderRadius: borderRadius.lg,
        borderWidth: 1,
        marginBottom: spacing.xl,
    },
    cityIcon: {
        fontSize: 20,
        marginRight: spacing.sm,
    },
    cityText: {
        ...typography.styles.bodyLarge,
        flex: 1,
    },
    arrow: {
        fontSize: 24,
        fontWeight: '300',
    },
    timesContainer: {
        flexDirection: 'row',
        gap: spacing.md,
        marginBottom: spacing.lg,
    },
    timeCard: {
        flex: 1,
        alignItems: 'center',
        padding: spacing.lg,
        borderRadius: borderRadius.xl,
    },
    timeIconContainer: {
        width: 56,
        height: 56,
        borderRadius: 28,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: spacing.sm,
    },
    timeEmoji: {
        fontSize: 28,
    },
    timeLabel: {
        ...typography.styles.labelMedium,
        marginBottom: spacing.xs,
    },
    timeValue: {
        ...typography.styles.displayMedium,
        fontWeight: '700',
    },
    timeNote: {
        ...typography.styles.labelSmall,
        marginTop: spacing.xs,
    },
    checkInButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: spacing.md,
        borderRadius: borderRadius.lg,
        borderWidth: 2,
        marginBottom: spacing.lg,
        gap: spacing.sm,
    },
    checkInEmoji: {
        fontSize: 24,
    },
    checkInText: {
        ...typography.styles.titleMedium,
        fontWeight: '600',
    },
    noCity: {
        alignItems: 'center',
        padding: spacing.xl,
        borderRadius: borderRadius.xl,
        borderWidth: 2,
        borderStyle: 'dashed',
    },
    noCityEmoji: {
        fontSize: 48,
        marginBottom: spacing.md,
    },
    noCityTitle: {
        ...typography.styles.headlineMedium,
        marginBottom: spacing.sm,
    },
    noCitySubtitle: {
        ...typography.styles.bodyMedium,
        textAlign: 'center',
        marginBottom: spacing.lg,
    },
    selectCityButton: {
        paddingVertical: spacing.sm,
        paddingHorizontal: spacing.xl,
        borderRadius: borderRadius.full,
    },
    selectCityButtonText: {
        ...typography.styles.labelLarge,
        color: '#FFFFFF',
        fontWeight: '600',
    },
    infoBox: {
        padding: spacing.md,
        borderRadius: borderRadius.lg,
        borderWidth: 1,
    },
    infoText: {
        ...typography.styles.bodyMedium,
        fontWeight: '500',
        marginBottom: spacing.xs,
    },
    infoSubtext: {
        ...typography.styles.bodySmall,
    },
});
