import { StyleSheet } from 'react-native';
import type { EdgeInsets } from 'react-native-safe-area-context';
import { colors } from '../../../theme/colors';
import { typography } from '../../../theme/typography';

export function styles(insets: EdgeInsets) {
  return StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.background,
    },
    content: {
      flexGrow: 1,
      paddingTop: Math.max(insets.top, 6),
      paddingLeft: insets.left + 20,
      paddingRight: insets.right + 20,
      paddingBottom: Math.max(20, insets.bottom),
    },
    header: {
      minHeight: 48,
      alignItems: 'flex-end',
    },
    skip: {
      minHeight: 48,
      minWidth: 48,
      paddingHorizontal: 8,
      alignItems: 'center',
      justifyContent: 'center',
    },
    skipLabel: {
      ...typography.linkSmall,
      includeFontPadding: false,
      color: colors.secondaryText,
    },
    artwork: {
      flexGrow: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: 16,
    },
    title: {
      ...typography.onboardingTitle,
      includeFontPadding: false,
      color: colors.navy,
    },
    body: {
      ...typography.body,
      includeFontPadding: false,
      color: colors.secondaryText,
      marginTop: 8,
      marginBottom: 24,
    },
  });
}
