import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useColorScheme } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';

import { RootTabParamList, TAB_CONFIG } from './types';
import Colors from '../theme/colors';
import { shadows } from '../theme';

// Import screens
import GunScreen from '../screens/GunScreen';
import StreakScreen from '../screens/StreakScreen';
import GrupScreen from '../screens/GrupScreen';
import IstatistikScreen from '../screens/IstatistikScreen';
import AyarlarScreen from '../screens/AyarlarScreen';

const Tab = createBottomTabNavigator<RootTabParamList>();

// Icon mapping
const getTabIcon = (routeName: keyof RootTabParamList): React.ComponentProps<typeof FontAwesome>['name'] => {
    switch (routeName) {
        case 'Gun':
            return 'calendar';
        case 'Streak':
            return 'fire';
        case 'Grup':
            return 'users';
        case 'Istatistik':
            return 'bar-chart';
        case 'Ayarlar':
            return 'cog';
        default:
            return 'circle';
    }
};

export default function BottomTabNavigator() {
    const colorScheme = useColorScheme() ?? 'light';
    const colors = Colors[colorScheme];

    return (
        <Tab.Navigator
            initialRouteName="Gun"
            screenOptions={({ route }) => ({
                tabBarIcon: ({ color, size }) => {
                    const iconName = getTabIcon(route.name);
                    return <FontAwesome name={iconName} size={size} color={color} />;
                },
                tabBarActiveTintColor: colors.tabBarActive,
                tabBarInactiveTintColor: colors.tabBarInactive,
                tabBarStyle: {
                    backgroundColor: colors.tabBar,
                    borderTopColor: colors.border,
                    borderTopWidth: 1,
                    paddingTop: 8,
                    paddingBottom: 8,
                    height: 64,
                    ...shadows.sm,
                },
                tabBarLabelStyle: {
                    fontSize: 12,
                    fontWeight: '500',
                    marginTop: 4,
                },
                headerStyle: {
                    backgroundColor: colors.surface,
                    borderBottomColor: colors.border,
                    borderBottomWidth: 1,
                },
                headerTitleStyle: {
                    color: colors.text,
                    fontWeight: '600',
                },
                headerTintColor: colors.text,
            })}
        >
            <Tab.Screen
                name="Gun"
                component={GunScreen}
                options={{ title: TAB_CONFIG.Gun.title }}
            />
            <Tab.Screen
                name="Streak"
                component={StreakScreen}
                options={{ title: TAB_CONFIG.Streak.title }}
            />
            <Tab.Screen
                name="Grup"
                component={GrupScreen}
                options={{ title: TAB_CONFIG.Grup.title }}
            />
            <Tab.Screen
                name="Istatistik"
                component={IstatistikScreen}
                options={{ title: TAB_CONFIG.Istatistik.title }}
            />
            <Tab.Screen
                name="Ayarlar"
                component={AyarlarScreen}
                options={{ title: TAB_CONFIG.Ayarlar.title }}
            />
        </Tab.Navigator>
    );
}
