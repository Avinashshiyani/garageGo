import { StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';
import { typography } from '../../../theme/typography';

export const styles = StyleSheet.create({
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
  fields: { gap: 16, marginTop: 24, marginBottom: 16 },
  password: { gap: 8 },
  consent: { flexDirection: 'row', alignItems: 'flex-start' },
  checkboxTarget: {
    width: 48,
    height: 48,
    marginLeft: -20,
    paddingTop: 6,
    paddingLeft: 20,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  invalid: { borderColor: colors.error },
  checked: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
    borderRadius: 5,
  },
  consentCopy: {
    ...typography.bodySmall,
    color: colors.secondaryText,
    includeFontPadding: false,
    flex: 1,
    paddingTop: 4,
  },
  policy: { ...typography.linkSmall, color: colors.primary },
  error: { ...typography.bodySmall, color: colors.strengthWeak, marginTop: 4 },
  actions: { gap: 24, marginTop: 19 },
  login: { minHeight: 48, paddingTop: 24, paddingBottom: 4 },
  prompt: {
    ...typography.bodySmall,
    color: colors.secondaryText,
    includeFontPadding: false,
    textAlign: 'center',
  },
  loginLabel: {
    ...typography.bodySmallBold,
    color: colors.primary,
  },
});
