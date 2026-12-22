import React from 'react';
import { Image, Text, View, type ImageSourcePropType } from 'react-native';
import StatusChip from '../../../../components/ui/StatusChip';
import { styles as s } from './style';

type Props = {
  garage: string;
  summary: string;
  photo?: ImageSourcePropType;
  status: React.ComponentProps<typeof StatusChip>['status'];
  children: React.ReactNode;
};

export default function BookingCard({ garage, summary, photo, status, children }: Props) {
  return (
    <View style={[s.card, status === 'completed' && s.preview]}>
      <View style={s.header}>
        {photo && <Image source={photo} accessible={false} style={s.photo} />}
        <View style={s.info}>
          <Text style={s.name}>{garage}</Text>
          <Text style={s.summary}>{summary}</Text>
        </View>
        <StatusChip status={status} />
      </View>
      {children}
    </View>
  );
}
