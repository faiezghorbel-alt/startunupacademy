# Project implementation rules

- Apply Cloud schema and policy changes through the migration tool; keep its generated migration journal unchanged.
- Keep live Cloud access tests under tests/security with the Node-only vitest.security.config.ts; src/test stays isolated from live services.
- Preserve shared-feature visibility unless the owner approves a restrictive security change; address only findings selected for the request.