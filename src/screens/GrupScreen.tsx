import React from 'react';
import { StyleSheet, View, Text, useColorScheme } from 'react-native';
import Colors from '../theme/colors';
import { spacing, typography } from '../theme';

export default function GrupScreen() {
    const colorScheme = useColorScheme() ?? 'light';
    const colors = Colors[colorScheme];

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <View style={styles.content}>
                <Text style={[styles.icon, { color: colors.info }]}>👥</Text>
                <Text style={[styles.title, { color: colors.text }]}>Grup</Text>
                <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
                    Arkadaşlarınızla birlikte alışkanlık takibi yapın
                </Text>
                <View style={[styles.placeholder, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                    <Text style={[styles.placeholderText, { color: colors.textTertiary }]}>
                        Grup üyeleri ve aktiviteler burada görünecek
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
