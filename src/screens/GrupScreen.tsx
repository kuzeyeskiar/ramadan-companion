import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, useColorScheme } from 'react-native';
import Colors from '../theme/colors';
import { spacing, typography, borderRadius } from '../theme';

export default function GrupScreen() {
    const colorScheme = useColorScheme() ?? 'light';
    const colors = Colors[colorScheme];

    // For now, show empty state (groups will be implemented in T5)
    const hasGroups = false;

    if (!hasGroups) {
        return (
            <View style={[styles.container, { backgroundColor: colors.background }]}>
                <View style={styles.content}>
                    <Text style={styles.emoji}>👥</Text>
                    <Text style={[styles.title, { color: colors.text }]}>
                        Gruplar
                    </Text>
                    <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
                        Henüz bir gruba katılmadınız
                    </Text>

                    <View style={[styles.emptyCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                        <Text style={[styles.emptyTitle, { color: colors.text }]}>
                            Yakında...
                        </Text>
                        <Text style={[styles.emptyDesc, { color: colors.textSecondary }]}>
                            Arkadaşlarınızla birlikte oruç serisi takibi yapabilecek, birbirinizi motive edebileceksiniz.
                        </Text>
                    </View>

                    <View style={styles.featureList}>
                        <View style={styles.featureItem}>
                            <Text style={styles.featureEmoji}>🔗</Text>
                            <Text style={[styles.featureText, { color: colors.textSecondary }]}>
                                Davet kodu ile gruba katılın
                            </Text>
                        </View>
                        <View style={styles.featureItem}>
                            <Text style={styles.featureEmoji}>📊</Text>
                            <Text style={[styles.featureText, { color: colors.textSecondary }]}>
                                Günlük tamamlanma oranını görün
                            </Text>
                        </View>
                        <View style={styles.featureItem}>
                            <Text style={styles.featureEmoji}>🔒</Text>
                            <Text style={[styles.featureText, { color: colors.textSecondary }]}>
                                Gizlilik öncelikli - sadece durum paylaşılır
                            </Text>
                        </View>
                    </View>
                </View>
            </View>
        );
    }

    // TODO: Implement groups list in T5
    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <View style={styles.content}>
                <Text style={[styles.title, { color: colors.text }]}>Gruplar</Text>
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
    emoji: {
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
    emptyCard: {
        width: '100%',
        padding: spacing.lg,
        borderRadius: borderRadius.xl,
        borderWidth: 1,
        marginBottom: spacing.xl,
    },
    emptyTitle: {
        ...typography.styles.titleMedium,
        textAlign: 'center',
        marginBottom: spacing.sm,
    },
    emptyDesc: {
        ...typography.styles.bodyMedium,
        textAlign: 'center',
    },
    featureList: {
        width: '100%',
        gap: spacing.sm,
    },
    featureItem: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    featureEmoji: {
        fontSize: 20,
        marginRight: spacing.sm,
    },
    featureText: {
        ...typography.styles.bodyMedium,
    },
});
