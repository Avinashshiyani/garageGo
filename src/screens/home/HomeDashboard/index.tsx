import React, { useEffect, useRef } from 'react';
import { Image, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useScrollToTop } from '@react-navigation/native';
import Animated, {
  Easing, FadeIn, ReduceMotion, useAnimatedProps, useSharedValue, withTiming,
} from 'react-native-reanimated';
import { LockKeyhole, Bell, CalendarDays, Clock, Truck, CarFront, ChevronDown, MapPin } from 'lucide-react-native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { MainTabParamList } from '../../../navigation/types';
import { shadowCar } from '../../../assets/vectors/explore';
import Svg, { Circle, Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import * as art from '../../../assets/vectors/home';
import AppButton from '../../../components/ui/AppButton';
import { upcoming } from '../../../features/booking/preview';
import { useFavorites } from '../../../features/discovery/favorites';
import GarageCard from '../../../features/discovery/components/GarageCard';
import ServiceTile from '../../../features/discovery/components/ServiceTile';
import { colors } from '../../../theme/colors';
import { styles as s } from './style';

const ProgressCircle = Animated.createAnimatedComponent(Circle);
const circumference = 2 * Math.PI * 38;
const healthScore = 82;

const services = [
  [{ label: 'Oil Change', icon: art.oil }, { label: 'AC Service', icon: art.ac },
    { label: 'Tyres', icon: art.tyres }],
  [{ label: 'Battery', icon: art.battery }, { label: 'Car Wash', icon: art.wash },
    { label: 'More', icon: art.more }],
];

const garages = [
  { name: 'AutoCare Hub', photo: require('../../../assets/images/autocare.jpg'),
    rating: '4.8 (320)', distance: '1.2 km' },
  { name: 'Speed Motors', photo: require('../../../assets/images/speed-motors.jpg'),
    rating: '4.7 (215)', distance: '1.8 km' },
];

type Props = BottomTabScreenProps<MainTabParamList, 'Home'>;

export default function HomeDashboard({ navigation, route }: Props) {
  const booked = route.params?.booked === true;
  const progress = useSharedValue(0);
  useEffect(() => {
    if (booked) {
      progress.value = withTiming(healthScore / 100, {
        duration: 950, easing: Easing.out(Easing.cubic), reduceMotion: ReduceMotion.System,
      });
    }
  }, [booked, progress]);
  const ringProps = useAnimatedProps(() => ({
    strokeDashoffset: circumference * (1 - progress.value),
  }));
  const scroll = useRef<ScrollView>(null);
  useScrollToTop(scroll);
  const { saved, toggle } = useFavorites();

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={s.root}>
      <View style={s.header}>
        <View style={s.identity}>
          <Image source={require('../../../assets/images/avatar.jpg')} style={s.avatar} />
          <View style={s.greeting}>
            <View style={s.line}>
              <Text style={s.morning}>Good morning</Text>
              {art.morning}
            </View>
            <Text style={s.title}>Avinash</Text>
          </View>
          <View accessible accessibilityLabel="Notifications" style={s.bell}>
            <Bell size={22} color={colors.navy} />
          </View>
        </View>
        <ScrollView horizontal style={s.bleed} contentContainerStyle={s.pills}
          showsHorizontalScrollIndicator={false}>
          <View style={s.pill}>
            <MapPin color={colors.primary} size={18} />
            <Text style={s.small}>Navrangpura, Ahmedabad</Text>
            <ChevronDown color={colors.secondaryText} size={18} />
          </View>
          <View style={s.pill}>
            <CarFront color={colors.primary} size={18} />
            <Text style={s.small}>Hyundai Creta · GJ 01 AB 1234</Text>
            <ChevronDown color={colors.secondaryText} size={18} />
          </View>
        </ScrollView>
      </View>
      <ScrollView ref={scroll} contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>
        <View style={s.section}>
          <View style={s.between}>
            <Text accessibilityRole="header" style={s.title}>Upcoming service</Text>
            {booked && (
              <Text accessibilityRole="link" style={s.link}
                onPress={() => navigation.navigate('Bookings', { section: 'Upcoming' })}>
                View all
              </Text>
            )}
          </View>
          {booked ? (
            <View style={s.booking}>
              <Svg width="100%" height="100%" style={s.background}>
                <Defs>
                  <LinearGradient id="booking" x1="0%" y1="0%" x2="100%" y2="100%">
                    <Stop offset="0" stopColor={colors.navy} />
                    <Stop offset="1" stopColor="#16305A" />
                  </LinearGradient>
                </Defs>
                <Rect width="100%" height="100%" fill="url(#booking)" />
              </Svg>
              <View style={s.shadowCar}>{shadowCar}</View>
              <View style={s.between}>
                <View style={s.centerLeft}>
                  <Text style={[s.title, s.white]}>{upcoming.service}</Text>
                  <Text style={[s.body, s.white]}>{upcoming.garage}, {upcoming.area}</Text>
                </View>
                <Text style={s.confirmed}>Confirmed</Text>
              </View>
              <View style={[s.between, s.schedule]}>
                {([[CalendarDays, upcoming.day], [Clock, upcoming.time], [Truck, upcoming.mode]] as const).map(
                  ([Icon, label]) => (
                    <View key={label} style={s.line}>
                      <Icon color={colors.primary} size={16} />
                      <Text style={[s.small, s.white]}>{label}</Text>
                    </View>
                  ),
                )}
              </View>
              <View style={s.grid}>
                <Text style={[s.bookingAction, s.primary]}>View Details</Text>
                <Text style={s.bookingAction}>Reschedule</Text>
              </View>
            </View>
          ) : (
            <View style={[s.card, s.empty]}>
              <View style={s.center}>{art.emptyCar}</View>
              <View style={s.center}>
                <Text style={[s.title, s.centerText]}>No upcoming service</Text>
                <Text style={[s.body, s.centerText]}>Book your first service in under a minute.</Text>
              </View>
              <View style={s.buttons}>
                <AppButton label="Book a service" disabled />
              </View>
            </View>
          )}
        </View>
        <View style={[s.card, s.health]}>
          <Animated.View entering={FadeIn.duration(450).reduceMotion(ReduceMotion.System)}
            accessible accessibilityLabel={booked ? healthScore + ' out of 100' : 'Score locked'}
            style={s.ring}>
            <Svg width={88} height={88} style={s.background}>
              <Circle cx={44} cy={44} r={38} stroke={colors.border} strokeWidth={7} fill="none" />
              {booked && <ProgressCircle cx={44} cy={44} r={38} fill="none"
                stroke={colors.success} strokeWidth={7} strokeLinecap="round"
                strokeDasharray={[circumference, circumference]} animatedProps={ringProps}
                transform="rotate(-90 44 44)" />}
            </Svg>
            {booked ? <>
              <Text style={s.score}>{healthScore}</Text>
              <Text style={s.outOf}>/ 100</Text>
            </> : <LockKeyhole size={25} color={colors.secondaryText} />}
          </Animated.View>
          <View style={s.details}>
            <Text style={s.title}>Vehicle Health Score</Text>
            {booked && <Text style={s.good}>Good</Text>}
            <Text style={s.body}>{booked ? 'Next service due in 12 days.' : 'Book your first service to unlock your score.'}</Text>
          </View>
        </View>
        <View style={s.section}>
          <Text accessibilityRole="header" style={s.title}>Quick services</Text>
          {services.map(row => (
            <View key={row[0].label} style={s.grid}>
              {row.map(service => (
                <ServiceTile key={service.label} {...service} />
              ))}
            </View>
          ))}
        </View>
        <View style={s.section}>
          <View style={s.between}>
            <Text accessibilityRole="header" style={s.title}>Nearby garages</Text>
            <Text accessibilityRole="link" onPress={() => navigation.navigate('Explore')} style={s.link}>See all</Text>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}
            style={s.bleed} contentContainerStyle={s.garages}>
            {garages.map(garage => (
              <GarageCard key={garage.name} {...garage} open pickup
                price="Starting ₹499"
                saved={saved.includes(garage.name)} onToggle={() => toggle(garage.name)} />
            ))}
          </ScrollView>
        </View>
        <View style={[s.offer, booked && s.bookedOffer]}>
          <Svg width="100%" height="100%" style={s.background} accessible={false}>
            <Defs>
              <LinearGradient id="winter" x1="0%" y1="0%" x2="100%" y2="100%">
                <Stop offset="0" stopColor={colors.primary} />
                <Stop offset="1" stopColor="#FF9B5E" />
              </LinearGradient>
            </Defs>
            <Rect width="100%" height="100%" fill="url(#winter)" />
          </Svg>
          <View style={s.promo}>
            {!booked && <Text style={s.badge}>First service: 20% off</Text>}
            <Text style={[s.title, s.white]}>Winter care check-up</Text>
            <Text style={[s.body, s.white]}>Flat 20% off, up to ₹300</Text>
            <Text style={s.code}>WINTER20</Text>
          </View>
          {art.winterCar}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
