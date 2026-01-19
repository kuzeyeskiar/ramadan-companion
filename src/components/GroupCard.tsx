/**
 * GroupCard Component
 * Displays group summary with completion percentage
 */

import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, useColorScheme } from 'react-native';
import Colors from '../theme/colors';
import { spacing, typography, borderRadius } from '../theme';
import { Group } from '../lib/groupStorage';

interface GroupCardProps {
    group: Group;
    completion: { completed: number; total: number; percentage: number };
    onPress: () => void;
    onDelete: () => void;
}

export default function GroupCard({ group, completion, onPress, onDelete }: GroupCardProps) {
    const colorScheme = useColorScheme() ?? 'light';
    const colors = Colors[colorScheme];

    const getProgressColor = (percentage: number) => {
        if (percentage >= 80) return colors.success;
        if (percentage >= 50) return colors.secondary;
        return colors.warning;
    };

    return (
        <TouchableOpacity
            style={[styles.container, { backgroundColor: colors.surface, borderColor: colors.border }]}
            onPress={onPress}
            activeOpacity={0.7}
        >
            <View style={styles.header}>
                <View style={styles.titleRow}>
                    <Text style={styles.emoji}>👥</Text>
                    <Text style={[styles.name, { color: colors.text }]} numberOfLines={1}>
                        {group.name}
                    </Text>
                </View>
                <TouchableOpacity onPress={onDelete} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                    <Text style={[styles.deleteIcon, { color: colors.textTertiary }]}>✕</Text>
                </TouchableOpacity>
            </View>

            {/* Completion Progress */}
            <View style={styles.progressSection}>
                <View style={styles.progressHeader}>
                    <Text style={[styles.progressLabel, { color: colors.textSecondary }]}>
                        Bugün tamamlayan
                    </Text>
                    <Text style={[styles.progressValue, { color: getProgressColor(completion.percentage) }]}>
                        {completion.completed}/{completion.total}
                    </Text>
                </View>
                <View style={[styles.progressBar, { backgroundColor: colors.gray[200] }]}>
                    <View
                        style={[
                            styles.progressFill,
                            {
                                backgroundColor: getProgressColor(completion.percentage),
                                width: `${completion.percentage}%`,
                            },
                        ]}
                    />
                </View>
            </View>

            {/* Members preview */}
            <View style={styles.membersRow}>
                <Text style={[styles.membersLabel, { color: colors.textTertiary }]}>
                    {group.demoMembers.length + 1} üye • Demo veriler içerir
                </Text>
                <Text style={[styles.arrow, { color: colors.textTertiary }]}>›</Text>
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: spacing.md,
        borderRadius: borderRadius.xl,
        borderWidth: 1,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: spacing.md,
    },
    titleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    emoji: {
        fontSize: 24,
        marginRight: spacing.sm,
    },
    name: {
        ...typography.styles.titleMedium,
        flex: 1,
    },
    deleteIcon: {
        fontSize: 18,
        padding: spacing.xs,
    },
    progressSection: {
        marginBottom: spacing.sm,
    },
    progressHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: spacing.xs,
    },
    progressLabel: {
        ...typography.styles.bodySmall,
    },
    progressValue: {
        ...typography.styles.labelMedium,
        fontWeight: '600',
    },
    progressBar: {
        height: 8,
        borderRadius: 4,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        borderRadius: 4,
    },
    membersRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    membersLabel: {
        ...typography.styles.bodySmall,
    },
    arrow: {
        fontSize: 18,
    },
});
