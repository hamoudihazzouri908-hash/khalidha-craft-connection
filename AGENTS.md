# Project rules

- The product is a phone app (Expo) under `expo/`; there is no web app. Why: the owner asked for an iPhone and Android app.
- The app is laid out right-to-left by hand (`ROW` from `expo/lib/rtl.ts`, `T` from `expo/components/kh/ui.tsx`) and `I18nManager.allowRTL(false)` is set. Why: it must read the same on phones set to any language, without a double mirror.
- Every screen is wrapped in `Shell` (`expo/components/kh/Shell.tsx`), which owns the brand band, safe areas, keyboard avoidance and the two-tab bar. Why: the two tabs switch one list, they are not separate routes.
- App data lives in `expo/lib/store.ts` (on-device, AsyncStorage) with example providers in `expo/lib/data.ts`; request rules are pure functions in `expo/lib/orders.ts` with tests beside them (`bun test` in `expo/`). Why: demo first; a shared backend replaces the store later.
- Appearance is pinned to light. Why: the brand document requires light backgrounds.
