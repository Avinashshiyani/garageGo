import { StyleSheet } from 'react-native';
import { colors } from '../../../../theme/colors';
import { typography } from '../../../../theme/typography';

export const styles = StyleSheet.create({
  section: { gap: 24 },
  separator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  rule: { flex: 1, height: 1, backgroundColor: colors.border },
  caption: {
    ...typography.caption,
    includeFontPadding: false,
    color: colors.secondaryText,
    flexShrink: 1,
  },
  providers: { flexDirection: 'row', flexWrap: 'wrap', gap: 16 },
  provider: { flexGrow: 1, flexBasis: 128 },
});
