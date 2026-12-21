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
  and badge local to the screen. Skip and the second Next button await Login
  and Onboarding 3 respectively. Dots show progress until all pages exist.

## Component decisions

Record the owner's decision, date and component path in the table. Keep the decision scoped to the agreed variants and behavior. Ask about a new variant only when it changes the public API or requires a new component.

| Component | Folder under src | Main responsibilities | Decision |
|---|---|---|---|
| AppButton | components/ui/AppButton | Primary label, optional trailing icon, press, loading, disabled and accessible label | Approved 2026-12-21 |
| PageDots | components/ui/PageDots | Count, one-based current page, optional jump callback and accessible progress | Approved 2026-12-21 |
| OnboardingLayout | components/layout/OnboardingLayout | Artwork, title, body, optional Skip, swipe forward, footer and safe areas | Approved 2026-12-21 |
| AppHeader | components/layout/AppHeader | Title, optional trailing action, native back parity | Proposed |
| AppTextField | components/ui/AppTextField | Forwarded ref, label, inline error, autofill, secure field toggle | Proposed |
| FormScreen | components/layout/FormScreen | One keyboard-aware scroll owner, safe insets, in-flow submit region | Proposed |
| ServiceTile | features/discovery/components/ServiceTile | Service ID, accessible icon, title and select action | Proposed |
| FilterChip | components/ui/FilterChip | Selected state, remove action and accessible text | Proposed |
| GarageCard | features/discovery/components/GarageCard | Matched rate, availability, modes, favorite, detail and book | Proposed |
| ServiceRow | features/booking/components/ServiceRow | Offer, duration, amount, selection and eligibility | Proposed |
| PriceSummary | features/booking/components/PriceSummary | Quote or invoice lines, fees, discount, included tax and total | Proposed |
| StatusChip | components/ui/StatusChip | State label, icon and semantic color | Proposed |
| BookingCard | features/booking/components/BookingCard | Vehicle, slot, reference, progress and available actions | Proposed |

## Review checklist

- Name the screens that will use the component. Check for an existing implementation first.
- Agree on the smallest public props, accessibility behavior and design variants.
- Agree on state ownership. Presentational components receive data and callbacks. Keep navigation, remote requests and checkout calculations in the owning screen or feature.
- Add `index.tsx` and `style.ts` inside the approved visual component folder. Put tests under `__tests__/components`.
- Check loading, empty, error, disabled, pressed and selected states where relevant. Verify small-phone layouts, text scaling, contrast and screen-reader labels.
- When approved, replace Proposed with the owner's actual decision and date. Record the implementation and test paths. Never mark a component verified on a device without running it.

