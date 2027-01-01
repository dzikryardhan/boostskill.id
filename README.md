# BoostSkill Ecosystem V1
Static site for BoostSkill, using the existing brand and eight legacy training programs.
- Homepage and eight division pages (directory indexes).
- Course filters, schedule/consultation WhatsApp flows preserved.
- Catalog contains project/planning statuses only; no checkout or user accounts yet.
- Test locally: python3 -m http.server 8765; python3 tests/check.py; node --check script.js; node --check ecosystem.js.
- The existing Cloudflare configuration builds the static assets; preview a branch/version before deploying main.

## V1.1 — Ecosystem visual refresh
- Five deployed applications are featured with direct links and brand marks. OurStudio is explicitly a prototype. OurMate, OurFindly and OurFuture icons are copied from their repositories; OurStudio uses the deployed diamond motif and OurPathway (formerly Dayfold) has a provisional journal mark.
- Remaining ideas are in a compact expandable roadmap. Home remains a full-length page with all legacy training, schedule, FAQ and coach information.
- Store: edit `store/catalog.js` with seller-confirmed profile and products (name, description, priceLabel, checkout). Only valid HTTPS Lynk.id product links are rendered; no fake prices or checkout links. This is a link-out integration, not payment confirmation, entitlement or webhook integration.
- No production deployment or paid plan change is part of this update.

- Official storefront: https://lynk.id/boostskillid (public profile confirmed; product listings not visible at verification).

- OurPathway is the current product name for the journal app. Its existing dayfold.workers.dev deployment URL is preserved until a new custom domain is configured.
