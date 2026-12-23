# AbabilX Main (Next.js)

Landing shell for AbabilX. Most UI comes from **shadcn** (`src/components/ui`); feature pieces live under `src/components/*`.

## Structure

```
ababilx_main/
├── public/hero.png + logo.png
├── legal/                        # legal markdown (copied from Ababil-X-frontend)
├── src/app/
│   ├── page.tsx                  # → HomePageClient
│   ├── privacy-policy/page.tsx   # all legal docs (same as Workspace frontend)
│   ├── account-deletion/page.tsx
│   ├── data-deletion/page.tsx
│   └── child-safety/page.tsx     # Google Play reads it: app name must match the listing
├── src/components/legal/legal-markdown/
├── src/components/home/
│   ├── hero/                     # whole landing viewport: header + hero + facts row
│   │   └── styles/               # vx-* CSS (base, header, buttons, hero, motion, responsive)
│   └── shared/                   # locale
├── src/components/ui/            # shadcn
└── src/lib/auth.ts               # Google OAuth redirect
```

## Commands

```bash
bun run dev
bun run lint
bun run build
```

## Notes

- Package manager: **bun**
- Hardcoded light theme, except the home page: black single viewport (`.vx`, `body:has(.vx)`), Inter + Instrument Serif via next/font, CloudFront video backdrop (`HERO_VIDEO` in `hero-landing.tsx`)
- Naming: **AbabilX** is the company; **AbabilX Chat** (E2EE messenger: Android app + Chat Web at chat.ababilx.com) and **AbabilX Workspace** are its services (`CHAT_NAME` / `WORKSPACE_NAME` in `src/lib/seo.ts`). SEO text constants live in `seo.ts`; JSON-LD (Organization with both services as brands, Chat as MobileApplication + WebApplication) in `seo-schema.ts` — import it directly, never re-export it from `seo.ts` (circular import → TDZ build error)
- Auth / outbound links: `NEXT_PUBLIC_API_URL` (default `https://api.ababilx.com`) + `/auth/google`; Paper / Workspace / Play Store URLs in `src/lib/seo.ts`
- Company page, not a chat page: header = logo + GitHub link (no nav); hero says what AbabilX builds, CTAs link out to AbabilX Chat (`WEB_CHAT_URL`) and AbabilX Workspace. Chat features, QR sign-in and the Play Store pitch live on chat web (`chat_ababilx` landing). Copy (EN/BN) in `src/constant/home/copy.ts`
- Bangla: `.vx[lang=bn]` zeroes letter-spacing and drops the Latin serif italic
- Space invite `/s/[code]`: asks the API's public preview (`lib/space-invite.ts`, cached 60 s), Join Space + Direct message fire `ababilx://`; a dead code says so, an API failure still offers Join. No test runner in package.json: `bun test src/lib/space-invite.test.mjs`
