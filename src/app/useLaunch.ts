import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AccessibilityInfo,
  Animated,
  Easing,
  useAnimatedValue,
} from 'react-native';

import { hasCompletedOnboarding } from '../storage/onboarding';

type Phase = 'splash' | 'revealing' | 'ready';

export function useLaunch() {
  const [phase, setPhase] = useState<Phase>('splash');
  const [requested, setRequested] = useState(false);
  const [returning, setReturning] = useState<boolean>();
  const opacity = useAnimatedValue(1);
  const reduceMotion = useRef(true);

  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled()
      .then(enabled => {
        reduceMotion.current = enabled;
      })
      .catch(() => {
        // Keep motion off if the native accessibility setting is unavailable.
        reduceMotion.current = true;
      });
  }, []);

  useEffect(() => {
    let active = true;
    hasCompletedOnboarding().then(completed => {
      if (active) {
        setReturning(completed);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const advance = useCallback(() => setRequested(true), []);

  useEffect(() => {
    const timer = setTimeout(advance, 1650);
    return () => clearTimeout(timer);
  }, [advance]);

  useEffect(() => {
    if (phase === 'splash' && requested && returning !== undefined) {
      setPhase('revealing');
    }
    if (phase === 'revealing') {
      const fade = Animated.timing(opacity, {
        toValue: 0,
        duration: reduceMotion.current ? 0 : 200,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      });
      fade.start(({ finished }) => {
        if (finished) {
          setPhase('ready');
        }
      });
      return () => fade.stop();
    }
  }, [phase, opacity, requested, returning]);

  return { phase, opacity, advance, returning };
}
