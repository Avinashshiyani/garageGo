import * as art from '../../assets/vectors/explore';

// Static prototype offers, in the order of the garages below. Null means unavailable.
export const services = [
  { id: 'full_car_service', label: 'Periodic Service', name: 'Full Car Service', icon: art.periodic,
    prices: [2499, 2299, 2699, 2199], duration: '4 hrs' },
  { id: 'oil_change', label: 'Oil Change', name: 'Oil Change', icon: art.oil,
    prices: [999, 799, 1199, 699], duration: '1 hr' },
  { id: 'ac_service', label: 'AC & Cooling', name: 'AC Service', icon: art.ac,
    prices: [1499, 1299, 1699, null], duration: '2 hrs' },
  { id: 'tyres', label: 'Tyres', name: 'Tyres & Wheels', icon: art.tyres,
    prices: [999, 799, null, 699], duration: '1 hr' },
  { id: 'battery', label: 'Battery', name: 'Battery Check', icon: art.battery,
    prices: [699, 599, 899, null], duration: '30 min' },
  { id: 'brakes', label: 'Brakes', name: 'Brakes', icon: art.brakes,
    prices: [799, null, 999, 599], duration: '1 hr' },
  { id: 'car_wash', label: 'Wash & Detailing', name: 'Car Wash', icon: art.wash,
    prices: [599, 549, 799, 499], duration: '1 hr 30 min' },
  { id: 'denting_painting', label: 'Denting & Painting', name: 'Denting & Painting', icon: art.paint,
    prices: [2499, null, 2899, 2199], duration: '4 hrs' },
] as const;

export type ServiceId = (typeof services)[number]['id'];

export const garages = [
  { id: 'autocare', name: 'AutoCare Hub', area: 'Satellite', stars: 4.8, reviews: 320, km: 1.2,
    open: true, verified: true, pickup: true, slot: 'Today, 10:00 AM',
    photo: require('../../assets/images/autocare.jpg') },
  { id: 'speed', name: 'Speed Motors', area: 'Navrangpura', stars: 4.7, reviews: 215, km: 1.8,
    open: true, verified: false, pickup: true, slot: 'Today, 12:00 PM',
    photo: require('../../assets/images/speed-motors.jpg') },
  { id: 'prime', name: 'Prime Auto Works', area: 'Vastrapur', stars: 4.7, reviews: 184, km: 2.4,
    open: false, verified: true, pickup: true, slot: 'Tomorrow, 9:00 AM',
    photo: require('../../assets/images/prime-wide.jpg') },
  { id: 'clinic', name: 'Gujarat Car Clinic', area: 'Maninagar', stars: 4.5, reviews: 185, km: 6.1,
    open: true, verified: false, pickup: true, slot: 'Today, 3:00 PM',
    photo: require('../../assets/images/clinic.jpg') },
].map(garage => ({
  ...garage, rating: garage.stars + ' (' + garage.reviews + ')',
  distance: garage.km + ' km',
}));

export const listings = garages.map((garage, index) => ({
  ...garage, price: [499, 499, 599, 499][index], duration: '',
  hours: ['Closes 8:00 PM', 'Closes 9:00 PM', 'Opens tomorrow', 'Closes 8:00 PM'][index],
}));

export function offersFor(service: (typeof services)[number]) {
  return listings.flatMap((garage, index) => {
    const price = service.prices[index];
    if (!price) return [];
    const duration = service.id === 'ac_service' && index === 1 ? '1 hr 30 min' : service.duration;
    return [{ ...garage, price, duration }];
  });
}
