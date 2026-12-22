import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { Check, LockKeyhole, Mail, Phone, UserRound } from 'lucide-react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import AppHeader from '../../../components/layout/AppHeader';
import FormScreen from '../../../components/layout/FormScreen';
import AppButton from '../../../components/ui/AppButton';
import AppTextField from '../../../components/ui/AppTextField';
import AuthProviders from '../../../features/auth/components/AuthProviders';
import PasswordStrength from '../../../features/auth/components/PasswordStrength';
import { useRegisterForm } from '../../../features/auth/hooks/useRegisterForm';
import type { RootStackParamList } from '../../../navigation/types';
import { colors } from '../../../theme/colors';
import { styles } from './style';

type Props = NativeStackScreenProps<RootStackParamList, 'Register'>;

export default function Register({ navigation }: Props) {
  const form = useRegisterForm(() => {
    if (navigation.isFocused()) {
      navigation.navigate('AddVehicle');
    }
  });

  function openLogin() {
    if (navigation.isFocused()) {
      navigation.popTo('Login');
    }
  }

  return (
    <FormScreen
      ref={form.scrollRef}
      action={
        <View style={styles.actions}>
          <AppButton
            label="Create Account"
            loading={form.isSubmitting}
            onPress={form.submit}
          />
          <AuthProviders separator="or sign up with" />
        </View>
      }
      footer={
        <Pressable
          accessibilityRole="link"
          accessibilityLabel="Already have an account? Login"
          onPress={openLogin}
          style={styles.login}>
          <Text style={styles.prompt}>
            Already have an account? <Text style={styles.loginLabel}>Login</Text>
          </Text>
        </Pressable>
      }>
      <AppHeader onBack={navigation.canGoBack() ? navigation.goBack : openLogin} />
      <Text accessibilityRole="header" style={styles.heading}>
        Create your account
      </Text>
      <Text style={styles.subtitle}>Book trusted car services in a few taps.</Text>
      <View style={styles.fields}>
        <AppTextField
          {...form.name}
          label="Full name"
          icon={UserRound}
          placeholder="Enter your full name"
          autoCapitalize="words"
          autoComplete="name"
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => form.focus('phone')}
        />
        <AppTextField
          {...form.phone}
          label="Phone number"
          prefix="+91"
          icon={Phone}
          placeholder="10-digit phone number"
          autoComplete="tel"
          keyboardType="phone-pad"
          returnKeyType="next"
          inputAccessoryViewButtonLabel="Next"
          submitBehavior="submit"
          onSubmitEditing={() => form.focus('email')}
        />
        <AppTextField
          {...form.email}
          label="Email"
          icon={Mail}
          placeholder="name@email.com"
          autoComplete="email"
          keyboardType="email-address"
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => form.focus('password')}
        />
        <View style={styles.password}>
          <AppTextField
            {...form.password}
            label="Password"
            icon={LockKeyhole}
            placeholder="Create a password"
            autoComplete="new-password"
            password
            returnKeyType="next"
            submitBehavior="submit"
            onSubmitEditing={() => form.focus('confirmation')}
          />
          <PasswordStrength {...form.strength} />
        </View>
        <AppTextField
          {...form.confirmation}
          label="Confirm password"
          icon={LockKeyhole}
          placeholder="Re-enter your password"
          autoComplete="new-password"
          password
          returnKeyType="done"
          submitBehavior="submit"
          onSubmitEditing={form.submit}
        />
      </View>
      <View onLayout={form.onConsentLayout}>
        <View style={styles.consent}>
          <Pressable
            accessibilityRole="checkbox"
            accessibilityLabel="I agree to the Terms of Service and Privacy Policy"
            accessibilityState={{ checked: form.accepted }}
            accessibilityHint={form.consentError}
            onPress={form.toggleConsent}
            style={styles.checkboxTarget}>
            <View
              style={[
                styles.checkbox,
                !!form.consentError && styles.invalid,
                form.accepted && styles.checked,
              ]}>
              {form.accepted && (
                <Check accessible={false} size={16} strokeWidth={3} color={colors.surface} />
              )}
            </View>
          </Pressable>
          <Text style={styles.consentCopy}>
            I agree to the <Text style={styles.policy}>Terms of Service</Text>
            {' and '}
            <Text style={styles.policy}>Privacy Policy</Text>
          </Text>
        </View>
        {!!form.consentError && (
          <Text accessibilityRole="alert" accessibilityLiveRegion="polite" style={styles.error}>
            {form.consentError}
          </Text>
        )}
      </View>
    </FormScreen>
  );
}
