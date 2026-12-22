import React from 'react';
import { Image, Pressable, Text, View, type ImageSourcePropType } from 'react-native';
import { Clock, Heart, MapPin, Star, Truck } from 'lucide-react-native';
import { listings } from '../../catalog';
import AppButton from '../../../../components/ui/AppButton';
import { colors } from '../../../../theme/colors';
import { styles } from './style';

type Props = {
  list?: boolean;
  wide?: boolean;
  area?: string;
  verified?: boolean;
  offer?: {
    name: string;
    icon: React.ReactNode;
    duration: string;
    slot: string;
    onBook?: () => void;
  };
  photo: ImageSourcePropType;
  name: string;
  rating: string;
  distance: string;
  price: string;
  open: boolean;
  pickup: boolean;
  saved: boolean;
  onToggle: () => void;
  onPress?: () => void;
};

export default function GarageCard({
  wide, area, offer, list, photo, name, rating, distance, price, open, pickup, saved, onToggle, onPress,
}: Props) {
  const garage = wide ? listings.find(item => item.name === name) : undefined;
  const book = offer?.onBook ?? onPress;
  return (
    <View style={[styles.card, (list || wide) && styles.list, wide && styles.wide]}>
      {wide ? (
        <View>
          <Pressable accessibilityRole="button" disabled={!onPress} onPress={onPress}>
            <Image source={photo} style={styles.hero} accessible={false} />
            {garage === listings[0] && <Text style={styles.featured}>Featured</Text>}
            <View style={styles.summary}>
              <View style={styles.row}>
                <Text style={styles.heading}>{name}, {area}</Text>
                <Text style={[styles.open, !open && styles.closed]}>{open ? 'Open now' : 'Closed'}</Text>
              </View>
              <View style={styles.inline}>
                <Star size={14} color={colors.strengthMedium} />
                <Text style={styles.stars}>{garage?.stars ?? rating}</Text>
                {garage && <Text style={styles.distance}>({garage.reviews} reviews)</Text>}
              </View>
              <View style={styles.inline}>
                <MapPin size={14} color={colors.navy} />
                <Text style={styles.distance}>{distance}</Text>
                <Clock size={14} color={colors.navy} />
                <Text style={styles.distance}>{garage?.hours}</Text>
              </View>
              <View style={styles.meta}>
                {pickup && <View style={styles.badge}>
                  <Truck size={13} color="#802900" /><Text style={styles.badgeText}>Pick-up &amp; Drop</Text>
                </View>}
                <View style={[styles.badge, styles.visit]}>
                  <MapPin size={13} color={colors.navy} /><Text style={styles.caption}>Visit Garage</Text>
                </View>
              </View>
              {offer && <>
                <Text style={styles.stars}>{offer.name} · {offer.duration}</Text>
                <Text style={styles.distance}>Next slot  {offer.slot}</Text>
              </>}
            </View>
          </Pressable>
          <View style={styles.bottom}>
            <Text style={styles.price}>{price}</Text>
            <View style={styles.book}>
              {book ? <AppButton compact label="Book" accessibilityLabel={'Book at ' + name} onPress={book} />
                : <AppButton compact label="Book" disabled />}
            </View>
          </View>
        </View>
      ) : (
      <Pressable disabled={!onPress} onPress={onPress} style={list && styles.horizontal}>
        <Image source={photo} style={list ? styles.thumb : styles.photo} accessible={false} />
        <View style={list ? styles.listInfo : styles.info}>
          <View style={styles.row}>
            <Text style={styles.name}>{name}</Text>
            {open && <Text style={styles.open}>Open now</Text>}
          </View>
          {list ? (
            <>
              <View style={styles.meta}>
                <Star size={15} color={colors.strengthMedium} fill={colors.strengthMedium} />
                <Text style={styles.distance}>{rating} · {distance}</Text>
              </View>
              <View style={styles.meta}>
                {pickup && <Text style={styles.mode}>Pick-up &amp; Drop</Text>}
                <Text style={[styles.mode, styles.visit]}>Visit Garage</Text>
              </View>
              <Text style={styles.price}>{price}</Text>
            </>
          ) : (
            <>
              <View style={styles.meta}>
                <View style={styles.rating}>
                  <Star size={14} color="#802900" fill="#802900" />
                  <Text style={styles.score}>{rating}</Text>
                </View>
                <Text style={styles.distance}>{distance}</Text>
              </View>
              <View style={styles.bottom}>
                {pickup && (
                  <View style={styles.pickup}>
                    <Truck size={15} color={colors.navy} />
                    <Text style={styles.caption}>Pick-up available</Text>
                  </View>
                )}
                <Text style={styles.price}>{price}</Text>
              </View>
            </>
          )}
        </View>
      </Pressable>
      )}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={(saved ? 'Unsave ' : 'Save ') + name}
        accessibilityState={{ selected: saved }}
        onPress={onToggle}
        style={[styles.target, list && styles.listTarget, wide && styles.wideTarget]}>
        <View style={[styles.heart, (list || wide) && styles.listHeart, wide && styles.wideHeart, saved && styles.saved]}>
          <Heart size={list ? 16 : 18} color={list && !saved ? colors.navy : colors.surface} fill={saved ? colors.surface : 'none'} />
        </View>
      </Pressable>
    </View>
  );
}
