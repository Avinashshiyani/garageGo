# GarageGo · React Native engineering instructions

These instructions apply throughout this repository. Build the iOS and Android app with React Native Community CLI and TypeScript. Follow the current task, the approved GarageGo Figma frames and the project’s installed versions. Keep the native Android and iOS projects working. Do not convert the app to Expo or web UI.

## Owner workflow for Figma screens

- Convert one approved Figma screen per reply. Never implement multiple screens in one reply. After delivering the current screen, stop and ask the owner for the next Figma frame or link. A frame name in the supplied local file is sufficient.
- Complete the main screens first. Defer small pop-ups, sheets and modals from the prototype until the owner requests the overlay pass. Report unavailable destinations and leave those actions disabled until their screens exist.
- Keep main tab headers fixed above their scrolling content, including Home, Explore, Bookings and Profile.
- Use only SVG for interface icons. Do not use raster icons or text glyphs as icons. Prefer named imports from `lucide-react-native`. Use original Figma vector paths with `react-native-svg` for brand marks and custom vectors. Keep raster assets for photos and complex artwork where appropriate.
- Reuse project components and theme tokens. Only propose a new component when there is a concrete reuse case. Keep one-off artwork and layout inside the owning screen. Apply the component approval process below and keep the existing folder conventions.
- While the owner is working separately, limit work to file edits and read-only inspection. Do not run builds, npm commands, Metro, emulators, tests, lint or project checks unless the owner explicitly requests them. This overrides the execution steps below. Report which checks were deferred.

## Before writing UI

1. Inspect the target frame, its connected prototype states, existing screens, theme, shared components, navigation types, package manager and related API operations. Check the latest approved design before inferring layout from a screenshot. If you cannot access it, state what you could verify.
2. Show a short component plan before implementing a screen. List what you will reuse, what you propose to create or extend, the props or variants required, and which screens would use it.
3. **Always ask the owner before creating a new UI component, including a feature-only component, or changing an approved component’s public API.** Ask once for the whole proposed batch and wait for the decision on those items. The owner can approve a list in advance. Already approved components may be reused as designed without asking again. Explicit direction to build a named component counts as approval for that component. Record decisions in `docs/components.md` when the project uses that register.
4. Reuse existing components such as buttons and headers without asking for approval or asking whether the owner wants extra components. While a new component is awaiting approval, continue independent work on route types, data mapping and tests. Never avoid the approval step by pasting duplicate widgets into screens.
5. Example question for the owner — “For Onboarding3 I can reuse AppButton and PageDots. May I create OnboardingLayout for all three onboarding screens with artwork, title, description and an action slot? Is there an existing component you want me to use?”

## Mandatory folder convention

Every routable screen has a PascalCase leaf directory with **exactly two files** named `index.tsx` and `style.ts`. Use the singular name `style.ts`. Do not add another file or subdirectory inside the leaf, including tests, assets, local components, hooks, constants, type files or barrel exports. Group screens by feature.

```text
src/
  app/
    AppProviders.tsx
  navigation/
    RootNavigator.tsx
    MainTabs.tsx
    types.ts
    linking.ts
  screens/
    onboarding/
      Onboarding3/
        index.tsx
        style.ts
    auth/
      Login/
        index.tsx
        style.ts
    discovery/
      GarageList/
        index.tsx
        style.ts
    booking/
      SelectServices/
        index.tsx
        style.ts
  components/
    ui/
      AppButton/
        index.tsx
        style.ts
    layout/
      FormScreen/
        index.tsx
        style.ts
  features/
    discovery/
      api/
      components/
      hooks/
      types.ts
    booking/
      api/
      components/
      hooks/
      types.ts
  api/
    client.ts
    generated/
  theme/
    colors.ts
    typography.ts
    spacing.ts
    shadows.ts
  assets/
    fonts/
    images/
    illustrations/
  storage/
  utils/
__tests__/
  screens/onboarding/Onboarding3.test.tsx
  components/
  navigation/
```

- This is a placement guide. Create folders when needed. Use lowercase group folders such as `onboarding` and PascalCase only for screen leaves under `src/screens`. Keep the CLI entry file and native folders in place. Use the project’s existing root App entry as the composition point.
- `index.tsx` exports a named-function screen as default. It composes approved components, reads typed route parameters, binds hooks and connects actions. `style.ts` exports `styles` via `StyleSheet.create` or a typed theme-aware style factory. Keep static visual rules out of JSX. Pass dynamic insets and sizes through the style factory. Import from `./style`.
- Keep hooks, complex business rules, validation schemas, DTO mapping and network calls outside screens. Common primitives live in `components/ui`, common layouts in `components/layout`, domain UI in `features/<feature>/components`. Use the two-file convention for visual components as well. Keep tests outside all leaf folders.
- Do not create a separate screen for every Figma state. Use one component for filled and empty Home, one GarageList for all filter states and one SelectServices for one or multiple choices. Keep Onboarding1, Onboarding2 and Onboarding3 as separate two-file routes that reuse the approved layout.
- Prefer small typed props, variants and composition. Before introducing a new component, check for an approved equivalent. Avoid screens composed of repeated raw buttons, headers, inputs or cards. Avoid component abstractions that only rename a single View.

## Design and accessibility

- Reproduce the approved GarageGo design with native controls and original assets. Inspect font metrics, text wrapping, layer order, content spacing, shadows, radii and all interactive states. Never flatten an interactive screen into a screenshot.
- Use logical layout units, an 8-point grid, 20 horizontal gutters, 16 card radius and 14 button radius. Buttons have a 52 minimum height and expand for large text. Shadow reference is navy at 8% opacity, y offset 8, blur 24. Use platform-appropriate shadow styling.
- Tokens include orange `#FF6B2C`, navy `#0B1B33`, background `#F6F8FB`, white surfaces, muted `#6B7A90`, success `#22C55E`, warning `#FACC15` and error `#EF4444`. Primary actions use orange with white text and secondary actions use a navy outline. Check contrast and flag any inaccessible pairing for an approved token change.
- Use Plus Jakarta Sans Bold for 24/20 headings, 32 for the splash wordmark, and Inter 14/16 for body. Load the actual font weights. Prefer named Lucide icons with a 24-unit default. Use the approved brand mark for the splash.
- Compare at 390 × 844 and the supplied 390 × 884 frames. Use Flexbox, natural content height, safe areas and responsive image ratios. Never scale the whole UI to one fixed device. Test small phones, large text, long labels and both themes when available.
- Provide clear roles, labels, selected or disabled states, and accessible error messages. Keep controls at least 44 × 44 on iOS and 48 × 48 on Android, including icon hit areas. Respect reduced motion. Avoid communicating state through color alone.

## Keyboard and forms are release requirements

**Every input screen must allow the user to scroll to, see and activate the entire submit button while the software keyboard stays open.** This includes login, registration, password reset, vehicle, address, profile, review, service notes and forms inside sheets. Chat keeps its composer and Send action reachable.

- Prefer one approved `FormScreen` built on `KeyboardAwareScrollView` from `react-native-keyboard-controller` under one root `KeyboardProvider`. Use a bounded `flex: 1` parent and `contentContainerStyle` with `flexGrow: 1`. Put the submit action after the fields and errors inside the same scroll content. Add a flexible spacer for a bottom-aligned action when the keyboard is closed.
- Set `keyboardShouldPersistTaps="handled"`. A first tap on a button must trigger the intended action. Do not require hiding the keyboard first. Keep enough bottom space to scroll beyond the last error and action. Use `bottomOffset` for focused input clearance. Do not rely on this offset alone to expose the submit button.
- Restore the normal layout when the keyboard closes. Leave `disableScrollOnKeyboardHide` false, clear temporary insets and preserve text, selection and useful scroll position. No forced jump to the top, keyboard-height gap or clipped content. Allow naturally long forms to scroll with the keyboard closed.
- Use one keyboard adjustment mechanism per surface. Do not combine KeyboardAwareScrollView with KeyboardAvoidingView, duplicate system insets, arbitrary keyboard-height padding or nested same-axis scroll views. Avoid absolute-positioned submit buttons. For a required sticky footer, measure its height, account for it once and test keyboard transitions on both platforms.
- Respect safe areas once per edge. Use a keyboard-compatible Android window configuration. On Android, Back while typing dismisses the keyboard first. A second Back follows navigation. Support Next, Done, autofill and multiline fields appropriately. Numeric keypads need a usable on-screen action.
- Focus and reveal the first invalid field. Show inline errors, keep entered values and prevent duplicate submission while pending. A failed request keeps the form editable. Disable the submit action only for a defined reason.
- Test the last input, error expansion, a one-tap submit while typing, keyboard close and reopen, rotation, keyboard switching and Android gesture or three-button navigation. Simulated layout or unit tests alone cannot prove keyboard behavior.

## Navigation and back behavior

- Use a single React Navigation container, typed native stacks and bottom tabs. Define route parameter lists in `src/navigation/types.ts`. Pass IDs and serializable filters. Keep callbacks, tokens, entire server objects and mutable carts out of route params.
- Restore the session before selecting the onboarding, signed-out, account setup or signed-in branch. Switch branches through state. After login or logout, stale routes from the other session must disappear. Do not let Back return to splash, login after success or another user’s private screen.
- Main tabs are Home, Explore, Bookings and Profile. Preserve each tab’s local state and scroll position. Prefer history-based tab back behavior. Keep tab destinations inside tab stacks when the bar belongs on screen. Present checkout and other full-screen tasks above the tabs.
- A header arrow, iOS swipe and Android physical or system Back must have the same route outcome. Use the navigator’s default pop first. Never hardcode a universal Home redirect or register a permanent global BackHandler. Handle direct entry without history with a documented fallback to the correct parent tab or signed-out entry.
- Dismiss the keyboard, then the topmost sheet or modal, then the active stack, then tab history as appropriate, one action at a time. Use `onRequestClose` on native Modal. For a temporary Android-only state, attach BackHandler through `useFocusEffect`, clean up on blur and return true only if the action was actually consumed. At the true root allow normal OS behavior.
- Protect genuinely dirty forms with `usePreventRemove` and replay the original navigation action on confirmed discard. Cancel retains values. Avoid competing handlers. Never block system Back indefinitely during payment. Resume unresolved payments from the booking ID.
- Filter changes stay in draft until Apply. Back discards the draft. List and map share committed filters. Going back from a garage restores search, selected vehicle, filters and list position. Changing a step preserves valid choices and invalidates dependent quotes or slots.
- After confirmation remove the checkout history. Back from success must reach Bookings or the agreed main destination without resubmitting. Guard double taps, stale callbacks, expired sessions, interrupted payments and cold-start links. Test header, hardware, gesture and deep-link paths.

## GarageGo data and interaction rules

- Use the approved `GarageGo.openapi.json` and screen map when available. Match request fields and response types. Flag missing operations or product ambiguities. Never invent live API responses or silently use fixtures in production.
- Selecting AC Service opens a list filtered by `service_id=ac_service`. General nearby-garage taps may open details directly. Preserve the chosen garage offer, vehicle and service through selection and checkout. Use the matched offer price for sorting and display. Respect available modes.
- The server owns totals, coupons, availability, payment and refund status. Use integer paise, show INR and format slots in the service area’s timezone. Revalidate edited carts. Preserve one idempotency key per retryable write intent where the contract requires it.
- Use a shared typed API client. Keep remote state in the approved query layer, page-local state near its owner and cross-step drafts scoped to the flow. Cancel or ignore stale search results. Clear private session state and cached customer data on logout.
- Store session credentials in platform-backed secure storage. Never include credentials, personal information, payment details, location history or OTP values in logs, fixtures or navigation state.
- Wire every action. Implement loading, empty, error, retry, offline, disabled and success behavior where applicable. Use virtualized lists for long results. Keep displayed copy and assets aligned with the approved frame. Report a blocked action instead of shipping an empty handler.

## Before handing work back

- Check the leaf files, imports and component approvals. Run the repository’s type check, lint and relevant tests. If installed, run `node scripts/check-screen-folders.cjs`.
- Test both platforms where available. Check back navigation, new and returning sessions, small screens, large text, form submission with the keyboard visible, scrolling after dismissal and loading or error states.
- For booking changes, exercise AC → matching garages → selected offer → extras → mode → slot → review → confirmation. Verify back navigation, payment retry and duplicate tap prevention.
- Keep changes scoped. Report files changed, components reused or approved, route behavior, API dependencies, checks that ran and any remaining device or design checks. Never claim a build or visual match that was not verified.

