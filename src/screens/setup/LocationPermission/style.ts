import { StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';
import { typography } from '../../../theme/typography';

export const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 16,
    gap: 24,
  },
  map: { width: '100%', maxWidth: 350, aspectRatio: 350 / 240 },
  copy: { maxWidth: 330, gap: 8 },
  heading: {
    ...typography.onboardingTitle,
    textAlign: 'center',
    color: colors.navy,
    includeFontPadding: false,
  },
  subtitle: {
    ...typography.body,
    textAlign: 'center',
    color: colors.secondaryText,
    includeFontPadding: false,
  },
  card: {
    width: '100%',
    maxWidth: 350,
    padding: 16,
    gap: 16,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 16,
    boxShadow: '0 8px 24px rgba(11, 27, 51, 0.08)',
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  badge: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primaryTint,
  },
  benefit: {
    ...typography.linkSmall,
    color: colors.navy,
    includeFontPadding: false,
    flex: 1,
  },
  divider: { height: 1, backgroundColor: colors.border },
  actions: { paddingTop: 16, paddingBottom: 4 },
  buttonIcon: { height: 20, justifyContent: 'center' },
});
