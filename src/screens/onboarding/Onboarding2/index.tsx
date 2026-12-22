import React from 'react';
import { Image, Text, View } from 'react-native';
import OnboardingLayout from '../../../components/layout/OnboardingLayout';
import AppButton from '../../../components/ui/AppButton';
import PageDots from '../../../components/ui/PageDots';
import { useOnboardingNavigation } from '../../../features/onboarding/hooks/useOnboardingNavigation';
import { styles } from './style';

const illustrations = [
  { id: 'pickup', source: require('../../../assets/illustrations/home-pickup.jpg') },
  { id: 'visit', source: require('../../../assets/illustrations/garage-visit.jpg') },
];

export default function Onboarding2() {
  const { goNext, onJump, openLogin } = useOnboardingNavigation(2);

  return (
    <OnboardingLayout
      onSwipeNext={goNext}
      skip={{ onPress: openLogin }}
      title={'Pick-up & Drop or\nVisit, your choice'}
      body="We collect your car from home, or you drop it at the garage."
      artwork={
        <View
          style={styles.artwork}
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants">
          <View style={styles.circle} />
          <View style={styles.cards}>
            {illustrations.map(({ id, source }) => (
              <View key={id} style={styles.card}>
                <Image
                  source={source}
                  resizeMode="contain"
                  fadeDuration={0}
                  style={styles.image}
                />
              </View>
            ))}
          </View>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>or</Text>
          </View>
        </View>
      }
      footer={
        <>
          <PageDots count={3} current={2} onJump={onJump} />
          <AppButton label="Next" onPress={goNext} />
        </>
      }
    />
  );
}
