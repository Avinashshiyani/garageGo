import { StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';

export const styles = StyleSheet.create({
  row: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  target: {
    alignSelf: 'flex-start',
    minWidth: 48,
    // The 8-point dots sit 24 points below the copy and 16 above the CTA.
    paddingTop: 24,
    paddingBottom: 16,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.inactiveDot,
  },
  selected: {
    width: 24,
    backgroundColor: colors.primary,
  },
});
