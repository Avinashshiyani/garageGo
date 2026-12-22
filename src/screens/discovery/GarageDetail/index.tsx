import React, { useState } from 'react';
import { ImageBackground, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  ArrowLeft, BadgeCheck, CarFront, Clock, Heart, MapPin, MessageCircle,
  Navigation, Phone, Share2, Star, Truck,
} from 'lucide-react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import AppButton from '../../../components/ui/AppButton';
import { listings, services, type ServiceId } from '../../../features/discovery/catalog';
import { useFavorites } from '../../../features/discovery/favorites';
import type { RootStackParamList } from '../../../navigation/types';
import { colors as c } from '../../../theme/colors';
import { styles as s } from './style';

type Props = NativeStackScreenProps<RootStackParamList, 'GarageDetail'>;
const actions = [['Call', Phone], ['Directions', Navigation], ['Chat', MessageCircle]] as const;
const modes = [
  [true, Truck, 'From ₹199', 'Pick-up & Drop', 'We collect and return your car'],
  [false, CarFront, 'Free', 'Visit Garage', 'Drive in at your booked time'],
] as const;
const order: ServiceId[] = ['full_car_service', 'oil_change', 'ac_service', 'brakes',
  'car_wash', 'tyres', 'battery', 'denting_painting'];
const money = (value: number) => '₹' + value.toLocaleString('en-IN');

export default function GarageDetail({ navigation, route }: Props) {
  const index = listings.findIndex(item => item.id === route.params.garageId);
  const garage = listings[index];
  const { saved, toggle } = useFavorites();
  const [pickup, setPickup] = useState(garage?.pickup ?? false);
  const [tab, setTab] = useState('Services');
  const [all, setAll] = useState(false);
  const [id, setId] = useState(route.params.serviceId);
  if (!garage) {
    return <SafeAreaView><AppButton label="Back to garages" onPress={navigation.goBack} /></SafeAreaView>;
  }
  const favorite = saved.includes(garage.name);
  const offers = order.flatMap(key => {
    const service = services.find(item => item.id === key);
    const price = service?.prices[index];
    if (!service || !price) return [];
    const name = key === 'brakes' ? 'Brake Check' : key === 'car_wash' ? 'Car Wash and Detailing' : service.name;
    const duration = key === 'ac_service' && garage.id === 'speed' ? '1 hr 30 min' : service.duration;
    return [{ ...service, name, price, duration }];
  });
  const chosen = offers.find(item => item.id === id);
  const visible = all ? offers : offers.slice(0, 5);
  if (chosen && !visible.includes(chosen)) visible.unshift(chosen);

  return (
    <SafeAreaView style={s.root}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={s.content}>
        <ImageBackground source={garage.photo} style={s.hero}>
          <Svg style={s.overlay} width="100%" height="100%">
            <Defs>
              <LinearGradient id="shade" x1="0%" y1="0%" x2="0%" y2="100%">
                <Stop offset="0" stopColor={c.navy} stopOpacity={0.36} />
                <Stop offset="0.37" stopColor={c.navy} stopOpacity={0} />
                <Stop offset="0.69" stopColor={c.navy} stopOpacity={0} />
                <Stop offset="1" stopColor={c.navy} stopOpacity={0.44} />
              </LinearGradient>
            </Defs>
            <Rect width="100%" height="100%" fill="url(#shade)" />
          </Svg>
          <View style={s.row}>
            <Pressable accessibilityRole="button" accessibilityLabel="Go back" hitSlop={4}
              style={s.circle} onPress={() => navigation.goBack()}>
              <ArrowLeft size={22} color={c.navy} />
            </Pressable>
            <View style={s.line}>
              <View style={s.circle}><Share2 size={19} color={c.navy} /></View>
              <Pressable accessibilityRole="button" accessibilityState={{ selected: favorite }}
                accessibilityLabel={favorite ? 'Remove from favorites' : 'Save garage'}
                style={s.circle} hitSlop={4} onPress={() => toggle(garage.name)}>
                <Heart size={20} color={favorite ? c.primary : c.navy} fill={favorite ? c.primary : 'none'} />
              </Pressable>
            </View>
          </View>
        </ImageBackground>
        <View style={s.info}>
          <View style={s.row}>
            <Text accessibilityRole="header" style={s.title}>{garage.name}</Text>
            <Text style={[s.status, !garage.open && s.closed]}>{garage.open ? 'Open now' : 'Closed'}</Text>
          </View>
          <View style={s.line}>
            <MapPin size={16} color={c.secondaryText} />
            <Text style={s.body}>{garage.area}, Ahmedabad · {garage.distance}</Text>
          </View>
          <View style={s.wrap}>
            <Star size={16} color={c.primary} fill={c.primary} />
            <Text style={s.bold}>{garage.stars}</Text>
            <Text style={s.body}>({garage.reviews} reviews)</Text>
            {garage.verified && <View style={s.verified}>
              <BadgeCheck size={14} color={c.strengthStrong} /><Text style={s.green}>Verified</Text>
            </View>}
          </View>
          <View style={s.line}>
            <Clock size={16} color={c.secondaryText} />
            <Text style={s.body}>{garage.hours.replace('Closes', 'Open until')}</Text>
          </View>
          <View style={s.actions}>
            {actions.map(([label, Icon]) => <View key={label} style={s.action}>
              <Icon size={20} color={c.primary} /><Text style={s.small}>{label}</Text>
            </View>)}
          </View>
        </View>
        <View style={s.bodyArea}>
          <View style={s.group}>
            <Text style={s.heading}>Service options</Text>
            <View style={s.modes}>
              {modes.map(([value, Icon, fee, label, description]) => value && !garage.pickup ? null : (
                <Pressable key={label} accessibilityRole="radio" accessibilityState={{ checked: pickup === value }}
                  style={[s.mode, pickup === value && s.chosen]} onPress={() => setPickup(value)}>
                  <View style={s.row}>
                    <View style={s.modeIcon}><Icon size={20} color={c.primary} /></View>
                    <Text style={s.small}>{fee}</Text>
                  </View>
                  <Text style={s.bold}>{label}</Text>
                  <Text style={s.caption}>{description}</Text>
                </Pressable>
              ))}
            </View>
          </View>
          <View style={s.tabs}>
            {['Services', 'Reviews', 'About'].map(label => (
              <Pressable key={label} accessibilityRole="tab" accessibilityState={{ selected: tab === label }}
                onPress={() => setTab(label)} style={[s.tab, tab === label && s.active]}>
                <Text style={tab === label ? s.link : s.bold}>{label}</Text>
              </Pressable>
            ))}
          </View>
          {tab === 'Services' && <View style={s.services}>
            {visible.map(item => (
              <Pressable key={item.id} accessibilityRole="radio" accessibilityState={{ checked: id === item.id }}
                style={[s.offer, item.id === id && s.chosen]}
                onPress={() => setId(id === item.id ? undefined : item.id)}>
                <View style={s.icon}>{item.icon}</View>
                <View style={s.flex}>
                  <Text style={s.name}>{item.name}</Text>
                  <Text style={s.caption}>Takes {item.duration}</Text>
                </View>
                <Text style={s.price}>{money(item.price)}</Text>
              </Pressable>
            ))}
            {offers.length > 5 && <Text accessibilityRole="button" style={s.more}
              onPress={() => setAll(!all)}>{all ? 'Show fewer services' : 'View all services'}</Text>}
          </View>}
          {tab === 'About' ? <View style={s.group}>
            <Text style={s.heading}>{garage.name}</Text>
            <Text style={s.body}>{garage.area}, Ahmedabad · {garage.hours}</Text>
            <Text style={s.body}>{offers.map(item => item.name).join(' · ')}</Text>
          </View> : <View style={s.group}>
            <View style={s.row}>
              <Text style={s.heading}>Customer reviews</Text>
              {tab === 'Services' && <Text style={s.link} accessibilityRole="button"
                onPress={() => setTab('Reviews')}>See all</Text>}
            </View>
            {tab === 'Reviews' && <Text style={s.body}>{garage.stars} out of 5 · {garage.reviews} reviews</Text>}
            {garage.id === 'autocare' ? <View style={s.review}>
              <View style={s.line}>
                <View style={s.avatar}><Text style={s.bold}>RM</Text></View>
                <View style={s.flex}>
                  <Text style={s.bold}>Rohan M.</Text>
                  <View style={s.stars} accessible accessibilityLabel="5 out of 5 stars">
                    {[1, 2, 3, 4, 5].map(n => <Star key={n} size={14} fill={c.primary} color={c.primary} />)}
                  </View>
                </View>
                <Text style={s.caption}>2 days ago</Text>
              </View>
              <Text style={s.body}>Quick pick-up and fair price. Car came back spotless.</Text>
            </View> : tab === 'Services' && <Text style={s.body}>{garage.stars} out of 5 · {garage.reviews} reviews</Text>}
          </View>}
        </View>
      </ScrollView>
      <View style={s.footer}>
        <View style={s.flex}>
          <Text style={s.caption}>{chosen ? 'Service price' : 'Starting from'}</Text>
          <Text style={s.total}>{money(chosen?.price ?? garage.price)}</Text>
        </View>
        <View style={s.button}><AppButton label="Book Now" disabled /></View>
      </View>
    </SafeAreaView>
  );
}
