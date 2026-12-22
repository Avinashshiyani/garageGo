import { useEffect, useRef, useState } from 'react';
import { Keyboard } from 'react-native';
import { usePreventRemove } from '@react-navigation/native';
import {
  useKeyboardState,
  type KeyboardAwareScrollViewRef,
} from 'react-native-keyboard-controller';
import { useController, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { identifierSchema } from '../identifier';

const loginSchema = identifierSchema.extend({
  password: z
    .string()
    .min(1, 'Enter your password.')
    .max(8192, 'Your password is too long.'),
});

type LoginValues = z.infer<typeof loginSchema>;

export function useLoginForm(onPreview: () => void) {
  const [ready, setReady] = useState(false);
  const scrollRef = useRef<KeyboardAwareScrollViewRef>(null);
  const submitting = useRef(false);
  const keyboardVisible = useKeyboardState(state => state.isVisible);
  usePreventRemove(keyboardVisible, () => Keyboard.dismiss());

  const {
    control,
    handleSubmit,
    setFocus,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    defaultValues: { identifier: '', password: '' },
    resolver: zodResolver(loginSchema),
    shouldFocusError: false,
  });
  const { field: identifier } = useController({ control, name: 'identifier' });
  const { field: password } = useController({ control, name: 'password' });

  function focus(field: keyof LoginValues) {
    setFocus(field);
    // Recheck after inline errors have reflowed, even for an already-focused field.
    requestAnimationFrame(() => scrollRef.current?.assureFocusedInputVisible());
  }

  useEffect(() => {
    if (ready && !keyboardVisible) {
      onPreview();
    }
  }, [ready, keyboardVisible, onPreview]);

  function preview() {
    Keyboard.dismiss();
    setReady(true);
  }

  const validate = handleSubmit(
    preview,
    invalid => focus(invalid.identifier ? 'identifier' : 'password'),
  );

  async function submit() {
    if (submitting.current) {
      return;
    }
    submitting.current = true;
    try {
      const values = getValues();
      if (!values.identifier && !values.password) {
        preview();
      } else {
        await validate();
      }
    } finally {
      submitting.current = false;
    }
  }

  function bind(field: typeof identifier | typeof password) {
    return {
      ref: field.ref,
      value: field.value,
      onBlur: field.onBlur,
      onChangeText: field.onChange,
      error: errors[field.name]?.message,
    };
  }

  return {
    scrollRef,
    identifier: bind(identifier),
    password: bind(password),
    focusPassword: () => focus('password'),
    submit,
    isSubmitting: isSubmitting || ready,
  };
}
