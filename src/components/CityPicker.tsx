/**
 * CityPicker Modal Component
 * Allows user to select their city for imsakiye times
 */

import React, { useState, useMemo, useCallback } from 'react';
import {
    StyleSheet,
    View,
    Text,
    Modal,
    TouchableOpacity,
    FlatList,
    TextInput,
    useColorScheme,
    SafeAreaView,
} from 'react-native';
import Colors from '../theme/colors';
import { spacing, typography, borderRadius } from '../theme';
import { getCityList } from '../data/imsakiye';

interface CityPickerProps {
    visible: boolean;
    selectedCity: string | null;
    onSelect: (cityId: string) => void;
    onClose: () => void;
}

export default function CityPicker({
    visible,
    selectedCity,
    onSelect,
    onClose,
}: CityPickerProps) {
    const colorScheme = useColorScheme() ?? 'light';
    const colors = Colors[colorScheme];
    const [searchQuery, setSearchQuery] = useState('');

    const cities = useMemo(() => getCityList(), []);

    const filteredCities = useMemo(() => {
        if (!searchQuery.trim()) return cities;
        const query = searchQuery.toLowerCase().replace(/[iıİI]/g, (c) => {
            // Turkish-aware search
            if (c === 'i' || c === 'İ') return '[iİ]';
            if (c === 'ı' || c === 'I') return '[ıI]';
            return c;
        });
        return cities.filter((city) =>
            city.name.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [cities, searchQuery]);

    // ⚡ Bolt Optimization: Memoize handleSelect to prevent recreating the function on every render
    // Impact: Prevents unnecessary child component re-renders when searchQuery changes.
    const handleSelect = useCallback((cityId: string) => {
        onSelect(cityId);
        setSearchQuery('');
        onClose();
    }, [onSelect, onClose]);

    // ⚡ Bolt Optimization: Memoize renderItem to ensure stable reference for FlatList
    // Impact: Drastically reduces re-renders for large lists, preventing frame drops during scrolling.
    const renderCity = useCallback(({ item }: { item: { id: string; name: string } }) => {
        const isSelected = item.id === selectedCity;
        return (
            <TouchableOpacity
                style={[
                    styles.cityItem,
                    {
                        backgroundColor: isSelected ? colors.primary + '20' : colors.surface,
                        borderColor: isSelected ? colors.primary : colors.border,
                    },
                ]}
                onPress={() => handleSelect(item.id)}
            >
                <Text
                    style={[
                        styles.cityName,
                        {
                            color: isSelected ? colors.primary : colors.text,
                            fontWeight: isSelected ? '600' : '400',
                        },
                    ]}
                >
                    {item.name}
                </Text>
                {isSelected && (
                    <Text style={[styles.checkmark, { color: colors.primary }]}>✓</Text>
                )}
            </TouchableOpacity>
        );
    }, [selectedCity, colors, handleSelect]);

    return (
        <Modal
            visible={visible}
            animationType="slide"
            presentationStyle="pageSheet"
            onRequestClose={onClose}
        >
            <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
                <View style={styles.header}>
                    <Text style={[styles.title, { color: colors.text }]}>Şehir Seçin</Text>
                    <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                        <Text style={[styles.closeText, { color: colors.primary }]}>Kapat</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.searchContainer}>
                    <TextInput
                        style={[
                            styles.searchInput,
                            {
                                backgroundColor: colors.surface,
                                borderColor: colors.border,
                                color: colors.text,
                            },
                        ]}
                        placeholder="Şehir ara..."
                        placeholderTextColor={colors.textTertiary}
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                        autoCapitalize="none"
                        autoCorrect={false}
                    />
                </View>

                <FlatList
                    data={filteredCities}
                    renderItem={renderCity}
                    keyExtractor={keyExtractor}
                    contentContainerStyle={styles.listContent}
                    ItemSeparatorComponent={ItemSeparator}
                    ListEmptyComponent={
                        <View style={styles.emptyContainer}>
                            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
                                Şehir bulunamadı
                            </Text>
                        </View>
                    }
                />
            </SafeAreaView>
        </Modal>
    );
}

// ⚡ Bolt Optimization: Hoist static functions outside component to guarantee stable references
// Impact: Prevents hook overhead and ensures FlatList doesn't recreate list structure on render.
const keyExtractor = (item: { id: string }) => item.id;
const ItemSeparator = () => <View style={styles.separator} />;

const styles = StyleSheet.create({
    container: {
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
    searchContainer: {
        padding: spacing.md,
    },
    searchInput: {
        height: 44,
        borderWidth: 1,
        borderRadius: borderRadius.lg,
        paddingHorizontal: spacing.md,
        ...typography.styles.bodyMedium,
    },
    listContent: {
        padding: spacing.md,
    },
    cityItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: spacing.md,
        borderRadius: borderRadius.lg,
        borderWidth: 1,
    },
    cityName: {
        ...typography.styles.bodyLarge,
    },
    checkmark: {
        fontSize: 18,
        fontWeight: '700',
    },
    separator: {
        height: spacing.sm,
    },
    emptyContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: spacing.xxl,
    },
    emptyText: {
        ...typography.styles.bodyMedium,
    },
});
