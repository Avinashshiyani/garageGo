import { StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';
import { typography } from '../../../theme/typography';

export const styles = StyleSheet.create({
  group: { gap: 4 },
  label: {
    ...typography.linkSmall,
    color: colors.navy,
    includeFontPadding: false,
  },
  field: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 12,
    paddingLeft: 13,
    paddingRight: 1,
    gap: 11,
  },
  prefixed: { paddingLeft: 14, gap: 8 },
  prefix: {
    backgroundColor: colors.prefixBackground,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  focused: { borderColor: colors.primary },
  passwordFocus: { boxShadow: '0 0 0 1px ' + colors.primary },
  invalid: { borderColor: colors.error },
  input: {
    flex: 1,
    minHeight: 50,
    paddingHorizontal: 0,
    paddingVertical: 12,
    fontFamily: typography.body.fontFamily,
    fontSize: typography.body.fontSize,
    color: colors.navy,
    includeFontPadding: false,
  },
  toggle: {
    height: 48,
    width: 48,
    marginLeft: -11,
    justifyContent: 'center',
    alignItems: 'center',
  },
  error: {
    ...typography.bodySmall,
    color: colors.error,
  },
});
