# Continuous reviewed replenishment

The Codex thread automation discovers and visually verifies new Etsy listings every six hours. It requires the host and Codex app to remain running. This is an agent-driven discovery loop, not a server-side Etsy crawler. GitHub automatically ingests committed batch files and Supabase independently schedules publication.

Read fresh `scripts/replenishment-plan.sql` output before discovery. Target three usable items per active shop/account, prioritizing zero stock, then smallest stock. This is a minimum buffer, not seven-day coverage. Never fill obsolete/inactive mappings. Historical queue coverage can include obsolete account routes; the plan starts from current active mappings. Chtte P3 now has a verified finished dining-cushion route: Chair Cushions & Seat Pads → Kitchen & Dining (499618221101215211), owned by mydecorshop. See chtte-p3-route.json. Its original fabric listing 4325858718 is unavailable; do not reuse it. P1 uses separate listing IDs, and the existing cross-account shop gap still applies.

For each deficit find new listing IDs in the registered shop's current public Etsy storefront. Exclude every `known_listing_ids` entry, verify the actual listing seller, in-stock options and Add to cart, and inspect the actual original image visually. Do not infer image contents from alt text. Use only a suitable existing Board for the exact account; the runner independently checks current owned/public membership. If no suitable Board is known, report the route blocked rather than guessing or changing mappings.

Write unique `batch-YYYYMMDD-HHMMSS.json` files here, arrays of at most 20 items, using the schema in `operations/materials-2026-10-23-b15.json`. Preserve honest source timestamps and explain the source/visual evidence. Do not invent claims, silently refresh timestamps, requeue previously known listings, or change publisher gates. Stop when the measured deficits are filled; do not replenish accounts already above the target.

Push batches to main using GitHub connector commits with an expected head lease. The `Replenish verified stock` workflow tests, verifies live Boards/images, ingests one item per transaction (a bad shop does not roll back other shops), retries to prove deduplication and prints persisted stock. Existing listing IDs are filtered before stale evidence checks. New stale items fail closed. Workflow success with zero insertion is not replenishment success. If pending stale/rejected batches remain, remove only the rejected entries into a separate audit JSON outside the batch pattern before retrying newly verified material; never edit their evidence to appear fresh.

Every run must verify actual insertion counts and queue snapshot matches, record unresolved deficits, and report failures. When no action is needed, stay quiet. Do not modify the separate one-time publication verification automation.


## Approved Etsy shop connections

The capture workflow can discover candidates through Etsy Open API v3 for a shop covered by an approved Etsy app. Configure the repository Actions secret `ETSY_SHOP_CONNECTIONS` with an object keyed by the exact registered shop name. Start with one shop. Use its verified numeric Etsy shop ID and an approved keystring/shared secret valid for that shop and use case. Never put the values in a commit, Issue, log, or chat.

```json
{"ExactRegisteredShop":{"shop_id":"NUMERIC_SHOP_ID","keystring":"KEYSTRING","shared_secret":"SHARED_SECRET"}}
```

The workflow selects the configured connector before any source requests. The source cooldown applies to both methods. The API reads the registered shop, its active listings, and individual listing details with original image metadata. It records candidates for review only. Check listing facts, current purchase options, exact seller, original image and Board before preparing a batch under the existing requirements. One authorized shop connection covers only that shop. When no connection is configured, the existing low-frequency public-page check remains available after cooldown. The evidence records whether an Etsy refusal occurred on a navigation or an auxiliary resource when known. A setup failure before the first source request does not start an Etsy cooldown.
