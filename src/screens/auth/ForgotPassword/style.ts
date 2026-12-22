import { StyleSheet } from 'react-native';
import { recoveryStyles } from '../../../features/auth/recoveryStyles';
import { colors } from '../../../theme/colors';
import { typography } from '../../../theme/typography';

export const styles = StyleSheet.create({
  ...recoveryStyles,
  action: { marginTop: 24 },
  login: {
    flexDirection: 'row',
    alignSelf: 'center',
    alignItems: 'center',
    minHeight: 56,
    paddingHorizontal: 8,
    paddingTop: 24,
    paddingBottom: 4,
    gap: 4,
  },
  loginLabel: {
    ...typography.linkSmall,
    color: colors.primary,
    flexShrink: 1,
    includeFontPadding: false,
  },
  pressed: { opacity: 0.6 },
});
