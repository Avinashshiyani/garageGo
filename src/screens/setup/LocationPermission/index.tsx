import React from 'react';
import { Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  garageMap,
  locationIcon,
  nearbyIcon,
  pickupIcon,
} from '../../../assets/vectors/locationPermission';
import FormScreen from '../../../components/layout/FormScreen';
import AppButton from '../../../components/ui/AppButton';
import SetupHeader from '../../../features/setup/components/SetupHeader';
import type { RootStackParamList } from '../../../navigation/types';
import { styles } from './style';

type Props = NativeStackScreenProps<RootStackParamList, 'LocationPermission'>;

export default function LocationPermission({ navigation }: Props) {
  function openHome() {
    if (navigation.isFocused()) {
      navigation.reset({ index: 0, routes: [{ name: 'MainTabs' }] });
    }
  }

  function goBack() {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.replace('AddVehicle');
    }
  }

  return (
    <FormScreen
      action={
        <View style={styles.actions}>
          <AppButton
            label="Allow Location"
            leadingIcon={<View style={styles.buttonIcon}>{locationIcon}</View>}
            onPress={openHome}
          />
        </View>
      }>
      <SetupHeader step={2} total={2} onBack={goBack} onSkip={openHome} />
      <View style={styles.content}>
        <View style={styles.map}>{garageMap}</View>
        <View style={styles.copy}>
          <Text accessibilityRole="header" style={styles.heading}>
            Find garages near you
          </Text>
          <Text style={styles.subtitle}>
            Allow location access to see nearby garages, distance and pick-up
            availability in your area.
          </Text>
        </View>
        <View style={styles.card}>
          <View style={styles.row}>
            <View style={styles.badge}>{nearbyIcon}</View>
            <Text style={styles.benefit}>Nearby garages sorted by distance</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.row}>
            <View style={styles.badge}>{pickupIcon}</View>
            <Text style={styles.benefit}>Pick-up &amp; Drop availability at your address</Text>
          </View>
        </View>
      </View>
    </FormScreen>
  );
}
