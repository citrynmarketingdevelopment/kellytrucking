# Kelly Trucking

Responsive Home, Services, and Contact pages matching the original Kelly Trucking Pen design, including the white, black, and charcoal palette, Tomorrow and Alata typefaces, logos, and jobsite photography.

## Run locally

Use Node 24 (see `.nvmrc`).

```sh
npm ci
npm run dev
```

## Production

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

In a separate terminal after starting the server, run `npm run verify`.

`npm run build` builds the Next.js application. `npm start` runs the production server at <http://localhost:3000>. Deploy as a Next.js project or run the production server on a Node.js host. The default build no longer creates an `out/` static export. Existing trailing-slash routes are retained, and the legacy `.html` URLs permanently redirect to them. DNS remains managed separately.

## Included design

- `design/Kellys untitled.pen`: the original desktop and phone layouts for Home, Services, and Contact.
- `design/Kellys brand assets/`: the linked original logos and photos. Keep this folder beside the Pen file so relative image paths continue to work.
- `design/*-export.html`: original visual reference exports from Pen; these are design references, not the responsive production pages.
- `src/`: the working Next.js site.
- `public/`: production logos, photos, and locally hosted fonts with license files.

## Contact requests

The contact form validates the visitor’s name, email, and service, prepares a request for review, then offers an **Open Email App** link addressed to `dispatch@kellytrucking.net`, as specified in the original design. Nothing is automatically sent or stored. The visitor must send the request from their email app. Phone links call `(661) 361-7640`.

Before public launch, confirm the dispatch email, phone, address, service claims, and final domain with Kelly Trucking. A form delivery backend can be added later. The final domain is deliberately configurable. Copy `.env.example` to `.env.local` for local use, or configure `SITE_URL` on your host when the HTTPS production origin is chosen, then rebuild. This enables page-specific canonical URLs, absolute social images, organization/website/breadcrumb structured data, a three-page sitemap, and indexing. With `SITE_URL` blank, review builds remain noindex, robots disallow crawling, and the sitemap stays empty; no guessed domain is used.

## Verification

Lint, TypeScript checks, and a production Next.js build pass. `npm run verify -- http://localhost:3000` checks the running build’s server-rendered content, metadata, structured data, local assets, redirects, robots and sitemap. Browser QA checks all three routes at 1440, 768, 390, and 320 pixels for horizontal overflow, missing images, and runtime errors. Contact form QA verifies validation and that the email draft preserves special characters. Navigation, phone links, and email destinations are also checked.

## Website photo selection (December 2026)

All displayed photographs now come from the reviewed Kelly truck WebPs in `public/photos/kelly/`. Their shared descriptions and dimensions are defined in `src/lib/photos.ts`, including the hero poster and social sharing image. The source filenames, website filenames, alt text, and placements are recorded in `design/Photo selections and alt text.csv`. Copies of the current selected source WebPs and a labeled preview are in `../Kelly Website Selected Photos/`. Original source files remain unchanged.

Cream surfaces and lettering have been replaced with white, including the footer logo. Media uses neutral black shading for readable white copy; no green media tint remains. Green remains only in the original logo and in the source photography.

The contact banners pair their messages with Kelly truck photographs beside compact white contact panels. All interface colors, including buttons, navigation, form previews, hover states, and focus indicators, are neutral. The original logo and unaltered photographs retain their own colors.

## Local service revision (December 7, 2026)

The service offering is Trucking Services first, then Aggregates (rock, gravel, and sand). The truck list is Transfer Trucks, Bottom Dumps, and Rock Trucks. Cut-and-fill, site preparation, and dirt service claims have been removed from visible copy, contact choices, and search metadata. Existing photographs keep accurate scene descriptions. The hero title and slogan have shadows as requested.

The photo refresh uses 13 distinct Kelly truck WebPs, with separate images for each displayed placement across Home, Services, and Contact. The wide homepage panorama is unchanged. The selection CSV and the local review folder show the current photos; older selections are in the review folder’s `Previously used` subfolder.
