import React from 'react';
import { Image, Pressable, Text } from 'react-native';
import OnboardingLayout from '../../../components/layout/OnboardingLayout';
import AppButton from '../../../components/ui/AppButton';
import PageDots from '../../../components/ui/PageDots';
import { useOnboardingNavigation } from '../../../features/onboarding/hooks/useOnboardingNavigation';
import { styles } from './style';

export default function Onboarding3() {
  const { onJump, openLogin, openRegister } = useOnboardingNavigation(3);

  return (
    <OnboardingLayout
      onSwipeNext={openRegister}
      title="Track your service live"
      body={'Get real-time updates from pick-up to\ndelivery, right on your phone.'}
      artwork={
        <Image
          accessible={false}
          source={require('../../../assets/illustrations/service-tracker.png')}
          style={styles.artwork}
          resizeMode="contain"
          fadeDuration={0}
        />
      }
      footer={
        <>
          <PageDots count={3} current={3} onJump={onJump} />
          <AppButton label="Get Started" onPress={openRegister} />
          <Pressable
            accessibilityRole="link"
            accessibilityLabel="Already have an account? Login"
            onPress={openLogin}
            style={styles.accountLink}>
            <Text style={styles.prompt}>
              Already have an account? <Text style={styles.login}>Login</Text>
            </Text>
          </Pressable>
        </>
      }
    />
  );
}
