import { StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';
import { typography } from '../../../theme/typography';

export const styles = StyleSheet.create({
  target: { minHeight: 48, minWidth: 48, justifyContent: 'center' },
  chip: {
    paddingHorizontal: 15,
    paddingVertical: 7,
    borderWidth: 1,
    borderRadius: 999,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  selected: {
    borderWidth: 2,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderColor: colors.primary,
    backgroundColor: colors.selectedSurface,
  },
  label: {
    ...typography.linkSmall,
    textAlign: 'center',
    color: colors.navy,
    includeFontPadding: false,
  },
  pressed: { opacity: 0.7 },
});
