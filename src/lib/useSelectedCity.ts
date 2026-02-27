/**
 * Hook for managing selected city state
 * Uses a global singleton state to synchronize across components
 * and reduce AsyncStorage reads.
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

// Global state
let globalSelectedCity: string | null = null;
let globalCityName: string | null = null;
let globalIsLoading = true;
const listeners = new Set<() => void>();

// Initialize state from storage
const init = async () => {
    try {
        const savedCity = await getSelectedCity();
        if (savedCity) {
            const cityData = getCityData(savedCity);
            globalSelectedCity = savedCity;
            globalCityName = cityData?.name || null;
        }
    } catch (error) {
        console.error('Error loading saved city:', error);
    } finally {
        globalIsLoading = false;
        notifyListeners();
    }
};

// Start initialization immediately
init();

const notifyListeners = () => {
    listeners.forEach((listener) => listener());
};

export const useSelectedCity = (): UseSelectedCityResult => {
    const [state, setState] = useState({
        selectedCity: globalSelectedCity,
        cityName: globalCityName,
        isLoading: globalIsLoading,
    });

    useEffect(() => {
        const listener = () => {
            setState((prevState) => {
                if (
                    prevState.selectedCity === globalSelectedCity &&
                    prevState.cityName === globalCityName &&
                    prevState.isLoading === globalIsLoading
                ) {
                    return prevState;
                }
                return {
                    selectedCity: globalSelectedCity,
                    cityName: globalCityName,
                    isLoading: globalIsLoading,
                };
            });
        };

        listeners.add(listener);
        // Ensure we have the latest state in case it changed before subscription
        listener();

        return () => {
            listeners.delete(listener);
        };
    }, []);

    const setCity = useCallback(async (cityId: string) => {
        try {
            // Optimistic update
            const cityData = getCityData(cityId);
            globalSelectedCity = cityId;
            globalCityName = cityData?.name || null;
            notifyListeners();

            await saveSelectedCity(cityId);
        } catch (error) {
            console.error('Error saving city:', error);
            throw error;
        }
    }, []);

    return {
        ...state,
        setCity,
    };
};
