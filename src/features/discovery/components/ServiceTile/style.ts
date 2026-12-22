import { StyleSheet } from 'react-native';
import { colors } from '../../../../theme/colors';
import { typography } from '../../../../theme/typography';

export const styles = StyleSheet.create({
  tile: {
    flex: 1, alignItems: 'center', gap: 8, paddingVertical: 12,
    borderWidth: 1, borderColor: colors.border, borderRadius: 16,
    backgroundColor: colors.surface, boxShadow: '0 4px 14px rgba(11,27,51,0.05)',
  },
  icon: {
    width: 44, height: 44, borderRadius: 14, backgroundColor: colors.primaryTint,
    alignItems: 'center', justifyContent: 'center',
  },
  label: {
    ...typography.captionMedium, color: colors.navy,
    textAlign: 'center', includeFontPadding: false,
  },
  compact: { minHeight: 98, paddingVertical: 10, paddingHorizontal: 3 },
  compactIcon: { width: 40, height: 40, borderRadius: 12 },
  compactLabel: { fontSize: 11, lineHeight: 14 },
});
