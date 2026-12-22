import React from 'react';
import { Animated, Pressable, StatusBar, StyleSheet } from 'react-native';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import {
  initialWindowMetrics,
  SafeAreaProvider,
} from 'react-native-safe-area-context';
import { useLaunch } from './src/app/useLaunch';
import RootNavigator from './src/navigation/RootNavigator';
import Splash from './src/screens/launch/Splash';

export default function App() {
  const { phase, opacity, advance, returning } = useLaunch();

  return (
    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
      <KeyboardProvider>
        <StatusBar
          barStyle={phase === 'splash' ? 'light-content' : 'dark-content'}
        />
        {phase !== 'splash' && returning !== undefined && (
          <RootNavigator showOnboarding={!returning} />
        )}
        {phase !== 'ready' && (
          <Animated.View style={[StyleSheet.absoluteFill, { opacity }]}>
            <Pressable
              style={styles.launch}
              accessibilityRole="button"
              accessibilityLabel="GarageGo. Your car, our care. Continue"
              disabled={phase !== 'splash'}
              onPress={advance}>
              <Splash />
            </Pressable>
          </Animated.View>
        )}
      </KeyboardProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  launch: { flex: 1 },
});
