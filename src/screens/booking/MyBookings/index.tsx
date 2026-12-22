import React, { useRef } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useScrollToTop } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CalendarDays, Clock, Ellipsis, Search, Star, Truck } from 'lucide-react-native';
import AppButton from '../../../components/ui/AppButton';
import BookingCard from '../../../features/booking/components/BookingCard';
import { upcoming, inService, completed } from '../../../features/booking/preview';
import type { MainTabParamList } from '../../../navigation/types';
import { colors } from '../../../theme/colors';
import { styles as s } from './style';

type Props = BottomTabScreenProps<MainTabParamList, 'Bookings'>;
const sections = ['Upcoming', 'Completed', 'Cancelled'] as const;

export default function MyBookings({ navigation, route }: Props) {
  const scroll = useRef<ScrollView>(null);
  useScrollToTop(scroll);
  const selected = route.params?.section ?? 'Upcoming';

  function select(section: (typeof sections)[number]) {
    navigation.setParams({ section });
    scroll.current?.scrollTo({ y: 0, animated: false });
  }

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={s.root}>
      <View style={s.header}>
        <View style={s.between}>
          <Text accessibilityRole="header" style={s.title}>My bookings</Text>
          <Pressable disabled accessibilityRole="button" accessibilityLabel="Find a booking"
            accessibilityState={{ disabled: true }} style={s.search}>
            <Search size={20} color={colors.navy} />
          </Pressable>
        </View>
        <View style={s.tabs}>
          {sections.map(section => (
            <Pressable key={section} accessibilityRole="tab"
              accessibilityState={{ selected: selected === section }}
              onPress={() => select(section)}
              style={[s.tab, selected === section && s.active]}>
              <Text style={[s.tabText, selected === section && s.selected]}>{section}</Text>
              {section === 'Upcoming' && <Text style={s.count}>1</Text>}
            </Pressable>
          ))}
        </View>
      </View>
      <ScrollView ref={scroll} contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>
        {selected === 'Upcoming' && (
          <>
            <BookingCard garage={upcoming.garage} photo={upcoming.photo}
              status="confirmed" summary={'Booking ID ' + upcoming.reference}>
              <View style={s.rule} />
              <View style={s.schedule}>
                <View style={s.slot}>
                  <CalendarDays color={colors.primary} size={18} />
                  <Text style={s.strong}>{upcoming.day}</Text>
                </View>
                <View style={s.slot}>
                  <Clock color={colors.primary} size={18} />
                  <Text style={s.strong}>{upcoming.time} pick-up</Text>
                </View>
              </View>
              <View style={s.mode}>
                <Truck size={16} color="#802900" />
                <Text style={s.modeLabel}>{upcoming.mode}</Text>
              </View>
              <View style={s.between}>
                <Text style={s.services}>{upcoming.service}, {upcoming.extra}</Text>
                <View style={s.amount}>
                  <Text style={s.price}>{upcoming.amount}</Text>
                  <Text style={s.caption}>Paid</Text>
                </View>
              </View>
              <View style={s.progress}>
                <View accessibilityRole="progressbar" accessibilityLabel="Service progress"
                  accessibilityValue={{ min: 0, max: 100, now: upcoming.progress }} style={s.track}>
                  <View style={[s.fill, { width: (upcoming.progress + '%') as `${number}%` }]} />
                </View>
                <Text style={s.caption}>{upcoming.update}</Text>
              </View>
              <View style={s.actions}>
                <View style={s.flex}><AppButton compact label="Track" disabled /></View>
                <View style={s.flex}><AppButton compact label="Reschedule" variant="outline" disabled /></View>
                <Pressable disabled accessibilityRole="button" accessibilityLabel="Manage booking"
                  accessibilityState={{ disabled: true }} style={s.more}>
                  <Ellipsis color={colors.navy} size={20} />
                </Pressable>
              </View>
            </BookingCard>
            <BookingCard garage={inService.garage} summary={inService.summary} status="active">
              <View style={[s.between, s.live]}>
                <Text style={s.service}>{inService.service}</Text>
                <View style={s.short}><AppButton compact label="Track" disabled /></View>
              </View>
            </BookingCard>
            <View style={s.preview}>
              <Text style={s.caption}>Completed tab preview</Text>
              <Pressable accessibilityRole="button" hitSlop={10} onPress={() => select('Completed')}>
                <Text style={s.link}>View Completed</Text>
              </Pressable>
            </View>
          </>
        )}
        {selected !== 'Cancelled' ? (
          <BookingCard garage={completed.garage} summary={completed.summary} status="completed">
            <View style={s.actions}>
              <View style={s.flex}><AppButton compact variant="outline" label="Rebook" disabled /></View>
              <View style={s.flex}>
                <AppButton compact label="Rate" disabled
                  leadingIcon={<Star size={18} color={colors.surface} />} />
              </View>
            </View>
          </BookingCard>
        ) : (
          <Text style={s.empty}>No cancelled bookings</Text>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
