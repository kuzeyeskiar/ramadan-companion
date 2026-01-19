/**
 * CreateGroupModal Component
 * Modal for creating a new group. Join tab shows "Coming soon".
 */

import React, { useState } from 'react';
import {
    StyleSheet,
    View,
    Text,
    Modal,
    TouchableOpacity,
    TextInput,
    useColorScheme,
    SafeAreaView,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import Colors from '../theme/colors';
import { spacing, typography, borderRadius } from '../theme';

interface CreateGroupModalProps {
    visible: boolean;
    onClose: () => void;
    onCreate: (name: string) => Promise<void>;
}

type Tab = 'create' | 'join';

export default function CreateGroupModal({ visible, onClose, onCreate }: CreateGroupModalProps) {
    const colorScheme = useColorScheme() ?? 'light';
    const colors = Colors[colorScheme];
    const [activeTab, setActiveTab] = useState<Tab>('create');
    const [groupName, setGroupName] = useState('');
    const [isCreating, setIsCreating] = useState(false);

    const handleCreate = async () => {
        if (!groupName.trim() || isCreating) return;

        setIsCreating(true);
        try {
            await onCreate(groupName.trim());
            setGroupName('');
            onClose();
        } catch (error) {
            console.error('Error creating group:', error);
        } finally {
            setIsCreating(false);
        }
    };

    const handleClose = () => {
        setGroupName('');
        setActiveTab('create');
        onClose();
    };

    return (
        <Modal
            visible={visible}
            animationType="slide"
            presentationStyle="pageSheet"
            onRequestClose={handleClose}
        >
            <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={styles.keyboardView}
                >
                    {/* Header */}
                    <View style={styles.header}>
                        <Text style={[styles.title, { color: colors.text }]}>Grup</Text>
                        <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
                            <Text style={[styles.closeText, { color: colors.primary }]}>Kapat</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Tabs */}
                    <View style={[styles.tabs, { backgroundColor: colors.surface }]}>
                        <TouchableOpacity
                            style={[
                                styles.tab,
                                activeTab === 'create' && { backgroundColor: colors.primary },
                            ]}
                            onPress={() => setActiveTab('create')}
                        >
                            <Text
                                style={[
                                    styles.tabText,
                                    { color: activeTab === 'create' ? '#FFFFFF' : colors.text },
                                ]}
                            >
                                Oluştur
                            </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[
                                styles.tab,
                                activeTab === 'join' && { backgroundColor: colors.primary },
                            ]}
                            onPress={() => setActiveTab('join')}
                        >
                            <Text
                                style={[
                                    styles.tabText,
                                    { color: activeTab === 'join' ? '#FFFFFF' : colors.text },
                                ]}
                            >
                                Katıl
                            </Text>
                        </TouchableOpacity>
                    </View>

                    {/* Content */}
                    <View style={styles.content}>
                        {activeTab === 'create' ? (
                            <>
                                <Text style={[styles.label, { color: colors.textSecondary }]}>
                                    Grup Adı
                                </Text>
                                <TextInput
                                    style={[
                                        styles.input,
                                        {
                                            backgroundColor: colors.surface,
                                            borderColor: colors.border,
                                            color: colors.text,
                                        },
                                    ]}
                                    placeholder="Aile, Arkadaşlar, vs."
                                    placeholderTextColor={colors.textTertiary}
                                    value={groupName}
                                    onChangeText={setGroupName}
                                    maxLength={30}
                                    autoFocus
                                />
                                <Text style={[styles.hint, { color: colors.textTertiary }]}>
                                    Demo üyeler otomatik eklenecek
                                </Text>

                                <TouchableOpacity
                                    style={[
                                        styles.button,
                                        {
                                            backgroundColor: groupName.trim() ? colors.primary : colors.gray[300],
                                        },
                                    ]}
                                    onPress={handleCreate}
                                    disabled={!groupName.trim() || isCreating}
                                >
                                    <Text style={styles.buttonText}>
                                        {isCreating ? 'Oluşturuluyor...' : 'Grup Oluştur'}
                                    </Text>
                                </TouchableOpacity>
                            </>
                        ) : (
                            <View style={styles.comingSoon}>
                                <Text style={styles.comingSoonEmoji}>🔗</Text>
                                <Text style={[styles.comingSoonTitle, { color: colors.text }]}>
                                    Yakında...
                                </Text>
                                <Text style={[styles.comingSoonDesc, { color: colors.textSecondary }]}>
                                    Davet kodu ile gruba katılma özelliği yakında eklenecek. Şimdilik kendi grubunuzu oluşturabilirsiniz.
                                </Text>
                            </View>
                        )}
                    </View>
                </KeyboardAvoidingView>
            </SafeAreaView>
        </Modal>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    keyboardView: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: spacing.md,
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
    },
    title: {
        ...typography.styles.headlineMedium,
    },
    closeButton: {
        padding: spacing.sm,
    },
    closeText: {
        ...typography.styles.bodyLarge,
        fontWeight: '600',
    },
    tabs: {
        flexDirection: 'row',
        margin: spacing.md,
        borderRadius: borderRadius.lg,
        padding: 4,
    },
    tab: {
        flex: 1,
        paddingVertical: spacing.sm,
        borderRadius: borderRadius.md,
        alignItems: 'center',
    },
    tabText: {
        ...typography.styles.labelLarge,
        fontWeight: '600',
    },
    content: {
        flex: 1,
        padding: spacing.lg,
    },
    label: {
        ...typography.styles.labelMedium,
        marginBottom: spacing.sm,
    },
    input: {
        height: 48,
        borderWidth: 1,
        borderRadius: borderRadius.lg,
        paddingHorizontal: spacing.md,
        ...typography.styles.bodyLarge,
        marginBottom: spacing.xs,
    },
    hint: {
        ...typography.styles.bodySmall,
        marginBottom: spacing.xl,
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
    comingSoon: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    comingSoonEmoji: {
        fontSize: 64,
        marginBottom: spacing.md,
    },
    comingSoonTitle: {
        ...typography.styles.headlineMedium,
        marginBottom: spacing.sm,
    },
    comingSoonDesc: {
        ...typography.styles.bodyMedium,
        textAlign: 'center',
        paddingHorizontal: spacing.lg,
    },
});
