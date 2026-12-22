import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { LockKeyhole, Mail } from 'lucide-react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { loginCar } from '../../../assets/vectors/loginCar';
import AppHeader from '../../../components/layout/AppHeader';
import FormScreen from '../../../components/layout/FormScreen';
import AppButton from '../../../components/ui/AppButton';
import AppTextField from '../../../components/ui/AppTextField';
import AuthProviders from '../../../features/auth/components/AuthProviders';
import { useLoginForm } from '../../../features/auth/hooks/useLoginForm';
import type { RootStackParamList } from '../../../navigation/types';
import { colors } from '../../../theme/colors';
import { styles } from './style';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

export default function Login({ navigation }: Props) {
  const form = useLoginForm(() => {
    if (navigation.isFocused()) {
      navigation.reset({ index: 0, routes: [{ name: 'MainTabs', params: { booked: true } }] });
    }
  });

  function openForgotPassword() {
    if (navigation.isFocused()) {
      navigation.navigate('ForgotPassword');
    }
  }

  function openRegister() {
    if (navigation.isFocused()) {
      navigation.navigate('Register');
    }
  }

  return (
    <FormScreen
      ref={form.scrollRef}
      action={
        <View style={styles.actions}>
          <AppButton
            label="Login"
            onPress={form.submit}
            loading={form.isSubmitting}
          />
          <AuthProviders separator="or continue with" />
        </View>
      }
      footer={
        <Pressable
          accessibilityRole="link"
          accessibilityLabel="Register"
          onPress={openRegister}
          style={styles.register}>
          <Text style={styles.prompt}>
            {"Don't have an account? "}
            <Text style={styles.registerLabel}>Register</Text>
          </Text>
        </Pressable>
      }>
      <View>
        <View pointerEvents="none" style={styles.watermark}>
          {loginCar}
        </View>
        <AppHeader onBack={navigation.canGoBack() ? navigation.goBack : undefined} />
        <Text accessibilityRole="header" style={styles.heading}>
          Welcome back
        </Text>
        <Text style={styles.subtitle}>Login to book and track your car service.</Text>
      </View>
      <View style={styles.fields}>
        <AppTextField
          {...form.identifier}
          label="Email or phone number"
          icon={Mail}
          placeholder="name@email.com or +91"
          placeholderTextColor={colors.navy}
          autoComplete="username"
          keyboardType="email-address"
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={form.focusPassword}
        />
        <AppTextField
          {...form.password}
          label="Password"
          icon={LockKeyhole}
          placeholder="Enter your password"
          password
          autoComplete="current-password"
          returnKeyType="done"
          submitBehavior="submit"
          onSubmitEditing={form.submit}
        />
      </View>
      <Pressable
        accessibilityRole="link"
        onPress={openForgotPassword}
        style={styles.forgot}>
        <Text style={styles.forgotLabel}>Forgot password?</Text>
      </Pressable>
    </FormScreen>
  );
}
