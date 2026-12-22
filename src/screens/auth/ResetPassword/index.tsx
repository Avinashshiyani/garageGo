import React from 'react';
import { Text, View } from 'react-native';
import { Check, Circle, LockKeyhole } from 'lucide-react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { resetLock } from '../../../assets/vectors/resetLock';
import AppHeader from '../../../components/layout/AppHeader';
import FormScreen from '../../../components/layout/FormScreen';
import AppButton from '../../../components/ui/AppButton';
import AppTextField from '../../../components/ui/AppTextField';
import { useResetPasswordForm } from '../../../features/auth/hooks/useResetPasswordForm';
import type { RootStackParamList } from '../../../navigation/types';
import { colors } from '../../../theme/colors';
import { styles } from './style';

type Props = NativeStackScreenProps<RootStackParamList, 'ResetPassword'>;

export default function ResetPassword({ navigation }: Props) {
  const form = useResetPasswordForm();

  function goBack() {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.replace('ForgotPassword');
    }
  }

  return (
    <FormScreen
      ref={form.scrollRef}
      action={
        <AppButton
          label="Reset Password"
          onPress={form.submit}
          loading={form.isSubmitting}
        />
      }>
      <AppHeader onBack={goBack} />
      <View style={styles.illustration}>{resetLock}</View>
      <Text accessibilityRole="header" style={styles.heading}>
        Create new password
      </Text>
      <Text style={styles.subtitle}>
        Your new password must be different from your previous one.
      </Text>
      <View style={styles.fields}>
        <AppTextField
          {...form.newPassword}
          label="New password"
          placeholder="Enter new password"
          icon={LockKeyhole}
          password
          autoComplete="new-password"
          returnKeyType="next"
          submitBehavior="submit"
        />
        <AppTextField
          {...form.confirmation}
          label="Confirm password"
          placeholder="Re-enter new password"
          icon={LockKeyhole}
          password
          autoComplete="new-password"
          returnKeyType="done"
          submitBehavior="submit"
        />
        <View style={styles.requirements}>
          {form.requirements.map(({ label, met }) => (
            <View
              key={label}
              accessible
              accessibilityLabel={[label, met ? 'met' : 'not met'].join(', ')}
              style={styles.row}>
              <View style={[styles.badge, met && styles.checked]}>
                {met ? (
                  <Check accessible={false} size={14} color={colors.surface} />
                ) : (
                  <Circle accessible={false} size={8} color={colors.surface} fill={colors.surface} />
                )}
              </View>
              <Text style={[styles.requirement, met && styles.met]}>{label}</Text>
            </View>
          ))}
        </View>
      </View>
    </FormScreen>
  );
}
