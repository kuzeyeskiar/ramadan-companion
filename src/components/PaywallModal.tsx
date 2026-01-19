/**
 * PaywallModal Component
 * Pro upgrade screen with demo purchase simulation
 * 
 * QA Locks:
 * - Buttons show "(Demo)" suffix until real IAP
 * - Simulated purchase only in __DEV__
 * - Price shows "Yakında" placeholder
 */

import React, { useState } from 'react';
import {
    StyleSheet,
    View,
    Text,
    Modal,
    TouchableOpacity,
    useColorScheme,
    SafeAreaView,
    Alert,
} from 'react-native';
import Colors from '../theme/colors';
import { spacing, typography, borderRadius, shadows } from '../theme';
import { usePro } from '../lib/usePro';

interface PaywallModalProps {
    visible: boolean;
    onClose: () => void;
}

export default function PaywallModal({ visible, onClose }: PaywallModalProps) {
    const colorScheme = useColorScheme() ?? 'light';
    const colors = Colors[colorScheme];
    const { isPro, isDevMode, purchase, restore } = usePro();
    const [isPurchasing, setIsPurchasing] = useState(false);
    const [isRestoring, setIsRestoring] = useState(false);

    const handlePurchase = async () => {
        if (!isDevMode) {
            Alert.alert('Yakında', 'Pro satın alma yakında aktif olacak.');
            return;
        }

        setIsPurchasing(true);
        try {
            const success = await purchase();
            if (success) {
                Alert.alert('Başarılı! (Demo)', 'Pro özellikleri aktifleştirildi.', [
                    { text: 'Tamam', onPress: onClose },
                ]);
            }
        } catch (error) {
            Alert.alert('Hata', 'İşlem sırasında bir hata oluştu.');
        } finally {
            setIsPurchasing(false);
        }
    };

    const handleRestore = async () => {
        if (!isDevMode) {
            Alert.alert('Yakında', 'Geri yükleme yakında aktif olacak.');
            return;
        }

        setIsRestoring(true);
        try {
            const success = await restore();
            if (success) {
                Alert.alert('Başarılı! (Demo)', 'Satın alımınız geri yüklendi.', [
                    { text: 'Tamam', onPress: onClose },
                ]);
            } else {
                Alert.alert('Bilgi', 'Geri yüklenecek satın alım bulunamadı.');
            }
        } catch (error) {
            Alert.alert('Hata', 'İşlem sırasında bir hata oluştu.');
        } finally {
            setIsRestoring(false);
        }
    };

    // Already Pro
    if (isPro) {
        return (
            <Modal visible={visible} animationType="slide" presentationStyle="pageSheet" onRequestClose={onClose}>
                <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
                    <View style={styles.content}>
                        <Text style={styles.emoji}>🎉</Text>
                        <Text style={[styles.title, { color: colors.text }]}>Pro Aktif!</Text>
                        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
                            Tüm Pro özelliklerine erişiminiz var.
                        </Text>
                        <TouchableOpacity
                            style={[styles.closeButton, { backgroundColor: colors.primary }]}
                            onPress={onClose}
                        >
                            <Text style={styles.closeButtonText}>Kapat</Text>
                        </TouchableOpacity>
                    </View>
                </SafeAreaView>
            </Modal>
        );
    }

    return (
        <Modal visible={visible} animationType="slide" presentationStyle="pageSheet" onRequestClose={onClose}>
            <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={onClose}>
                        <Text style={[styles.closeText, { color: colors.primary }]}>Kapat</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.content}>
                    {/* Hero */}
                    <View style={styles.hero}>
                        <Text style={styles.proEmoji}>👑</Text>
                        <Text style={[styles.title, { color: colors.text }]}>
                            Ramazan Companion Pro
                        </Text>
                        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
                            Tüm özelliklerin kilidini açın
                        </Text>
                    </View>

                    {/* Features */}
                    <View style={styles.features}>
                        <View style={[styles.featureItem, { backgroundColor: colors.surface }]}>
                            <Text style={styles.featureEmoji}>📊</Text>
                            <View style={styles.featureInfo}>
                                <Text style={[styles.featureName, { color: colors.text }]}>Detaylı İstatistikler</Text>
                                <Text style={[styles.featureDesc, { color: colors.textSecondary }]}>
                                    Haftalık/aylık grafikler ve analizler
                                </Text>
                            </View>
                        </View>
                        <View style={[styles.featureItem, { backgroundColor: colors.surface }]}>
                            <Text style={styles.featureEmoji}>🏆</Text>
                            <View style={styles.featureInfo}>
                                <Text style={[styles.featureName, { color: colors.text }]}>Özel Rozetler</Text>
                                <Text style={[styles.featureDesc, { color: colors.textSecondary }]}>
                                    Başarılarınızı özel rozetlerle kutlayın
                                </Text>
                            </View>
                        </View>
                        <View style={[styles.featureItem, { backgroundColor: colors.surface }]}>
                            <Text style={styles.featureEmoji}>🎨</Text>
                            <View style={styles.featureInfo}>
                                <Text style={[styles.featureName, { color: colors.text }]}>Temalar</Text>
                                <Text style={[styles.featureDesc, { color: colors.textSecondary }]}>
                                    Farklı renk temaları seçin
                                </Text>
                            </View>
                        </View>
                        <View style={[styles.featureItem, { backgroundColor: colors.surface }]}>
                            <Text style={styles.featureEmoji}>📋</Text>
                            <View style={styles.featureInfo}>
                                <Text style={[styles.featureName, { color: colors.text }]}>Ramazan Sonu Raporu</Text>
                                <Text style={[styles.featureDesc, { color: colors.textSecondary }]}>
                                    Ramazan sonunda detaylı özet
                                </Text>
                            </View>
                        </View>
                    </View>

                    {/* Price (Placeholder) */}
                    <View style={[styles.priceBox, { backgroundColor: colors.secondary + '15' }]}>
                        <Text style={[styles.priceLabel, { color: colors.textSecondary }]}>Fiyat</Text>
                        <Text style={[styles.price, { color: colors.secondary }]}>Yakında</Text>
                        <Text style={[styles.priceNote, { color: colors.textTertiary }]}>
                            Fiyatlandırma yakında açıklanacak
                        </Text>
                    </View>

                    {/* Buttons */}
                    <View style={styles.buttons}>
                        <TouchableOpacity
                            style={[styles.purchaseButton, { backgroundColor: colors.primary, ...shadows.md }]}
                            onPress={handlePurchase}
                            disabled={isPurchasing || isRestoring}
                        >
                            <Text style={styles.purchaseButtonText}>
                                {isPurchasing ? 'İşleniyor...' : (isDevMode ? "Pro'yu Etkinleştir (Demo)" : 'Yakında')}
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.restoreButton}
                            onPress={handleRestore}
                            disabled={isPurchasing || isRestoring}
                        >
                            <Text style={[styles.restoreButtonText, { color: colors.primary }]}>
                                {isRestoring ? 'Yükleniyor...' : (isDevMode ? 'Geri Yükle (Demo)' : 'Geri Yükle (Yakında)')}
                            </Text>
                        </TouchableOpacity>
                    </View>

                    {isDevMode && (
                        <Text style={[styles.devNote, { color: colors.textTertiary }]}>
                            🛠 Demo modu - Gerçek ödeme yapılmaz
                        </Text>
                    )}
                </View>
            </SafeAreaView>
        </Modal>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        padding: spacing.md,
    },
    closeText: {
        ...typography.styles.bodyLarge,
        fontWeight: '600',
    },
    content: {
        flex: 1,
        padding: spacing.lg,
    },
    hero: {
        alignItems: 'center',
        marginBottom: spacing.xl,
    },
    proEmoji: {
        fontSize: 64,
        marginBottom: spacing.sm,
    },
    emoji: {
        fontSize: 64,
        marginBottom: spacing.md,
    },
    title: {
        ...typography.styles.headlineLarge,
        textAlign: 'center',
        marginBottom: spacing.xs,
    },
    subtitle: {
        ...typography.styles.bodyMedium,
        textAlign: 'center',
    },
    features: {
        gap: spacing.sm,
        marginBottom: spacing.xl,
    },
    featureItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: spacing.md,
        borderRadius: borderRadius.lg,
    },
    featureEmoji: {
        fontSize: 28,
        marginRight: spacing.md,
    },
    featureInfo: {
        flex: 1,
    },
    featureName: {
        ...typography.styles.bodyLarge,
        fontWeight: '500',
    },
    featureDesc: {
        ...typography.styles.bodySmall,
    },
    priceBox: {
        alignItems: 'center',
        padding: spacing.lg,
        borderRadius: borderRadius.lg,
        marginBottom: spacing.lg,
    },
    priceLabel: {
        ...typography.styles.labelSmall,
    },
    price: {
        ...typography.styles.displayMedium,
        fontWeight: '700',
    },
    priceNote: {
        ...typography.styles.bodySmall,
        marginTop: spacing.xs,
    },
    buttons: {
        gap: spacing.sm,
    },
    purchaseButton: {
        paddingVertical: spacing.md,
        borderRadius: borderRadius.lg,
        alignItems: 'center',
    },
    purchaseButtonText: {
        ...typography.styles.titleMedium,
        color: '#FFFFFF',
        fontWeight: '600',
    },
    restoreButton: {
        paddingVertical: spacing.sm,
        alignItems: 'center',
    },
    restoreButtonText: {
        ...typography.styles.bodyMedium,
    },
    closeButton: {
        paddingVertical: spacing.md,
        paddingHorizontal: spacing.xl,
        borderRadius: borderRadius.lg,
        marginTop: spacing.xl,
    },
    closeButtonText: {
        ...typography.styles.titleMedium,
        color: '#FFFFFF',
        fontWeight: '600',
    },
    devNote: {
        ...typography.styles.bodySmall,
        textAlign: 'center',
        marginTop: spacing.md,
    },
});
