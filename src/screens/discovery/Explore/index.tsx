import React, { useRef, useState } from 'react';
import { FlatList, Keyboard, Pressable, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { KeyboardAvoidingView } from 'react-native-keyboard-controller';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useScrollToTop } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { Map, MapPin, Search, SlidersHorizontal, X } from 'lucide-react-native';
import AppHeader from '../../../components/layout/AppHeader';
import FilterChip from '../../../components/ui/FilterChip';
import GarageCard from '../../../features/discovery/components/GarageCard';
import { listings, services } from '../../../features/discovery/catalog';
import { useFavorites } from '../../../features/discovery/favorites';
import type { MainTabParamList, RootStackParamList } from '../../../navigation/types';
import { colors } from '../../../theme/colors';
import { styles as s } from './style';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Explore'>,
  NativeStackScreenProps<RootStackParamList>
>;

export default function Explore({ navigation }: Props) {
  const list = useRef<FlatList<(typeof listings)[number]>>(null);
  useScrollToTop(list);
  const { saved, toggle } = useFavorites();
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(false);
  const term = query.trim().toLowerCase();
  const matches = services.filter(service =>
    (service.name + ' ' + service.label).toLowerCase().includes(term));
  const results = listings.filter((garage, index) =>
    (!term || (garage.name + ' ' + garage.area).toLowerCase().includes(term)
      || matches.some(service => service.prices[index] != null))
  ).sort((a, b) => a.km - b.km);

  function top() {
    list.current?.scrollToOffset({ offset: 0, animated: false });
  }

  return (
    <KeyboardAvoidingView behavior="padding" style={s.root}>
    <SafeAreaView style={s.root} edges={['top', 'left', 'right']}>
      <View style={s.header}>
        <View style={s.row}>
          <AppHeader onBack={() => navigation.goBack()} />
          <Text accessibilityRole="header" style={s.heading}>Garages near you</Text>
          <View style={s.circle}><Map size={19} color={colors.navy} /></View>
        </View>
        <View style={s.location}>
          <MapPin size={14} color={colors.primary} />
          <Text style={s.caption}>Navrangpura, Ahmedabad</Text>
        </View>
        <View style={s.search}>
          <Search size={19} color={colors.secondaryText} />
          <TextInput style={s.input} placeholder="Search garage or service"
            accessibilityLabel="Search garage or service" placeholderTextColor={colors.secondaryText}
            autoCorrect={false} returnKeyType="search" value={query}
            onChangeText={text => { setQuery(text); top(); }} />
          {!!query && <Pressable accessibilityLabel="Clear search" accessibilityRole="button"
            hitSlop={6} onPress={() => { setQuery(''); top(); }}>
            <X size={18} color={colors.navy} />
          </Pressable>}
          <Pressable style={s.control} accessibilityRole="button" hitSlop={6}
            accessibilityLabel="Service filters" accessibilityState={{ expanded }}
            onPress={() => { setExpanded(!expanded); top(); }}>
            <SlidersHorizontal size={18} color={colors.primary} />
          </Pressable>
        </View>
      </View>
      <FlatList ref={list} data={results} keyExtractor={item => item.name}
        keyboardShouldPersistTaps="handled" keyboardDismissMode="none"
        showsVerticalScrollIndicator={false} contentContainerStyle={s.content}
        ListHeaderComponent={<View>
          {expanded && <View style={s.services}>
            {services.map(service => <FilterChip key={service.id} label={service.name}
              selected={query === service.name} onPress={() => {
                setQuery(query === service.name ? '' : service.name);
                setExpanded(false);
                top();
              }} />)}
          </View>}
          <View style={s.row}>
            <Text style={s.count}>{results.length} {results.length === 1 ? 'garage' : 'garages'} found</Text>
            <View style={s.segment}>
              <Text style={s.active}>List</Text>
              <Text accessibilityState={{ disabled: true }} style={s.option}>Map</Text>
            </View>
          </View>
        </View>}
        ListEmptyComponent={<Text accessibilityRole="button" style={s.clear}
          onPress={() => setQuery('')}>Clear filters</Text>}
        renderItem={({ item }) => <GarageCard {...item} wide
          price={'Starting ₹' + item.price.toLocaleString('en-IN')}
          onPress={() => {
            Keyboard.dismiss();
            navigation.navigate('GarageDetail', {
              garageId: item.id,
              serviceId: matches.length === 1 && matches[0].prices[listings.indexOf(item)] != null
                ? matches[0].id : undefined,
            });
          }}
          saved={saved.includes(item.name)} onToggle={() => toggle(item.name)} />}
      />
    </SafeAreaView>
    </KeyboardAvoidingView>
  );
}
