import { useCallback } from 'react';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../../navigation/types';

import { completeOnboarding } from '../../../storage/onboarding';

type Navigation = NativeStackNavigationProp<RootStackParamList>;

export function useOnboardingNavigation(current: 1 | 2 | 3) {
  const navigation = useNavigation<Navigation>();

  const onJump = useCallback(
    (page: number) => {
      if (!navigation.isFocused() || page === current || page < 1 || page > 3) {
        return;
      }

      if (page < current) {
        navigation.pop(current - page);
      } else if (current === 1 && page === 3) {
        // A direct jump still needs page 2 underneath page 3 for native Back.
        const { routes, index } = navigation.getState();
        navigation.reset({
          index: index + 2,
          routes: [
            ...routes.slice(0, index + 1),
            { name: 'Onboarding2' },
            { name: 'Onboarding3' },
          ],
        });
      } else if (page === 2) {
        navigation.navigate('Onboarding2');
      } else {
        navigation.navigate('Onboarding3');
      }
    },
    [current, navigation],
  );

  const goNext = useCallback(() => onJump(current + 1), [current, onJump]);

  const openLogin = useCallback(() => {
    if (navigation.isFocused()) {
      navigation.navigate('Login');
      void completeOnboarding();
    }
  }, [navigation]);

  const openRegister = useCallback(() => {
    if (navigation.isFocused()) {
      navigation.navigate('Register');
      void completeOnboarding();
    }
  }, [navigation]);

  return { onJump, goNext, openLogin, openRegister };
}
