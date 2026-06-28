import React, { useState, useMemo, useCallback } from 'react';
import {
    StyleSheet,
    View,
    Text,
    TouchableOpacity,
    FlatList,
    TextInput,
    useColorScheme,
} from 'react-native';
import Colors from '../../theme/colors';
import { spacing, typography, borderRadius, shadows } from '../../theme';
import { getCityList } from '../../data/imsakiye';
import { saveSelectedCity } from '../../lib/storage';

interface CitySelectionScreenProps {
    onComplete: () => void;
}

// ⚡ Bolt: Hoist static function to avoid recreation on every render
const keyExtractor = (item: { id: string }) => item.id;

export default function CitySelectionScreen({ onComplete }: CitySelectionScreenProps) {
    const colorScheme = useColorScheme() ?? 'light';
    const colors = Colors[colorScheme];
    const [selectedCity, setSelectedCity] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState('');

    const cities = useMemo(() => getCityList(), []);

    const filteredCities = useMemo(() => {
        if (!searchQuery.trim()) return cities;

        // ⚡ Bolt: Escape regex special characters first to avoid breaking the pattern
        const escapedQuery = searchQuery.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

        // ⚡ Bolt: Turkish-aware replacement (avoids .toLowerCase() before replacement)
        const turkishQuery = escapedQuery.replace(/[iıİI]/g, (c) => {
            const lowerC = c.toLowerCase();
            if (lowerC === 'i' || lowerC === 'i̇') return '[iİ]';
            if (lowerC === 'ı' || lowerC === 'i') return '[ıI]';
            return c;
        });

        // ⚡ Bolt: Pre-compile regex outside the loop for O(1) matching vs O(N) regex creation
        const regex = new RegExp(turkishQuery, 'i');
        return cities.filter((city) => regex.test(city.name));
    }, [cities, searchQuery]);

    // ⚡ Bolt: Memoize callback to prevent FlatList item re-renders
    const handleSelect = useCallback((cityId: string) => {
        setSelectedCity(cityId);
    }, []);

    const handleContinue = async () => {
        if (!selectedCity) return;
        await saveSelectedCity(selectedCity);
        onComplete();
    };

    // ⚡ Bolt: Memoize separator component
    const ItemSeparatorComponent = useCallback(() => <View style={styles.separator} />, []);

    // ⚡ Bolt: Memoize renderItem to prevent FlatList from re-rendering all items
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
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.emoji}>📍</Text>
                <Text style={[styles.title, { color: colors.text }]}>
                    Şehrinizi Seçin
                </Text>
                <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
                    İmsakiye vakitleri için şehrinizi belirtin
                </Text>
            </View>

            {/* Search */}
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

            {/* City List */}
            <FlatList
                data={filteredCities}
                renderItem={renderCity}
                keyExtractor={keyExtractor}
                contentContainerStyle={styles.listContent}
                ItemSeparatorComponent={ItemSeparatorComponent}
                showsVerticalScrollIndicator={false}
            />

            {/* Continue Button */}
            <View style={styles.footer}>
                <TouchableOpacity
                    style={[
                        styles.button,
                        {
                            backgroundColor: selectedCity ? colors.primary : colors.gray[300],
                            ...shadows.md,
                        },
                    ]}
                    onPress={handleContinue}
                    disabled={!selectedCity}
                >
                    <Text style={styles.buttonText}>Devam Et</Text>
                </TouchableOpacity>
                <Text style={[styles.hint, { color: colors.textTertiary }]}>
                    Bu seçimi daha sonra Ayarlar'dan değiştirebilirsiniz
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        alignItems: 'center',
        padding: spacing.lg,
        paddingTop: spacing.xxl,
    },
    emoji: {
        fontSize: 48,
        marginBottom: spacing.sm,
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
    searchContainer: {
        paddingHorizontal: spacing.lg,
        paddingBottom: spacing.md,
    },
    searchInput: {
        height: 44,
        borderWidth: 1,
        borderRadius: borderRadius.lg,
        paddingHorizontal: spacing.md,
        ...typography.styles.bodyMedium,
    },
    listContent: {
        paddingHorizontal: spacing.lg,
        paddingBottom: spacing.md,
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
    footer: {
        padding: spacing.lg,
        paddingBottom: spacing.xxl,
    },
    button: {
        paddingVertical: spacing.md,
        borderRadius: borderRadius.lg,
        alignItems: 'center',
        marginBottom: spacing.sm,
    },
    buttonText: {
        ...typography.styles.titleMedium,
        color: '#FFFFFF',
        fontWeight: '600',
    },
    hint: {
        ...typography.styles.bodySmall,
        textAlign: 'center',
    },
});
