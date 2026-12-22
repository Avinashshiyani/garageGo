import { StyleSheet } from 'react-native';
import { colors } from '../../../../theme/colors';
import { typography } from '../../../../theme/typography';

export const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  skip: { minWidth: 48, minHeight: 48, alignItems: 'flex-end', justifyContent: 'center' },
  label: {
    ...typography.linkSmall,
    color: colors.secondaryText,
    includeFontPadding: false,
  },
  pressed: { opacity: 0.65 },
  progress: { marginTop: 12, gap: 4 },
  caption: {
    ...typography.captionMedium,
    color: colors.secondaryText,
    includeFontPadding: false,
  },
  track: {
    flexDirection: 'row',
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.border,
  },
  fill: { backgroundColor: colors.primary, borderRadius: 3 },
});
