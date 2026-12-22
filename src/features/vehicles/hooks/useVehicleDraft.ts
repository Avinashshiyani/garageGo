import { useState } from 'react';
import { useAuthFormBack } from '../../auth/hooks/useAuthFormBack';
import { brands, fuels, vehicleTypes } from '../vehicleOptions';

type Kind = (typeof vehicleTypes)[number]['id'];
type Brand = (typeof brands)[number];
type Fuel = (typeof fuels)[number]['id'];

export function useVehicleDraft() {
  const [kind, setKind] = useState<Kind>('car');
  const [brand, setBrand] = useState<Brand>(brands[1]);
  const [fuel, setFuel] = useState<Fuel>('petrol');
  const [registration, setRegistration] = useState('');

  const changed =
    kind !== 'car' || brand !== brands[1] || fuel !== 'petrol' || !!registration;
  useAuthFormBack(changed, 'Discard vehicle details?');

  function selectKind(next: Kind) {
    setKind(next);
    if (next === 'ev') {
      setFuel('electric');
    } else if (kind === 'ev') {
      setFuel('petrol');
    }
  }

  return {
    kind,
    selectKind,
    brand,
    setBrand,
    // The prototype supplies only car models. Keep other types unassigned.
    model: kind === 'car' ? brand.model : undefined,
    fuel,
    setFuel,
    registration,
    setRegistration,
  };
}
