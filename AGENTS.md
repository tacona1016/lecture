# Engineering Lectures — Repository Instructions

## Mission and scope
- Maintain a **public, static, presentation-first** engineering lecture collection, implemented with **Slidev + Vue 3 + Markdown + GitHub Pages**.
- Audience: senior undergraduate students and early-career digital/semiconductor design engineers. Titles and standard technical terms in English; explanatory text in Korean polite/formal style.
- Use Node.js **22.12+**, npm, and the existing repo conventions. Prefer built-in Slidev features, KaTeX, Mermaid, local SVG, and small Vue components.
- Do **not** introduce Next.js, Nuxt, React, databases, Supabase, Vercel, authentication, server functions, heavyweight UI or state libraries without a new explicit request.
- Treat all GitHub Pages artifacts as **publicly accessible**, irrespective of source repository visibility. Do not include internal schematics, proprietary PDK/process numbers, confidential data, secrets, student information, or unlicensed assets.

## Monorepo Architecture
- One repository hosts multiple independent Slidev lectures under `lectures/<slug>/`. Each course owns its entry, chapters, components, setup, styles, public assets, libraries, scripts and tests.
- Root `/lecture/` is the Engineering Lectures portal; each lecture deploys to `/lecture/<slug>/` (use the resolved repository base for other repositories/user sites).
- Root npm workspaces and one lockfile install all dependencies with one `npm ci`. Each lecture must independently support dev/build/test/content/artifact checks.
- Register every new course in `lectures.json`; root builds the portal and all registered workspaces into ONE `dist/` GitHub Pages artifact. Never deploy a lecture as a competing repository-level artifact.
- Course routes/assets must stay inside their slug. Do not import another lecture's global components/public/styles implicitly. Use hash routing for static deep links; preserve the Logic legacy allowlist without claiming unknown or future-course paths.
- Use the common Warm Technical, Noto Sans KR, presenter-first and technical quality rules below. Logic's canonical curriculum is scoped in `lectures/logic/AGENTS.md`; other curricula need their own approved structure.

## Source-of-truth structure
- `lectures.json`: simple registered-course metadata for portal/build; no placeholder or nonexistent course links.
- `portal/`: lightweight static HTML/CSS/modules for the lecture selector; no new UI framework/backend.
- `lectures/<slug>/package.json`: private workspace with pinned required dependencies. Keep shared licensed font files under root `vendor/` and use the correct relative file dependency.
- `lectures/<slug>/slides.md`: course cover, clickable TOC and ordered chapter imports. Preserve routeAlias identifiers and supported Link navigation.
- `lectures/<slug>/chapters/`, `components/`, `lib/`, `tests/`: course-local teaching material, reusable Vue demos, testable calculations and deterministic tests.
- `lectures/<slug>/styles/` and `setup/`: Warm Technical 980px/16:9 slide typography, local Noto Sans KR, KaTeX/Mermaid; prevent whitespace/overflow and cross-course styles.
- Warm Technical means Warm Ivory (#F7F5EF), Deep Teal (#086F69), Dark Slate text, white panels and Amber active paths. Preserve Noto Sans KR Variable with fallbacks, KaTeX math fonts, readable signal/code monospace and labeled HIGH/LOW/PASS/VIOLATION states for every course.
- `lectures/<slug>/public/`: distributable, base-aware local assets only.
- Root `scripts/`: registry/build/site validation, strict static preview and legacy routing. Root tests cover shared routing/hosting; preserve each lecture's calculation tests.
- `.github/workflows/deploy.yml`: root install/tests/content/build/site check and ONE official Pages artifact from `dist/`. Generated dist/node_modules/output stay ignored.
- `.agents/skills/slidev-seminar/SKILL.md`: root-discoverable multi-lecture authoring/review workflow. Invoke `$slidev-seminar` for teaching slides/equations/diagrams/simulations.

## Presentation Design Reference
- The primary design reference is DeviceBook, https://semi.euiyun.com/device/. Consult `docs/design-reference.md` for the project's durable design rules, verified observations, and QA checklist before creating or revising any slide or teaching component.
- Reference its design language, educational structure, and interactive learning patterns. Independently implement these ideas; do not copy external HTML, CSS, JavaScript, SVG, illustrations, or prose.
- Preserve Slidev's 980px, 16:9 **presenter-first** format, Warm Technical semantic colors, locally bundled Noto Sans KR, and KaTeX math fonts. Do not turn the course into a scrolling textbook.
- Prefer **Concept → Diagram → Equation → Interactive → Design Implication → Quiz** across a chapter. Each slide carries one principal learning message; select Concept, Diagram, Equation, Comparison, Interactive, Predict, Challenge, or Quiz as its primary pattern.
- Prioritize visually accurate circuits, waveforms, equations, labels, units, and stated model assumptions. Show input → visual change → numerical result → causal interpretation. Use Predict to ask before revealing; use Challenge to set a measurable goal using existing labs.
- Reuse each course’s `styles/index.css`, common panels, diagram framing, `LearningPrompt`, and `QuizReveal` for all new chapters and components. Use the spacing/type scales in the guide rather than adding unrelated local styles.
- Actual Playwright presentation QA is required for slide/design changes: Before/After representative screens, all slides and reveal states at 1920×1080, 1366×768, and 1280×720; verify fonts, clipping/overlap, contrast, math/SVG/Mermaid, keyboard/reverse navigation, labs, console/network, and portal/course base paths. If an environment restriction prevents a check, record it explicitly and retain it as incomplete.
- External-site CSS metrics must not be invented. Separate observed public content from locally designed presentation rules. Preserve the guide when the reference site changes; update its design baseline only when the user explicitly requests a design change.

## Lecture-specific curricula
- `lectures/let-me-introduce/` is a nine-scene personal introduction. Follow its local AGENTS.md for cinematic motion, accessibility and data entry. Use only personal material the user supplies for publication. Keep the independent build and shared Pages artifact.
- Logic Design's canonical 12 chapters, stable aliases and all technical checks remain in `lectures/logic/AGENTS.md`. Do not silently change that curriculum during structural work.
- New SRAM/Device/Architecture courses are examples of future work, not authorization to create empty projects or links. Approve their actual curriculum before authoring.

## Teaching and technical accuracy
- One primary learning objective per slide; write concise, teachable explanations rather than walls of text. First release: **6–8 substantive slides per chapter**, including learning goal, conceptual explanation, worked example/diagram, recap or check question. Do not add placeholders or fabricated measurements.
- Equations, truth tables, gate symbols, state diagrams, timing diagrams, numerical examples, and interactive outputs must agree. Clearly specify signal polarity, units, bit width, clock edges, and modeling assumptions.
- Explain signed overflow separately from unsigned carry. State setup/hold clock-skew sign conventions. Do not imply that a two-flop synchronizer makes CDC perfectly safe or synchronizes multi-bit buses automatically. Explain SRAM as a simplified educational model unless supported by validated electrical data.
- For complex/novel factual assertions, prefer trustworthy textbooks or official technical references and include a compact attribution in instructor notes or the Markdown source, not sprawling citations on presentation slides.
- No company-specific PDK/device numbers or false claims of SPICE accuracy.

## Engineering workflow
1. Inspect existing files, Git status, scripts, installed skills, and supported Slidev syntax before editing; preserve user changes.
2. For educational content tasks, load the repository `slidev-seminar` skill; use installed `$playwright` for real browser/layout interaction tests when available.
3. Keep dependencies minimal and lock versions with `package-lock.json`. Prefer Vue 3 Composition API, semantic buttons, accessible labels, and keyboard-compatible controls.
4. Run `npm ci` (if lockfile exists) and `npm run build` after functional edits. Add targeted deterministic tests for Boolean/arithmetic/timing logic. Do not claim tests ran if they did not.
5. Verify Slidev navigation, LaTeX, Mermaid, local assets, JavaScript console, and slide clipping at **1920×1080** and **1366×768** using the installed Playwright workflow where feasible.
   For theme changes also check **1280×720**, font loading without runtime CDN requests, text contrast (4.5:1 normal / 3:1 large), SVG/Mermaid colors, and every reveal state. Preserve circuit geometry, equations, calculations, routes, and interaction logic during theme-only migrations.
6. For longer multi-chapter work, maintain `docs/implementation-status.md` with per-chapter status, completed checks, blockers, and exact next steps; update it at meaningful checkpoints so interrupted Codex sessions can resume reliably.
7. When GitHub Actions is failing, use installed `$gh-fix-ci` when relevant, check `gh` availability/authentication, inspect actual workflow logs, repair root causes, then rebuild and report.
8. Do not push, create repositories, alter repository visibility, enable Pages settings, delete content, or force-reset branches unless specifically authorized. Report clearly what local changes need a user-side GitHub action.

## GitHub Pages requirements
- Build each lecture as a **static SPA** with `slidev build --without-notes`, `routerMode: hash`, and a correct course `--base` beginning and ending in `/`. Root is a static portal, with one integrated artifact.
- For a project repository use root `/<repo>/` and lecture `/<repo>/<slug>/`; for a `<owner>.github.io` user site use root `/` and lecture `/<slug>/`. Root preview must return real 404 status for missing paths; only explicit old Logic routes redirect.
- Use official `actions/configure-pages`, `actions/upload-pages-artifact`, `actions/deploy-pages`, with least privilege; build on push to `main` and `workflow_dispatch`.
- Validate base-path handling of styles, scripts, images, and links. Never assume a private GitHub repository means a private GitHub Pages site.

## Response expectations
- Briefly state changes, the rationale for any curriculum trade-off, commands run and their outcomes, and remaining risks/limitations.
- Ask the user only when an unresolved choice genuinely affects accuracy, confidentiality, or destructive operations; otherwise use the documented defaults.
