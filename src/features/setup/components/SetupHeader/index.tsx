import React from 'react';
import { Pressable, Text, View } from 'react-native';
import AppHeader from '../../../../components/layout/AppHeader';
import { styles } from './style';

type Props = {
  step: number;
  total: number;
  onBack: () => void;
  onSkip?: () => void;
};

export default function SetupHeader({ step, total, onBack, onSkip }: Props) {
  const label = 'Step ' + step + ' of ' + total;

  return (
    <View>
      <View style={styles.row}>
        <AppHeader onBack={onBack} />
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ disabled: !onSkip }}
          disabled={!onSkip}
          onPress={onSkip}
          style={({ pressed }) => [styles.skip, pressed && styles.pressed]}>
          <Text style={styles.label}>Skip</Text>
        </Pressable>
      </View>
      <View
        accessible
        accessibilityRole="progressbar"
        accessibilityLabel={label}
        accessibilityValue={{ min: 0, now: step, max: total }}
        style={styles.progress}>
        <Text style={styles.caption}>{label}</Text>
        <View style={styles.track}>
          <View style={[styles.fill, { flex: step }]} />
          <View style={{ flex: total - step }} />
        </View>
      </View>
    </View>
  );
}
