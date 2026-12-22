import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ForgotPassword from '../screens/auth/ForgotPassword';
import Login from '../screens/auth/Login';
import OTPVerification from '../screens/auth/OTPVerification';
import PasswordUpdated from '../screens/auth/PasswordUpdated';
import Register from '../screens/auth/Register';
import ResetPassword from '../screens/auth/ResetPassword';
import Onboarding1 from '../screens/onboarding/Onboarding1';
import Onboarding2 from '../screens/onboarding/Onboarding2';
import Onboarding3 from '../screens/onboarding/Onboarding3';
import AddVehicle from '../screens/setup/AddVehicle';
import LocationPermission from '../screens/setup/LocationPermission';
import { colors } from '../theme/colors';
import GarageDetail from '../screens/discovery/GarageDetail';
import { Favorites, useFavoriteState } from '../features/discovery/favorites';
import MainTabs from './MainTabs';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

type Props = { showOnboarding: boolean };

export default function RootNavigator({ showOnboarding }: Props) {
  const favorites = useFavoriteState();
  return (
    <NavigationContainer>
      <Favorites.Provider value={favorites}>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.background },
        }}>
        {showOnboarding && (
          <Stack.Group
            screenOptions={{ animation: 'slide_from_right', animationDuration: 240 }}>
            <Stack.Screen name="Onboarding1" component={Onboarding1} />
            <Stack.Screen name="Onboarding2" component={Onboarding2} />
            <Stack.Screen name="Onboarding3" component={Onboarding3} />
          </Stack.Group>
        )}
        <Stack.Screen
          name="Login"
          component={Login}
          options={{ animation: 'fade', animationDuration: 200 }}
        />
        <Stack.Screen
          name="Register"
          component={Register}
          options={{ animation: 'fade', animationDuration: 200 }}
        />
        <Stack.Screen
          name="ForgotPassword"
          component={ForgotPassword}
          options={{ animation: 'fade', animationDuration: 200 }}
        />
        <Stack.Screen
          name="OTPVerification"
          component={OTPVerification}
          options={{ animation: 'fade', animationDuration: 200 }}
        />
        <Stack.Screen
          name="ResetPassword"
          component={ResetPassword}
          options={{ animation: 'fade', animationDuration: 200 }}
        />
        <Stack.Screen
          name="PasswordUpdated"
          component={PasswordUpdated}
          options={{ animation: 'fade', animationDuration: 200 }}
        />
        <Stack.Screen
          name="AddVehicle"
          component={AddVehicle}
          options={{ animation: 'fade', animationDuration: 200 }}
        />
        <Stack.Screen
          name="LocationPermission"
          component={LocationPermission}
          options={{ animation: 'fade', animationDuration: 200 }}
        />
        <Stack.Screen
          name="MainTabs"
          component={MainTabs}
          options={{ animation: 'fade', animationDuration: 200 }}
        />
        <Stack.Screen name="GarageDetail" component={GarageDetail} />
      </Stack.Navigator>
      </Favorites.Provider>
    </NavigationContainer>
  );
}
