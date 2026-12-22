import { StyleSheet } from 'react-native';
import { colors } from '../../../../theme/colors';
import { typography } from '../../../../theme/typography';

export const styles = StyleSheet.create({
  group: { gap: 4 },
  track: { flexDirection: 'row', gap: 4 },
  segment: {
    flex: 1,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.border,
  },
  weak: { backgroundColor: colors.strengthWeak },
  medium: { backgroundColor: colors.strengthMedium },
  strong: { backgroundColor: colors.strengthStrong },
  hint: { ...typography.captionMedium, includeFontPadding: false },
  neutralText: { color: colors.secondaryText },
  weakText: { color: colors.strengthWeak },
  mediumText: { color: colors.strengthMedium },
  strongText: { color: colors.strengthStrong },
});
