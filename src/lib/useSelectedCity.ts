/**
 * Hook for managing selected city state
 */

import { useState, useEffect, useCallback } from 'react';
import { getSelectedCity, saveSelectedCity } from './storage';
import { getCityData } from '../data/imsakiye';

interface UseSelectedCityResult {
    selectedCity: string | null;
    cityName: string | null;
    isLoading: boolean;
    setCity: (cityId: string) => Promise<void>;
}

export const useSelectedCity = (): UseSelectedCityResult => {
    const [selectedCity, setSelectedCity] = useState<string | null>(null);
    const [cityName, setCityName] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    // Load saved city on mount
    useEffect(() => {
        const loadCity = async () => {
            try {
                const savedCity = await getSelectedCity();
                if (savedCity) {
                    const cityData = getCityData(savedCity);
                    setSelectedCity(savedCity);
                    setCityName(cityData?.name || null);
                }
            } catch (error) {
                console.error('Error loading saved city:', error);
            } finally {
                setIsLoading(false);
            }
        };

        loadCity();
    }, []);

    // Save city and update state
    const setCity = useCallback(async (cityId: string) => {
        try {
            await saveSelectedCity(cityId);
            const cityData = getCityData(cityId);
            setSelectedCity(cityId);
            setCityName(cityData?.name || null);
        } catch (error) {
            console.error('Error saving city:', error);
            throw error;
        }
    }, []);

    return {
        selectedCity,
        cityName,
        isLoading,
        setCity,
    };
};
