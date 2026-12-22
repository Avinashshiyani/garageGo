import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { ArrowLeft, Mail } from 'lucide-react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { recoveryLock } from '../../../assets/vectors/recoveryLock';
import AppHeader from '../../../components/layout/AppHeader';
import FormScreen from '../../../components/layout/FormScreen';
import AppButton from '../../../components/ui/AppButton';
import AppTextField from '../../../components/ui/AppTextField';
import { useForgotPasswordForm } from '../../../features/auth/hooks/useForgotPasswordForm';
import type { RootStackParamList } from '../../../navigation/types';
import { colors } from '../../../theme/colors';
import { styles } from './style';

type Props = NativeStackScreenProps<RootStackParamList, 'ForgotPassword'>;

export default function ForgotPassword({ navigation }: Props) {
  const form = useForgotPasswordForm();

  function backToLogin() {
    if (navigation.isFocused()) {
      navigation.popTo('Login');
    }
  }

  return (
    <FormScreen
      ref={form.scrollRef}
      action={
        <View style={styles.action}>
          <AppButton
            label="Send OTP"
            onPress={form.submit}
            loading={form.isSubmitting}
          />
        </View>
      }
      footer={
        <Pressable
          accessibilityRole="link"
          accessibilityLabel="Back to Login"
          onPress={backToLogin}
          style={({ pressed }) => [styles.login, pressed && styles.pressed]}>
          <ArrowLeft accessible={false} size={20} color={colors.primary} />
          <Text style={styles.loginLabel}>Back to Login</Text>
        </Pressable>
      }>
      <AppHeader onBack={navigation.canGoBack() ? navigation.goBack : backToLogin} />
      <View style={styles.illustration}>{recoveryLock}</View>
      <Text accessibilityRole="header" style={styles.heading}>
        Forgot password?
      </Text>
      <Text style={styles.subtitle}>
        {"No worries. Enter your registered email or phone number and we'll send you a 4-digit OTP."}
      </Text>
      <AppTextField
        {...form.identifier}
        label="Email or phone number"
        icon={Mail}
        placeholder="name@email.com or +91"
        placeholderTextColor={colors.navy}
        autoComplete="username"
        keyboardType="email-address"
        returnKeyType="done"
        submitBehavior="submit"
        onSubmitEditing={form.submit}
      />
    </FormScreen>
  );
}
