/**
 * Group Storage
 * Local-only group management for MVP
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import { getTodayDateString } from './checkInStorage';

const STORAGE_KEY = '@ramadan_companion/groups';
const PROFILE_KEY = '@ramadan_companion/member_profile';

// Types
export interface DemoMember {
    id: string;
    name: string;
    todayCompleted: boolean;
    streak: number;
    isDemo: true;
}

export interface Group {
    id: string;
    name: string;
    inviteCode: string;
    createdAt: string;
    demoMembers: DemoMember[];
}

/**
 * Generate a 6-character alphanumeric invite code
 */
export const generateInviteCode = (): string => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // Exclude confusing chars
    let code = '';
    for (let i = 0; i < 6; i++) {
        code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
};

/**
 * Generate UUID-like ID
 */
const generateId = (): string => {
    return 'xxxx-xxxx-xxxx'.replace(/x/g, () =>
        Math.floor(Math.random() * 16).toString(16)
    );
};

/**
 * Generate demo members with random completion status
 * These are clearly marked as demo data
 */
export const generateDemoMembers = (): DemoMember[] => {
    const demoNames = [
        'Ahmet (Demo)', 'Fatma (Demo)', 'Mehmet (Demo)',
        'Ayşe (Demo)', 'Ali (Demo)'
    ];

    // Randomly select 2-4 demo members
    const count = 2 + Math.floor(Math.random() * 3);
    const shuffled = demoNames.sort(() => Math.random() - 0.5);

    return shuffled.slice(0, count).map((name, i) => ({
        id: `demo-${i}`,
        name,
        todayCompleted: Math.random() > 0.3, // 70% chance completed
        streak: Math.floor(Math.random() * 15) + 1,
        isDemo: true as const,
    }));
};

/**
 * Get all groups
 */
export const getGroups = async (): Promise<Group[]> => {
    try {
        const data = await AsyncStorage.getItem(STORAGE_KEY);
        if (data) {
            return JSON.parse(data);
        }
        return [];
    } catch (error) {
        console.error('Error getting groups:', error);
        return [];
    }
};

/**
 * Create a new group
 */
export const createGroup = async (name: string): Promise<Group> => {
    try {
        const groups = await getGroups();

        const newGroup: Group = {
            id: generateId(),
            name: name.trim().substring(0, 30),
            inviteCode: generateInviteCode(),
            createdAt: new Date().toISOString(),
            demoMembers: generateDemoMembers(),
        };

        groups.push(newGroup);
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(groups));

        return newGroup;
    } catch (error) {
        console.error('Error creating group:', error);
        throw error;
    }
};

/**
 * Delete a group
 */
export const deleteGroup = async (groupId: string): Promise<void> => {
    try {
        const groups = await getGroups();
        const filtered = groups.filter(g => g.id !== groupId);
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    } catch (error) {
        console.error('Error deleting group:', error);
        throw error;
    }
};

/**
 * Calculate group completion including real user + demo members
 */
export const getGroupCompletion = (
    group: Group,
    userCompleted: boolean
): { completed: number; total: number; percentage: number } => {
    const demoCompleted = group.demoMembers.filter(m => m.todayCompleted).length;
    const completed = demoCompleted + (userCompleted ? 1 : 0);
    const total = group.demoMembers.length + 1; // +1 for real user
    const percentage = Math.round((completed / total) * 100);

    return { completed, total, percentage };
};
