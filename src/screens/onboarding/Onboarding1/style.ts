import { StyleSheet } from 'react-native';

export function styles(height: number) {
  return StyleSheet.create({
    illustration: {
      width: '100%',
      maxWidth: Math.min(340, height * 0.45),
      aspectRatio: 1,
    },
    image: {
      position: 'absolute',
      width: '100%',
      height: '100%',
    },
    footer: {
      gap: 16,
    },
  });
}
