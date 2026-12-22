import { StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';
import { typography } from '../../../theme/typography';

export const styles = StyleSheet.create({
  confetti: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '52%',
  },
  content: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 32,
    paddingBottom: 24,
  },
  illustration: {
    width: 200,
    maxWidth: '100%',
    aspectRatio: 1,
    marginBottom: 32,
  },
  heading: {
    ...typography.onboardingTitle,
    color: colors.navy,
    includeFontPadding: false,
    textAlign: 'center',
  },
  subtitle: {
    ...typography.body,
    color: colors.secondaryText,
    includeFontPadding: false,
    textAlign: 'center',
    marginTop: 8,
  },
  action: { paddingBottom: 4 },
});
