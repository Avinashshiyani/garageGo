import { useEffect, useRef, useState } from 'react';
import { Keyboard, type TextInput } from 'react-native';
import { usePreventRemove } from '@react-navigation/native';
import { useKeyboardState } from 'react-native-keyboard-controller';

const resendDelay = 30;

export function useOtpVerification() {
  const inputRef = useRef<TextInput>(null);
  const [code, setCode] = useState('');
  const [focused, setFocused] = useState(false);
  const [seconds, setSeconds] = useState(resendDelay);
  const [resendAt, setResendAt] = useState(() => Date.now() + resendDelay * 1000);
  const keyboardVisible = useKeyboardState(state => state.isVisible);
  usePreventRemove(keyboardVisible, () => Keyboard.dismiss());

  useEffect(() => {
    // Use a deadline so the counter catches up after the app was backgrounded.
    const interval = setInterval(() => {
      const remaining = Math.max(0, Math.ceil((resendAt - Date.now()) / 1000));
      setSeconds(remaining);
      if (!remaining) {
        clearInterval(interval);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [resendAt]);

  function restartCountdown() {
    if (seconds > 0) {
      return;
    }
    // Static flow only. A live challenge will supply resend_at.
    setSeconds(resendDelay);
    setResendAt(Date.now() + resendDelay * 1000);
    setCode('');
    inputRef.current?.focus();
  }

  return {
    code,
    focused,
    inputRef,
    onChangeText: (value: string) => setCode(value.replace(/[^0-9]/g, '').slice(0, 4)),
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    seconds,
    restartCountdown,
  };
}
