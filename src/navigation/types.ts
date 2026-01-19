/**
 * Navigation types for the app
 */

export type RootTabParamList = {
    Gun: undefined;
    Streak: undefined;
    Grup: undefined;
    Istatistik: undefined;
    Ayarlar: undefined;
};

export type TabName = keyof RootTabParamList;

export const TAB_CONFIG = {
    Gun: {
        name: 'Gun' as const,
        title: 'Gün',
        icon: 'calendar',
    },
    Streak: {
        name: 'Streak' as const,
        title: 'Streak',
        icon: 'fire',
    },
    Grup: {
        name: 'Grup' as const,
        title: 'Grup',
        icon: 'users',
    },
    Istatistik: {
        name: 'Istatistik' as const,
        title: 'İstatistik',
        icon: 'bar-chart',
    },
    Ayarlar: {
        name: 'Ayarlar' as const,
        title: 'Ayarlar',
        icon: 'cog',
    },
} as const;
