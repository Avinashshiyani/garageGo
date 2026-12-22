import { useEffect, useRef, useState } from 'react';
import { Keyboard } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { KeyboardAwareScrollViewRef } from 'react-native-keyboard-controller';
import { useController, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import type { RootStackParamList } from '../../../navigation/types';
import { getPasswordRequirements, password } from '../password';
import { useAuthFormBack } from './useAuthFormBack';

const schema = z
  .object({
    new_password: password,
    confirmation: z.string().min(1, 'Re-enter your new password.'),
  })
  .refine(values => values.new_password === values.confirmation, {
    path: ['confirmation'],
    message: 'Passwords do not match.',
  });

type Values = z.input<typeof schema>;

export function useResetPasswordForm() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const scrollRef = useRef<KeyboardAwareScrollViewRef>(null);
  const submitting = useRef(false);
  const [completed, setCompleted] = useState(false);
  const {
    control,
    getValues,
    handleSubmit,
    setFocus,
    trigger,
    formState: { errors, isDirty, isSubmitted, isSubmitting, touchedFields },
  } = useForm<Values>({
    defaultValues: { new_password: '', confirmation: '' },
    resolver: zodResolver(schema),
    mode: 'onTouched',
    shouldFocusError: false,
  });
  const { field: nextPassword } = useController({ control, name: 'new_password' });
  const { field: confirmation } = useController({ control, name: 'confirmation' });

  const { keyboardVisible } = useAuthFormBack(
    isDirty && !completed,
    'Discard new password?',
  );

  useEffect(() => {
    // Wait for the keyboard and discard guards to release before removing the forms.
    if (completed && !keyboardVisible && navigation.isFocused()) {
      navigation.reset({
        index: 1,
        routes: [{ name: 'Login' }, { name: 'PasswordUpdated' }],
      });
    }
  }, [completed, keyboardVisible, navigation]);

  function focus(name: keyof Values) {
    setFocus(name);
    requestAnimationFrame(() => scrollRef.current?.assureFocusedInputVisible());
  }

  function finishPreview() {
    if (navigation.isFocused()) {
      Keyboard.dismiss();
      setCompleted(true);
    }
  }

  const validate = handleSubmit(
    finishPreview,
    invalid => focus(invalid.new_password ? 'new_password' : 'confirmation'),
  );

  async function submit() {
    if (submitting.current || completed) {
      return;
    }
    submitting.current = true;
    try {
      // Static walkthroughs can proceed without entering a password.
      const values = getValues();
      if (!values.new_password && !values.confirmation) {
        finishPreview();
      } else {
        await validate();
      }
    } finally {
      submitting.current = false;
    }
  }

  return {
    scrollRef,
    submit,
    isSubmitting: isSubmitting || completed,
    requirements: getPasswordRequirements(nextPassword.value),
    newPassword: {
      ref: nextPassword.ref,
      value: nextPassword.value,
      onBlur: nextPassword.onBlur,
      onChangeText: (value: string) => {
        nextPassword.onChange(value);
        if (touchedFields.confirmation || isSubmitted) {
          void trigger('confirmation');
        }
      },
      error: errors.new_password?.message,
      onSubmitEditing: () => focus('confirmation'),
    },
    confirmation: {
      ref: confirmation.ref,
      value: confirmation.value,
      onBlur: confirmation.onBlur,
      onChangeText: confirmation.onChange,
      error: errors.confirmation?.message,
      onSubmitEditing: submit,
    },
  };
}
