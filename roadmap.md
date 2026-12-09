# Security hardening roadmap

- [x] Add deployable security headers and document managed-hosting limitation.
- [x] Verify private pension document bucket and owner-only object access.
- [x] Assess app-user TOTP support and document hosted auth limits; no supported app-user TOTP flow was available, so no unsupported controls were added.
- [x] Add admin-only audit records for admin mutations.
- [x] Add per-user daily/monthly AI caps and admin remaining-usage visibility.
- [x] Add dependency, CodeQL, and secret scanning configuration.
- [x] Update security/operations docs; tests, type checks, build, and the fresh quick scan pass.
- [x] Commit the finished security changes.
- [x] Review the deep scan once its background results arrive.
- [x] Resolve the nine user-selected security findings without changing unrelated findings.
- [x] Replace the legacy monthly email callback with authenticated managed scheduling.
- [ ] Verify CSP and security headers on the published app; the app is not published and the current preview response lacks CSP.

## Public website credibility
- [ ] Update the Home tab greeting and preserve all 13 supported languages.
- [ ] Replace the landing page with the supplied V6 Clean Gold experience and multilingual copy.
- [ ] Add public policy pages from the approved legal drafts; keep clearly marked placeholders where drafts or verified details are unavailable.
- [ ] Add consent preferences without enabling unapproved analytics or marketing trackers.
- [ ] Capture authentic, privacy-safe screenshots of the existing dashboard, assessment, results, insights, and recommendations.
- [ ] Add the product showcase and working footer links; do not create dead links or fictional product screens.
- [ ] Build the contact/complaints page only around a verified, monitored submission channel.
- [ ] Add the supplied privacy draft verbatim with visible placeholders; obtain the remaining legal drafts before final publication.
- [ ] Verify responsive rendering, accessibility, routes, media, consent behavior, and existing assessment/dashboard flows.
