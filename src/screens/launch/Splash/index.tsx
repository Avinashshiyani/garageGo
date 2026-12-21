import React, { useMemo } from 'react';
import { Image, ScrollView, Text, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Defs, RadialGradient, Rect, Stop } from 'react-native-svg';
import { colors } from '../../../theme/colors';
import { styles } from './style';

export default function Splash() {
  const insets = useSafeAreaInsets();
  const style = useMemo(() => styles(insets), [insets]);
  const { width, height } = useWindowDimensions();
  // The Figma glow starts behind the icon and reaches the farthest corner.
  const centerY = height * 0.46;
  const radius = Math.hypot(width / 2, height - centerY);

  return (
    <View style={style.screen}>
      <Svg
        pointerEvents="none"
        style={style.glow}
        width={width}
        height={height}>
        <Defs>
          <RadialGradient
            id="glow"
            gradientUnits="userSpaceOnUse"
            cx={width / 2}
            cy={centerY}
            r={radius}>
            <Stop offset="0" stopColor={colors.primary} stopOpacity={0.22} />
            <Stop offset="0.26" stopColor={colors.primary} stopOpacity={0.08} />
            <Stop offset="0.6" stopColor={colors.primary} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Rect width={width} height={height} fill="url(#glow)" />
      </Svg>
      <Image
        accessible={false}
        source={require('../../../assets/images/road.png')}
        resizeMode="stretch"
        fadeDuration={0}
        style={style.road}
      />
      <ScrollView
        contentContainerStyle={style.content}
        contentInsetAdjustmentBehavior="never"
        bounces={false}
        showsVerticalScrollIndicator={false}>
        <View accessible accessibilityRole="header" style={style.brand}>
          <Image
            accessible={false}
            source={require('../../../assets/images/garagego.png')}
            fadeDuration={0}
            style={style.logo}
          />
          <Text style={style.wordmark}>GarageGo</Text>
          <Text style={style.tagline}>Your car, our care</Text>
        </View>
        <View style={style.loading}>
          <View style={[style.dot, style.active]} />
          <View style={style.dot} />
          <View style={style.dot} />
        </View>
      </ScrollView>
    </View>
  );
}
