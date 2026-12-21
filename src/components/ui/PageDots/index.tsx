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

  return (
    <View
      style={styles.row}
      accessible={!onJump}
      accessibilityRole={onJump ? undefined : 'progressbar'}
      accessibilityLabel={onJump ? undefined : 'Onboarding'}
      accessibilityValue={
        onJump
          ? undefined
          : {
              min: 1,
              max: count,
              now: current,
              text: `Page ${current} of ${count}`,
            }
      }>
      {pages.map(page => {
        const selected = page === current;
        const dot = <View style={[styles.dot, selected && styles.selected]} />;

        return onJump ? (
          <Pressable
            key={page}
            style={styles.target}
            accessibilityRole="button"
            accessibilityLabel={`Page ${page} of ${count}`}
            accessibilityState={{ selected, disabled: selected }}
            disabled={selected}
            onPress={() => onJump(page)}>
            {dot}
          </Pressable>
        ) : (
          <React.Fragment key={page}>{dot}</React.Fragment>
        );
      })}
    </View>
  );
}
