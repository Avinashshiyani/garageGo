export type MainTabParamList = {
  Home: { booked?: boolean } | undefined;
  Explore: undefined;
  Bookings: { section: 'Upcoming' | 'Completed' | 'Cancelled' } | undefined;
};

export type RootStackParamList = {
  Onboarding1: undefined;
  Onboarding2: undefined;
  Onboarding3: undefined;
  Login: undefined;
  Register: undefined;
  AddVehicle: undefined;
  LocationPermission: undefined;
  GarageDetail: { garageId: string; serviceId?: import("../features/discovery/catalog").ServiceId };
  MainTabs: { booked?: boolean } | undefined;
  ForgotPassword: undefined;
  OTPVerification: { channel: 'email' | 'phone' };
  ResetPassword: undefined;
  PasswordUpdated: undefined;
};
