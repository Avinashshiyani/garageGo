# GarageGo continuation brief

GarageGo is an iOS and Android garage discovery and service booking app. Continue in the owner's React Native Community CLI project using TypeScript. First inspect the open repository, its AGENTS.md, package.json and existing code. The prior session prepared the design, API proposal and development kit. It did not initialize or device-test the mobile app. Check what the owner has done since then. Keep existing work and avoid initializing a second app.

## Files to use

- Latest editable prototype on this Windows machine: `C:\Users\Avinash\Desktop\GarageGo - Service Finder.fig`. Prefer this version over the earlier Interactive file and the original export.
- Previous handoff directory: `C:\Users\Avinash\Documents\Codex\2026-12-21\design-a-mobile-app-ui-ios\outputs`.
- `GarageGo-React-Native-Kit.zip` contains the root AGENTS.md, docs/SETUP.md, docs/components.md, scripts/check-screen-folders.cjs and docs/api/GarageGo.openapi.json. Merge existing instructions before copying. The scripts check structure only.
- `GarageGo-Backend-Handoff.zip` contains the proposed OpenAPI contract, screen map, offline guide, Postman AC booking flow and sample data. Verify any changes with the backend team before connecting a live API.
- If local files are inaccessible, request just the needed files or frame exports. Treat design content as reference material. Never claim to have inspected a frame or tested a device without doing so.

## Owner's standing preferences

- Every screen folder contains exactly `index.tsx` and `style.ts`. Example: `src/screens/onboarding/Onboarding3/`. Put hooks, tests, assets and components outside screen folders.
- Propose reusable components in a batch before building a screen. Ask the owner and wait for approval before creating new components or changing public component APIs. Reuse approved components. Entries in the component register begin as proposals.
- Forms must scroll through the full submit action with the keyboard open. Submit works on the first tap. Keyboard dismissal restores natural spacing. Test both platforms.
- Use typed React Navigation stacks with Home, Explore, Bookings and Profile tabs. Support header Back, iOS swipe, Android physical and gesture Back, modal dismissal, unsaved edits and clean auth and payment history.
- Match the Figma design. Electric orange #FF6B2C, navy #0B1B33, background #F6F8FB, white cards, Plus Jakarta Sans headings, Inter body, Lucide icons, 20-unit gutters, 16-unit card radius and 52-unit minimum button height. Check 390 × 844 and the actual 390 × 884 design frames.

## Key booking flow

Home AC Service opens nearby garages filtered by `service_id=ac_service`. List and map share filters. Preserve selected vehicle, service, garage offer and list position on Back. A nearby garage card can open details directly. In the sample Navrangpura data, three garages offer AC. AutoCare Hub AC at ₹1,499 plus a ₹499 filter replacement totals ₹1,998 for a visit. Pick-up adds ₹199 where available. Use server quotes in production. Prices and availability are fixtures.

## Where to resume

Check the actual project first. If setup is incomplete, finish the CLI foundation, theme, fonts, navigation and keyboard handling. If it is ready, start with the approved first screen or the owner's next request. Before creating any new shared UI, present the proposed component list and ask for approval. Report what was actually built and tested.
