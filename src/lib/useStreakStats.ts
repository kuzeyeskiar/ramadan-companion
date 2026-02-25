/**
 * Hook for computing streak statistics from check-in history
 * 
 * QA Lock: Streak calculation logic:
 * - Current streak ends today if today is checked
 * - Otherwise ends yesterday if yesterday is checked
 * - Counts consecutive days backwards from the end point
 */

import { useState, useEffect, useCallback } from 'react';
import {
    getAllCheckIns,
    getTodayDateString,
    getYesterdayDateString,
    subscribeToCheckIns
} from './checkInStorage';

interface UseStreakStatsResult {
    currentStreak: number;
    totalDays: number;
    isLoading: boolean;
    refresh: () => Promise<void>;
}

/**
 * Calculate streak by counting consecutive days backwards from a start date
 */
const calculateStreak = (checkIns: Record<string, boolean>, startDate: string): number => {
    let streak = 0;
    const current = new Date(startDate);

    while (true) {
        const dateStr = current.toISOString().split('T')[0];
        if (checkIns[dateStr]) {
            streak++;
            current.setDate(current.getDate() - 1);
        } else {
            break;
        }
    }

    return streak;
};

export const useStreakStats = (): UseStreakStatsResult => {
    const [currentStreak, setCurrentStreak] = useState(0);
    const [totalDays, setTotalDays] = useState(0);
    const [isLoading, setIsLoading] = useState(true);

    const calculateStats = useCallback(async () => {
        try {
            // Note: with cache, this is now synchronous-like fast
            const checkIns = await getAllCheckIns();

            // Calculate total days
            const total = Object.values(checkIns).filter(Boolean).length;
            setTotalDays(total);

            // Calculate current streak (QA lock logic)
            const today = getTodayDateString();
            const yesterday = getYesterdayDateString();

            let streak = 0;

            if (checkIns[today]) {
                // Current streak ends today
                streak = calculateStreak(checkIns, today);
            } else if (checkIns[yesterday]) {
                // Current streak ends yesterday
                streak = calculateStreak(checkIns, yesterday);
            }
            // else streak remains 0

            setCurrentStreak(streak);
        } catch (error) {
            console.error('Error calculating streak stats:', error);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        calculateStats(); // Initial load

        // Subscribe to changes to auto-update
        const unsubscribe = subscribeToCheckIns(() => {
            calculateStats();
        });

        return () => {
            unsubscribe();
        };
    }, [calculateStats]);

    return {
        currentStreak,
        totalDays,
        isLoading,
        refresh: calculateStats,
    };
};
