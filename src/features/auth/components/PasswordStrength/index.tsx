import React from 'react';
import { Text, View } from 'react-native';
import { styles } from './style';

type Props = {
  level: 0 | 1 | 2 | 3;
  hint: string;
};

const segments = [styles.weak, styles.medium, styles.strong];
const labels = [
  styles.neutralText,
  styles.weakText,
  styles.mediumText,
  styles.strongText,
];

export default function PasswordStrength({ level, hint }: Props) {
  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel="Password strength"
      accessibilityValue={{ min: 0, max: 3, now: level, text: hint }}
      style={styles.group}>
      <View style={styles.track}>
        {segments.map((tone, index) => (
          <View key={index} style={[styles.segment, index < level && tone]} />
        ))}
      </View>
      <Text style={[styles.hint, labels[level]]}>{hint}</Text>
    </View>
  );
}
