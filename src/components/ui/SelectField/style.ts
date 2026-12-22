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
    paddingLeft: 16,
    paddingRight: 11,
    paddingVertical: 8,
    gap: 5,
    borderWidth: 1,
    borderRadius: 12,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  pressed: { borderColor: colors.primary },
  value: {
    ...typography.body,
    flex: 1,
    color: colors.navy,
    includeFontPadding: false,
  },
  placeholder: { color: colors.secondaryText },
});
