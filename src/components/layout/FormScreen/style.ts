import { StyleSheet } from 'react-native';
import type { EdgeInsets } from 'react-native-safe-area-context';
import { colors } from '../../../theme/colors';

export function styles(insets: EdgeInsets) {
  return StyleSheet.create({
    root: {
      flex: 1,
      backgroundColor: colors.background,
    },
    scroll: { flex: 1 },
    content: {
      flexGrow: 1,
      paddingHorizontal: 20,
      paddingTop: Math.max(0, 16 - insets.top),
      paddingBottom: 16,
    },
    footer: { marginTop: 'auto' },
  });
}
