# Graph Report - Personal Portfolio  (2026-09-29)

## Corpus Check
- 204 files · ~327,648 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 42 file(s) not represented in the graph (top: .mdc 32, (none) 4, .ttf 2)

## Summary
- 1337 nodes · 2995 edges · 105 communities (80 shown, 25 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 174 edges (avg confidence: 0.95)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4569b000`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- technologies.ts
- AdminCaseStudiesPage.tsx
- Theme Toggle + Production Optimization Plan
- AdminContentPages.tsx
- portfolio-admin.ts
- cn
- types/portfolio.ts
- CaseStudyPage.tsx
- terminal.ts
- Phased Full CMS + Platform Projects
- button.tsx
- Navbar.tsx
- Supabase Backend for Portfolio Monorepo
- react
- compilerOptions
- components.json
- package.json
- seed-portfolio.ts
- philosophy.ts
- main.tsx
- Overlay Card System Redesign
- Portfolio UX Polish: Images, Typography, Terminal, Mobile
- dependencies
- PreviewWorkbench.tsx
- HomePage.tsx
- AdminSitePages.tsx
- V3 implementation plan
- scripts
- compilerOptions
- Rushak Pachpande Portfolio
- devDependencies
- main
- publicPages.tsx
- asset-loader.mjs
- supabase.ts
- AdminDashboardPage.tsx
- ContactPanel.tsx
- ExperienceTimeline
- AppShell.tsx
- Rushak Pachpande Portfolio
- Reveal.tsx
- ThemeToggle.tsx
- PairListField.tsx
- Portfolio V2 - Engineering Case Study Updates
- utils.ts
- Repo dead-code cleanup
- Automation Content Update
- CaseStudyCard.tsx
- 20260827194842_portfolio_schema.sql
- Cut-corner overlay cards
- Multi-Resume via Supabase Storage
- Performance and public-site motion
- Viewport visual pass
- strip-domain-and-agent-trace_f6c94bac.plan.md
- Vite to Next.js (static export, exact clone)
- Infrastructure & Operations Content Update
- OverlayCard
- StudioPreview.tsx
- vite.config.ts
- Swap theme switch to the new reference
- Fixed Cards, Logo Dedupe, Motion
- Which font?
- Studio Preview workbench
- github-pages-deploy-cleanup_35327ced.plan.md
- mergePortfolioDraft.ts
- usePortfolio
- ScrollToTopButton.tsx
- dedupe-portfolio-media.ts
- Fix Case Study Card Logos
- GitHub Profile README Revamp
- Sync GitHub Profile README to Portfolio Content
- Smooth circle + knob slide (revised)
- Strip em and en dashes
- Sun-moon theme switch
- .oxlintrc.json
- Featured card layout
- tsconfig.json
- AspectRatio
- Theme change blur-circle animation
- Chronological experience timeline
- vite-env.d.ts
- 20260828200004_resume_files.sql
- ref_node_module
- public.case_studies
- public.site_settings
- src_assets_tech_github
- src_components_layout_navitems_navgroupitem
- src_components_layout_navitems_navlinkitem
- src_features_admin_fields_index_adminsection
- src_features_admin_fields_index_field
- src_features_admin_fields_index_imagefield
- src_features_admin_fields_index_moveitem
- src_features_admin_fields_index_pageheader
- src_features_admin_fields_index_pairlistfield
- src_features_admin_fields_index_savebar
- src_features_admin_fields_index_selectfield
- src_features_admin_fields_index_stringlistfield
- src_features_admin_fields_index_switchfield

## God Nodes (most connected - your core abstractions)
1. `cn()` - 106 edges
2. `react` - 66 edges
3. `usePortfolio()` - 60 edges
4. `react-router-dom` - 32 edges
5. `Button()` - 32 edges
6. `throwIfError()` - 28 edges
7. `lucide-react` - 23 edges
8. `OverlayCard()` - 23 edges
9. `Reveal()` - 22 edges
10. `publicMediaUrl()` - 21 edges

## Surprising Connections (you probably didn't know these)
- `Call-site mapping (same files, small prop adds)` --references--> `OverlayCard()`  [INFERRED]
  .cursor/plans/cut-corner_overlay_cards_b1e61c53.plan.md → src/components/cards/OverlayCard.tsx
- `1. `OverlayCard` (new)` --references--> `OverlayCard()`  [INFERRED]
  .cursor/plans/overlay_card_redesign_11d10c87.plan.md → src/components/cards/OverlayCard.tsx
- `2. `SurfaceCard` (new)` --references--> `SurfaceCard()`  [INFERRED]
  .cursor/plans/overlay_card_redesign_11d10c87.plan.md → src/components/cards/SurfaceCard.tsx
- `Phase 3 - Brand & SEO CMS` --references--> `Seo()`  [INFERRED]
  .cursor/plans/phased_full_cms_1f848a8e.plan.md → src/components/layout/Seo.tsx
- `Modals / overlays` --references--> `LogoFrame()`  [INFERRED]
  .cursor/plans/portfolio_ux_polish_83636f45.plan.md → src/components/media/LogoFrame.tsx

## Import Cycles
- None detected.

## Communities (105 total, 25 thin omitted)

### Community 0 - "technologies.ts"
Cohesion: 0.05
Nodes (55): src_assets_logos_brainpulses, src_assets_logos_disha, src_assets_logos_levelup, src_assets_logos_navdrishti, src_assets_logos_ngi_logo, src_assets_logos_personal_portfolio, src_assets_tech_azure, src_assets_tech_docker (+47 more)

### Community 1 - "AdminCaseStudiesPage.tsx"
Cohesion: 0.15
Nodes (22): Reusable field kit, 2. In-place control guidance, Admin, AdminCaseStudiesPage, AdminCaseStudyEditPage, AdminSection(), AdminSectionProps, PageHeader() (+14 more)

### Community 2 - "Theme Toggle + Production Optimization Plan"
Cohesion: 0.11
Nodes (17): 5a. Vite build splitting - [`vite.config.ts`](vite.config.ts), 5b. Split portfolio service, 5c. Lazy-load non-critical AppShell weight - [`src/app/AppShell.tsx`](src/app/AppShell.tsx), 5d. Font optimization - [`src/index.css`](src/index.css), 5e. Admin page modularity (lower priority, same PR if time permits), 5f. Fix ESM postbuild - [`package.json`](package.json), Current State, Implementation Order (+9 more)

### Community 3 - "AdminContentPages.tsx"
Cohesion: 0.20
Nodes (17): AdminCaseStudyRoute(), AdminMediaPage, AdminPhilosophyPage, AdminResumePage, AdminSiteBrandPage, AdminSiteCategoriesPage, AdminSiteContentPage, AdminSiteFlagsPage (+9 more)

### Community 4 - "portfolio-admin.ts"
Cohesion: 0.05
Nodes (82): Beautiful form-based Studio admin, Design direction, Out of scope, Page-by-page forms, 1. Reusable media picker, Card copy, zod, mergeSiteConfig() (+74 more)

### Community 5 - "cn"
Cohesion: 0.15
Nodes (23): Reusable module, OverlayCardShell(), Select(), SelectContent(), SelectGroup(), SelectItem(), SelectLabel(), SelectScrollDownButton() (+15 more)

### Community 6 - "types/portfolio.ts"
Cohesion: 0.14
Nodes (13): ArchitectureFlowProps, ArchitectureNode, CaseStudyChallenge, CaseStudyDecision, CaseStudyStackGroup, ContactSubmission, EngineeringStat, ResumeCertificationGroup (+5 more)

### Community 7 - "CaseStudyPage.tsx"
Cohesion: 0.13
Nodes (20): Priority 2 - Home & category navigation cards, Component-specific checks, Minimum readable size pass, Implementation order, Shared UI, MediaCarousel(), TechBadge(), TechBanner() (+12 more)

### Community 8 - "terminal.ts"
Cohesion: 0.07
Nodes (41): CommandTerminal, src_assets_fonts_jetbrains_mono_nerd_jetbrainsmononerdfont_medium, src_assets_fonts_jetbrains_mono_nerd_jetbrainsmononerdfont_regular, defaultNavStructure, navStructure, CommandTerminal(), CommandTerminalProps, lineStyles (+33 more)

### Community 9 - "Phased Full CMS + Platform Projects"
Cohesion: 0.17
Nodes (11): Architecture decision (all phases), Current baseline, Phase 0 - Platform projects in DB (ship first, independent), Phase 1 - Site Content CMS (chrome without structural change), Phase 2 - Structure CMS (nav + categories + areas CRUD), Phase 3 - Brand & SEO CMS, Phase 4 - Terminal & polish (optional depth), Phased Full CMS + Platform Projects (+3 more)

### Community 10 - "button.tsx"
Cohesion: 0.17
Nodes (12): LightboxModal(), LightboxModalProps, LogoFrame(), LogoFrameProps, LogoFrameVariant, variantStyles, MediaCarouselProps, Button() (+4 more)

### Community 11 - "Navbar.tsx"
Cohesion: 0.18
Nodes (18): lucide-react, caseStudyLoader(), prefetchPublicRoute(), DesktopNavDropdown(), DesktopNavLink(), MobileNavContent(), isNavGroupActive(), isNavLinkActive() (+10 more)

### Community 12 - "Supabase Backend for Portfolio Monorepo"
Cohesion: 0.09
Nodes (22): 10. Risks and mitigations, 1. Supabase project scaffolding, 2. Database schema (Postgres), 3. Storage buckets, 4. Seed all current static data, 5. Frontend data layer, 6. Admin panel (obscured CMS), 7. Dev workflow (+14 more)

### Community 13 - "react"
Cohesion: 0.23
Nodes (10): class-variance-authority, radix-ui, react, Label(), Switch(), ToggleGroupContext, ToggleGroupItem(), Toggle() (+2 more)

### Community 14 - "compilerOptions"
Cohesion: 0.09
Nodes (22): compilerOptions, allowArbitraryExtensions, allowImportingTsExtensions, baseUrl, erasableSyntaxOnly, ignoreDeprecations, jsx, lib (+14 more)

### Community 15 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 16 - "package.json"
Cohesion: 0.10
Nodes (20): name, private, type, version, autoskills, clsx, @fontsource/jetbrains-mono, @fontsource-variable/inter (+12 more)

### Community 17 - "seed-portfolio.ts"
Cohesion: 0.15
Nodes (17): appEnv, mimeFor(), supabase, uploaded, uploadLocal(), coreCompetencies, keyProjects, professionalExperience (+9 more)

### Community 19 - "main.tsx"
Cohesion: 0.21
Nodes (10): Out of scope, next-themes, react-dom, react-helmet-async, router, ThemeColorMeta(), ThemeProvider(), PreviewRootProps (+2 more)

### Community 20 - "Overlay Card System Redesign"
Cohesion: 0.22
Nodes (8): 1. `OverlayCard` (new), 2. `SurfaceCard` (new), Design system: two card primitives, Files to create / change, Overlay Card System Redesign, Responsive behavior, Verification, Why the current design feels off

### Community 21 - "Portfolio UX Polish: Images, Typography, Terminal, Mobile"
Cohesion: 0.13
Nodes (14): 2. Typography: Nerd Font + Readable Sizes, 3. Command Terminal Banner Fix, 4. Mobile Responsiveness Audit, Add JetBrains Mono Nerd Font, Files Changed (expected), Fixes, Modals / overlays, Out of Scope (noted for future) (+6 more)

### Community 22 - "dependencies"
Cohesion: 0.11
Nodes (19): dependencies, class-variance-authority, clsx, @fontsource/jetbrains-mono, @fontsource-variable/inter, @fontsource-variable/space-grotesk, framer-motion, lucide-react (+11 more)

### Community 23 - "PreviewWorkbench.tsx"
Cohesion: 0.22
Nodes (9): PreviewRoutes(), DeviceChrome(), PreviewViewport(), PreviewViewportProps, PreviewWorkbenchProps, PREVIEW_DEVICES, PreviewDeviceId, PreviewPathOption (+1 more)

### Community 24 - "HomePage.tsx"
Cohesion: 0.24
Nodes (10): 3. Make route changes overlap, not wait, MagneticButton(), MagneticButtonProps, variantHoverClasses, ExperienceSnapshot(), HomeAbout(), getFeaturedCaseStudies(), getHomeExperienceSnapshot() (+2 more)

### Community 25 - "AdminSitePages.tsx"
Cohesion: 0.28
Nodes (10): AdminSiteBrandPage(), AdminSiteCategoriesPage(), AdminSiteContentPage(), AdminSiteFlagsPage(), AdminSiteNavigationPage(), AdminSiteSeoPage(), uploadBrandFile(), useSiteConfigEditor() (+2 more)

### Community 26 - "V3 implementation plan"
Cohesion: 0.12
Nodes (16): 1) Technology branding system, 2) Premium tech badges + technology banner, 3) Interactive architecture visuals, 4) Rich statistics + timeline polish, 5) Rich cards and visual hierarchy upgrades, 6) Gallery + lightbox infrastructure, 7) Cross references + technology library page, 8) Footer upgrade (+8 more)

### Community 27 - "scripts"
Cohesion: 0.12
Nodes (17): scripts, build, build:analyze, db:dedupe-media, db:dedupe-media:prod, db:push, db:reset, db:seed (+9 more)

### Community 28 - "compilerOptions"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, noEmit, noFallthroughCasesInSwitch (+8 more)

### Community 29 - "Rushak Pachpande Portfolio"
Cohesion: 0.12
Nodes (15): Folder structure, Implementation phases, Information architecture, Key UX features, Out of scope for v1 (architecture only), Phase 1 - Foundation, Phase 2 - Content + core pages, Phase 3 - Motion + terminal + eggs (+7 more)

### Community 30 - "devDependencies"
Cohesion: 0.12
Nodes (16): devDependencies, autoskills, dotenv, oxlint, prettier, rollup-plugin-visualizer, tailwindcss, @tailwindcss/vite (+8 more)

### Community 31 - "main"
Cohesion: 0.28
Nodes (9): isLocalAsset(), main(), maybeCreateAdmin(), resolveMedia(), seedCaseStudies(), seedResume(), seedTechnologies(), mapTechnologyNameToId() (+1 more)

### Community 32 - "publicPages.tsx"
Cohesion: 0.05
Nodes (48): High - navigation waits instead of overlapping, Content model rewrite, Hardening, Information architecture, Out of scope, Phase 1 Portfolio Updates, Scope of change, Truthfulness rules (enforced in content) (+40 more)

### Community 33 - "asset-loader.mjs"
Cohesion: 0.29
Nodes (4): ref_node_fs, ref_node_path, ref_node_url, resolve()

### Community 34 - "supabase.ts"
Cohesion: 0.20
Nodes (16): @supabase/supabase-js, AdminLoginPage, AdminGuard(), AdminLayout(), signOut(), isAdminSession(), getAdminBasePath(), getSupabaseAnonKey() (+8 more)

### Community 35 - "AdminDashboardPage.tsx"
Cohesion: 0.24
Nodes (7): @tanstack/react-query, AdminDashboardPage, AdminProfilePage, Input(), src_features_admin_adminpreviewoverlay_adminpreviewoverlay, ImageFieldProps, portfolioQueryKey

### Community 36 - "ContactPanel.tsx"
Cohesion: 0.14
Nodes (15): Card polish and empty stats, Check, Empty stats band, Listing card polish, OverlayCardBanner(), OverlayCardProps, OverlayCardSize, OverlayCardStat (+7 more)

### Community 37 - "ExperienceTimeline"
Cohesion: 0.33
Nodes (5): Database, Display, New cards, Newest-first timeline plus LevelUP and DISHA, ExperienceTimeline()

### Community 38 - "AppShell.tsx"
Cohesion: 0.05
Nodes (50): 3. Draft public preview (exact look, isolated router), 4. Theme dropdown + CSS-first micro-motion, Admin media, guidance, preview, and motion, Verification, Pace (~2 seconds), Readable boot pace and skip, Skip, Boot on hard refresh or after 30 minutes (+42 more)

### Community 39 - "Rushak Pachpande Portfolio"
Cohesion: 0.15
Nodes (12): Content, Deployment (GitHub Pages), Local development, One-time setup, Routes, Running a deploy, Rushak Pachpande Portfolio, Scripts (+4 more)

### Community 40 - "Reveal.tsx"
Cohesion: 0.18
Nodes (12): framer-motion, AnimatedGrid(), GradientBlobs(), ScrollFadeProps, RevealProps, SectionHeaderProps, easeOut, fadeIn (+4 more)

### Community 41 - "ThemeToggle.tsx"
Cohesion: 0.33
Nodes (7): ThemeToggle(), animateThemeTransition(), applyHtmlClass(), canAnimate(), injectBaseStyles(), removeAnimStyle(), ViewTransition

### Community 42 - "PairListField.tsx"
Cohesion: 0.27
Nodes (6): Textarea(), PairFieldConfig, PairListField(), PairListFieldProps, moveItem(), ReorderButtons()

### Community 43 - "Portfolio V2 - Engineering Case Study Updates"
Cohesion: 0.25
Nodes (7): Homepage ([HomePage.tsx](src/pages/HomePage.tsx)), Information architecture, Out of scope (this V2 pass), Philosophy & Resume, Portfolio V2 - Engineering Case Study Updates, Terminal / SEO, Unified content model

### Community 44 - "utils.ts"
Cohesion: 0.15
Nodes (16): Implementation, AnimatedCounter(), AnimatedCounterProps, Reveal(), SectionHeader(), Badge(), badgeVariants, Separator() (+8 more)

### Community 45 - "Repo dead-code cleanup"
Cohesion: 0.25
Nodes (6): Check after edits, Delete (no importers), Leave in place, Repo dead-code cleanup, Profile, SITE_VERSION

### Community 46 - "Automation Content Update"
Cohesion: 0.18
Nodes (10): 1. Replace `sharepoint-automations`, 2. Add IT Support Ticket Automation, 3. Remove `future-workflow-platform`, Automation Content Update, Concrete content draft, Current state → target, Explicit non-goals, Field mapping (prompt → `AutomationItem`) (+2 more)

### Community 47 - "CaseStudyCard.tsx"
Cohesion: 0.13
Nodes (16): src_assets_tech_github_dark, src_assets_tech_github_light, TechBadgeProps, LOCAL_THEME_LOGOS, resolveThemedLogoSrc(), TechLogo(), TechLogoProps, cardActionLinks() (+8 more)

### Community 48 - "20260827194842_portfolio_schema.sql"
Cohesion: 0.18
Nodes (9): public.case_studies, public.contact_submissions, public.philosophy_pillars, public.resume_sections, public.site_profile, public.site_settings, public.technologies, public.terminal_commands (+1 more)

### Community 49 - "Cut-corner overlay cards"
Cohesion: 0.22
Nodes (8): Call-site mapping (same files, small prop adds), CSS placement, Cut-corner overlay cards, Out of scope, OverlayCard layout, SurfaceCard (chrome only), Verification (this is how the toggle slipped), What we are borrowing

### Community 50 - "Multi-Resume via Supabase Storage"
Cohesion: 0.17
Nodes (11): 1. New migration, 2. Public fetch, 3. Empty-state handling, 4. Admin service functions, 5. Admin UI, Current state, Data flow after the change, Multi-Resume via Supabase Storage (+3 more)

### Community 51 - "Performance and public-site motion"
Cohesion: 0.18
Nodes (10): 1. Stop blocking the public shell on the full dataset, 2. Shorten boot so it cannot sit in front of content, 4. Cheap GPU / input wins, Entry and scroll, Files (primary), Part 1 - Make it feel fast, Part 2 - Public motion that you can feel, Performance and public-site motion (+2 more)

### Community 52 - "Viewport visual pass"
Cohesion: 0.40
Nodes (4): After fixes, Likely fixes (apply only if the screenshot shows the bug), Test matrix, Viewport visual pass

### Community 53 - "strip-domain-and-agent-trace_f6c94bac.plan.md"
Cohesion: 0.20
Nodes (9): Context, [.github/workflows/deploy.yml](.github/workflows/deploy.yml), Order of operations, Phase 1 - Rewrite the four commit messages, Phase 2 - Remove the domain and CNAME machinery, Phase 3 - Documentation, Phase 4 - Verify, then hand off, Postbuild script (+1 more)

### Community 54 - "Vite to Next.js (static export, exact clone)"
Cohesion: 0.25
Nodes (7): Constraints driving the design, Env, base path, SEO, Removing react-router without touching component internals, Routing map (file-based, 1:1 with today), Tooling, Verification before swap, Vite to Next.js (static export, exact clone)

### Community 55 - "Infrastructure & Operations Content Update"
Cohesion: 0.22
Nodes (8): 1. TrueNAS (`truenas-migration`), 2. Sophos VPN (`sophos-vpn`), Concrete content draft, Explicit non-goals, Field mapping (prompt → schema), Infrastructure & Operations Content Update, Scope, Verification

### Community 56 - "OverlayCard"
Cohesion: 0.11
Nodes (19): Locked decisions, Lessons from the theme switch (apply here), Component migrations, Priority 1 - Case study cards (biggest visual win), Priority 3 - SurfaceCard for content-heavy panels, Interaction (CSS, existing Tailwind / tw-animate), Medium - continuous work on the main thread, What is actually happening (+11 more)

### Community 57 - "StudioPreview.tsx"
Cohesion: 0.36
Nodes (5): PreviewRoot(), PreviewWorkbench(), StudioPreview(), StudioPreviewProps, mergePortfolioDraft()

### Community 58 - "vite.config.ts"
Cohesion: 0.22
Nodes (6): [vite.config.ts](vite.config.ts), rollup-plugin-visualizer, @tailwindcss/vite, vite, @vitejs/plugin-react, resolveBasePath()

### Community 59 - "Swap theme switch to the new reference"
Cohesion: 0.22
Nodes (8): Animations and cost, CSS, Focus ring, Markup rewrite, Reduced motion, Sizing decision, Swap theme switch to the new reference, Verification

### Community 60 - "Fixed Cards, Logo Dedupe, Motion"
Cohesion: 0.29
Nodes (6): 1. OverlayCard redesign (fixed size, no blank-gap feel), 2. Supabase storage dedupe (new migration only), 3. Brand SVGs from svglogos.dev, 4. Animations + parallax, 5. Verification, Fixed Cards, Logo Dedupe, Motion

### Community 61 - "Which font?"
Cohesion: 0.22
Nodes (8): Explanation, JetBrains Mono, Ligatures, Nerd Fonts, `Option 1: Download already patched font`, `Option 2: Patch your own font`, TL;DR, Which font?

### Community 62 - "Studio Preview workbench"
Cohesion: 0.29
Nodes (6): Behavior to keep, Design direction, Out of scope (on purpose), Studio Preview workbench, Verification, What feels unstructured today

### Community 63 - "github-pages-deploy-cleanup_35327ced.plan.md"
Cohesion: 0.25
Nodes (7): 1. `.gitignore` hardening, 2. Deployment workflow polish, 3. Supabase cloud flexibility, 4. History scrubbing (cautious, topology-preserving), 5. Remote setup (last step, only after you confirm verification), Current state (verified), Risks

### Community 64 - "mergePortfolioDraft.ts"
Cohesion: 0.33
Nodes (5): 6. Remove the local copy, PortfolioDraft, PhilosophyPillar, Profile, TerminalCommand

### Community 65 - "usePortfolio"
Cohesion: 0.16
Nodes (22): Trim dead code inside live files, react-router-dom, ScrollFadeIn(), PhilosophyGrid(), CaseStudyLink(), categoryOrder, TechnologyLibraryGrid(), usePortfolio() (+14 more)

### Community 66 - "ScrollToTopButton.tsx"
Cohesion: 0.53
Nodes (4): New files, ScrollToTopButton(), usePrefersReducedMotion(), rememberScrollPosition()

### Community 67 - "dedupe-portfolio-media.ts"
Cohesion: 0.33
Nodes (7): dotenv, basename(), listAll(), main(), supabase, loadAppEnv(), requestedEnv()

### Community 68 - "Fix Case Study Card Logos"
Cohesion: 0.33
Nodes (5): Fix Case Study Card Logos, Implementation, Per-slug logo map, Problem, Rule (locked)

### Community 69 - "GitHub Profile README Revamp"
Cohesion: 0.33
Nodes (5): Design language pulled from the portfolio, External services used, GitHub Profile README Revamp, Notes, Structure

### Community 70 - "Sync GitHub Profile README to Portfolio Content"
Cohesion: 0.33
Nodes (5): Content decisions (locked), Out of scope, Section-by-section changes, Source of truth, Sync GitHub Profile README to Portfolio Content

### Community 71 - "Smooth circle + knob slide (revised)"
Cohesion: 0.33
Nodes (5): Files, Knob drift (left ↔ right), Page reveal, Smooth circle + knob slide (revised), Verify

### Community 72 - "Strip em and en dashes"
Cohesion: 0.33
Nodes (5): Check, File pass, New migration, Strip em and en dashes, Where the dashes actually are

### Community 73 - "Sun-moon theme switch"
Cohesion: 0.33
Nodes (5): Behavior, Implementation (no styled-components), Sun-moon theme switch, Verify, Why mobile cannot toggle today

### Community 74 - ".oxlintrc.json"
Cohesion: 0.33
Nodes (5): plugins, rules, react/only-export-components, react/rules-of-hooks, $schema

### Community 75 - "Featured card layout"
Cohesion: 0.33
Nodes (5): Check, DISHA in the wide slot, Featured card layout, Highlight content, Layout

### Community 76 - "tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, baseUrl, paths, files, references

### Community 77 - "AspectRatio"
Cohesion: 0.50
Nodes (4): 1. Unified Image / Logo Display, Create shared component, Wire up consumers, AspectRatio()

### Community 78 - "Theme change blur-circle animation"
Cohesion: 0.40
Nodes (4): Behavior, Files, Theme change blur-circle animation, Verify

### Community 79 - "Chronological experience timeline"
Cohesion: 0.50
Nodes (3): Changes, Chronological experience timeline, New order (oldest at top)

### Community 80 - "vite-env.d.ts"
Cohesion: 0.50
Nodes (3): ImportMeta, ImportMetaEnv, *.ttf

## Knowledge Gaps
- **478 isolated node(s):** `$schema`, `plugins`, `react/rules-of-hooks`, `react/only-export-components`, `$schema` (+473 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 591 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **25 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `AdminCaseStudiesPage.tsx`, `AdminContentPages.tsx`, `portfolio-admin.ts`, `cn`, `types/portfolio.ts`, `CaseStudyPage.tsx`, `terminal.ts`, `button.tsx`, `Navbar.tsx`, `package.json`, `main.tsx`, `PreviewWorkbench.tsx`, `HomePage.tsx`, `AdminSitePages.tsx`, `publicPages.tsx`, `supabase.ts`, `AdminDashboardPage.tsx`, `ContactPanel.tsx`, `AppShell.tsx`, `Reveal.tsx`, `ThemeToggle.tsx`, `PairListField.tsx`, `utils.ts`, `CaseStudyCard.tsx`, `StudioPreview.tsx`, `usePortfolio`, `ScrollToTopButton.tsx`?**
  _High betweenness centrality (0.098) - this node is a cross-community bridge._
- **Why does `cn()` connect `cn` to `AdminCaseStudiesPage.tsx`, `portfolio-admin.ts`, `types/portfolio.ts`, `CaseStudyPage.tsx`, `terminal.ts`, `button.tsx`, `Navbar.tsx`, `react`, `PreviewWorkbench.tsx`, `HomePage.tsx`, `publicPages.tsx`, `AdminDashboardPage.tsx`, `ContactPanel.tsx`, `ExperienceTimeline`, `AppShell.tsx`, `Reveal.tsx`, `ThemeToggle.tsx`, `PairListField.tsx`, `utils.ts`, `CaseStudyCard.tsx`, `OverlayCard`, `usePortfolio`, `ScrollToTopButton.tsx`?**
  _High betweenness centrality (0.096) - this node is a cross-community bridge._
- **Why does `usePortfolio()` connect `usePortfolio` to `publicPages.tsx`, `AdminCaseStudiesPage.tsx`, `supabase.ts`, `AdminContentPages.tsx`, `ContactPanel.tsx`, `ExperienceTimeline`, `AppShell.tsx`, `CaseStudyPage.tsx`, `terminal.ts`, `Reveal.tsx`, `portfolio-admin.ts`, `AdminDashboardPage.tsx`, `utils.ts`, `CaseStudyCard.tsx`, `AdminSitePages.tsx`, `OverlayCard`, `StudioPreview.tsx`, `HomePage.tsx`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `usePortfolio()` (e.g. with `3. Draft public preview (exact look, isolated router)` and `What is wrong`) actually correct?**
  _`usePortfolio()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Are the 4 inferred relationships involving `Button()` (e.g. with `Skip` and `Priority 1 - Case study cards (biggest visual win)`) actually correct?**
  _`Button()` has 4 INFERRED edges - model-reasoned connections that need verification._
- **What connects `$schema`, `plugins`, `react/rules-of-hooks` to the rest of the system?**
  _478 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `technologies.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.052917232021709636 - nodes in this community are weakly interconnected._