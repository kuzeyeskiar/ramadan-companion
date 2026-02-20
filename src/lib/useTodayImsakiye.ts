/**
 * Hook for getting today's imsakiye times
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
    // Optimization: Removed internal useSelectedCity call to prevent redundant state and storage reads.
    // The hook is now pure and relies on props passed from the parent component.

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
