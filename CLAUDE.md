# AbabilX Main (Next.js)

The company site, www.ababilx.com. It shows every AbabilX app, and each app has its own area: a colour, a page, a blog.

## Addresses

```
/                     home: six tiles, then one full-width area per app
/<app>                talk, folio-note, wallet, guard, workspace, paper
/<app>/blog[/<post>]  that app's guides          /blog  all guides
/bn/...               the same pages in Bangla
/og/<app>             share picture              /services -> / (308)
/signin               browser sign-in to our apps (src/lib/app-sign-in.ts); /auth/oauth/authorize is the API's consent page
/g /u /invite, privacy-policy, account-deletion, data-deletion, child-safety: older pages, own style
```

## Where things live

```
src/content/products/<app>.ts      all words, links and facts of one app, English and Bangla
src/content/site-copy.ts           words of the shared parts
content/blog/<app>/<slug>.<en|bn>.md   one post, one language
src/components/site/               shell, header, footer, tiles, theme.css (colours per app)
src/components/{home,product,blog}/    the pages
src/lib/{page-metadata,page-schema,site-routes,json-ld}.ts, src/lib/blog/   SEO and posts
assets/og/                         PNG birds for share pictures (the image renderer cannot read webp)
```

- **New app:** add `src/content/products/<slug>.ts`, list it in `index.ts`, add its colour in `theme.css` and `app/og/[product]/route.tsx`, a picture case in `product-visual`, and icon + bird in `public/products/` + `assets/og/`. Home, sitemap, footer and structured data follow by themselves.
- **New post:** add both `.en.md` and `.bn.md`. Front matter: title, description, date, updated. Supported markdown: `##`, `###`, paragraphs, flat lists, bold, code, links. Tests check lengths and links.
- **Motion** lives only in `components/site/motion.css` (`fly-in`, `rise`, `pop`; a parent with `flock` staggers birds). CSS only, off under reduced motion, pinned by `motion.test.mjs`. A parent of `rise`/`pop` needs `overflow: clip`, never `hidden`: `hidden` freezes them.
- **Company mark** is the black swallow, `public/company-mark.png` (from `ababilx-mobile/assets/icon/icon.png`). Do not redraw or recolour it. The coloured paper birds are pictures of the apps, not logos.

## Commands

```bash
bun run dev
bun test src
bun run lint
bun run build
```

## Rules for the words

- **AbabilX** is the company; the messenger is **AbabilX Talk** ("AbabilX Chat" only as `alternateName`).
- Talk's code is private: never call it open source. No group calls, no Linux app. Pinned in `products.test.mjs`.
- Wallet has no store link until its Google Play listing opens: then add it to `actions` in `wallet.ts` and drop `comingSoon` (and its test).
- No invented users, ratings or reviews. Each app page keeps its "Good to know first" limits.
- `child-safety` is read by Google Play: the app name there must match the store listing.
- Package manager: **bun**. Env: `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_SITE_URL`.

