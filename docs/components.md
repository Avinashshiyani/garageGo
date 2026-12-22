# GarageGo component register

Ask for approval before implementing a new component or changing an approved public API. This list is a starting proposal. No item is approved merely because it appears here. If the project already has a matching component, link the implementation and reuse it.

## Approved screens

- 2026-12-21 - Owner approved Splash only (`src/screens/launch/Splash`).
  The loading marks are decorative.
- 2026-12-21 - Owner approved Onboarding 1 (`src/screens/onboarding/Onboarding1`)
  and the three components below for reuse, one screen at a time.
  Next and a left swipe on the artwork open Onboarding 2.
  The approved white label on orange has 2.84:1 contrast. Review the
  primary action colors before release.

- 2026-12-21 - Owner approved Onboarding 2 (`src/screens/onboarding/Onboarding2`).
  Reuse OnboardingLayout, AppButton and PageDots. Keep the two illustrations
  and badge local to the screen. Next and a left swipe open Onboarding 3.
- 2026-12-21 - Owner approved Onboarding 3 (`src/screens/onboarding/Onboarding3`).
  Reuse OnboardingLayout, PageDots and AppButton without new public props.
  Dots navigate between all three pages. Skip and Login open Login.
  Get Started and a left swipe on the illustration open Register.
- 2026-12-21 - Owner approved Login (`src/screens/auth/Login`), FormScreen,
  AppTextField, AppHeader and the outline and leading icon options on AppButton.
  First entry preserves the source page for Back. A saved completion flag makes
  Login the signed-out root on relaunch. Google and Apple are disabled
  pending their integrations. Forgot password opens Forgot Password. Validation is
  local while the proposed API has only a placeholder host. Keyboard and
  navigation behavior still require device verification.

- 2026-12-21 - Register (src/screens/auth/Register) is reachable from Login
  and Onboarding 3. The owner approved the optional prefix for AppTextField,
  AuthProviders for both account screens and PasswordStrength for account
  creation and password changes. The consent row stays in Register.
  Registration validates locally. Consent documents, versioned acceptance,
  social sign-up and account creation await the relevant integrations.

- 2026-12-21 - Forgot Password (`src/screens/auth/ForgotPassword`) reuses
  FormScreen, AppHeader, AppTextField and AppButton without API changes.
  Back returns to the previous screen, with Login as the fallback. The footer
  returns directly to Login. Send OTP opens the static OTP screen with a
  blank field or a valid identifier. Only the channel is passed.

- 2026-12-22 - OTP Verification (`src/screens/auth/OTPVerification`) reuses
  AppHeader, FormScreen and AppButton. One native input drives four local
  boxes. The resend timer is local. No messages are sent. Verify opens
  Reset Password directly for the static walkthrough.
- 2026-12-22 - Owner requested SVG first and delegated the implementation.
  AppTextField accepts a LucideIcon. Lucide handles navigation, form and
  checkbox icons. Brand marks and custom artwork use the source Figma paths
  in src/assets/vectors with react-native-svg.

- 2026-12-22 - Reset Password (`src/screens/auth/ResetPassword`) reuses
  FormScreen, AppHeader, AppTextField and AppButton. The checklist uses
  Register's password rules. Focused password fields highlight the SVG lock.
  Back normally returns to OTP Verification, with Forgot Password as the
  direct-entry fallback. Reset Password and Done open Password Updated
  with two blank fields or a valid matching pair. No code verification
  or password change takes place.
- 2026-12-22 - Password Updated (`src/screens/auth/PasswordUpdated`) reuses
  FormScreen and AppButton with the original Figma confetti and checkmark SVGs.
  Completion clears the recovery stack. System Back and Back to Login both
  return to a fresh Login screen.
- 2026-12-22 - Use SVG icons only. Reuse approved components directly
  without asking about extra components for each new screen.

- 2026-12-22 - Add Vehicle (`src/screens/setup/AddVehicle`) opens from
  Create Account with an empty draft or a valid registration. Back returns
  to Register. The static setup uses FormScreen, AppHeader, AppTextField
  and AppButton. Vehicle types use the frame's SVG paths. The brand strip
  selects the six prototype car models. Registration is local only.
  Model and Year sheets are deferred. Skip and Save & Continue both
  open Location Permission. No account or vehicle is created.
  The owner delegated the choice of reusable controls for both setup
  steps, vehicle selectors and filters. Vehicle and brand tiles stay local.

- 2026-12-22 - Location Permission (`src/screens/setup/LocationPermission`)
  reuses SetupHeader, FormScreen and AppButton with the original Figma SVGs.
  Back restores Add Vehicle with its draft. Direct entry falls back to Add
  Vehicle. Skip and Allow Location open the static Home tab without GPS.
  Manual address entry belongs in booking, not onboarding.

- Home Dashboard uses the no-bookings frame from setup. The owner approved
  MainTabs, ServiceTile and GarageCard. Favorites are local to this preview.
  Future tabs and destinations stay disabled until implemented.

- Explore uses the approved compact ServiceTile and list GarageCard variants.
  Login previews Home with a booking. Setup previews the empty state of
  the same screen. Home and Explore keep their headers outside the scroll
  area. Profile remains pending.

- My Bookings uses the approved compact AppButton, BookingCard and StatusChip.
  Its fixed tabs switch between static examples. Home and My Bookings share
  the same upcoming appointment. Search, tracking, rescheduling, managing,
  rebooking and rating await their destinations.

- Explore now uses the approved wide GarageCard layout. Service tiles open
  GarageList in the Explore stack with a service ID. Search, filter, sort and
  saved garages use static examples. Booking is deferred to the booking flow.

## Component decisions

Record the owner's decision, date and component path in the table. Keep the decision scoped to the agreed variants and behavior. Ask about a new variant only when it changes the public API or requires a new component.

| Component | Folder under src | Main responsibilities | Decision |
|---|---|---|---|
| AppButton | components/ui/AppButton | Primary or outline, label, leading and trailing icons, press, loading and disabled | Approved 2026-12-21 |
| PageDots | components/ui/PageDots | Count, one-based current page, optional jump callback and accessible progress | Approved 2026-12-21 |
| OnboardingLayout | components/layout/OnboardingLayout | Artwork, title, body, optional Skip, swipe forward, footer and safe areas | Approved 2026-12-21 |
| AppHeader | components/layout/AppHeader | Optional title and native stack Back action | Approved 2026-12-21 |
| AppTextField | components/ui/AppTextField | Ref, label, Lucide icon, optional prefix, password toggle, inline error and native text input props | Approved 2026-12-21 |
| AuthProviders | features/auth/components/AuthProviders | Separator text and shared Google and Apple actions | Approved 2026-12-21 |
| PasswordStrength | features/auth/components/PasswordStrength | Level and explanatory hint | Approved 2026-12-21 |
| FormScreen | components/layout/FormScreen | Single keyboard-aware scroll view and ref, safe insets, children, action and footer | Approved 2026-12-21 |
| ServiceTile | features/discovery/components/ServiceTile | Service ID, accessible icon, title and select action | Approved for static Home |
| SetupHeader | features/setup/components/SetupHeader | AppHeader, optional Skip action and numbered progress | Approved 2026-12-22 |
| SelectField | components/ui/SelectField | Label, value, placeholder and optional picker action | Approved 2026-12-22 |
| FilterChip | components/ui/FilterChip | Label, checked state, press action and radio or checkbox role | Approved 2026-12-22 |
| GarageCard | features/discovery/components/GarageCard | Matched rate, availability, modes, favorite, detail and book | Approved for static Home |
| MainTabs | navigation/MainTabs | Home and disabled future tabs | Approved |
| ServiceRow | features/booking/components/ServiceRow | Offer, duration, amount, selection and eligibility | Proposed |
| PriceSummary | features/booking/components/PriceSummary | Quote or invoice lines, fees, discount, included tax and total | Proposed |
| StatusChip | components/ui/StatusChip | State label, icon and semantic color | Approved for My Bookings |
| BookingCard | features/booking/components/BookingCard | Vehicle, slot, reference, progress and available actions | Approved for My Bookings |

## Review checklist

- Name the screens that will use the component. Check for an existing implementation first.
- Agree on the smallest public props, accessibility behavior and design variants.
- Agree on state ownership. Presentational components receive data and callbacks. Keep navigation, remote requests and checkout calculations in the owning screen or feature.
- Add `index.tsx` and `style.ts` inside the approved visual component folder. Put tests under `__tests__/components`.
- Check loading, empty, error, disabled, pressed and selected states where relevant. Verify small-phone layouts, text scaling, contrast and screen-reader labels.
- When approved, replace Proposed with the owner's actual decision and date. Record the implementation and test paths. Never mark a component verified on a device without running it.

