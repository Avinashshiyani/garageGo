# GarageGo · React Native CLI setup

Use this guide to set up a bare TypeScript app on Windows for Android, with iOS steps for a Mac. The examples use React Navigation 7, React Native's New Architecture and npm. They are integration recipes for the proposed project. They assume you create the referenced screens. Keep an existing project's working lockfile and package manager.

## 1. Create or open the repository

For an existing CLI project, open the directory containing `package.json`, `android` and `ios`. Skip initialization. For a new app, run the following in the parent directory.

```powershell
node --version
npm.cmd --version
java -version
adb version
npx.cmd @react-native-community/cli@latest init GarageGo
Set-Location GarageGo
```

Use Node compatible with the generated package's `engines` and the CLI. The [React Native environment guide](https://reactnative.dev/docs/set-up-your-environment) recommends JDK 17. Set `ANDROID_HOME` to your SDK location, include `platform-tools` in PATH and install the SDK platform, build tools and NDK versions requested by the generated Gradle project. In Android Studio start an emulator or connect a USB-debugging device. The [Community CLI initialization guide](https://reactnative.dev/docs/getting-started-without-a-framework) covers a new bare project.

```powershell
$env:ANDROID_HOME
adb devices
Get-Content package.json
npx.cmd react-native doctor
```

Confirm the device says `device`. The first Android build downloads Gradle dependencies. Run the unmodified template once to identify toolchain problems before adding libraries. On Windows use the `.cmd` forms below when PowerShell restricts script execution. On macOS use `npm` and `npx`.

### Place the handoff files

The ZIP is arranged for the repository root. Copy `AGENTS.md` beside `package.json`, keep the `scripts` and `docs` folders in place, and merge any existing instructions or API files before replacing them. The checker uses only Node's built-in modules. All entries in `docs/components.md` start as proposals.

```text
GarageGo/
  AGENTS.md
  App.tsx
  index.js
  package.json
  android/
  ios/
  docs/
    SETUP.md
    components.md
    api/GarageGo.openapi.json
  scripts/check-screen-folders.cjs
  src/
    app/
    navigation/
    screens/onboarding/Onboarding3/
      index.tsx
      style.ts
    components/
    features/
    theme/
    assets/
    api/
    storage/
    utils/
  __tests__/
```

Use lowercase group folders and PascalCase screen leaves. The checker treats PascalCase directories as screens. Test files belong under `__tests__`. To add the example screen folder without overwriting existing files, run this once in PowerShell.

```powershell
$screen = 'src/screens/onboarding/Onboarding3'
New-Item -ItemType Directory -Force -Path $screen
foreach ($file in 'index.tsx','style.ts') {
  $target = Join-Path $screen $file
  if (-not (Test-Path -LiteralPath $target)) {
    New-Item -ItemType File -Path $target
  }
}
node scripts/check-screen-folders.cjs
```

The checker validates names and structure only. Fill both files before importing the screen. Suggested npm scripts are `"check:screens": "node scripts/check-screen-folders.cjs"` and `"typecheck": "tsc --noEmit"`. Merge them with the generated scripts.

## 2. Install libraries in stages

Run commands from the project root. Check resolved versions against the project's React Native minor before committing the lockfile. For a new app these are the first installation groups.

```powershell
npm.cmd install @react-navigation/native@7 @react-navigation/native-stack@7 @react-navigation/bottom-tabs@7
npm.cmd install react-native-screens@4 react-native-safe-area-context
npm.cmd install lucide-react-native react-native-svg
```

| Packages | GarageGo usage |
|---|---|
| [React Navigation core](https://reactnavigation.org/docs/getting-started/), [native stack](https://reactnavigation.org/docs/native-stack-navigator/) and [bottom tabs](https://reactnavigation.org/docs/bottom-tab-navigator/) | Sessions, screens, full-screen checkout and the four main tabs |
| [react-native-screens](https://github.com/software-mansion/react-native-screens) and [safe-area-context](https://appandflow.github.io/react-native-safe-area-context/) | Native screens, Android restoration and safe insets |
| [lucide-react-native](https://lucide.dev/guide/packages/lucide-react-native) and [react-native-svg](https://github.com/software-mansion/react-native-svg) | Rounded line icons, custom vectors and the health ring |

### Keyboard and animation dependencies

The recommended [Keyboard Controller](https://kirillzyusko.github.io/react-native-keyboard-controller/docs/installation) uses Reanimated. Confirm compatibility before installing. Check the [Reanimated and Worklets matrix](https://docs.swmansion.com/react-native-reanimated/docs/guides/compatibility/) for both the RN minor and the Worklets minor. Match the latest patch in a compatible minor line. Reanimated 4 is for the New Architecture.

```powershell
node -p "require('react-native/package.json').version"
npm.cmd view react-native-keyboard-controller peerDependencies
npm.cmd view react-native-screens peerDependencies
```

For a fresh app whose RN version supports the current Reanimated 4 and corresponding latest Worklets, use the following. If the matrix calls for older minors, substitute those versions. For example, the published table pairs Reanimated 4.6.x with Worklets 0.12.x on RN 0.86. Do not install both sets.

```powershell
npm.cmd install react-native-keyboard-controller react-native-reanimated@4 react-native-worklets
npm.cmd ls react-native react-native-screens react-native-keyboard-controller react-native-reanimated react-native-worklets
```

Do not force an incompatible install. In `babel.config.js`, retain the template preset and existing plugins. Place `react-native-worklets/plugin` **last** for Reanimated 4. Do not also add the old Reanimated plugin. See [Community CLI Babel setup](https://docs.swmansion.com/react-native-reanimated/docs/fundamentals/getting-started/).

```js
module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: ['react-native-worklets/plugin'],
};
```

### Add when building forms and backend integration

```powershell
npm.cmd install react-hook-form @hookform/resolvers zod @tanstack/react-query
npm.cmd install react-native-keychain @react-native-async-storage/async-storage
npm.cmd install --save-dev openapi-typescript
```

| Choice | Use it for |
|---|---|
| [React Hook Form](https://react-hook-form.com/get-started) with [Zod resolver](https://github.com/react-hook-form/resolvers) | Controlled native inputs, field errors, focus and typed validation |
| [TanStack Query](https://tanstack.com/query/latest/docs/framework/react/react-native) | Garage and booking requests, invalidation and explicit retry policy. Use native fetch for transport. |
| [react-native-keychain](https://oblador.github.io/react-native-keychain/) | Session credentials in native credential storage |
| [AsyncStorage](https://react-native-async-storage.github.io/async-storage/) | Non-sensitive onboarding completion and preferences |
| [openapi-typescript](https://openapi-ts.dev/cli) | Generate types from the existing backend contract |

Only install feature dependencies when implementing that feature. Consider [react-native-maps](https://github.com/react-native-maps/react-native-maps) for garage pins and tracking, [react-native-permissions](https://github.com/zoontek/react-native-permissions) for location access and [Gorhom Bottom Sheet](https://gorhom.dev/react-native-bottom-sheet/) for draggable filters. For that sheet follow its compatible [Gesture Handler](https://docs.swmansion.com/react-native-gesture-handler/docs/fundamentals/installation/) setup and wrap the app with GestureHandlerRootView. The basic native-stack and tab example below does not require a custom gesture root. Use a native modal for a simple filter first. Pick the payment SDK after the backend confirms the provider.

## 3. Finish native configuration

### Android

In `android/app/src/main/java/<package>/MainActivity.kt` merge these imports and method into the existing class. Keep its component name, delegate, package and other initialization. If there is already an onCreate, add the factory before its single super call. Check the [React Navigation Android instructions](https://reactnavigation.org/docs/getting-started/) against the installed Screens version.

```kotlin
import android.os.Bundle
import com.swmansion.rnscreens.fragment.restoration.RNScreensFragmentFactory

// Inside your existing MainActivity class
override fun onCreate(savedInstanceState: Bundle?) {
    supportFragmentManager.fragmentFactory = RNScreensFragmentFactory()
    super.onCreate(savedInstanceState)
}
```

For the React Navigation 7 setup documented at the link above, set `android:enableOnBackInvokedCallback="false"` on the existing application or main activity while that version requires opting out of predictive back. Keep `android:windowSoftInputMode="adjustResize"` on the main activity. Merge attributes into `android/app/src/main/AndroidManifest.xml`. Never add a second main activity. Recheck the back opt-out on navigation upgrades. Test system gestures and three-button Back on actual Android versions in scope.

### iOS on macOS

Install Xcode, its command-line tools and the project's Ruby and Bundler dependencies. Run from the project root after installing native dependencies.

```bash
bundle install
cd ios
bundle exec pod install
cd ..
npm run ios
```

Use the generated workspace when opening Xcode. Select a signing team for a physical device. Windows can build Android locally. A Mac with Xcode or a macOS build host is needed for iOS.

### Fonts and icons

Use approved static font files for Plus Jakarta Sans Bold and Inter Regular, Medium and SemiBold. Keep originals under `src/assets/fonts` with their licenses. Choose one font registration path. For manual registration, copy the files into `android/app/src/main/assets/fonts`. On iOS add them to the app target and Copy Bundle Resources, then register their filenames under `UIAppFonts`. Verify iOS PostScript names and Android file stems separately in theme tokens. See [Apple custom font setup](https://developer.apple.com/documentation/uikit/adding-a-custom-font-to-your-app).

Use named imports from Lucide. For example, `<Wrench size={24} color={colors.primary} strokeWidth={2} />`. Use the approved GarageGo pin-and-wrench logo file for the splash. Avoid importing the entire icon catalog.

## 4. Wire navigation

Use one NavigationContainer. Keep app session and onboarding completion above the navigator. Store a draft by ID outside route parameters. Start with the following route map. Examples use the [dynamic TypeScript API](https://reactnavigation.org/docs/typescript/), strict TypeScript and `moduleResolution: "bundler"` as provided by compatible RN templates.

| Group | Route order or purpose |
|---|---|
| Launch | Native splash → restore session → new user, returning user, setup or signed-in branch |
| First launch | Onboarding1 → Onboarding2 → Onboarding3 → Register or Login |
| Signed out | Login ↔ Register, ForgotPassword → VerifyOTP → ResetPassword → PasswordUpdated → Login |
| New account | AddVehicle → LocationPermission → Home. Skip explicitly advances the saved setup state. |
| Tabs | Home, Explore, Bookings, Profile. Home and Explore can both open a filtered GarageList while retaining tabs. |
| Service discovery | GarageList ↔ map and filters → GarageDetail or SelectServices. Home nearby cards may go directly to GarageDetail. |
| Checkout | SelectServices → ServiceMode → DateTime → ReviewPay → PaymentProcessing or PaymentFailed → BookingConfirmed |
| After booking | BookingDetails, Tracking, Reschedule, CancelBooking, ExtraWork, DeliveryVerification, Invoice, RateService, Chat |
| Account | Vehicles, EditProfile, SavedAddresses, SavedGarages, PaymentMethods, Settings, Notifications, Rewards, Help, History |

### Typed example

This is a small working pattern for the first vertical slice. It expects the referenced screen modules, a session bootstrap and a draft store to be supplied by your project. Add later routes from the table as screens are implemented. Do not ship menu items pointing at missing routes.

**src/navigation/types.ts**

```ts
import type {NavigatorScreenParams} from '@react-navigation/native';

export type GarageSearch = {
  serviceId?: string;
  vehicleId?: string;
  placeId: string;
};
export type BrowseStackParams = {
  Landing: undefined;
  GarageList: GarageSearch;
};
export type TabParams = {
  Home: NavigatorScreenParams<BrowseStackParams> | undefined;
  Explore: NavigatorScreenParams<BrowseStackParams> | undefined;
  Bookings: undefined;
  Profile: undefined;
};
export type RootParams = {
  Onboarding1: undefined;
  Onboarding2: undefined;
  Onboarding3: undefined;
  Login: undefined;
  Register: undefined;
  AddVehicle: undefined;
  LocationPermission: undefined;
  Main: NavigatorScreenParams<TabParams> | undefined;
  GarageDetail: GarageSearch & {garageId: string};
  SelectServices: {draftId: string};
  ServiceMode: {draftId: string};
  DateTime: {draftId: string};
  ReviewPay: {draftId: string};
  BookingConfirmed: {bookingId: string};
};
export type Phase = 'restoring' | 'intro' | 'guest' | 'setup' | 'member';
```

**src/navigation/MainTabs.tsx**

```tsx
import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {House, Compass, CalendarDays, UserRound} from 'lucide-react-native';
import type {BrowseStackParams, TabParams} from './types';
import Home from '../screens/home/Home';
import Explore from '../screens/discovery/Explore';
import GarageList from '../screens/discovery/GarageList';
import Bookings from '../screens/booking/Bookings';
import Profile from '../screens/account/Profile';

const Tab = createBottomTabNavigator<TabParams>();
const Browse = createNativeStackNavigator<BrowseStackParams>();
const icons = {Home: House, Explore: Compass, Bookings: CalendarDays, Profile: UserRound};

function HomeRoutes() {
  return (
    <Browse.Navigator>
      <Browse.Screen name="Landing" component={Home} options={{headerShown: false}} />
      <Browse.Screen name="GarageList" component={GarageList} options={{title: 'Garages'}} />
    </Browse.Navigator>
  );
}

function ExploreRoutes() {
  return (
    <Browse.Navigator>
      <Browse.Screen name="Landing" component={Explore} options={{headerShown: false}} />
      <Browse.Screen name="GarageList" component={GarageList} options={{title: 'Garages'}} />
    </Browse.Navigator>
  );
}

export default function MainTabs() {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      backBehavior="history"
      screenOptions={({route}) => ({
        headerShown: false,
        tabBarActiveTintColor: '#FF6B2C',
        tabBarInactiveTintColor: '#6B7A90',
        tabBarHideOnKeyboard: true,
        tabBarIcon: ({color}) => {
          const Icon = icons[route.name];
          return <Icon color={color} size={24} />;
        },
      })}>
      <Tab.Screen name="Home" component={HomeRoutes} />
      <Tab.Screen name="Explore" component={ExploreRoutes} />
      <Tab.Screen name="Bookings" component={Bookings} />
      <Tab.Screen name="Profile" component={Profile} />
    </Tab.Navigator>
  );
}
```

Move the two sample tint values into theme tokens when integrating. Home and Explore each own their list history. The detail screen is pushed above the tabs. Avoid rendering a second header when switching to a custom header.

**src/navigation/RootNavigator.tsx**

```tsx
import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import type {Phase, RootParams} from './types';
import MainTabs from './MainTabs';
import Splash from '../screens/launch/Splash';
import Onboarding1 from '../screens/onboarding/Onboarding1';
import Onboarding2 from '../screens/onboarding/Onboarding2';
import Onboarding3 from '../screens/onboarding/Onboarding3';
import Login from '../screens/auth/Login';
import Register from '../screens/auth/Register';
import AddVehicle from '../screens/setup/AddVehicle';
import LocationPermission from '../screens/setup/LocationPermission';
import GarageDetail from '../screens/discovery/GarageDetail';
import SelectServices from '../screens/booking/SelectServices';
import ServiceMode from '../screens/booking/ServiceMode';
import DateTime from '../screens/booking/DateTime';
import ReviewPay from '../screens/booking/ReviewPay';
import BookingConfirmed from '../screens/booking/BookingConfirmed';

const Stack = createNativeStackNavigator<RootParams>();

export default function RootNavigator({
  phase, guestEntry = 'Login',
}: {phase: Phase; guestEntry?: 'Login' | 'Register'}) {
  if (phase === 'restoring') return <Splash />;
  return (
    <NavigationContainer>
      <Stack.Navigator
        key={phase}
        initialRouteName={phase === 'guest' ? guestEntry : undefined}>
        {phase === 'intro' ? (
          <Stack.Group screenOptions={{headerShown: false}}>
            <Stack.Screen name="Onboarding1" component={Onboarding1} />
            <Stack.Screen name="Onboarding2" component={Onboarding2} />
            <Stack.Screen name="Onboarding3" component={Onboarding3} />
          </Stack.Group>
        ) : phase === 'guest' ? (
          <Stack.Group>
            <Stack.Screen name="Login" component={Login} />
            <Stack.Screen name="Register" component={Register} />
          </Stack.Group>
        ) : phase === 'setup' ? (
          <Stack.Group>
            <Stack.Screen name="AddVehicle" component={AddVehicle} options={{title: 'Add vehicle'}} />
            <Stack.Screen name="LocationPermission" component={LocationPermission} options={{title: 'Location'}} />
          </Stack.Group>
        ) : (
          <Stack.Group>
            <Stack.Screen name="Main" component={MainTabs} options={{headerShown: false}} />
            <Stack.Screen name="GarageDetail" component={GarageDetail} options={{title: 'Garage'}} />
            <Stack.Screen name="SelectServices" component={SelectServices} options={{title: 'Select services'}} />
            <Stack.Screen name="ServiceMode" component={ServiceMode} options={{title: 'Service mode'}} />
            <Stack.Screen name="DateTime" component={DateTime} options={{title: 'Date and time'}} />
            <Stack.Screen name="ReviewPay" component={ReviewPay} options={{title: 'Review and pay'}} />
            <Stack.Screen name="BookingConfirmed" component={BookingConfirmed} options={{title: 'Booking confirmed'}} />
          </Stack.Group>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
```

**App entry.** Mount providers once. Supply `phase` and `guestEntry` from the app's session state. If using React Query create one QueryClient for the provider lifetime. A navigator-rendered header already accounts for the top inset.

```tsx
import React from 'react';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {KeyboardProvider} from 'react-native-keyboard-controller';
import RootNavigator from './src/navigation/RootNavigator';
import type {Phase} from './src/navigation/types';

export function AppShell({phase, guestEntry}: {
  phase: Phase;
  guestEntry: 'Login' | 'Register';
}) {
  return (
    <SafeAreaProvider>
      <KeyboardProvider>
        <RootNavigator phase={phase} guestEntry={guestEntry} />
      </KeyboardProvider>
    </SafeAreaProvider>
  );
}
```

Keep the CLI template's default App export and render AppShell inside it. Start phase at restoring. Hydrate the saved flags and credentials before changing branches. A valid session wins over intro. A signed-in user with setup outstanding goes to setup. When Onboarding3 finishes, save introduction completion and set the guest entry and phase together. Get Started selects Register and Already have an account selects Login. Switching branches through state drops previous history. See [authentication flows](https://reactnavigation.org/docs/auth-flow/).

### Actions and Back

- In Home or Explore use `navigation.navigate('GarageList', {serviceId: 'ac_service', vehicleId, placeId})` from the Landing screen. The query maps these fields to `service_id`, `vehicle_id` and `place_id`. Store filters and scroll position in the active browse stack.
- For GarageList use `CompositeScreenProps<NativeStackScreenProps<BrowseStackParams, 'GarageList'>, CompositeScreenProps<BottomTabScreenProps<TabParams>, NativeStackScreenProps<RootParams>>>`. Import each type from the package that defines its navigator. This lets the same list navigate to a root GarageDetail with the selected garage ID, or to SelectServices with the prepared draftId.
- Prefer native-stack's built-in back arrow and pop gesture. When an approved custom header replaces it, use `navigation.goBack()` when `navigation.canGoBack()` is true. Configure an initial parent route for a direct deep link with no history. Hide back controls on true root screens.
- For onboarding custom arrows, pop one route. For forms, use [usePreventRemove](https://reactnavigation.org/docs/use-prevent-remove/) for real unsaved edits. For ephemeral Android state use the [focused BackHandler pattern](https://reactnavigation.org/docs/custom-android-back-button-handling/). Only consume the press if a layer closed. Use the same dismiss function for native Modal onRequestClose, backdrop and close icon.
- After **server-confirmed** booking, dispatch the reset below on the root stack from ReviewPay or the payment result screen. It preserves a Bookings destination under confirmation. A single replace would leave earlier checkout steps behind.

```ts
navigation.reset({
  index: 1,
  routes: [
    {name: 'Main', params: {screen: 'Bookings'}},
    {name: 'BookingConfirmed', params: {bookingId}},
  ],
});
```

If the payment status is unknown, refresh the existing booking instead. Clear the checkout draft only after confirmation. Test iOS swipe, the custom arrow and Android Back after this reset.

### Temporary inline panels on Android

For an inline filter panel that lives inside a screen, the following optional hook intercepts Back only while that panel is open. The header must call the same dismiss function. For a native Modal use its own onRequestClose callback instead of this hook. A sheet presented as a navigation route already has navigator-managed Back.

```ts
import {useCallback} from 'react';
import {BackHandler} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';

export function useInlinePanelBack(open: boolean, dismiss: () => void) {
  useFocusEffect(
    useCallback(() => {
      if (!open) return;
      const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
        dismiss();
        return true;
      });
      return () => subscription.remove();
    }, [open, dismiss]),
  );
}
```

Keep this hook in the feature's hooks folder. Restore committed filters on dismiss. Let the system handle Back by default whenever there is no panel. Do not add a global listener to intercept app exit.

## 5. Make every form usable with the keyboard open

Propose this shared layout for owner approval before adding it to the codebase. Use it for a full-screen form above the tab bar. A screen under a visible native header passes `hasHeader` to avoid a second top inset. Refer to the [keyboard-aware scroll API](https://kirillzyusko.github.io/react-native-keyboard-controller/docs/api/components/keyboard-aware-scroll-view) and [React Native ScrollView](https://reactnative.dev/docs/scrollview).

**src/components/layout/FormScreen/index.tsx**

```tsx
import React from 'react';
import {View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {KeyboardAwareScrollView} from 'react-native-keyboard-controller';
import {styles} from './style';

type Props = {
  children: React.ReactNode;
  action: React.ReactNode;
  hasHeader?: boolean;
};

export default function FormScreen({children, action, hasHeader = false}: Props) {
  return (
    <SafeAreaView
      style={styles.root}
      edges={hasHeader ? ['left', 'right', 'bottom'] : ['top', 'left', 'right', 'bottom']}>
      <KeyboardAwareScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        bottomOffset={16}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="none"
        automaticallyAdjustKeyboardInsets={false}
        disableScrollOnKeyboardHide={false}>
        <View style={styles.fields}>{children}</View>
        <View style={styles.action}>{action}</View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
}
```

**src/components/layout/FormScreen/style.ts**

```ts
import {StyleSheet} from 'react-native';

export const styles = StyleSheet.create({
  root: {flex: 1, backgroundColor: '#F6F8FB'},
  scroll: {flex: 1},
  content: {flexGrow: 1, paddingHorizontal: 20, paddingTop: 24, paddingBottom: 24},
  fields: {gap: 16},
  action: {marginTop: 'auto', paddingTop: 24},
});
```

- Pass an approved submit button to the action prop and fields as children. Replace the sample background with the theme token. The submit region is the last scroll item. A short form gets free space above it. A long form expands naturally and the action stays reachable.
- Keep drag dismissal off so scrolling can reach Submit with the keyboard open. The handled tap policy lets an enabled button respond immediately. Let the library manage keyboard movement and restoration. Never add a second keyboard spacer or a fixed screen height.
- With React Hook Form, forward the Controller ref to the underlying TextInput. Set Next to focus the following input. Connect the final single-line Done action and submit button to the same validated handler. Show field messages in layout. Lock duplicate submissions while pending.
- Test a numeric keypad, password manager, multiline note, long validation error and large system font. For a bottom sheet use its compatible scroll and input components. Repeat the same one-tap and dismiss tests. Keep chat message history separate from its keyboard-aware composer.

## 6. First component review

Record actual decisions in `docs/components.md`. Start these as proposals. Ask for the list as a batch and reuse what the owner approves.

| Proposed component | Contract to discuss | First consumers |
|---|---|---|
| AppButton | label, variant, loading, disabled, onPress, accessibilityLabel | Onboarding, auth, checkout |
| AppTextField | forwarded ref, label, value, error, secure entry, keyboard actions | Login, registration, address |
| FormScreen | fields, action, hasHeader | Input screens |
| OnboardingLayout and PageDots | artwork, heading, copy, page, action slots | Onboarding1–3 |
| GarageCard | matched offer, distance, rating, modes, favorite, details and book actions | Home, Explore, saved garages |
| FilterChip and ServiceTile | icon, label, selected, onPress, onRemove | Quick services and filter sheet |
| ServiceRow and PriceSummary | selected services, duration, paise values and total | Selection, review, invoice |
| StatusChip and BookingCard | booking status and server-allowed actions | Dashboard, booking tabs, history |

For Onboarding3, compose the approved layout in `src/screens/onboarding/Onboarding3/index.tsx` and keep the artwork sizing and screen-specific styles in `style.ts`. Use the title “Track your service live”. Route through the session flow in section 4. Preserve the first two onboarding screens for Back until onboarding is completed.

## 7. Connect the existing GarageGo API handoff

The ZIP includes the previous proposed `GarageGo.openapi.json` under `docs/api`. If your backend team has a newer approved contract, use it instead. Generate API types locally.

```powershell
New-Item -ItemType Directory -Force -Path src/api/generated
npx.cmd openapi-typescript docs/api/GarageGo.openapi.json -o src/api/generated/garagego.d.ts
```

Keep the transport in `src/api/client.ts` and feature-specific requests inside `src/features/<feature>/api`. For example, use `components['schemas']['GarageCard']` from the generated file. The schema defines a proposed contract. Configure the development URL with the backend team. The example host is a placeholder.

Use a complete query key for the service, vehicle, place or coordinates, all committed filters and sort order. Keep the draft count query separate. Store the selected offer ID in the booking draft. Recalculate quotes after editing mode, coupon or items. Do not automatically retry booking writes with new idempotency keys.

## 8. Build and verify

After changing native dependencies rebuild the app. After editing Babel, stop the existing Metro instance and start one fresh server. Use two terminals in the project root.

```powershell
# Terminal 1
npm.cmd start -- --reset-cache
```

```powershell
# Terminal 2
adb devices
npm.cmd run android
```

Run the checks supported by the project. Install dependencies using the same package manager as the lockfile. Commit the lockfile and relevant native configuration with the change.

```powershell
node scripts/check-screen-folders.cjs
npx.cmd tsc --noEmit
npm.cmd run lint
npm.cmd test -- --runInBand
```

| Manual check | Pass condition |
|---|---|
| First install and relaunch | Intro is shown once. Back never exposes Splash or a stale authenticated screen. |
| Onboarding3 | Header or Android Back reaches Onboarding2. Get Started opens Register. Login link opens Login. |
| Register on a short phone | Focus confirm password. Scroll with keyboard visible. All terms and Submit are visible and tappable without dismissing the keyboard. |
| Invalid form | First failing input is visible. Errors do not cover another input. Entered data survives. |
| Hide keyboard | Original safe-area spacing returns, with no leftover keyboard-sized space. |
| Android and iOS | Dismiss the keyboard first, close overlays, then pop one route per action. Check Android physical and gesture Back plus iOS swipe. |
| AC booking | Filtered list and map agree. Detail and Back restore filters. AC plus filter replacement totals ₹1,998 for the fixture visit. |
| Confirmed booking | Back opens Bookings. No route returns to payment submission. One tap creates one order. |
| Interrupted payment | Relaunch resumes the existing order and requests server status. |
| Dimensions | Compare 390 × 844 and 390 × 884 layouts, a small phone, large text and device cutouts. |

If startup fails, verify the template builds on its own, the device is visible to adb, the installed SDK matches Gradle and native dependencies were rebuilt. For a Worklets error check both version tables, ensure a single final Babel plugin and reset Metro once. For a hidden submit button check for an unbounded parent, duplicated keyboard avoidance, a footer outside the scroll view or competing scroll containers.

