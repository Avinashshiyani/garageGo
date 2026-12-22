import React from 'react';
import { Text, View } from 'react-native';
import { styles as s } from './style';

const labels = {
  confirmed: 'Confirmed',
  active: 'In service',
  completed: 'Completed',
};

type Props = { status: keyof typeof labels };

export default function StatusChip({ status }: Props) {
  return (
    <View style={s.row}>
      {status === 'active' && <View style={s.dot} />}
      <Text style={[s.label, s[status]]}>{labels[status]}</Text>
    </View>
  );
}
