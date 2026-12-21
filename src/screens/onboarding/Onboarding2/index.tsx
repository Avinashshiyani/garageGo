import React from 'react';
import { Image, Text, View } from 'react-native';
import OnboardingLayout from '../../../components/layout/OnboardingLayout';
import AppButton from '../../../components/ui/AppButton';
import PageDots from '../../../components/ui/PageDots';
import { styles } from './style';

const illustrations = [
  { id: 'pickup', source: require('../../../assets/illustrations/home-pickup.jpg') },
  { id: 'visit', source: require('../../../assets/illustrations/garage-visit.jpg') },
];

export default function Onboarding2() {
  return (
    <OnboardingLayout
      skip={{ disabled: true }}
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
        <View style={styles.footer}>
          <PageDots count={3} current={2} />
          <AppButton label="Next" disabled />
        </View>
      }
    />
  );
}
