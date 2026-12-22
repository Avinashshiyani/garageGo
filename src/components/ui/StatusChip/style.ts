import { StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';
import { typography } from '../../../theme/typography';

export const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.strengthMedium },
  label: {
    ...typography.captionMedium, paddingHorizontal: 10, paddingVertical: 4,
    borderRadius: 20, overflow: 'hidden', includeFontPadding: false,
  },
  confirmed: { backgroundColor: '#C5FFC9', color: '#005321' },
  active: { backgroundColor: '#FFEEDD', color: '#643F00' },
  completed: {
    backgroundColor: colors.background, color: colors.secondaryText,
    borderColor: colors.border, borderWidth: 1,
  },
});
