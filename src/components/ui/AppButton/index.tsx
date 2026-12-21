import React from 'react';
import { ActivityIndicator, Pressable, Text } from 'react-native';
import { colors } from '../../../theme/colors';
import { styles } from './style';

type Props = {
  label: string;
  accessibilityLabel?: string;
  trailingIcon?: React.ReactNode;
  loading?: boolean;
} & (
  | { disabled: true; onPress?: () => void }
  | { disabled?: boolean; onPress: () => void }
);

export default function AppButton({
  label,
  accessibilityLabel = label,
  trailingIcon,
  loading = false,
  disabled = false,
  onPress,
}: Props) {
  const blocked = disabled || loading;

  return (
    <Pressable
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="button"
      accessibilityState={{ busy: loading, disabled: blocked }}
      disabled={blocked}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        disabled && styles.disabled,
        pressed && styles.pressed,
      ]}>
      {loading ? (
        <ActivityIndicator color={colors.surface} />
      ) : (
        <>
          <Text style={styles.label}>{label}</Text>
          {trailingIcon}
        </>
      )}
    </Pressable>
  );
}
