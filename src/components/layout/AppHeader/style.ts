import { StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';
import { typography } from '../../../theme/typography';

export const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 48,
  },
  back: {
    width: 48,
    height: 48,
    marginLeft: -12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pressed: { opacity: 0.6 },
  title: {
    ...typography.bodySmallBold,
    flexShrink: 1,
    color: colors.navy,
  },
});
