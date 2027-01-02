---
description: Strict project rules, UI/UX invariants, and workflow preferences for PoE 2 Tablet Trade Finder v1.0
---

# PoE 2 Tablet Trade Finder — Project Rules

This repository contains **PoE 2 Tablet Trade Finder v1.0**, a static web application (`index.html` + `data.js` + `images/*.webp`) that generates Path of Exile 2 Trade search URLs for all **8 Normal Endgame Tablets** (`Breach`, `Expedition`, `Delirium`, `Ritual`, `Abyss`, `Temple`, `Irradiated`, `Overseer`) and all **10 Unique Tablets**.

Always read `index.html` and `data.js` before making changes, and strictly obey the invariant rules below.

---

## Strict Rules (Do Not Break)

### 1. Root-Level PoE 2 Trade JSON Only
- The JSON object encoded into PoE 2 Trade URLs **MUST** remain at the root level (`{ status, type, stats, ... }` for normal tablets; `{ status, name, type, stats }` for Unique Tablets).
- **NEVER** wrap the payload inside `{ query: { ... } }`. Wrapping with `query` breaks the official trade site and triggers `"Failed to load search state"`.
- In `buildGeneratedUrl()`, always deep-clone the decoded `baseUrl` object, preserve root-level fields, delete any accidental `query` key, and write `type` and `stats` directly at the root.

### 2. Gzip + Base64URL Encoding / Decoding
- Trade URL payload encoding and decoding **MUST** use `Gzip` + `Base64URL` via the browser's `CompressionStream('gzip')` and `DecompressionStream('gzip')` APIs (`encodeTradeQuery`, `decodeTradeUrl`, `uint8ArrayToBase64Url`, `base64UrlToUint8Array`).
- Base64URL must use `-` and `_` (replacing `+` and `/`) with trailing `=` padding stripped on encode and restored on decode.
- Do not switch to plain Base64, uncompressed JSON, or `deflate`.

### 3. Preserve Verified `baseUrl` and `modsUrl` for All 8 Normal Tablets
- Every `baseUrl` and `modsUrl` across all 8 entries in `TABLETS` (`irradiated`, `overseer`, `breach`, `expedition`, `delirium`, `ritual`, `abyss`, `temple`) in `data.js` is a real, verified PoE 2 Trade URL.
- **NEVER** delete, shorten, corrupt, or replace any `baseUrl` or `modsUrl` with empty strings, mock links, or placeholders.

### 4. Exact 1:1 Stat ID Order Mapping
- `extractAndMapStats()` maps Stat IDs decoded from each tablet's `modsUrl` **by index (1:1)** against `[...tablet.prefixes, ...tablet.suffixes]` (aligned with the PoE2DB database order).
- **NEVER** reorder, insert, or remove items in `SHARED_PREFIXES` (13), `SHARED_SUFFIXES` (11), or any tablet's `suffixes` array in `data.js` unless the corresponding `modsUrl` / Stat ID mapping is updated in lockstep to maintain exact 1:1 alignment.
- Preserve `uid` (`${i}:${statId}`) and never emit fallback mock stat IDs (such as `*.stat_1`).

### 5. Automatic `Uses Remaining` Filter
- `buildGeneratedUrl()` must always include `pseudo.pseudo_number_of_uses_remaining`:
  - **8 Normal Tablets**: `Min: 10`. In `COUNT` mode, keep this filter in a separate leading `{ type: 'and', filters: [usesFilter] }` group so it never affects the `COUNT` quota.
  - **10 Unique Tablets**: automatically use each Unique's full max uses (`parseInt(tablet.uses, 10) || 1` → `5`, `3`, or `1`).

---

## UI, Assets & Analytics Invariants

- **2-Zone Layout & Categories**:
  - **Zone 1 (Top Tablet Selector)**: **Content Tablets** on top (`Breach`, `Expedition`, `Delirium`, `Ritual`, `Abyss`, `Temple`) and **Utility Tablets** below (`Irradiated`, `Overseer`, plus a single **Unique** category card with no trailing chevron), separated by a subtle divider. Default active tab on load is `'breach'`.
  - **Zone 2 (Bottom `.workspace-panel`)**: Distinct card with a colored 2px top accent border (`!important` to override Tailwind CDN border color) and subtle top-down gradient wash, switching between `#modWorkspaceSection` (Search Toolbar + 2-Column Modifiers) and `#uniqueListSection` (10-card Unique picker + `#uniqueDetailContainer`).
- **Real In-Game Icons (`images/*.webp`)**:
  - All 18 `.webp` tablet icons live in `./images/` and are referenced via `icon` on each entry in `TABLETS` and `UNIQUE_TABLETS` in `data.js`.
  - Tablet buttons use `.tablet-icon` themed contour `drop-shadow` glow; the **Unique** category button uses `./images/PrecursorTabletGenericUnique1.webp` (The Grand Project); the header brand logo uses `./images/PrecursorTabletMasteredDomain.webp` (`w-14 h-14 sm:w-[72px] sm:h-[72px]`, no glow).
- **Typography, Stability & Theme**:
  - Google Fonts: `Cinzel` (display headings) + `Inter` & `IBM Plex Sans Thai` (readable body/mod text sized for 30+ gamers).
  - Keep `html { overflow-y: scroll; scrollbar-gutter: stable; }` and `min-height: 46px` on top tablet buttons so switching to Unique never causes horizontal layout shift.
  - Dynamic left-to-right header gradient fade (`.site-header.has-theme`) and fixed-height (`540px`) radial `body` glow consistent across all tabs (Unique uses `UNIQUE_THEME = { accent: '#f59e0b', accentRgb: '245, 158, 11' }`).
- **Language, Storage & Support Link**:
  - Default language is always English (`let currentLang = 'en';`) on every page load (do **not** persist language in `localStorage`; `localStorage` is only for league selection).
  - Preserve the Ko-fi support button (`https://ko-fi.com/tablettf`).
- **GoatCounter Analytics**:
  - Keep `<script data-goatcounter="https://hiyagi.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>`.
  - **NEVER** change `src` back to protocol-relative `//gc.zgo.at/count.js` — on Windows `file://` previews, `//` triggers a 15–30s SMB network timeout hang on every refresh.

---

## Key Code Reference (`data.js` & `index.html`)

- **Game data (`data.js`)**: `LEAGUES`, `DEFAULT_LEAGUE`, `SHARED_PREFIXES` (13 mods), `SHARED_SUFFIXES` (11 mods), `TABLETS` (8 normal tablets), and `UNIQUE_TABLETS` (10 unique tablets). Loaded via `<script src="./data.js"></script>` so `index.html` works both locally (`file://`) and on GitHub Pages.
- **Codec (`index.html`)**: `base64UrlToUint8Array`, `uint8ArrayToBase64Url`, `decodeTradeUrl`, `encodeTradeQuery`.
- **Stat mapping (`index.html`)**: `extractAndMapStats`, `ensureTabletLoaded`.
- **URL builder (`index.html`)**: `buildUsesRemainingFilter`, `buildGeneratedUrl`.

---

## Workflow & Deployment Preferences

- **Language & Style**: Communicate with the user in friendly, simple Thai without unnecessary technical jargon.
- **Preview First (No Auto-Push)**: Do **not** run `git push` automatically after edits. Let the user preview `index.html` locally in their browser first; when satisfied, the user deploys to GitHub Pages (`https://github.com/Hiyagi/tablet-finder`, branch `main`) by double-clicking `upload-to-github.bat`.
