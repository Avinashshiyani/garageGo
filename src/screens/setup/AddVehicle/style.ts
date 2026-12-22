import { StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';
import { typography } from '../../../theme/typography';

export const styles = StyleSheet.create({
  heading: {
    ...typography.onboardingTitle,
    color: colors.navy,
    includeFontPadding: false,
    marginTop: 24,
  },
  subtitle: {
    ...typography.body,
    color: colors.secondaryText,
    includeFontPadding: false,
    marginTop: 8,
  },
  sectionTitle: {
    ...typography.sectionTitle,
    color: colors.navy,
    includeFontPadding: false,
    marginTop: 24,
    marginBottom: 8,
  },
  types: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tile: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  type: {
    flexGrow: 1,
    flexBasis: 62,
    minHeight: 80,
    paddingHorizontal: 4,
    paddingVertical: 8,
  },
  typeLabel: {
    ...typography.captionMedium,
    includeFontPadding: false,
    color: colors.navy,
    textAlign: 'center',
  },
  brandScroll: { marginHorizontal: -20, flexGrow: 0 },
  brands: { paddingHorizontal: 20, paddingVertical: 2, gap: 8 },
  brand: { width: 72, minHeight: 90, paddingVertical: 8, paddingHorizontal: 4 },
  badge: {
    minWidth: 32,
    minHeight: 32,
    paddingHorizontal: 3,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    backgroundColor: colors.prefixBackground,
  },
  selectedBadge: { backgroundColor: colors.surface },
  initials: {
    fontFamily: typography.sectionTitle.fontFamily,
    fontSize: 14,
    lineHeight: 21,
    includeFontPadding: false,
    color: colors.navy,
  },
  pair: { fontSize: 13, lineHeight: 20 },
  brandName: {
    ...typography.captionMedium,
    lineHeight: 15,
    color: colors.navy,
    textAlign: 'center',
    includeFontPadding: false,
  },
  selected: {
    borderColor: colors.primary,
    borderWidth: 2,
    backgroundColor: colors.selectedSurface,
  },
  pressed: { opacity: 0.7 },
  fields: { marginTop: 24, gap: 16 },
  fuels: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: 8,
    // The 48-point tap target adds six points above and below the 36-point chip.
    marginTop: -6,
    marginBottom: 18,
  },
});
