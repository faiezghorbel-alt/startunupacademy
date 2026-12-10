# Project implementation rules

- Never delete or alter existing Cloud tables, Drizzle migrations, Edge Functions, or RLS policies; preserve the backend and its migration history.
- Keep live Cloud access tests under tests/security with the Node-only vitest.security.config.ts; src/test stays isolated from live services.
- Preserve shared-feature visibility unless the owner approves a restrictive security change; address only findings selected for the request.
- Keep a <Navigate /> redirect for every legacy route that is redesigned, so existing links remain usable.
- Connect operational tools to the active project through useProjectContext and display <ProjectContextBadge />, so actions retain their project context.
- Follow the 60/30/10 design balance: neutral surfaces (light #F8FAFC, dark #0B1120; cards #FFFFFF/#111827 with subtle 1px borders), institutional midnight blue/deep indigo structure, and coral/Tunisian terracotta exclusively for primary CTAs and active states; implement colors with semantic tokens.
- Use pole colors only for badges and accent lines: indigo for Academy, emerald for Green Business and validated states, amber/gold for Startup Act and legal, cyan/violet for AI and Market Intelligence; keep the main visual hierarchy consistent.
- Use logical Tailwind direction utilities (ms/me/ps/pe/start/end), never ml/mr/left/right, and verify Arabic dir="rtl" through LanguageSync.tsx, so layouts support RTL.
- Use only src/assets/logo_startunup_new.png for the logo; never import logo_startunup.png, so branding remains consistent.
- Style primary CTAs and active progress with the `cta` token (Button `variant="default"`, Progress); keep shadcn `accent` as the neutral hover/focus surface and use `gold` for decorative highlights, so coral stays within the 10% action budget.
- Style pole badges and side lines with the `pole-*` tokens (Badge variants `academy`/`green`/`legal`/`ai`, `.pole-line-*`) and chart/gauge states with `status-*` tokens, so they stay AA-contrast in both themes.
- Declare every main-navigation link in src/components/navigation/navConfig.ts (Header and mobile menu render from it; src/test/navConfig.test.ts fails when a static route is left unreachable), so new pages never become orphaned.
- Build founder-cockpit screens (src/pages/FounderWorkspace.tsx, src/components/founder-workspace) on useFounderWorkspace, whose TanStack Query keys carry the active project id; keep indicator and next-action rules as pure functions in src/lib/founderWorkspace.ts with tests in src/test, so a project switch refreshes every level and the rules stay testable.
- Keep the active project id in the shared store inside useProjectContext (never in per-component state), so every consumer follows a project switch at once.
- Embed MVP Validator tools only with the id of an existing mvp_validator_projects row (the active project, or the one with the same name); creating that space stays on the gated /pole-strategique pages, so StrategicAccessGate keeps controlling access.
- Build the support cockpit (src/pages/MissionControl.tsx, src/components/mission-control) on useAccompanistCockpit with role, tab and cohort filter in the URL (?role, ?tab, ?program); keep its indicator rules in src/lib/accompanistCockpit.ts and regional rules in src/lib/regionalEquity.ts, tested in src/test, so links can pre-select a role and the rules stay testable.
- Compute cockpit indicators only from what the signed-in user's own access returns (admin: whole platform; others: own or public records); never widen RLS to fill a cockpit.
- Add every admin screen as an item of ADMIN_NAV in src/pages/AdminDashboard.tsx (section in ?section), so no admin tool is left without an entry.
