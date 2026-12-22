import { StyleSheet } from 'react-native';
import { recoveryStyles } from '../../../features/auth/recoveryStyles';
import { colors } from '../../../theme/colors';
import { typography } from '../../../theme/typography';

export const styles = StyleSheet.create({
  ...recoveryStyles,
  fields: { gap: 16, marginBottom: 24 },
  requirements: { gap: 8, paddingTop: 4 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  badge: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checked: { backgroundColor: colors.strengthStrong },
  requirement: {
    ...typography.bodySmall,
    flexShrink: 1,
    color: colors.secondaryText,
    includeFontPadding: false,
  },
  met: { color: colors.strengthStrong },
});
