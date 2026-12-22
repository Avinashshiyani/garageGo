import { StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';

export const recoveryStyles = StyleSheet.create({
  illustration: {
    alignSelf: 'center',
    width: 160,
    maxWidth: '100%',
    aspectRatio: 1,
    marginTop: 24,
    marginBottom: 28,
  },
  heading: {
    ...typography.onboardingTitle,
    color: colors.navy,
    includeFontPadding: false,
  },
  subtitle: {
    ...typography.body,
    color: colors.secondaryText,
    includeFontPadding: false,
    marginTop: 8,
    marginBottom: 24,
  },
});
