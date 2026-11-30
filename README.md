# Shilpi iOS Client

## Overview
Native iOS mobile client for the Shilpi Studio ERP platform, built using React Native 0.88, Expo 58, TypeScript, and Zustand. Maintains 100% feature and design parity with `shilpi-android`, optimized for Apple iOS Human Interface Guidelines and safe area standards.

## Interface
- **Application Entry**: `index.js` and `App.tsx` configuring iOS safe area insets, status bar styles, and custom typography.
- **Application Entry & Navigation**: `App.tsx` controls screen transitions (`splash`, `login_phone`, `login_otp`, `setup`, `dashboard`, `qr_scanner`) via state machine.
- **Main Container**: `src/screens/MainAppContainer.tsx` manages active tabs and overlay sheets:
  - **Tabs (`src/components/BottomTabBar.tsx`)**:
    - `home`: `HomeScreen` (Revenue stats, upcoming bookings, calendar)
    - `orders`: `OrdersScreen`, `OrderDetailScreen`, `NewBookingScreen`
    - `clients`: `ClientsScreen`, `ClientDetailScreen`, `NewClientScreen`
    - `packages`: `PackagesScreen` (Bridal, hair, and makeup service catalog)
    - `more`: `DrawerMenu.tsx` (Gallery, Payments, Expenses, Reminders, Reports, Subscription, Settings)
  - **Standalone Modals**: `QrScannerScreen`, `ActionBottomSheet`
- **Core Domain Services**:
  - `src/services/apiClient.ts`: Authenticated API client pointing to `shilpi-backend` (`http://172.22.14.80:4000/api/v1`).
  - `src/services/socketService.ts`: Real-time WebSocket connection for scanning and pairing desktop web terminals.
- **Theme System**: `src/theme/`
  - Cultural salon palettes (`Signature Pink`, `Kumkum Red`, `Mehendi Green`, `Indigo Blue`).
  - Full support for iOS dark and light appearance modes.

## Invariants
- `[apiClient.ts:JWT]` Authenticated requests must pass a valid Bearer token retrieved from `@react-native-async-storage/async-storage`.
- `[financialDisplay]` Monetary values from the API are integer paise; formatted using Indian currency convention `Intl.NumberFormat('en-IN')`.
- `[parity:android]` Interface contracts, navigation paths, and state structures must remain synchronized with `shilpi-android`.

## Side Effects
- REST API communication with `shilpi-backend`.
- WebSocket events for terminal QR pairing.
- Accesses iOS Camera via `expo-camera` for web QR code authentication.
- Accesses iOS Contacts via `expo-contacts` for client import workflows.
- Generates and presents native iOS share sheet sheets via `expo-sharing`.

## Verification
- Run: `npm test`
