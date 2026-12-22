import React from 'react';
import { Pressable, View } from 'react-native';
import { styles } from './style';

type Props = {
  count: number;
  current: number;
  onJump?: (page: number) => void;
};

export default function PageDots({ count, current, onJump }: Props) {
  const pages = Array.from({ length: count }, (_, index) => index + 1);
  const value = {
    min: 1,
    max: count,
    now: current,
    text: `Page ${current} of ${count}`,
  };
  const dots = (
    <View pointerEvents="none" style={styles.row}>
      {pages.map(page => (
        <View
          key={page}
          style={[styles.dot, page === current && styles.selected]}
        />
      ))}
    </View>
  );

  if (!onJump) {
    return (
      <View
        accessible
        accessibilityRole="progressbar"
        accessibilityLabel="Onboarding"
        accessibilityValue={value}>
        {dots}
      </View>
    );
  }

  // Split each gap at its midpoint, accounting for the wider current dot.
  function pageAt(x: number) {
    let edge = 0;
    for (const page of pages) {
      edge += page === current ? styles.selected.width : styles.dot.width;
      if (x <= edge + styles.row.gap / 2) {
        return page;
      }
      edge += styles.row.gap;
    }
    return count;
  }

  return (
    <Pressable
      style={styles.target}
      accessibilityRole="adjustable"
      accessibilityLabel="Onboarding"
      accessibilityValue={value}
      accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
      onAccessibilityAction={({ nativeEvent }) => {
        if (nativeEvent.actionName === 'increment' && current < count) {
          onJump(current + 1);
        } else if (nativeEvent.actionName === 'decrement' && current > 1) {
          onJump(current - 1);
        }
      }}
      onPress={({ nativeEvent }) => onJump(pageAt(nativeEvent.locationX))}>
      {dots}
    </Pressable>
  );
}
