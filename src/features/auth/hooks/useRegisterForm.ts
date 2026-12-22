import { useRef } from 'react';
import { Keyboard, type LayoutChangeEvent } from 'react-native';
import type { KeyboardAwareScrollViewRef } from 'react-native-keyboard-controller';
import { useController, useForm, type UseControllerReturn } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAuthFormBack } from './useAuthFormBack';
import {
  getPasswordStrength,
  registrationSchema,
  type RegistrationValues,
} from '../registration';

const textFields = ['full_name', 'phone', 'email', 'password', 'confirmation'] as const;
type FieldName = (typeof textFields)[number];

export function useRegisterForm(onContinue: () => void) {
  const scrollRef = useRef<KeyboardAwareScrollViewRef>(null);
  const consentTop = useRef(0);
  const submitting = useRef(false);

  const {
    control,
    handleSubmit,
    setFocus,
    getValues,
    trigger,
    formState: { errors, isSubmitting, isDirty, isSubmitted },
  } = useForm<RegistrationValues>({
    defaultValues: {
      full_name: '',
      phone: '',
      email: '',
      password: '',
      confirmation: '',
      accepted: false,
    },
    resolver: zodResolver(registrationSchema),
    shouldFocusError: false,
  });

  const name = useController({ control, name: 'full_name' });
  const phone = useController({ control, name: 'phone' });
  const email = useController({ control, name: 'email' });
  const password = useController({ control, name: 'password' });
  const confirmation = useController({ control, name: 'confirmation' });
  const consent = useController({ control, name: 'accepted' });

  useAuthFormBack(isDirty, 'Discard account details?');

  function focus(field: FieldName) {
    setFocus(field);
    requestAnimationFrame(() => scrollRef.current?.assureFocusedInputVisible());
  }

  function showConsent() {
    scrollRef.current?.scrollTo({
      y: Math.max(0, consentTop.current - 16),
      animated: true,
    });
  }

  function continuePreview() {
    Keyboard.dismiss();
    onContinue();
  }

  const validate = handleSubmit(
    continuePreview,
    invalid => {
      const first = textFields.find(field => invalid[field]);
      if (first) {
        focus(first);
      } else if (invalid.accepted) {
        requestAnimationFrame(showConsent);
      }
    },
  );

  async function submit() {
    if (submitting.current) {
      return;
    }
    submitting.current = true;
    try {
      // An empty draft can preview setup without sharing any account details.
      const values = getValues();
      if (textFields.every(field => !values[field])) {
        continuePreview();
      } else {
        await validate();
      }
    } finally {
      submitting.current = false;
    }
  }

  function bind({ field }: UseControllerReturn<RegistrationValues, FieldName>) {
    return {
      ref: field.ref,
      value: field.value,
      onBlur: field.onBlur,
      onChangeText: (value: string) => {
        field.onChange(value);
        if (field.name === 'password' && isSubmitted) {
          void trigger('confirmation');
        }
      },
      error: errors[field.name]?.message,
    };
  }

  return {
    scrollRef,
    name: bind(name),
    phone: bind(phone),
    email: bind(email),
    password: bind(password),
    confirmation: bind(confirmation),
    strength: getPasswordStrength(password.field.value),
    accepted: consent.field.value,
    consentError: errors.accepted?.message,
    onConsentLayout: (event: LayoutChangeEvent) => {
      consentTop.current = event.nativeEvent.layout.y;
    },
    toggleConsent: () => consent.field.onChange(!consent.field.value),
    focus,
    submit,
    isSubmitting,
  };
}
