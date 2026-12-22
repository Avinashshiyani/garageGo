import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { styles } from './style';

type Props = {
  label: string;
  selected: boolean;
  onPress: () => void;
  role?: 'radio' | 'checkbox';
};

export default function FilterChip({ label, selected, onPress, role = 'checkbox' }: Props) {
  return (
    <Pressable
      accessibilityRole={role}
      accessibilityLabel={label}
      accessibilityState={{ checked: selected }}
      onPress={onPress}
      style={({ pressed }) => [styles.target, pressed && styles.pressed]}>
      <View style={[styles.chip, selected && styles.selected]}>
        <Text style={styles.label}>{label}</Text>
      </View>
    </Pressable>
  );
}
