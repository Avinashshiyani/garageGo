import { StyleSheet } from 'react-native';
import { colors as c } from '../../../../theme/colors';
import { typography as t } from '../../../../theme/typography';

export const styles = StyleSheet.create({
  card: {
    borderWidth: 1, borderColor: c.border, borderRadius: 24, backgroundColor: c.surface,
    boxShadow: '0 8px 24px rgba(11,27,51,0.08)', padding: 16, gap: 14,
  },
  preview: { boxShadow: '0 1px 2px rgba(11,27,51,0.05)', gap: 12 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 10, flexWrap: 'wrap' },
  photo: { width: 44, height: 44, borderRadius: 14 },
  info: { flexGrow: 1, flexBasis: 128, gap: 2 },
  name: { ...t.button, color: c.navy, lineHeight: 24, includeFontPadding: false },
  summary: { ...t.caption, color: c.secondaryText, includeFontPadding: false },
});
