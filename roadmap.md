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
