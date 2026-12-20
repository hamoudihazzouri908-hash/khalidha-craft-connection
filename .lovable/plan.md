# Khalidha: web platform first, phone apps on the same backend

## What the project is today (inspected)

- One app only: an Expo / React Native phone app in `expo/` (Expo SDK 58, Expo Router, NativeWind, TypeScript). There is no web app, no backend, no database and no accounts.
- 9 screens, about 2,000 lines: splash, browse (the «حرفي / تقني» switch with search and trade filters), provider profile, new request, request detail with the six steps, «طلباتي», «اقترح حرفة», «أضف خدمتك», owner's board.
- Data is a demo: example providers hard-coded in `expo/lib/data.ts`; requests, suggestions and listings saved on the device only (`expo/lib/store.ts`). Nothing reaches a provider or the management.
- Request rules are pure TypeScript with 6 passing tests (`expo/lib/orders.ts`): numbering from #KH-1042, phone normalising and validation, visit-address rule for remote services, the WhatsApp opening line.
- Brand is in place: green #0B4F3A, gold #C9A24B, sand #F7F2E6, Noto Kufi Arabic + Noto Sans Arabic, light only, the logo and app icon.

## Reuse, modify, add

| | What | How |
|---|---|---|
| Reuse as is | Brand tokens (colors, radii, fonts), logo, Arabic copy and voice, saved business rules | Same CSS variables and assets carried into the web app |
| Reuse as is | `orders.ts` rules and their tests | Moved to the web app and run on the server as well as in forms |
| Reuse as seed | Trades and example providers in `data.ts` | Become the first category rows; example providers are clearly marked or dropped once real ones exist |
| Modify | Screen flows (browse, profile, request, tracking, proposals, owner board) | Same flows, rebuilt as responsive web pages; React Native screens cannot be reused as web pages |
| Modify | On-device store | Replaced by the database; the phone app is switched to the same backend in Phase 6 |
| Add | Web app, backend, accounts and roles, three dashboards, homepage, two portal sections, provider verification, offers, phone reveal, ratings and warranty | Phases 1 to 5 |

## Your technical preferences

- React, TypeScript, Tailwind CSS, shadcn/ui, Lucide React: yes, all used in the web app. The web app this project can add is a TanStack Start app (React with server-side rendering), which also gives each portal and provider page its own address and good search visibility.
- Supabase: yes, through Lovable Cloud, which runs on Supabase (Postgres, auth, storage, row-level security) and needs no separate Supabase account.
- Capacitor: this is the one point I recommend changing. Lovable has no Capacitor packaging flow; its supported route to the App Store and Google Play is the Expo app this project already has, sharing the web app's backend and accounts. Capacitor only wraps the published website in a shell, and you would build and sign that yourself with Xcode and Android Studio outside Lovable. The plan below keeps the existing phone app and connects it in Phase 6. If you still prefer Capacitor, Phases 1 to 5 are unchanged and the website is built mobile-first so it can be wrapped later.
- The phone app stays in the project either way (removing an app from a project is not supported yet); it is simply left untouched until Phase 6.

## Target structure

```text
Project
├─ Web app (new, TanStack Start)            <- main product
│   /                    homepage introducing Khalidha
│   /craftsmen           بوابة الحرفيين  (own categories, search, providers)
│   /technicians         بوابة التقنيين  (own categories, search, providers)
│   /providers/:id       public profile, no phone number, «اطلب الخدمة»
│   /auth, /reset-password
│   /account             customer dashboard: requests and tracking
│   /provider            provider dashboard: incoming requests, offers, profile
│   /admin               administrator dashboard
├─ Lovable Cloud (Supabase)                 <- one database, auth, storage
└─ expo/ (existing phone app)               <- same backend from Phase 6
```

## Phases

Each phase ends in something you can open and try, and is approved before the next starts.

**Phase 1 - Web foundation and brand**
- Add the web app beside the phone app; carry over colors, fonts, logo and radii as shadcn theme tokens.
- Arabic RTL at the document level (`dir="rtl"`, logical spacing), responsive shell: top navigation on desktop, compact menu on tablet and phone.
- Homepage: what Khalidha is, the slogan, the two portal entrances, how a request works (six steps), «أضف خدمتك» call for providers.

**Phase 2 - Backend, accounts and roles**
- Enable Lovable Cloud; create the schema below with row-level security on every table.
- Sign-up, sign-in, sign-out, password reset; a profile created automatically for each account.
- Roles kept in their own table: customer (default), provider, administrator. Route guards per role.

**Phase 3 - The two portals and provider profiles**
- «بوابة الحرفيين» and «بوابة التقنيين» as independent sections, each with its own categories, search, neighbourhood filter and provider cards, all read from the database.
- Public profile: name, trade, rating, services, work photos, neighbourhood. No phone number or direct-contact button.
- Provider onboarding: «أضف خدمتك» becomes an application; a provider is hidden until an administrator verifies identity and trade.

**Phase 4 - Real requests and tracking**
- «اطلب الخدمة» creates a registered request with a server-issued #KH number, sent to that provider.
- Provider accepts and writes an offer (labour and materials separately) or declines; phone numbers are revealed to both sides only after acceptance.
- Status timeline for both sides: الطلب، التسجيل، القبول والعرض، انكشاف الرقم، التنفيذ، الإغلاق; «تم الشغل» closes it with a rating and written warranty.
- Tests for each rule: numbering, who may see a phone number and when, allowed status moves, rating only on closed requests.

**Phase 5 - Dashboards**
- Customer: my requests, status, offers, rate and close.
- Provider: incoming and active requests, offers, profile, services, work photos, ratings.
- Administrator: verify or reject provider applications, manage categories per portal, craft suggestions, user roles, platform totals.

**Phase 6 - Phone apps**
- Connect the existing Expo app, screens unchanged, to the same accounts and data (sign-in, portals, requests, tracking), then prepare store builds.

**Phase 7 - Launch readiness**
- Security review of access rules, search visibility (titles, descriptions, share images per page), accessibility pass, real provider data loaded, publish and custom domain.

## Technical details

Schema (Lovable Cloud / Postgres):

- `profiles` (one per account: display name, neighbourhood)
- `user_roles` (user, role enum `customer | provider | admin`; checked with a security-definer function, never a column on profiles)
- `categories` (portal enum `craft | tech`, name, icon, order)
- `providers` (owner account, portal, category, neighbourhood, summary, price from, remote flag, verification status, rating aggregate)
- `provider_services`, `provider_photos` (files in a storage bucket)
- `requests` (number from a sequence starting at 1042, customer, provider, description, address, neighbourhood, status enum, timestamps)
- `request_contacts` (both phone numbers, readable by the other side only once the request is accepted, enforced by policy)
- `offers` (labour price, materials price, note), `request_events` (timeline)
- `reviews` and `warranties` (only for requests closed inside the platform; warranty text written by the provider)
- `access_log` (reserved for the future complaint-handling permission)
- `provider_applications`, `craft_suggestions`

Other points:

- Status changes and phone reveal run on the server, not in the browser.
- `expo/lib/orders.ts` and its tests move into the web app as the single source of the request rules.
- Sign-in methods planned: email and password plus Google.
- `AGENTS.md` is updated in Phase 1: the web app becomes the main product, the phone app a client of its backend.

## Confirmed decisions

1. Phone apps: the existing Expo app is kept as it is, with no screens removed or rebuilt, and is connected to the same backend and accounts in Phase 6. Capacitor is not used.
2. Administration and privacy: the administrator dashboard shows statistics and totals only, with no general access to request contents or provider income. The access rules are built so a restricted complaint-handling permission can be added later: a separate permission (not the administrator role itself), granted per person, reading one request at a time through a server function that writes every access to an audit log.
3. Sign-in: email and password plus Google. Phone / SMS sign-in stays a future option until SMS delivery to Syria is verified.
4. Server-enforced security (Phases 2 and 4), each with its own test:
   - phone numbers visible only after the provider accepts;
   - customer addresses never public, visible to the customer and the assigned provider only;
   - a request is visible only to its customer and its provider;
   - providers edit only their own profile and act only on requests assigned to them;
   - reviews only on completed requests, one per request, by its customer;
   - provider verification only by an administrator.
5. Warranties: terms are written by the provider and displayed as the provider's own warranty, with wording that never implies Khalidha guarantees the work.
6. Process: one phase at a time; each is tested, presented for review and approved before the next starts.
7. Brand identity, Arabic content, business rules and the working phone app are preserved throughout.

## Approved now: Phase 1 only

Scope: add the web app, brand theme, Arabic RTL responsive shell and the homepage with entrances to the two portals. No backend, accounts or data yet; the portal pages are entrances with their categories until Phase 3. The phone app is not touched. Phase 1 is checked at desktop, tablet and phone widths and presented for review; Phases 2 to 7 wait for your approval.

## Optional ideas

- Notifications to providers for new requests (email first, push in Phase 6).
- Pro plan and founder trial limits from your pricing rules, once the final price is fixed.
- More cities after Homs (a city column on providers and requests).
