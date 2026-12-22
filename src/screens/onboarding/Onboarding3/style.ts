import { StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';
import { typography } from '../../../theme/typography';

export const styles = StyleSheet.create({
  artwork: {
    width: '100%',
    maxWidth: 350,
    aspectRatio: 350 / 320,
  },
  accountLink: {
    minHeight: 48,
    marginTop: 2,
    marginBottom: -14,
    justifyContent: 'center',
  },
  prompt: {
    ...typography.bodySmall,
    color: colors.secondaryText,
    includeFontPadding: false,
    textAlign: 'center',
  },
  login: {
    ...typography.bodySmallBold,
    color: colors.primary,
  },
});
