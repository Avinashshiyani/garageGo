import React, { useMemo } from 'react';
import { PanResponder, Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { styles } from './style';

type Props = {
  artwork: React.ReactNode;
  title: string;
  body: string;
  skip?: { onPress: () => void } | { disabled: true };
  onSwipeNext?: () => void;
  footer: React.ReactNode;
};

export default function OnboardingLayout({
  artwork,
  title,
  body,
  skip,
  onSwipeNext,
  footer,
}: Props) {
  const insets = useSafeAreaInsets();
  const style = useMemo(() => styles(insets), [insets]);
  const swipe = useMemo(() => {
    if (!onSwipeNext) {
      return undefined;
    }
    return PanResponder.create({
      onMoveShouldSetPanResponder: (_, { dx, dy }) =>
        dx < -16 && -dx > Math.abs(dy) * 2,
      onPanResponderRelease: (_, { dx, dy }) => {
        if (dx < -60 && -dx > Math.abs(dy) * 2) {
          onSwipeNext();
        }
      },
    });
  }, [onSwipeNext]);

  return (
    <ScrollView
      style={style.screen}
      contentContainerStyle={style.content}
      contentInsetAdjustmentBehavior="never"
      showsVerticalScrollIndicator={false}
      alwaysBounceVertical={false}>
      <View style={style.header}>
        {skip && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Skip onboarding"
            accessibilityState={{ disabled: 'disabled' in skip }}
            disabled={'disabled' in skip}
            onPress={'onPress' in skip ? skip.onPress : undefined}
            style={style.skip}>
            <Text style={style.skipLabel}>Skip</Text>
          </Pressable>
        )}
      </View>
      <View style={style.artwork} {...swipe?.panHandlers}>
        {artwork}
      </View>
      <Text accessibilityRole="header" style={style.title}>
        {title}
      </Text>
      <Text style={style.body}>{body}</Text>
      {footer}
    </ScrollView>
  );
}
