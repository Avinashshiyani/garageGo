import { StyleSheet } from 'react-native';
import type { EdgeInsets } from 'react-native-safe-area-context';
import { colors } from '../../../theme/colors';
import { typography } from '../../../theme/typography';

export function styles(insets: EdgeInsets) {
  const footerBottom = Math.max(32, insets.bottom);
  return StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.navy,
    },
    glow: {
      position: 'absolute',
      top: 0,
      left: 0,
    },
    road: {
      position: 'absolute',
      bottom: 0,
      width: '100%',
      height: 256,
    },
    content: {
      flexGrow: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: Math.max(insets.left, insets.right) + 20,
      // Equal clearance keeps the brand centered with asymmetric insets.
      paddingVertical: Math.max(insets.top, footerBottom + 24) + 16,
    },
    brand: {
      alignItems: 'center',
      maxWidth: '100%',
    },
    logo: {
      width: 96,
      height: 96,
      marginBottom: 16,
    },
    wordmark: {
      ...typography.wordmark,
      includeFontPadding: false,
      color: colors.surface,
      textAlign: 'center',
    },
    tagline: {
      ...typography.bodySmall,
      includeFontPadding: false,
      marginTop: 4,
      color: colors.surface,
      opacity: 0.75,
      textAlign: 'center',
    },
    loading: {
      position: 'absolute',
      bottom: footerBottom,
      height: 24,
      flexDirection: 'row',
      gap: 8,
    },
    dot: {
      height: 8,
      width: 8,
      borderRadius: 4,
      backgroundColor: colors.surface,
      opacity: 0.3,
    },
    active: {
      backgroundColor: colors.primary,
      opacity: 1,
    },
  });
}
