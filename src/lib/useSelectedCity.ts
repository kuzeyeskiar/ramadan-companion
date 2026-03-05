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

// Global cache and subscriptions for cross-component sync and preventing redundant AsyncStorage reads
let cachedCityId: string | null = null;
let isInitialized = false;
let initPromise: Promise<void> | null = null;
const listeners = new Set<() => void>();

const notifyListeners = () => listeners.forEach((listener) => listener());

export const useSelectedCity = (): UseSelectedCityResult => {
    const [currentCityId, setCurrentCityId] = useState<string | null>(cachedCityId);
    const [isLoading, setIsLoading] = useState(!isInitialized);

    // Load saved city on mount
    useEffect(() => {
        let mounted = true;

        const loadCity = async () => {
            if (!isInitialized) {
                if (!initPromise) {
                    initPromise = getSelectedCity().then((savedCity) => {
                        cachedCityId = savedCity;
                        isInitialized = true;
                    }).catch((error) => {
                        console.error('Error loading saved city:', error);
                        isInitialized = true;
                    });
                }
                await initPromise;
            }

            if (mounted) {
                setCurrentCityId(cachedCityId);
                setIsLoading(false);
            }
        };

        if (!isInitialized) {
            loadCity();
        }

        const listener = () => {
            if (mounted) {
                setCurrentCityId(cachedCityId);
            }
        };

        listeners.add(listener);
        return () => {
            mounted = false;
            listeners.delete(listener);
        };
    }, []);

    // Save city and update state
    const setCity = useCallback(async (cityId: string) => {
        try {
            await saveSelectedCity(cityId);
            cachedCityId = cityId;
            notifyListeners();
        } catch (error) {
            console.error('Error saving city:', error);
            throw error;
        }
    }, []);

    const cityData = currentCityId ? getCityData(currentCityId) : null;

    return {
        selectedCity: currentCityId,
        cityName: cityData?.name || null,
        isLoading,
        setCity,
    };
};
