import { StyleSheet } from 'react-native';
import { colors as c } from '../../../theme/colors';
import { typography as t } from '../../../theme/typography';

const card = { backgroundColor: c.surface, borderColor: c.border, borderWidth: 1, borderRadius: 16 };
const line = { flexDirection: 'row', alignItems: 'center', gap: 8 } as const;
const center = { alignItems: 'center', justifyContent: 'center' } as const;
const heading = { ...t.sectionTitle, color: c.navy };
const link = { ...t.linkSmall, color: c.primary };
const green = { ...t.captionMedium, color: '#005321' };

export const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: c.surface },
  content: { backgroundColor: c.background },
  flex: { flex: 1 },
  hero: { height: 260, backgroundColor: c.navy, paddingHorizontal: 20, paddingTop: 16 },
  overlay: { ...StyleSheet.absoluteFill },
  circle: { ...center, width: 40, height: 40, borderRadius: 20, backgroundColor: c.surface },
  row: { ...line, justifyContent: 'space-between' },
  line,
  wrap: { ...line, flexWrap: 'wrap' },
  info: { backgroundColor: c.surface, marginTop: -24, borderTopLeftRadius: 24,
    borderTopRightRadius: 24, paddingHorizontal: 20, paddingTop: 24, paddingBottom: 20, gap: 12 },
  title: { ...heading, fontSize: 22, lineHeight: 28, flexShrink: 1 },
  status: { ...green, backgroundColor: '#C5FFC9', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 14 },
  closed: { backgroundColor: c.primaryTint, color: '#802900' },
  verified: { ...line, gap: 4, borderRadius: 12, backgroundColor: '#C5FFC9', paddingHorizontal: 8, paddingVertical: 2 },
  green: { ...green, fontSize: 11 },
  body: { ...t.bodySmall, color: c.secondaryText, flexShrink: 1 },
  bold: { ...t.bodySmallBold, color: c.navy },
  small: { ...t.captionMedium, color: c.navy, flexShrink: 1 },
  caption: { ...t.caption, color: c.secondaryText },
  actions: { flexDirection: 'row', gap: 8, paddingTop: 8 },
  action: { ...card, ...center, flex: 1, minHeight: 68, gap: 6, borderRadius: 14 },
  bodyArea: { paddingHorizontal: 20, paddingVertical: 24, gap: 24 },
  group: { gap: 8 },
  heading,
  modes: { flexDirection: 'row', gap: 8 },
  mode: { ...card, flex: 1, padding: 15, gap: 6, minHeight: 132 },
  modeIcon: { ...center, width: 32, height: 32, borderRadius: 10, backgroundColor: c.primaryTint },
  chosen: { borderColor: c.primary, backgroundColor: '#FFF7F4', boxShadow: 'inset 0 0 0 1px #FF6B2C' },
  tabs: { flexDirection: 'row', borderBottomWidth: 1, borderColor: c.border },
  tab: { ...center, flex: 1, minHeight: 46, borderBottomWidth: 2, borderColor: 'transparent' },
  active: { borderColor: c.primary },
  link,
  services: { gap: 12, marginTop: -8 },
  offer: { ...card, ...line, gap: 12, padding: 14 },
  icon: { ...center, width: 44, height: 44, borderRadius: 14, backgroundColor: c.primaryTint },
  name: { ...t.button, color: c.navy, lineHeight: 24 },
  price: { ...t.button, color: c.primary },
  more: { ...link, textAlign: 'center', paddingTop: 4 },
  review: { ...card, padding: 16, gap: 10 },
  avatar: { ...center, width: 36, height: 36, borderRadius: 18, backgroundColor: c.prefixBackground },
  stars: { flexDirection: 'row', gap: 2 },
  footer: { ...line, paddingVertical: 12, paddingHorizontal: 20, backgroundColor: c.surface,
    borderTopWidth: 1, borderColor: c.border },
  total: { ...heading, fontSize: 20, lineHeight: 25 },
  button: { width: 142 },
});
