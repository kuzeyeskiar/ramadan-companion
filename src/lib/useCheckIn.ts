/**
 * Hook for managing today's check-in state
 */

import { useState, useEffect, useCallback } from 'react';
import {
    getCheckIn,
    saveCheckIn,
    getTodayDateString,
    subscribeToCheckIns
} from './checkInStorage';

interface UseCheckInResult {
    isCheckedIn: boolean;
    isLoading: boolean;
    toggleCheckIn: () => Promise<void>;
    checkIn: () => Promise<void>;
    uncheckIn: () => Promise<void>;
}

export const useCheckIn = (): UseCheckInResult => {
    const [isCheckedIn, setIsCheckedIn] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    const loadCheckIn = useCallback(async () => {
        try {
            const today = getTodayDateString();
            const checked = await getCheckIn(today);
            setIsCheckedIn(checked);
        } catch (error) {
            console.error('Error loading check-in:', error);
        } finally {
            setIsLoading(false);
        }
    }, []);

    // Load today's check-in status on mount and subscribe to changes
    useEffect(() => {
        loadCheckIn();
        return subscribeToCheckIns(loadCheckIn);
    }, [loadCheckIn]);

    const checkIn = useCallback(async () => {
        try {
            const today = getTodayDateString();
            await saveCheckIn(today, true);
            setIsCheckedIn(true);
        } catch (error) {
            console.error('Error checking in:', error);
            throw error;
        }
    }, []);

    const uncheckIn = useCallback(async () => {
        try {
            const today = getTodayDateString();
            await saveCheckIn(today, false);
            setIsCheckedIn(false);
        } catch (error) {
            console.error('Error unchecking in:', error);
            throw error;
        }
    }, []);

    const toggleCheckIn = useCallback(async () => {
        if (isCheckedIn) {
            await uncheckIn();
        } else {
            await checkIn();
        }
    }, [isCheckedIn, checkIn, uncheckIn]);

    return {
        isCheckedIn,
        isLoading,
        toggleCheckIn,
        checkIn,
        uncheckIn,
    };
};
