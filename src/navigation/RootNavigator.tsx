import React, { useState, useEffect, useCallback } from 'react';
import { View, ActivityIndicator, StyleSheet, useColorScheme } from 'react-native';
import Colors from '../theme/colors';
import { getOnboardingComplete, setOnboardingComplete } from '../lib/onboardingStorage';
import { getSelectedCity } from '../lib/storage';
import { BottomTabNavigator } from './index';
import {
    WelcomeScreen,
    CitySelectionScreen,
    NotificationPermissionScreen,
} from '../screens/onboarding';

type OnboardingStep = 'loading' | 'welcome' | 'city' | 'notifications' | 'complete';

/**
 * RootNavigator - Handles onboarding flow and main app navigation
 * 
 * QA Lock: If selected city is missing, always route to CitySelection
 * even if onboardingComplete is true.
 */
export default function RootNavigator() {
    const colorScheme = useColorScheme() ?? 'light';
    const colors = Colors[colorScheme];
    const [currentStep, setCurrentStep] = useState<OnboardingStep>('loading');

    // Check onboarding status on mount
    useEffect(() => {
        const checkStatus = async () => {
            try {
                const isComplete = await getOnboardingComplete();
                const selectedCity = await getSelectedCity();

                // QA Lock: Route to city selection if city is missing
                // even if onboarding was marked complete
                if (!selectedCity) {
                    if (isComplete) {
                        // Skip welcome, go straight to city selection
                        setCurrentStep('city');
                    } else {
                        setCurrentStep('welcome');
                    }
                    return;
                }

                if (isComplete) {
                    setCurrentStep('complete');
                } else {
                    setCurrentStep('welcome');
                }
            } catch (error) {
                console.error('Error checking onboarding status:', error);
                setCurrentStep('welcome');
            }
        };

        checkStatus();
    }, []);

    const handleWelcomeNext = () => {
        setCurrentStep('city');
    };

    const handleCityComplete = () => {
        setCurrentStep('notifications');
    };

    const handleNotificationsComplete = async () => {
        try {
            await setOnboardingComplete();
            setCurrentStep('complete');
        } catch (error) {
            console.error('Error completing onboarding:', error);
            setCurrentStep('complete');
        }
    };

    // Loading state
    if (currentStep === 'loading') {
        return (
            <View style={[styles.loading, { backgroundColor: colors.background }]}>
                <ActivityIndicator size="large" color={colors.primary} />
            </View>
        );
    }

    // Welcome screen
    if (currentStep === 'welcome') {
        return <WelcomeScreen onNext={handleWelcomeNext} />;
    }

    // City selection (mandatory)
    if (currentStep === 'city') {
        return <CitySelectionScreen onComplete={handleCityComplete} />;
    }

    // Notification permission (optional)
    if (currentStep === 'notifications') {
        return <NotificationPermissionScreen onComplete={handleNotificationsComplete} />;
    }

    // Main app
    return <BottomTabNavigator />;
}

const styles = StyleSheet.create({
    loading: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
});
