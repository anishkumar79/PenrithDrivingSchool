# Generic Driving School Demo — Architecture & Sync Guide

This `generic` branch contains the fully anonymised, reusable demonstration version (**Horizon Driving Academy**) of the driving school website.

## Centralised Configuration

All fictional brand identity, contact placeholders, pricing tables, instructor profiles, FAQs, suburbs, and Demo Mode notices live in one file:

- `src/config/siteConfig.js` (re-exported cleanly via `src/data/schoolData.js`)

To re-theme or customise this demo for another showcase:
1. Update `SITE_CONFIG` in `src/config/siteConfig.js`.
2. Replace `public/assets/logo.svg`, `public/favicon.svg`, and the vehicle/instructor images in `public/assets/` if needed.
3. Update CSS colour tokens in `src/styles.css` (`:root`) and meta tags in `index.html`.

## Controlled Future Updates (Manual Sync Process)

Automatic cross-branch synchronisation is **not** active. To safely transfer UI, animation, or layout improvements from `main` to `generic` without leaking original client identity:

1. Ensure your working tree is clean on `generic`:
   ```bash
   git checkout generic
   git status
   ```
2. Cherry-pick specific design/functionality commits (or inspect diffs) from `main`:
   ```bash
   git cherry-pick --no-commit <commit-hash>
   ```
3. Review every modified file:
   - Keep layout, CSS (`src/styles.css`), and motion improvements (`src/components/MotionPrimitives.jsx`).
   - Keep `src/config/siteConfig.js`, `public/assets/*`, `index.html`, and Demo Mode handlers isolated from client data.
   - Never copy `.env` files, secrets, real contact numbers, real addresses, or client assets.
4. Run the privacy audit and production build before committing:
   ```bash
   npm run audit:privacy
   npm run build
   ```
5. Commit and push to `generic` only after both checks pass.
