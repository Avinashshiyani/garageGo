import React from 'react';
import Svg, { Path } from 'react-native-svg';
import { colors } from '../../theme/colors';

// Original vector paths from the GarageGo Figma file.
export const loginCar = (
  <Svg width="100%" height="100%" viewBox="0 0 220 120" accessible={false}>
    <Path fill={colors.navy} d="M34 68 L58 28 C63.5 18.8 73.5 13 84.3 13 L138.5 13 C149.6 13 159.9 19 165.4 28.6 L187 66 L200 66 C209.9 66 218 74.1 218 84 L218 92 C218 96.4 214.4 100 210 100 L194 100 C194 111 185 120 174 120 C163 120 154 111 154 100 L76 100 C76 111 67 120 56 120 C45 120 36 111 36 100 L16 100 C11.6 100 8 96.4 8 92 L8 85 C8 75.6 15.6 68 25 68 L34 68 Z M64 36 L49 62 L104 62 L104 30 L78 30 C72.2 30 66.8 32.3 64 36 Z M118 30 L118 62 L170 62 L154 35 C151.1 31.8 147 30 142.6 30 L118 30 Z" />
  </Svg>
);
