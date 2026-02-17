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
    hasCity: boolean;
    error: string | null;
}

export const useTodayImsakiye = (selectedCity: string | null): UseTodayImsakiyeResult => {
    const result = useMemo(() => {
        if (!selectedCity) {
            return {
                sahur: null,
                iftar: null,
                cityName: null,
                isRamadan: isRamadanPeriod(),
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
                hasCity: true,
                error: null,
            };
        }

        return {
            sahur: todayTimes.sahur,
            iftar: todayTimes.iftar,
            cityName: cityData.name,
            isRamadan,
            hasCity: true,
            error: null,
        };
    }, [selectedCity]);

    return result;
};
