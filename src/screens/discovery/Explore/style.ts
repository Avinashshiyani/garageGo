import { StyleSheet } from 'react-native';
import { colors as c } from '../../../theme/colors';
import { typography as t } from '../../../theme/typography';

const surface = { backgroundColor: c.surface, borderWidth: 1, borderColor: c.border };
const option = { ...t.captionMedium, paddingHorizontal: 11, paddingVertical: 4 };

export const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: c.background },
  header: { paddingTop: 12, paddingBottom: 8, paddingHorizontal: 20, gap: 6,
    borderBottomWidth: 1, borderColor: c.border },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  heading: { ...t.sectionTitle, fontSize: 20, color: c.navy, flexShrink: 1, textAlign: 'center' },
  circle: { ...surface, width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  location: { flexDirection: 'row', gap: 5, alignItems: 'center', justifyContent: 'center', marginBottom: 6 },
  caption: { ...t.caption, color: c.secondaryText },
  search: { ...surface, flexDirection: 'row', alignItems: 'center', paddingLeft: 14,
    paddingRight: 7, gap: 10, borderRadius: 14 },
  input: { ...t.bodySmall, flex: 1, minHeight: 50, color: c.navy, padding: 0 },
  control: { width: 36, height: 36, backgroundColor: c.primaryTint, borderRadius: 9,
    alignItems: 'center', justifyContent: 'center' },
  services: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 8, marginBottom: 10 },
  content: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 36, gap: 16 },
  count: { ...t.bodySmall, color: c.secondaryText },
  segment: { ...surface, flexDirection: 'row', padding: 2, borderRadius: 10 },
  option: { ...option, color: c.secondaryText },
  active: { ...option, color: c.surface, backgroundColor: c.navy, borderRadius: 8 },
  clear: { ...t.linkSmall, color: c.primary, paddingVertical: 16, textAlign: 'center' },
});
