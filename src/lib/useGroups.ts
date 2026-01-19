/**
 * Hook for managing groups
 */

import { useState, useEffect, useCallback } from 'react';
import {
    Group,
    getGroups,
    createGroup as createGroupStorage,
    deleteGroup as deleteGroupStorage,
    getGroupCompletion,
} from './groupStorage';
import { getCheckIn, getTodayDateString } from './checkInStorage';

interface UseGroupsResult {
    groups: Group[];
    isLoading: boolean;
    createGroup: (name: string) => Promise<Group>;
    deleteGroup: (groupId: string) => Promise<void>;
    refreshGroups: () => Promise<void>;
    getCompletion: (group: Group) => { completed: number; total: number; percentage: number };
}

export const useGroups = (): UseGroupsResult => {
    const [groups, setGroups] = useState<Group[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [userCompletedToday, setUserCompletedToday] = useState(false);

    const loadData = useCallback(async () => {
        try {
            setIsLoading(true);
            const [loadedGroups, todayChecked] = await Promise.all([
                getGroups(),
                getCheckIn(getTodayDateString()),
            ]);
            setGroups(loadedGroups);
            setUserCompletedToday(todayChecked);
        } catch (error) {
            console.error('Error loading groups:', error);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        loadData();
    }, [loadData]);

    const createGroup = useCallback(async (name: string): Promise<Group> => {
        const newGroup = await createGroupStorage(name);
        setGroups(prev => [...prev, newGroup]);
        return newGroup;
    }, []);

    const deleteGroup = useCallback(async (groupId: string): Promise<void> => {
        await deleteGroupStorage(groupId);
        setGroups(prev => prev.filter(g => g.id !== groupId));
    }, []);

    const getCompletion = useCallback((group: Group) => {
        return getGroupCompletion(group, userCompletedToday);
    }, [userCompletedToday]);

    return {
        groups,
        isLoading,
        createGroup,
        deleteGroup,
        refreshGroups: loadData,
        getCompletion,
    };
};
