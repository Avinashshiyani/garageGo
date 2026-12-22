import React from 'react';
import { Keyboard, Platform, Pressable, Text, TextInput, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { otpPhone } from '../../../assets/vectors/otpPhone';
import AppHeader from '../../../components/layout/AppHeader';
import FormScreen from '../../../components/layout/FormScreen';
import AppButton from '../../../components/ui/AppButton';
import { useOtpVerification } from '../../../features/auth/hooks/useOtpVerification';
import type { RootStackParamList } from '../../../navigation/types';
import { styles } from './style';

type Props = NativeStackScreenProps<RootStackParamList, 'OTPVerification'>;

export default function OTPVerification({ navigation, route }: Props) {
  const otp = useOtpVerification();
  const waiting = otp.seconds > 0;
  const target =
    route.params?.channel === 'email' ? 'your email address' : 'your phone number';

  function openResetPassword() {
    if (navigation.isFocused()) {
      // Static navigation only. No code or proof is passed to the next screen.
      Keyboard.dismiss();
      navigation.navigate('ResetPassword');
    }
  }

  function goBack() {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.replace('ForgotPassword');
    }
  }

  return (
    <FormScreen
      action={
        <View>
          <AppButton label="Verify" onPress={openResetPassword} />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Resend code"
            accessibilityState={{ disabled: waiting }}
            disabled={waiting}
            onPress={otp.restartCountdown}
            style={({ pressed }) => [styles.resend, pressed && styles.pressed]}>
            <Text style={styles.caption}>
              {"Didn't get the code? "}
              <Text style={[styles.link, !waiting && styles.enabled]}>Resend</Text>
            </Text>
          </Pressable>
        </View>
      }>
      <AppHeader onBack={goBack} />
      <View style={styles.illustration}>{otpPhone}</View>
      <Text accessibilityRole="header" style={styles.heading}>
        Verify OTP
      </Text>
      <Text style={styles.subtitle}>
        Enter the 4-digit code sent to <Text style={styles.target}>{target}</Text>
      </Text>
      <View style={styles.code}>
        <View
          pointerEvents="none"
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
          style={styles.boxes}>
          {[0, 1, 2, 3].map(index => (
            <View
              key={index}
              style={[
                styles.box,
                otp.focused && Math.min(otp.code.length, 3) === index && styles.active,
              ]}>
              <Text style={styles.digit}>{otp.code[index]}</Text>
            </View>
          ))}
        </View>
        <TextInput
          ref={otp.inputRef}
          accessibilityLabel="4-digit verification code"
          value={otp.code}
          onChangeText={otp.onChangeText}
          onFocus={otp.onFocus}
          onBlur={otp.onBlur}
          autoComplete={Platform.OS === 'android' ? 'sms-otp' : 'one-time-code'}
          autoCorrect={false}
          keyboardType="number-pad"
          returnKeyType="done"
          submitBehavior="blurAndSubmit"
          caretHidden
          selection={{ start: otp.code.length, end: otp.code.length }}
          underlineColorAndroid="transparent"
          style={styles.input}
        />
      </View>
      <Text style={[styles.caption, styles.countdown]}>
        {waiting
          ? 'Resend code in 00:' + String(otp.seconds).padStart(2, '0')
          : 'You can resend the code now'}
      </Text>
    </FormScreen>
  );
}
