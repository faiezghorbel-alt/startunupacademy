# Roadmap

## Security (selected findings)
- Completed: both batches of selected fixes; signed-in cross-user checks await test accounts and representative records.
- Selected shared-content rules: forum replies and community comments require a readable parent (confirmed by re-scan); marketplace forum requires sign-in. Anonymous tests pass; signed-in reads pass on empty tables.
- Await owner's choice for four remaining shared-content alerts (marketplace forum posts/replies, community posts, forum chat): keep sharing among all members, or restrict to defined groups. Re-scan still flags member-wide reading; no findings ignored.
- Leave every unselected finding unchanged.

## Design system refactor (60/30/10)
- Completed: tokens, CTA/pole/status tokens, logo cleanup, RTL in scoped files, chart and slide contrast.
- Not done: physical spacing classes (ml/mr/pl/pr/left/right) remain in about 140 other files outside the requested scope.

## Navigation redesign
- Completed: 5-entry header, stage mega-menu, stage bar with recommended tools, search trigger, 4-action mobile bar.
- Completed: signed-in header checked at 1280 px (account menu reachable; 2FA button is icon-only below 1536 px).

## Founder cockpit (FounderWorkspace)
- Completed: /dashboard and /incubation-dashboard, redirects from /mvp-validator, /project-context-hub and /contexte-projet, 3 levels, shared active project.
- Not done: cockpit texts are French only (no en/ar translations yet).
- Not checked: tools with real saved project data (owner account has no project yet); checked with sample projects.

## Support cockpit (Mission Control) and admin cockpit (Ecosystem & Governance BI)
- Completed: unified Mission Control (3 roles, cohort filter, 4 indicators, 3 tabs), redirects from /coach-dashboard and /mentor-dashboard, admin lateral navigation with 16 sections, regional map crossing projects and labelling rate.
- Not done: no cohort-membership data exists; the cohort filter uses funding-program applications, and non-admin incubators or investors only see their own or public records.
- Not checked: with real saved data (database is empty); checked signed in with sample data, no write performed.
- Not done: cockpit texts are French only.

## Founder view of Mission Control (reorganised)
- Completed: banner with single next step, 3 indicators, weekly actions (max 3, gated by access), projects with block reason, agenda, quick-access row, collapsible weighted health score, 7-entry menu (desktop only), fr/ar/en; checked signed in with sample data at 1440 and 390 px in the three languages.
- Not done: the language switcher only offers French and Arabic, so English shows only when the browser or saved preference is English.

## Role views of Mission Control (mentor, investor, incubator)
- Completed: three views (4 indicators, "À traiter", shortcuts, fr/ar/en); mentor accept/refuse; investor deadlines, NDAs and 5 latest public deals; incubator on owned programs (admin: all programs); program owner chosen by the admin in the programs manager.
- Not checked: with real saved records (database is empty) — checked signed in with sample data and no write; the owner picker opens in the admin programs manager but no owner was saved.
- Completed: program owners see the founder's and startup's name and move applications to interview, accepted or rejected (confirmation before a decision); checked signed in with sample data.
- Not checked: a real decision saved in the database (no application exists yet); anonymous calls are refused.
- Not done: incubators cannot create programs themselves.

## Display fixes, AI security and access rule (owner validated)
- Completed: 8 display fixes (touch targets, onboarding contrast, manifest shortcut, /a-propos, duplicate card, footer, single name, compact cookie banner), checked at 390 px in French and Arabic.
- Completed: 15 AI functions refuse anonymous calls (401) and enforce 30 requests per user per day (429, French message); app sends the session token; signed-out copilot shows the sign-in message; checked with a real call and a real refusal.
- Completed: jspdf, dompurify, react-router-dom updated; two PDF exports checked in the browser.
- Completed: single Strategic Pole access rule (server function + creation refused without access), texts harmonised, course cards without padlock, Startup Act figure replaced.
- Not done (owner did not ask): a user can still declare a course as completed themselves, which opens the Strategic Pole; zod, i18next, lodash (recharts) and ws (backend client) advisories remain; the remaining react-router advisories are only fixed in version 7.
- Not checked: the access gate for an account without access (the owner account is admin); the rule itself is enforced by the database.

## Unified AI copilot, performance and offline
- Completed: global UnifiedAICopilot (8 modes, 4 chosen from the page, 3 quick prompts, per-project history on the device, "Insérer dans mon projet" saved in Lovable Cloud and listed in the cockpit), legacy floating launchers replaced by entries in the copilot.
- Completed: lazy routes and lazy search index (entry script 1.79 MB -> 1.0 MB, the 7 large data files out of it), single TunisiaMap, MvpTestsLibrary -> V2, offline indicator, Lean Canvas Lab drafts kept on the device.
- Not checked: offline caching itself (the service worker only runs on the published site, never in preview); build output inspected only.
- Not done: copilot texts are French only; conversation history is per device, not synced.

## Tunisian ecosystem enrichment (owner said: yes, next turn)
- Not started: weighted 100-point Startup Act label / pre-label simulator with verdict, supporting-documents checklist and PDF export.
- Not started: "Étudiant-Entrepreneur / PFE" onboarding profile, student-startup-lab resource link, tripartite evaluation grid delivering FormationBadge.
- Not started: funding matching by stage with Tunisian mechanisms; SUARL vs SARL vs SA comparator and RNE / TIA-APII checklist in StartupMontagePage.
- Source brief: /mnt/user-uploads/projects/5e63dcca-d19d-44bd-89ba-6c9ac65521cc/Agis_comme_un_Expert_de_l_Écosystème_pasted.md

## Course access codes removed
- Completed: no access-code prompt on course pages (Fondements 2 and its 4 modules, Running/Scaling Lean, C-Chief); admin "Licences" section and its overview card removed; checked signed out in the browser.
- Kept on purpose: the license_keys table and validate_license_key function stay in the backend, unused (table is empty).

## Audit, cleanup and missing pieces (owner confirmed)
- Completed (cleanup): 5 orphan files, 14 unused UI components and 13 unused dependencies removed; three mentor spaces merged into MentorSpace; /incubation-dashboard redirects to /dashboard; empty ProtectedFormation wrapper, page-load seed of the knowledge base and console.log removed.
- Completed (roles): mentor, investor and incubator roles need an administrator's validation (status guarded by the database, admin screen "Rôles à valider", notification); real check: a non-admin account cannot approve itself nor list its mentor entry. Owner account given the admin role at the owner's request.
- Completed (relations): founder agenda reads mentor_sessions with status and dated mentor feedback; session request validated; unknown mentor page; /profil/donnees redirects when signed out.
- Completed (entrepreneurial): no invented report, verdict or score when the AI fails; deliverables (Lean Canvas, Startup Act, Pitch) with real progress, key team roles, team sheet in the cockpit, PDF summary export.
- Not checked: with real saved records (sessions, feedback, team) — checked signed in with sample data; guards and admin screen checked on the real database.
- Not done: /partenaires kept (it opens the directory on its partners filter); schema validation only added to the session request and the team sheet, other forms keep their own checks; Lean Canvas Lab drafts stay on the device; the three Lean Canvas contents were not merged; unsourced figures (FractionalExecutives, EcosystemPreview) left; self-declared course completion still opens the Strategic Pole; mentor_notes remain readable by the founder through the session row; about 600 `any` and 135 files with left/right classes remain.


## Logo and home page (21/12)
- Completed: light and dark logo created by the agent, Logo component in the 9 screens, lighter icons and favicon, index.html and manifest, home page centred on incubation, tests and mentoring (fr/en/ar); checked in light and dark at 1280, 1024 and 375 px in French.
- Not done: no public/sw.js to bump (offline file is generated at each publication); share image left to the automatic preview until the site has a public address.
- Not checked: home page in Arabic and English, badge PDF export, icons on an installed device.

## Accueil épuré et pied de page (29/12)
- Terminé : accueil avec titres courts et 9 cartes d’accès, incubation/tests/accompagnement en premier ; pied de page compact avec espaces, contact et liens légaux ; vérifié fr/ar/en à 375, 833 et 1280 px, clair/sombre, liens Mentors et Académie, 69 tests réussis.

## Academy course format (Effectuation pilot)
- Completed: /formation/effectuation rebuilt from the 2025 book (5 steps: essential, real case, workshop; one 10-decision final challenge, 70 %), workbook saved in Lovable Cloud, PDF workbook and certificate, success opens the Strategic Pole.
- Not done: other courses still use the old slide format; course texts are French only.
- Not done: success is not shown in the founder cockpit; workshop answers are not in the personal-data export (existing function left unchanged).
- Known limits: the score is computed on the learner's device; Arabic typed text does not render in the PDF workbook.


## Lean Canvas / Running Lean et Scaling Lean
- Terminé : deux parcours de cinq étapes à partir des ouvrages fournis, ateliers itératifs et défi final unique de dix décisions chacun, outils existants préservés.
- Vérifié : navigation, carnets distincts sauvegardés/rechargés et versions, PDF carnet/attestation, défis réussis avec enregistrement simulé sans créer de fausse certification ; mobile 375 px, 889 px, ordinateur 1280 px, clair/sombre ; 80 tests passent.
- Limites conservées du modèle Effectuation : français seulement, score calculé sur l’appareil, arabe non pris en charge dans les PDF, carnets non intégrés à l’export des données personnelles et réussites non affichées dans le cockpit.

## Formation Business Model
- Terminé : parcours de sept étapes en 3 temps à partir de six ouvrages, calcul du seuil d’équilibre, défi final unique de quatorze décisions, anciens supports et bibliothèque de modèles conservés.
- Vérifié : 375 et 889 px sans débordement, carnet sauvegardé/rechargé, défi réussi avec enregistrement simulé, carnet PDF téléchargé ; 83 tests passent.
- Limites inchangées : français seulement, score calculé sur l’appareil, arabe non pris en charge dans les PDF.

## Calculateur Scaling Lean par modèle, phase et écosystème
- Terminé : 13 modèles, 9 écosystèmes, 3 phases avec métrique prioritaire, calculateurs dédiés, objectif personnel ; phase et secteur repris du projet actif ; visible aussi dans Croissance.
- Vérifié : tous les modèles et métriques ouverts, 375 et 695 px sans débordement, calculs testés (88 tests).
- Non vérifié : préremplissage avec un projet enregistré réel. Recommandations par écosystème rédigées par l’agent, à valider ; repères chiffrés non sourcés conservés pour les six anciens types.

## Écosystème du calculateur et formation Green Business
- Terminé : calculateur Scaling Lean avec communauté / région / pays (métriques et calculateurs propres), secteur en choix séparé ; formation Green Business (/formation/green-business, 7 étapes, 14 décisions).

## Formation Métriques & Croissance
- Terminé : /formation/metriques-croissance, 7 étapes, formules avec exemple et calculateurs, listes data room et cap table (CSV), défi final de 14 décisions.
- Vérifié : 375 et 695 px sans débordement, carnet et défi avec écritures simulées, PDF, téléchargements ; 97 tests.
- Limites : français seulement ; exemples fictifs ; seuils de praticiens à valider ; Notion via import CSV, pas de connexion directe.

## Académie : économie circulaire, modèle en 3 temps partout, enrichissement (29/12)
- [x] Formation Économie circulaire : /formation/economie-circulaire, 7 étapes, 14 décisions.
- [x] 11 anciennes formations au modèle en 3 temps, supports d'origine conservés (?vue=supports ; le diagnostic reste sur /c-chief).
- [x] Toutes les formations enrichies (méthode pas à pas, exemple travaillé, points à vérifier).
- [x] Diapositives en 3 temps (18 formations) avec téléchargement PDF.
- Vérifié : 12 nouvelles pages et illustrations, diapositives à 695 et 375 px, PDF, supports d'origine, défi avec enregistrement simulé ; 151 tests.
- Limites : français seulement ; diapositives PDF sans images ; contenus et exemples à relire ; « Croissance & métriques » (tableaux de 86 indicateurs) laissée telle quelle.

## Présentations des formations et espace Green / Mapping (29/12)
- [x] 18 présentations indépendantes (620 diapositives), sources sous le titre, PDF, navigation par chapitre.
- [x] Green et Mapping : fiches actualisées avec sources datées, recherche/filtres, pagination, carte partagée des 24 gouvernorats et export de la sélection.
- Vérifié : cartes, filtres combinés, Bako à Ben Arous, ANAVA, rechargement, zoom, PDF, téléphone et RTL ; 157 tests passent.
- Limite : seules les fiches avec sources datées sont actualisées ; les autres restent présentes et signalées « à vérifier ». La carte compte des fiches, pas un recensement exhaustif.

## Codes d'accès aux cours et nouvel accueil (30/12)
- [x] 20 cours protégés, un code par cours (choix confirmé), 3 formes de codes ; rubrique admin « Codes d'accès aux cours ».
- [x] Accueil en parcours à 5 étapes (fr/ar/en) ; vidéo d'intro ouverte à la demande.
- Choix de sécurité : codes visibles par l'administrateur connecté seulement (affichage sans connexion écarté).
- Limite : le verrou ferme l'écran du cours ; les contenus restent dans les fichiers de l'application.
- Vérifié : codes faux, d'un autre cours, révoqués, mémorisés ; liste admin (création et désactivation simulées) ; 390, 695, 1280 px, arabe, sombre.

## Accueil renouvelé — parcours visuel (30/12)
- [x] Cinq étapes illustrées, trajectoire animée, trois actions directes et formation secondaire par étape ; mentorat et espaces transversaux conservés.
- [x] Choix d’étape mémorisé dans le lien ; découverte automatique relançable, pause et réduction des animations.
- Vérifié : cinq étapes et liens, rechargement, 375/695/1280 px, arabe RTL, clair/sombre ; 162 tests réussis.

## Accueil bleu et vidéos par étape (30/12)
- [x] Présentation bleu nuit moderne, surfaces claires et boutons corail, accès existants conservés.
- [x] Cinq scènes réalistes illustrées de 8 s en 720p : Idée, Modèle, Tests, Lancement, Croissance ; coût approuvé (11,13 crédits).
- [x] Vidéos allégées (724 Ko à 1,3 Mo), aperçus, lecture uniquement au clic, sans audio ; changement d’étape retire le lecteur précédent.
- Vérifié : lecture réelle des cinq vidéos à 1280, 375 et 695 px ; sombre, arabe RTL, aucun téléchargement vidéo avant clic ; 163 tests passent.
- Scènes et personnes fictives créées par IA ; publication non effectuée.
