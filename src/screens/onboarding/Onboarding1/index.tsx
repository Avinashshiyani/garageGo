import React, { useCallback, useMemo } from 'react';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Image, useWindowDimensions, View } from 'react-native';
import Svg, { Defs, RadialGradient, Rect, Stop } from 'react-native-svg';
import OnboardingLayout from '../../../components/layout/OnboardingLayout';
import AppButton from '../../../components/ui/AppButton';
import PageDots from '../../../components/ui/PageDots';
import type { RootStackParamList } from '../../../navigation/types';
import { colors } from '../../../theme/colors';
import { styles } from './style';

type Props = NativeStackScreenProps<RootStackParamList, 'Onboarding1'>;

export default function Onboarding1({ navigation }: Props) {
  const { height } = useWindowDimensions();
  const style = useMemo(() => styles(height), [height]);

  const goNext = useCallback(() => {
    if (navigation.isFocused()) {
      navigation.navigate('Onboarding2');
    }
  }, [navigation]);

  return (
    <OnboardingLayout
      onSwipeNext={goNext}
      skip={{ disabled: true }}
      title={'Find trusted\ngarages near you'}
      body={'Compare ratings, prices and distance\nin seconds.'}
      artwork={
        <View style={style.illustration}>
          <Image
            source={require('../../../assets/illustrations/nearby-garages.jpg')}
            style={style.image}
            resizeMode="contain"
            fadeDuration={0}
            accessible={false}
          />
          <Svg
            width="100%"
            height="100%"
            pointerEvents="none"
            viewBox="0 0 340 340">
            <Defs>
              <RadialGradient
                id="artworkFade"
                gradientUnits="userSpaceOnUse"
                cx={170}
                cy={170}
                r={170 * Math.SQRT2}>
                <Stop
                  offset="0.55"
                  stopColor={colors.background}
                  stopOpacity={0}
                />
                <Stop offset="0.76" stopColor={colors.background} />
              </RadialGradient>
            </Defs>
            <Rect width={340} height={340} fill="url(#artworkFade)" />
          </Svg>
        </View>
      }
      footer={
        <View style={style.footer}>
          <PageDots count={3} current={1} />
          <AppButton label="Next" onPress={goNext} />
        </View>
      }
    />
  );
}
