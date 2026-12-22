import React from 'react';
import { Text, View } from 'react-native';
import { appleMark, googleMark } from '../../../../assets/vectors/providerMarks';
import AppButton from '../../../../components/ui/AppButton';
import { styles } from './style';

const providers = [
  { name: 'Google', icon: googleMark },
  { name: 'Apple', icon: appleMark },
];

type Props = { separator: string };

export default function AuthProviders({ separator }: Props) {
  return (
    <View style={styles.section}>
      <View style={styles.separator}>
        <View style={styles.rule} />
        <Text style={styles.caption}>{separator}</Text>
        <View style={styles.rule} />
      </View>
      <View style={styles.providers}>
        {providers.map(provider => (
          <View key={provider.name} style={styles.provider}>
            <AppButton
              variant="outline"
              disabled
              label={provider.name}
              leadingIcon={provider.icon}
            />
          </View>
        ))}
      </View>
    </View>
  );
}
