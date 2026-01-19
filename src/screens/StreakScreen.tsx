import React from 'react';
import { StyleSheet, View, Text, useColorScheme } from 'react-native';
import Colors from '../theme/colors';
import { spacing, typography } from '../theme';

export default function StreakScreen() {
    const colorScheme = useColorScheme() ?? 'light';
    const colors = Colors[colorScheme];

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <View style={styles.content}>
                <Text style={[styles.icon, { color: colors.secondary }]}>🔥</Text>
                <Text style={[styles.title, { color: colors.text }]}>Streak</Text>
                <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
                    Seriinizi koruyun ve başarılarınızı görün
                </Text>
                <View style={[styles.counterBox, { backgroundColor: colors.surface }]}>
                    <Text style={[styles.counterNumber, { color: colors.secondary }]}>0</Text>
                    <Text style={[styles.counterLabel, { color: colors.textSecondary }]}>gün</Text>
                </View>
                <View style={[styles.placeholder, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                    <Text style={[styles.placeholderText, { color: colors.textTertiary }]}>
                        Streak istatistikleri burada görünecek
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
    counterBox: {
        padding: spacing.lg,
        borderRadius: 16,
        alignItems: 'center',
        marginBottom: spacing.xl,
        minWidth: 120,
    },
    counterNumber: {
        ...typography.styles.displayLarge,
        fontWeight: '700',
    },
    counterLabel: {
        ...typography.styles.bodyMedium,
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
