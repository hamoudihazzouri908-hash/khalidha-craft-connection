<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

# Project rules

- The main product is the responsive web platform at the repo root (TanStack Start, Tailwind v4, shadcn/ui, Lucide, Motion); the Expo phone app under `expo/` is kept as built and becomes a client of the web app's backend in a later phase. Why: the owner chose web first, phone apps on the same backend.
- The web app is Arabic RTL at the document level (`<html lang="ar" dir="rtl">`): use logical utilities (`ms-`, `me-`, `start-`, `text-start`), never left/right ones. Why: one direction source on the web.
- Design tokens (brand colors, `shadow-card` / `shadow-raised`, radius, fonts, `container-page`, `section-y`) live in `src/styles.css`, light theme only; components use them and `Button` variants (`default`, `gold`, `outline`, `on-dark`), never one-off color or shadow classes. Why: one centralized design system.
- Reusable site parts live in `src/components/site/` (`Section`, `IconBadge`, `Reveal`, `PageBand`, `CategoryCard`, `ProviderCard` + skeleton, `EmptyState`, `ErrorState`); new pages compose them, and `/design-system` shows them all. Why: no duplicated styles.
- Animation uses Motion only, through `Reveal` or equally restrained transitions, with `MotionConfig reducedMotion="user"` in the root. Why: one animation library, subtle motion.
- Shared web chrome is mounted once in `src/routes/__root.tsx`; the two portals are separate routes (`/craftsmen`, `/technicians`) driven by `src/lib/portals.ts`. Why: independent portals that share one shell.
- The phone app is laid out right-to-left by hand (`ROW` from `expo/lib/rtl.ts`, `T` from `expo/components/kh/ui.tsx`) with `I18nManager.allowRTL(false)`, every phone screen is wrapped in `Shell` (`expo/components/kh/Shell.tsx`), and its appearance is pinned to light. Why: it must read the same on any phone, without a double mirror.
- Phone app data lives on-device in `expo/lib/store.ts` with example providers, reviews and totals in `expo/lib/data.ts` exposed only behind its single `DEMO_DATA = __DEV__` flag (empty in production, never a real person), and every screen that shows them renders `DemoLabel`; request rules are pure functions in `expo/lib/orders.ts` with tests beside them (`bun test` in `expo/`). Why: demo until the shared backend replaces the store.
