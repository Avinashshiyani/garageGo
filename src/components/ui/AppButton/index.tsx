import React from 'react';
import { ActivityIndicator, Pressable, Text } from 'react-native';
import { colors } from '../../../theme/colors';
import { styles } from './style';

type Props = {
  label: string;
  compact?: boolean;
  accessibilityLabel?: string;
  variant?: 'primary' | 'outline';
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  loading?: boolean;
} & (
  | { disabled: true; onPress?: () => void }
  | { disabled?: boolean; onPress: () => void }
);

export default function AppButton({
  label,
  accessibilityLabel = label,
  compact = false,
  variant = 'primary',
  leadingIcon,
  trailingIcon,
  loading = false,
  disabled = false,
  onPress,
}: Props) {
  const blocked = disabled || loading;
  const outlined = variant === 'outline';

  return (
    <Pressable
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="button"
      accessibilityState={{ busy: loading, disabled: blocked }}
      disabled={blocked}
      hitSlop={compact ? 2 : undefined}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        outlined && styles.outline,
        compact && styles.compact,
        compact && outlined && styles.compactOutline,
        disabled && styles.disabled,
        pressed && styles.pressed,
      ]}>
      {loading ? (
        <ActivityIndicator color={outlined ? colors.navy : colors.surface} />
      ) : (
        <>
          {leadingIcon}
          <Text style={[styles.label, compact && styles.compactLabel, outlined && styles.outlineLabel]}>
            {label}
          </Text>
          {trailingIcon}
        </>
      )}
    </Pressable>
  );
}
