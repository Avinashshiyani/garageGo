import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { styles } from './style';

type Props = { compact?: boolean; label: string; icon: React.ReactNode; onPress?: () => void };

export default function ServiceTile({ label, icon, onPress, compact }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !onPress }}
      disabled={!onPress}
      onPress={onPress}
      style={[styles.tile, compact && styles.compact]}>
      <View style={[styles.icon, compact && styles.compactIcon]}>{icon}</View>
      <Text style={[styles.label, compact && styles.compactLabel]}>{label}</Text>
    </Pressable>
  );
}
