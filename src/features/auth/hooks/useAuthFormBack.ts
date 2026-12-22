import { useRef } from 'react';
import { Alert, Keyboard } from 'react-native';
import { useIsFocused, useNavigation, usePreventRemove } from '@react-navigation/native';
import { useKeyboardState } from 'react-native-keyboard-controller';

export function useAuthFormBack(isDirty: boolean, discardTitle: string) {
  const navigation = useNavigation();
  const focused = useIsFocused();
  const keyboardVisible = useKeyboardState(state => state.isVisible);
  const confirming = useRef(false);

  usePreventRemove(focused && (isDirty || keyboardVisible), ({ data }) => {
    if (keyboardVisible) {
      Keyboard.dismiss();
      // An explicit Login tap should still work on its first press.
      if (data.action.type !== 'POP_TO') {
        return;
      }
    }
    if (!isDirty) {
      navigation.dispatch(data.action);
      return;
    }
    if (confirming.current) {
      return;
    }
    confirming.current = true;
    const cancel = () => {
      confirming.current = false;
    };
    Alert.alert(
      discardTitle,
      'Leaving this page will clear the information you entered.',
      [
        { text: 'Keep editing', style: 'cancel', onPress: cancel },
        {
          text: 'Discard',
          style: 'destructive',
          onPress: () => {
            confirming.current = false;
            navigation.dispatch(data.action);
          },
        },
      ],
      { cancelable: true, onDismiss: cancel },
    );
  });

  return { keyboardVisible };
}
