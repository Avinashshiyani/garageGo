import { StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';
import { typography } from '../../../theme/typography';

export const styles = StyleSheet.create({
  watermark: {
    position: 'absolute',
    top: 0,
    right: -52,
    width: 220,
    height: 120,
    opacity: 0.045,
  },
  heading: {
    ...typography.onboardingTitle,
    color: colors.navy,
    includeFontPadding: false,
    marginTop: 20,
  },
  subtitle: {
    ...typography.body,
    color: colors.secondaryText,
    includeFontPadding: false,
    marginTop: 8,
  },
  fields: { gap: 16, marginTop: 24 },
  forgot: {
    alignSelf: 'flex-end',
    minHeight: 48,
    paddingTop: 8,
  },
  forgotLabel: {
    ...typography.linkSmall,
    color: colors.primary,
    includeFontPadding: false,
  },
  submitError: {
    ...typography.bodySmall,
    color: colors.error,
    marginBottom: 12,
  },
  actions: { gap: 24, marginTop: 4 },
  register: {
    minHeight: 48,
    paddingTop: 24,
    paddingBottom: 4,
  },
  prompt: {
    ...typography.bodySmall,
    color: colors.secondaryText,
    includeFontPadding: false,
    textAlign: 'center',
  },
  registerLabel: {
    ...typography.bodySmallBold,
    color: colors.primary,
  },
});
