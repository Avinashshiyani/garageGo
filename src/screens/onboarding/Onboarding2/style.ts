import { StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';
import { typography } from '../../../theme/typography';

export const styles = StyleSheet.create({
  artwork: {
    width: '100%',
    maxWidth: 350,
    aspectRatio: 350 / 288,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circle: {
    position: 'absolute',
    height: '100%',
    aspectRatio: 1,
    borderRadius: 144,
    backgroundColor: colors.primaryTint,
  },
  cards: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  card: {
    flex: 1,
    aspectRatio: 4 / 5,
    padding: 8,
    borderRadius: 16,
    backgroundColor: colors.surface,
    boxShadow: '0 8px 24px rgba(11, 27, 51, 0.08)',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  badge: {
    position: 'absolute',
    minHeight: 36,
    minWidth: 36,
    borderRadius: 100,
    paddingHorizontal: 8,
    paddingVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    boxShadow: '0 1px 2px rgba(0, 0, 0, 0.05)',
  },
  badgeText: {
    ...typography.linkSmall,
    includeFontPadding: false,
    color: colors.surface,
  },
  footer: {
    gap: 16,
  },
});
