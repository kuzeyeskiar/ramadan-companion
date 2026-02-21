/**
 * Hook for getting today's imsakiye times
 *
 * ⚡ Performance Optimization:
 * This hook is designed to be pure and accepts state as arguments
 * rather than instantiating its own storage hooks. This prevents:
 * 1. Double invocation of useSelectedCity (and its AsyncStorage calls)
 * 2. State synchronization issues between multiple hook instances
 * 3. Unnecessary re-renders when parent state updates
 */

import { useMemo } from 'react';
import { getTodayTimes, isRamadanPeriod, getCityData } from '../data/imsakiye';

interface UseTodayImsakiyeResult {
    sahur: string | null;
    iftar: string | null;
    cityName: string | null;
    isRamadan: boolean;
    isLoading: boolean;
    hasCity: boolean;
    error: string | null;
}

export const useTodayImsakiye = (selectedCity: string | null, isLoading: boolean): UseTodayImsakiyeResult => {
    const result = useMemo(() => {
        if (isLoading) {
            return {
                sahur: null,
                iftar: null,
                cityName: null,
                isRamadan: false,
                isLoading: true,
                hasCity: false,
                error: null,
            };
        }

        if (!selectedCity) {
            return {
                sahur: null,
                iftar: null,
                cityName: null,
                isRamadan: isRamadanPeriod(),
                isLoading: false,
                hasCity: false,
                error: 'Şehir seçilmedi',
            };
        }

        const cityData = getCityData(selectedCity);
        if (!cityData) {
            return {
                sahur: null,
                iftar: null,
                cityName: null,
                isRamadan: isRamadanPeriod(),
                isLoading: false,
                hasCity: false,
                error: 'Geçersiz şehir seçimi',
            };
        }

        const todayTimes = getTodayTimes(selectedCity);
        const isRamadan = isRamadanPeriod();

        if (!todayTimes) {
            // Show first day's times as sample when not in Ramadan
            const sampleTimes = cityData.days[0];
            return {
                sahur: sampleTimes?.sahur || null,
                iftar: sampleTimes?.iftar || null,
                cityName: cityData.name,
                isRamadan: false,
                isLoading: false,
                hasCity: true,
                error: null,
            };
        }

        return {
            sahur: todayTimes.sahur,
            iftar: todayTimes.iftar,
            cityName: cityData.name,
            isRamadan,
            isLoading: false,
            hasCity: true,
            error: null,
        };
    }, [selectedCity, isLoading]);

    return result;
};
