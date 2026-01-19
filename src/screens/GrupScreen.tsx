import React, { useState, useCallback } from 'react';
import {
    StyleSheet,
    View,
    Text,
    TouchableOpacity,
    ScrollView,
    useColorScheme,
    Alert,
    RefreshControl,
} from 'react-native';
import Colors from '../theme/colors';
import { spacing, typography, borderRadius, shadows } from '../theme';
import { useGroups, Group } from '../lib';
import { GroupCard, CreateGroupModal } from '../components';

export default function GrupScreen() {
    const colorScheme = useColorScheme() ?? 'light';
    const colors = Colors[colorScheme];
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [selectedGroup, setSelectedGroup] = useState<Group | null>(null);
    const [refreshing, setRefreshing] = useState(false);

    const { groups, isLoading, createGroup, deleteGroup, refreshGroups, getCompletion } = useGroups();

    const handleCreateGroup = async (name: string) => {
        await createGroup(name);
    };

    const handleDeleteGroup = (group: Group) => {
        Alert.alert(
            'Grubu Sil',
            `"${group.name}" grubunu silmek istediğinize emin misiniz?`,
            [
                { text: 'İptal', style: 'cancel' },
                {
                    text: 'Sil',
                    style: 'destructive',
                    onPress: () => deleteGroup(group.id),
                },
            ]
        );
    };

    const handleGroupPress = (group: Group) => {
        setSelectedGroup(group);
    };

    const onRefresh = useCallback(async () => {
        setRefreshing(true);
        await refreshGroups();
        setRefreshing(false);
    }, [refreshGroups]);

    const hasGroups = groups.length > 0;

    // Group Detail View
    if (selectedGroup) {
        const completion = getCompletion(selectedGroup);
        return (
            <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
                <View style={styles.content}>
                    {/* Back Button */}
                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={() => setSelectedGroup(null)}
                    >
                        <Text style={[styles.backText, { color: colors.primary }]}>← Gruplar</Text>
                    </TouchableOpacity>

                    {/* Group Header */}
                    <View style={styles.groupHeader}>
                        <Text style={styles.groupEmoji}>👥</Text>
                        <Text style={[styles.groupName, { color: colors.text }]}>
                            {selectedGroup.name}
                        </Text>
                    </View>

                    {/* Invite Code */}
                    <View style={[styles.inviteCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                        <Text style={[styles.inviteLabel, { color: colors.textSecondary }]}>
                            Davet Kodu (Yakında...)
                        </Text>
                        <Text style={[styles.inviteCode, { color: colors.text }]}>
                            {selectedGroup.inviteCode}
                        </Text>
                        <Text style={[styles.inviteHint, { color: colors.textTertiary }]}>
                            Bu özellik henüz aktif değil
                        </Text>
                    </View>

                    {/* Completion Stats */}
                    <View style={[styles.statsCard, { backgroundColor: colors.secondary + '15' }]}>
                        <Text style={[styles.statsLabel, { color: colors.textSecondary }]}>
                            Bugün Tamamlayan
                        </Text>
                        <Text style={[styles.statsValue, { color: colors.secondary }]}>
                            {completion.completed}/{completion.total} ({completion.percentage}%)
                        </Text>
                    </View>

                    {/* Members List */}
                    <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>
                        ÜYELER
                    </Text>

                    {/* Real User */}
                    <View style={[styles.memberCard, { backgroundColor: colors.surface, borderColor: colors.primary }]}>
                        <Text style={styles.memberEmoji}>👤</Text>
                        <View style={styles.memberInfo}>
                            <Text style={[styles.memberName, { color: colors.text }]}>Sen</Text>
                            <Text style={[styles.memberBadge, { color: colors.primary }]}>Gerçek</Text>
                        </View>
                        <Text style={styles.memberStatus}>
                            {completion.completed > 0 ? '✅' : '⬜'}
                        </Text>
                    </View>

                    {/* Demo Members */}
                    {selectedGroup.demoMembers.map((member) => (
                        <View
                            key={member.id}
                            style={[styles.memberCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
                        >
                            <Text style={styles.memberEmoji}>👤</Text>
                            <View style={styles.memberInfo}>
                                <Text style={[styles.memberName, { color: colors.text }]}>{member.name}</Text>
                                <Text style={[styles.memberStreak, { color: colors.textTertiary }]}>
                                    🔥 {member.streak} gün
                                </Text>
                            </View>
                            <Text style={styles.memberStatus}>
                                {member.todayCompleted ? '✅' : '⬜'}
                            </Text>
                        </View>
                    ))}

                    <Text style={[styles.demoNote, { color: colors.textTertiary }]}>
                        * Demo üyeler örnek veri olarak gösterilmektedir
                    </Text>
                </View>
            </ScrollView>
        );
    }

    // Empty State
    if (!hasGroups && !isLoading) {
        return (
            <View style={[styles.container, { backgroundColor: colors.background }]}>
                <View style={styles.emptyContent}>
                    <Text style={styles.emoji}>👥</Text>
                    <Text style={[styles.title, { color: colors.text }]}>Gruplar</Text>
                    <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
                        Henüz bir grup oluşturmadınız
                    </Text>

                    <View style={[styles.emptyCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                        <Text style={[styles.emptyTitle, { color: colors.text }]}>Grup Oluşturun</Text>
                        <Text style={[styles.emptyDesc, { color: colors.textSecondary }]}>
                            Arkadaşlarınızla birlikte oruç takibi yapabilir, birbirinizi motive edebilirsiniz.
                        </Text>
                    </View>

                    <TouchableOpacity
                        style={[styles.createButton, { backgroundColor: colors.primary, ...shadows.md }]}
                        onPress={() => setShowCreateModal(true)}
                    >
                        <Text style={styles.createButtonText}>+ Grup Oluştur</Text>
                    </TouchableOpacity>
                </View>

                <CreateGroupModal
                    visible={showCreateModal}
                    onClose={() => setShowCreateModal(false)}
                    onCreate={handleCreateGroup}
                />
            </View>
        );
    }

    // Groups List
    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                }
            >
                <Text style={[styles.header, { color: colors.text }]}>Gruplarım</Text>

                {groups.map((group) => (
                    <GroupCard
                        key={group.id}
                        group={group}
                        completion={getCompletion(group)}
                        onPress={() => handleGroupPress(group)}
                        onDelete={() => handleDeleteGroup(group)}
                    />
                ))}
            </ScrollView>

            {/* FAB */}
            <TouchableOpacity
                style={[styles.fab, { backgroundColor: colors.primary, ...shadows.lg }]}
                onPress={() => setShowCreateModal(true)}
            >
                <Text style={styles.fabText}>+</Text>
            </TouchableOpacity>

            <CreateGroupModal
                visible={showCreateModal}
                onClose={() => setShowCreateModal(false)}
                onCreate={handleCreateGroup}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        padding: spacing.lg,
        paddingBottom: 100,
        gap: spacing.md,
    },
    content: {
        padding: spacing.lg,
    },
    emptyContent: {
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
    header: {
        ...typography.styles.headlineMedium,
        marginBottom: spacing.sm,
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
    createButton: {
        paddingVertical: spacing.md,
        paddingHorizontal: spacing.xl,
        borderRadius: borderRadius.lg,
    },
    createButtonText: {
        ...typography.styles.titleMedium,
        color: '#FFFFFF',
        fontWeight: '600',
    },
    fab: {
        position: 'absolute',
        right: spacing.lg,
        bottom: spacing.xl,
        width: 56,
        height: 56,
        borderRadius: 28,
        alignItems: 'center',
        justifyContent: 'center',
    },
    fabText: {
        fontSize: 32,
        color: '#FFFFFF',
        fontWeight: '300',
        marginTop: -2,
    },
    backButton: {
        marginBottom: spacing.md,
    },
    backText: {
        ...typography.styles.bodyLarge,
        fontWeight: '600',
    },
    groupHeader: {
        alignItems: 'center',
        marginBottom: spacing.xl,
    },
    groupEmoji: {
        fontSize: 48,
        marginBottom: spacing.sm,
    },
    groupName: {
        ...typography.styles.headlineLarge,
    },
    inviteCard: {
        padding: spacing.md,
        borderRadius: borderRadius.lg,
        borderWidth: 1,
        alignItems: 'center',
        marginBottom: spacing.lg,
    },
    inviteLabel: {
        ...typography.styles.labelSmall,
        marginBottom: spacing.xs,
    },
    inviteCode: {
        ...typography.styles.displayMedium,
        letterSpacing: 4,
        fontWeight: '700',
    },
    inviteHint: {
        ...typography.styles.bodySmall,
        marginTop: spacing.xs,
    },
    statsCard: {
        padding: spacing.lg,
        borderRadius: borderRadius.lg,
        alignItems: 'center',
        marginBottom: spacing.xl,
    },
    statsLabel: {
        ...typography.styles.labelMedium,
        marginBottom: spacing.xs,
    },
    statsValue: {
        ...typography.styles.headlineLarge,
        fontWeight: '700',
    },
    sectionTitle: {
        ...typography.styles.labelMedium,
        letterSpacing: 1,
        marginBottom: spacing.sm,
    },
    memberCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: spacing.md,
        borderRadius: borderRadius.lg,
        borderWidth: 2,
        marginBottom: spacing.sm,
    },
    memberEmoji: {
        fontSize: 24,
        marginRight: spacing.sm,
    },
    memberInfo: {
        flex: 1,
    },
    memberName: {
        ...typography.styles.bodyLarge,
        fontWeight: '500',
    },
    memberBadge: {
        ...typography.styles.labelSmall,
        fontWeight: '600',
    },
    memberStreak: {
        ...typography.styles.bodySmall,
    },
    memberStatus: {
        fontSize: 20,
    },
    demoNote: {
        ...typography.styles.bodySmall,
        textAlign: 'center',
        marginTop: spacing.md,
    },
});
