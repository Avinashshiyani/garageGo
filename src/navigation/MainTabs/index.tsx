import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { createBottomTabNavigator, type BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { CalendarDays, Compass, House, UserRound } from 'lucide-react-native';
import HomeDashboard from '../../screens/home/HomeDashboard';
import { colors } from '../../theme/colors';
import Explore from '../../screens/discovery/Explore';
import MyBookings from '../../screens/booking/MyBookings';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList, MainTabParamList } from '../types';
import { styles } from './style';

const Tabs = createBottomTabNavigator<MainTabParamList>();
const items = [
  { name: 'Home', icon: House },
  { name: 'Explore', icon: Compass },
  { name: 'Bookings', icon: CalendarDays },
  { name: 'Profile', icon: UserRound },
] as const;

function renderTabs({ state, navigation, insets }: BottomTabBarProps) {
  return (
    <View style={[styles.bar, { paddingBottom: insets.bottom }]}>
      {items.map(({ name, icon: Icon }) => {
        const route = state.routes.find(item => item.name === name);
        const selected = state.routes[state.index].name === name;
        const color = selected ? colors.primary : colors.secondaryText;
        return (
          <Pressable key={name} accessibilityRole="tab"
            accessibilityState={{ selected, disabled: !route }}
            disabled={!route} style={styles.tab}
            onPress={() => {
              if (!route) {
                return;
              }
              const event = navigation.emit({
                type: 'tabPress', target: route.key, canPreventDefault: true,
              });
              if (!selected && !event.defaultPrevented) {
                navigation.navigate(route.name);
              }
            }}>
            <Icon accessible={false} size={24} color={color} />
            <Text style={[styles.label, { color }]}>{name}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

type Props = NativeStackScreenProps<RootStackParamList, 'MainTabs'>;

export default function MainTabs({ route }: Props) {
  return (
      <Tabs.Navigator backBehavior="history" tabBar={renderTabs} screenOptions={{ headerShown: false }}>
        <Tabs.Screen name="Home" component={HomeDashboard} initialParams={route.params} />
        <Tabs.Screen name="Explore" component={Explore} />
        <Tabs.Screen name="Bookings" component={MyBookings} />
      </Tabs.Navigator>
  );
}
