/**
 * Hook for Pro subscription status
 */

import { useState, useEffect, useCallback } from 'react';
import {
    ProStatus,
    getProStatus,
    purchasePro,
    restorePurchase,
    isDevPurchaseEnabled,
} from './proStorage';

interface UseProResult {
    isPro: boolean;
    isLoading: boolean;
    isDevMode: boolean;
    purchase: () => Promise<boolean>;
    restore: () => Promise<boolean>;
    refresh: () => Promise<void>;
}

export const usePro = (): UseProResult => {
    const [isPro, setIsPro] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const isDevMode = isDevPurchaseEnabled();

    const loadStatus = useCallback(async () => {
        try {
            const status = await getProStatus();
            setIsPro(status.isPro);
        } catch (error) {
            console.error('Error loading Pro status:', error);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        loadStatus();
    }, [loadStatus]);

    const purchase = useCallback(async (): Promise<boolean> => {
        const success = await purchasePro();
        if (success) {
            setIsPro(true);
        }
        return success;
    }, []);

    const restore = useCallback(async (): Promise<boolean> => {
        const success = await restorePurchase();
        if (success) {
            setIsPro(true);
        }
        return success;
    }, []);

    return {
        isPro,
        isLoading,
        isDevMode,
        purchase,
        restore,
        refresh: loadStatus,
    };
};
