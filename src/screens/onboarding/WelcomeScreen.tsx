import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, useColorScheme } from 'react-native';
import Colors from '../../theme/colors';
import { spacing, typography, borderRadius, shadows } from '../../theme';

interface WelcomeScreenProps {
    onNext: () => void;
}

export default function WelcomeScreen({ onNext }: WelcomeScreenProps) {
    const colorScheme = useColorScheme() ?? 'light';
    const colors = Colors[colorScheme];

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <View style={styles.content}>
                {/* Hero */}
                <View style={styles.hero}>
                    <Text style={styles.emoji}>🕌</Text>
                    <Text style={[styles.title, { color: colors.text }]}>
                        Ramazan Companion
                    </Text>
                    <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
                        Ramazan ayınızı takip edin, oruç serinizi koruyun ve arkadaşlarınızla paylaşın
                    </Text>
                </View>

                {/* Features */}
                <View style={styles.features}>
                    <View style={[styles.featureCard, { backgroundColor: colors.surface }]}>
                        <Text style={styles.featureEmoji}>📅</Text>
                        <Text style={[styles.featureText, { color: colors.text }]}>
                            Günlük imsakiye vakitleri
                        </Text>
                    </View>
                    <View style={[styles.featureCard, { backgroundColor: colors.surface }]}>
                        <Text style={styles.featureEmoji}>🔥</Text>
                        <Text style={[styles.featureText, { color: colors.text }]}>
                            Oruç seri takibi
                        </Text>
                    </View>
                    <View style={[styles.featureCard, { backgroundColor: colors.surface }]}>
                        <Text style={styles.featureEmoji}>🔔</Text>
                        <Text style={[styles.featureText, { color: colors.text }]}>
                            Sahur & iftar hatırlatmaları
                        </Text>
                    </View>
                </View>
            </View>

            {/* Action Button */}
            <View style={styles.footer}>
                <TouchableOpacity
                    style={[styles.button, { backgroundColor: colors.primary, ...shadows.md }]}
                    onPress={onNext}
                >
                    <Text style={styles.buttonText}>Başla</Text>
                </TouchableOpacity>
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
        justifyContent: 'center',
        padding: spacing.lg,
    },
    hero: {
        alignItems: 'center',
        marginBottom: spacing.xxl,
    },
    emoji: {
        fontSize: 80,
        marginBottom: spacing.md,
    },
    title: {
        ...typography.styles.displayMedium,
        textAlign: 'center',
        marginBottom: spacing.sm,
    },
    subtitle: {
        ...typography.styles.bodyLarge,
        textAlign: 'center',
        paddingHorizontal: spacing.lg,
    },
    features: {
        gap: spacing.sm,
    },
    featureCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: spacing.md,
        borderRadius: borderRadius.lg,
    },
    featureEmoji: {
        fontSize: 24,
        marginRight: spacing.md,
    },
    featureText: {
        ...typography.styles.bodyLarge,
    },
    footer: {
        padding: spacing.lg,
        paddingBottom: spacing.xxl,
    },
    button: {
        paddingVertical: spacing.md,
        borderRadius: borderRadius.lg,
        alignItems: 'center',
    },
    buttonText: {
        ...typography.styles.titleMedium,
        color: '#FFFFFF',
        fontWeight: '600',
    },
});
