import { useRef } from 'react';
import { Keyboard } from 'react-native';
import { useNavigation, usePreventRemove } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  useKeyboardState,
  type KeyboardAwareScrollViewRef,
} from 'react-native-keyboard-controller';
import { useController, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { z } from 'zod';
import type { RootStackParamList } from '../../../navigation/types';
import { identifierSchema } from '../identifier';

type RecoveryValues = z.infer<typeof identifierSchema>;

export function useForgotPasswordForm() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const scrollRef = useRef<KeyboardAwareScrollViewRef>(null);
  const submitting = useRef(false);
  const keyboardVisible = useKeyboardState(state => state.isVisible);

  usePreventRemove(keyboardVisible, ({ data }) => {
    Keyboard.dismiss();
    // The footer explicitly requests Login. Ordinary Back only closes the keyboard.
    if (data.action.type === 'POP_TO') {
      navigation.dispatch(data.action);
    }
  });

  const {
    control,
    handleSubmit,
    setFocus,
    formState: { errors, isSubmitting },
  } = useForm<RecoveryValues>({
    defaultValues: { identifier: '' },
    resolver: zodResolver(identifierSchema),
    shouldFocusError: false,
  });
  const { field } = useController({ control, name: 'identifier' });

  function openVerification(identifier: string) {
    if (!navigation.isFocused()) {
      return;
    }
    Keyboard.dismiss();
    navigation.navigate('OTPVerification', {
      channel: identifier.includes('@') ? 'email' : 'phone',
    });
  }

  const validate = handleSubmit(
    ({ identifier }) => openVerification(identifier),
    () => {
      setFocus('identifier');
      requestAnimationFrame(() => scrollRef.current?.assureFocusedInputVisible());
    },
  );

  async function submit() {
    if (submitting.current) {
      return;
    }
    submitting.current = true;
    try {
      // Allow the static walkthrough without entering personal information.
      if (!field.value.trim()) {
        openVerification('');
      } else {
        await validate();
      }
    } finally {
      submitting.current = false;
    }
  }

  return {
    scrollRef,
    identifier: {
      ref: field.ref,
      value: field.value,
      onBlur: field.onBlur,
      onChangeText: field.onChange,
      error: errors.identifier?.message,
    },
    submit,
    isSubmitting,
  };
}
