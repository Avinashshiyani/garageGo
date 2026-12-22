import { StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';
import { typography } from '../../../theme/typography';

export const styles = StyleSheet.create({
  button: {
    minHeight: 52,
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 14,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
    boxShadow: '0 1px 2px rgba(0, 0, 0, 0.05)',
  },
  outline: {
    backgroundColor: 'transparent',
    borderColor: colors.navy,
    borderWidth: 2,
    paddingVertical: 14,
    paddingHorizontal: 10,
    boxShadow: [],
  },
  compact: {
    minHeight: 44, paddingVertical: 10, paddingHorizontal: 6,
    borderRadius: 12, borderWidth: 1, borderColor: colors.primary,
  },
  compactOutline: { borderColor: colors.navy },
  compactLabel: { fontSize: 14 },
  outlineLabel: { color: colors.navy },
  label: {
    ...typography.button,
    includeFontPadding: false,
    color: colors.surface,
    textAlign: 'center',
    flexShrink: 1,
  },
  pressed: { opacity: 0.8 },
  disabled: { opacity: 0.65 },
});
