import { StyleSheet } from 'react-native';
import { colors } from '../../../../theme/colors';
import { typography } from '../../../../theme/typography';

export const styles = StyleSheet.create({
  card: {
    width: 260, borderWidth: 1, borderRadius: 16, overflow: 'hidden',
    borderColor: colors.border, backgroundColor: colors.surface,
  },
  photo: { width: '100%', height: 136 },
  info: { padding: 14, gap: 8 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap' },
  name: { ...typography.sectionTitle, fontSize: 16, lineHeight: 22, color: colors.navy },
  open: {
    ...typography.captionMedium, fontSize: 11, lineHeight: 17, color: '#005321',
    backgroundColor: '#C5FFC9', borderRadius: 11, paddingVertical: 2, paddingHorizontal: 8,
  },
  meta: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, alignItems: 'center' },
  rating: {
    flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 8,
    paddingVertical: 2, backgroundColor: colors.primaryTint, borderRadius: 10,
  },
  score: { ...typography.captionMedium, fontSize: 11, color: '#802900' },
  distance: { ...typography.caption, color: colors.secondaryText },
  bottom: {
    flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between',
    borderTopWidth: 1, borderColor: colors.border, paddingTop: 5,
  },
  pickup: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  caption: { ...typography.caption, fontSize: 11, color: colors.secondaryText },
  price: { ...typography.bodySmallBold, color: colors.primary },
  target: {
    position: 'absolute', right: 2, top: 2, width: 48, height: 48,
    justifyContent: 'center', alignItems: 'center',
  },
  heart: {
    width: 32, height: 32, borderRadius: 16, backgroundColor: 'rgba(11,27,51,0.6)',
    justifyContent: 'center', alignItems: 'center',
  },
  saved: { backgroundColor: colors.primary },
  list: { width: '100%' },
  horizontal: { padding: 12, flexDirection: 'row', gap: 12, alignItems: 'center' },
  thumb: { width: 96, height: 112, borderRadius: 12 },
  listInfo: { flex: 1, gap: 4, minHeight: 112, justifyContent: 'space-between' },
  listTarget: { left: 64, top: 8, right: undefined },
  listHeart: { width: 28, height: 28, backgroundColor: colors.surface },
  mode: {
    ...typography.captionMedium, fontSize: 11, lineHeight: 17, paddingVertical: 2,
    paddingHorizontal: 8, borderRadius: 12, backgroundColor: colors.primaryTint, color: '#802900',
  },
  visit: { backgroundColor: colors.prefixBackground, color: colors.navy },
  wide: { padding: 12, boxShadow: '0 6px 16px rgba(11,27,51,0.07)' },
  hero: { width: '100%', height: 150, borderRadius: 12 },
  wideTarget: { right: 14, top: 14 },
  wideHeart: { width: 32, height: 32, backgroundColor: 'rgba(11,27,51,0.5)', borderColor: colors.primary, borderWidth: 1 },
  featured: { ...typography.captionMedium, position: 'absolute', left: 10, top: 10,
    color: colors.surface, backgroundColor: colors.primary, borderRadius: 14, paddingHorizontal: 10, paddingVertical: 4 },
  closed: { backgroundColor: colors.primaryTint, color: '#802900' },
  summary: { paddingTop: 12, paddingBottom: 8, gap: 6 },
  inline: { flexDirection: 'row', alignItems: 'center', gap: 7, flexWrap: 'wrap' },
  heading: { ...typography.sectionTitle, fontSize: 16, lineHeight: 22, flexShrink: 1, color: colors.navy },
  stars: { ...typography.linkSmall, fontSize: 13, color: colors.navy },
  badge: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingVertical: 4, paddingHorizontal: 10,
    borderRadius: 14, backgroundColor: colors.primaryTint },
  badgeText: { ...typography.caption, fontSize: 11, color: '#802900' },
  book: { minWidth: 78 },
});
