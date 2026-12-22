import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { ArrowLeft } from 'lucide-react-native';
import { colors } from '../../../theme/colors';
import { styles } from './style';

type Props = {
  onBack?: () => void;
  title?: string;
};

export default function AppHeader({ onBack, title }: Props) {
  return (
    <View style={styles.row}>
      {onBack && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Go back"
          onPress={onBack}
          style={({ pressed }) => [styles.back, pressed && styles.pressed]}>
          <ArrowLeft accessible={false} size={24} color={colors.navy} />
        </Pressable>
      )}
      {title && (
        <Text accessibilityRole="header" style={styles.title}>
          {title}
        </Text>
      )}
    </View>
  );
}
