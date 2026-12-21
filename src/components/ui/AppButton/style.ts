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
