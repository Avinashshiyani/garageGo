// Static labels and model selections from the Add Vehicle prototype.
export const vehicleTypes = [
  { id: 'car', label: 'Car' },
  { id: 'bike', label: 'Bike' },
  { id: 'scooter', label: 'Scooter' },
  { id: 'ev', label: 'EV' },
] as const;

export const brands = [
  { name: 'Maruti Suzuki', initials: 'MS', model: 'Swift' },
  { name: 'Hyundai', initials: 'H', model: 'Creta' },
  { name: 'Tata', initials: 'T', model: 'Nexon' },
  { name: 'Mahindra', initials: 'M', model: 'XUV700' },
  { name: 'Honda', initials: 'H', model: 'City' },
  { name: 'Toyota', initials: 'T', model: 'Glanza' },
] as const;

export const fuels = [
  { id: 'petrol', label: 'Petrol' },
  { id: 'diesel', label: 'Diesel' },
  { id: 'cng', label: 'CNG' },
  { id: 'electric', label: 'Electric' },
] as const;
