import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AccessibilityInfo,
  Animated,
  Easing,
  useAnimatedValue,
} from 'react-native';

type Phase = 'splash' | 'revealing' | 'intro';

export function useLaunch() {
  const [phase, setPhase] = useState<Phase>('splash');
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

  const advance = useCallback(() => {
    setPhase(current => (current === 'splash' ? 'revealing' : current));
  }, []);

  useEffect(() => {
    if (phase === 'splash') {
      const timer = setTimeout(advance, 1650);
      return () => clearTimeout(timer);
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
          setPhase('intro');
        }
      });
      return () => fade.stop();
    }
  }, [advance, phase, opacity]);

  return { phase, opacity, advance };
}
