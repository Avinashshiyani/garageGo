import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { ChevronDown } from 'lucide-react-native';
import { colors } from '../../../theme/colors';
import { styles } from './style';

type Props = {
  label: string;
  value?: string;
  placeholder: string;
  onPress?: () => void;
};

export default function SelectField({ label, value, placeholder, onPress }: Props) {
  return (
    <View style={styles.group}>
      <Text style={styles.label}>{label}</Text>
      <Pressable
        accessibilityRole="combobox"
        accessibilityLabel={label}
        accessibilityValue={{ text: value || placeholder }}
        accessibilityState={{ disabled: !onPress, expanded: false }}
        disabled={!onPress}
        onPress={onPress}
        style={({ pressed }) => [styles.field, pressed && styles.pressed]}>
        <Text style={[styles.value, !value && styles.placeholder]}>
          {value || placeholder}
        </Text>
        <ChevronDown accessible={false} size={24} color={colors.secondaryText} />
      </Pressable>
    </View>
  );
}
