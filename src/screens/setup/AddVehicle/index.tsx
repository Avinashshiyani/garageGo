import React from 'react';
import { Keyboard, Pressable, ScrollView, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { CarFront } from 'lucide-react-native';
import Svg, { Path } from 'react-native-svg';
import { vehiclePaths } from '../../../assets/vectors/vehiclePaths';
import FormScreen from '../../../components/layout/FormScreen';
import AppButton from '../../../components/ui/AppButton';
import AppTextField from '../../../components/ui/AppTextField';
import FilterChip from '../../../components/ui/FilterChip';
import SelectField from '../../../components/ui/SelectField';
import SetupHeader from '../../../features/setup/components/SetupHeader';
import { useVehicleDraft } from '../../../features/vehicles/hooks/useVehicleDraft';
import { brands, fuels, vehicleTypes } from '../../../features/vehicles/vehicleOptions';
import type { RootStackParamList } from '../../../navigation/types';
import { colors } from '../../../theme/colors';
import { styles } from './style';

type Props = NativeStackScreenProps<RootStackParamList, 'AddVehicle'>;

export default function AddVehicle({ navigation }: Props) {
  const draft = useVehicleDraft();

  function openLocationPermission() {
    if (navigation.isFocused()) {
      Keyboard.dismiss();
      navigation.navigate('LocationPermission');
    }
  }

  function goBack() {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.replace('Register');
    }
  }

  return (
    <FormScreen
      action={<AppButton label="Save & Continue" onPress={openLocationPermission} />}>
      <SetupHeader
        step={1}
        total={2}
        onBack={goBack}
        onSkip={openLocationPermission}
      />
      <Text accessibilityRole="header" style={styles.heading}>
        Add your vehicle
      </Text>
      <Text style={styles.subtitle}>
        {"We'll show services and prices that fit your vehicle."}
      </Text>

      <Text accessibilityRole="header" style={styles.sectionTitle}>Vehicle type</Text>
      <View accessibilityRole="radiogroup" accessibilityLabel="Vehicle type" style={styles.types}>
        {vehicleTypes.map(type => {
          const selected = type.id === draft.kind;
          return (
            <Pressable
              key={type.id}
              accessibilityRole="radio"
              accessibilityLabel={type.label}
              accessibilityState={{ checked: selected }}
              onPress={() => draft.selectKind(type.id)}
              style={({ pressed }) => [
                styles.tile,
                styles.type,
                selected && styles.selected,
                pressed && styles.pressed,
              ]}>
              <Svg width={24} height={24} viewBox="0 0 24 24" accessible={false}>
                <Path
                  d={vehiclePaths[type.id]}
                  fill={selected ? colors.primary : colors.navy}
                />
              </Svg>
              <Text style={styles.typeLabel}>{type.label}</Text>
            </Pressable>
          );
        })}
      </View>

      <Text accessibilityRole="header" style={styles.sectionTitle}>Choose brand</Text>
      <ScrollView
        horizontal
        accessibilityRole="radiogroup"
        accessibilityLabel="Choose brand"
        showsHorizontalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="none"
        contentInsetAdjustmentBehavior="never"
        style={styles.brandScroll}
        contentContainerStyle={styles.brands}>
        {brands.map(brand => {
          const selected = brand === draft.brand;
          return (
            <Pressable
              key={brand.name}
              accessibilityRole="radio"
              accessibilityLabel={brand.name}
              accessibilityState={{ checked: selected }}
              onPress={() => draft.setBrand(brand)}
              style={({ pressed }) => [
                styles.tile,
                styles.brand,
                selected && styles.selected,
                pressed && styles.pressed,
              ]}>
              <View style={[styles.badge, selected && styles.selectedBadge]}>
                <Text style={[styles.initials, brand.initials.length > 1 && styles.pair]}>
                  {brand.initials}
                </Text>
              </View>
              <Text style={styles.brandName}>{brand.name}</Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <View style={styles.fields}>
        <SelectField label="Model" value={draft.model} placeholder="Select model" />
        <SelectField label="Year" placeholder="Select year" />
        <AppTextField
          label="Registration number"
          icon={CarFront}
          placeholder="GJ 01 AB 1234"
          placeholderTextColor={colors.navy}
          value={draft.registration}
          onChangeText={draft.setRegistration}
          autoCapitalize="characters"
          autoComplete="off"
          maxLength={160}
          returnKeyType="done"
          submitBehavior="blurAndSubmit"
        />
      </View>

      <Text accessibilityRole="header" style={styles.sectionTitle}>Fuel type</Text>
      <View accessibilityRole="radiogroup" accessibilityLabel="Fuel type" style={styles.fuels}>
        {fuels.filter(fuel => draft.kind !== 'ev' || fuel.id === 'electric').map(fuel => (
          <FilterChip
            key={fuel.id}
            role="radio"
            label={fuel.label}
            selected={draft.fuel === fuel.id}
            onPress={() => draft.setFuel(fuel.id)}
          />
        ))}
      </View>
    </FormScreen>
  );
}
