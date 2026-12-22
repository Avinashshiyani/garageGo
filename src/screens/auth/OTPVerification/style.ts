import { StyleSheet } from 'react-native';
import { recoveryStyles } from '../../../features/auth/recoveryStyles';
import { colors } from '../../../theme/colors';
import { typography } from '../../../theme/typography';

export const styles = StyleSheet.create({
  ...recoveryStyles,
  target: { fontFamily: typography.linkSmall.fontFamily, color: colors.navy },
  code: { minHeight: 64 },
  boxes: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  box: {
    width: 64,
    minHeight: 64,
    flexShrink: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderRadius: 14,
    borderColor: colors.border,
  },
  active: { borderColor: colors.primary, borderWidth: 2 },
  digit: {
    fontFamily: typography.onboardingTitle.fontFamily,
    fontSize: 22,
    lineHeight: 28,
    letterSpacing: -0.25,
    color: colors.navy,
    includeFontPadding: false,
  },
  input: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'transparent',
    color: 'transparent',
    padding: 0,
    fontSize: 22,
  },
  caption: {
    ...typography.bodySmall,
    textAlign: 'center',
    includeFontPadding: false,
    color: colors.secondaryText,
  },
  countdown: { marginVertical: 24, fontVariant: ['tabular-nums'] },
  resend: {
    alignSelf: 'center',
    paddingHorizontal: 8,
    marginTop: 10,
    minHeight: 48,
    justifyContent: 'center',
  },
  link: { ...typography.linkSmall },
  enabled: { color: colors.primary },
  pressed: { opacity: 0.6 },
});
