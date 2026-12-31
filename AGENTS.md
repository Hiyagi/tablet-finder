---
description: Strict project rules and architectural invariants for PoE 2 Tablet Trade Finder v1.0
---

# PoE 2 Tablet Trade Finder — Project Rules

This repository contains **PoE 2 Tablet Trade Finder v1.0**, a static web application (`index.html` + `data.js`) that generates Path of Exile 2 Trade search URLs for all 8 Endgame Tablets (`Irradiated`, `Overseer`, `Breach`, `Expedition`, `Delirium`, `Ritual`, `Abyss`, `Temple`).

Always read `index.html` and `data.js` before making changes, and strictly obey the 4 invariant rules below.

---

## Strict Rules (Do Not Break)

### 1. Root-Level PoE 2 Trade JSON Only
- The JSON object encoded into PoE 2 Trade URLs **MUST** remain at the root level (e.g., `{ status, type, stats, ... }`).
- **NEVER** wrap the payload inside `{ query: { ... } }`. Wrapping with `query` breaks the official trade site and triggers `"Failed to load search state"`.
- In `buildGeneratedUrl()`, always deep-clone the decoded `baseUrl` object, preserve root-level fields, delete any accidental `query` key, and write `type` and `stats` directly at the root.

### 2. Gzip + Base64URL Encoding / Decoding
- Trade URL payload encoding and decoding **MUST** use `Gzip` + `Base64URL` via the browser's `CompressionStream('gzip')` and `DecompressionStream('gzip')` APIs (`encodeTradeQuery`, `decodeTradeUrl`, `uint8ArrayToBase64Url`, `base64UrlToUint8Array`).
- Base64URL must use `-` and `_` (replacing `+` and `/`) with trailing `=` padding stripped on encode and restored on decode.
- Do not switch to plain Base64, uncompressed JSON, or `deflate`.

### 3. Preserve Verified `baseUrl` and `modsUrl` for All 8 Tablets
- Every `baseUrl` and `modsUrl` across all 8 entries in `TABLETS` (`irradiated`, `overseer`, `breach`, `expedition`, `delirium`, `ritual`, `abyss`, `temple`) in `data.js` is a real, verified PoE 2 Trade URL.
- **NEVER** delete, shorten, corrupt, or replace any `baseUrl` or `modsUrl` with empty strings, mock links, or placeholders.

### 4. Exact 1:1 Stat ID Order Mapping
- `extractAndMapStats()` maps Stat IDs decoded from each tablet's `modsUrl` **by index (1:1)** against `[...tablet.prefixes, ...tablet.suffixes]` (aligned with the PoE2DB database order).
- **NEVER** reorder, insert, or remove items in `SHARED_PREFIXES`, `SHARED_SUFFIXES`, or any tablet's `suffixes` array in `data.js` unless the corresponding `modsUrl` / Stat ID mapping is updated in lockstep to maintain exact 1:1 alignment.

---

## Key Code Reference (`data.js` & `index.html`)

- **Game data (`data.js`)**: `LEAGUES`, `DEFAULT_LEAGUE`, `SHARED_PREFIXES` (13 mods), `SHARED_SUFFIXES` (11 mods), `TABLETS` (8 normal tablets), and `UNIQUE_TABLETS` (10 unique tablets). Loaded via `<script src="./data.js"></script>` so `index.html` works both locally (`file://`) and on GitHub Pages.
- **Codec (`index.html`)**: `base64UrlToUint8Array`, `uint8ArrayToBase64Url`, `decodeTradeUrl`, `encodeTradeQuery`.
- **Stat mapping (`index.html`)**: `extractAndMapStats`, `ensureTabletLoaded`.
- **URL builder (`index.html`)**: `buildGeneratedUrl` (for normal tablets: only emits real PoE 2 stat IDs matching `/^(explicit|implicit|enchant|fractured|desecrated|scourge)\./`; for Unique Tablets: emits root-level `{ status, name, type, stats }`).
