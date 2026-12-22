import { StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';

export const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row', backgroundColor: colors.surface, paddingHorizontal: 8,
    borderTopWidth: 1, borderTopColor: colors.border,
  },
  tab: { flex: 1, gap: 4, minHeight: 64, alignItems: 'center', justifyContent: 'center' },
  label: { ...typography.captionMedium, textAlign: 'center', includeFontPadding: false },
});
