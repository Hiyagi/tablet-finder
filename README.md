# PoE 2 Tablet Trade Finder v1.0

A lightweight web tool for generating **Path of Exile 2 Trade** search URLs for all 8 Endgame Tablets (`Irradiated`, `Overseer`, `Breach`, `Expedition`, `Delirium`, `Ritual`, `Abyss`, `Temple`) and all 10 **Unique Tablets**.

## Features
- Supports all **8 Endgame Tablets** (Utility & Content categories) and **10 Unique Tablets** with individual accent themes
- Select Prefixes and Suffixes with optional `Min` / `Max` values (normal tablets) or inspect Unique Tablet details and open Trade search directly
- Switch between `AND` and `COUNT` (minimum match count) search modes
- League selector (including Custom League input)
- Instant **Copy URL** and **Open PoE 2 Trade** buttons using native browser Gzip + Base64URL encoding
- Bilingual UI (**EN / TH**, defaults to EN on every load)

## Project Structure
- `index.html` — Main UI, styling, and Trade URL generator logic
- `data.js` — Game data only (`LEAGUES`, `SHARED_PREFIXES`, `SHARED_SUFFIXES`, `TABLETS`, and `UNIQUE_TABLETS`)
- `AGENTS.md` — Architectural rules and invariants for maintaining Trade URL compatibility

## Updating Game Data (`data.js`)
When Path of Exile 2 launches a new league or updates tablet modifiers, you only need to edit `data.js`:
1. **Add a new league**: Add the league name to the top of the `LEAGUES` array in `data.js`. The first item is used as the default league.
2. **Update tablet mods**: Keep the exact 1:1 order between `[...tablet.prefixes, ...tablet.suffixes]` and the Stat IDs inside that tablet's `modsUrl`.

## Deploy to GitHub Pages
1. Create a new public repository on GitHub and upload `index.html`, `data.js`, `README.md`, `AGENTS.md`, and `.gitignore`.
2. Go to your repository **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
5. Wait 1–2 minutes for GitHub to publish your site at `https://<your-username>.github.io/<your-repo-name>/`.

## Support
If you find this tool helpful, you can support the project on [Ko-fi](https://ko-fi.com/tablettf).
