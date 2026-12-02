# Logic Design Fundamentals — lecture-specific rules

Read root `../../AGENTS.md` and `../../docs/design-reference.md` first. This independent Slidev workspace is `@lecture/logic`; its production base is `/lecture/logic/` and routes use `#/...`. All course assets/components/styles/setup are local to this directory.

Preserve the existing 93 slides, 37 aliases, Warm Technical design, locally bundled Noto Sans KR, equations/circuits, all calculations, Quiz and operation/lab reveal steps during architecture-only migration. Do not rewrite content to solve a path change.

## Canonical 12-chapter order
1. Number Systems & Data Representation
2. Boolean Algebra & Logic Gates
3. Combinational Circuits
4. Karnaugh Map & Logic Minimization
5. Adders & Arithmetic Circuits
6. Latches & Flip-Flops
7. Sequential Circuits
8. Finite State Machines (Moore & Mealy)
9. Timing Constraints & Static Timing Analysis
10. Metastability & Clock Domain Crossing
11. Control Unit & Microcode (advanced/elective)
12. SRAM Memory

Do not silently change this structure. Explain proposed topic changes first. Keep every chapter's landing route stable via `routeAlias` and use Slidev's supported `Link` navigation. Keep the main TOC navigable after slides are added or removed.

## Technical and workflow rules
- Root accuracy/security/public-artifact rules apply in full. Preserve unsigned carry vs signed overflow, Gray/wrap K-map groups, level/edge timing, skew=capture−launch, separate setup max/hold min, CDC assumptions and SRAM polarity/model limits.
- All existing calculation tests remain intact. Root font vendor is referenced as `file:../../vendor/fontsource-variable-noto-sans-kr`.
- Work inside this workspace for independent `npm run dev`, `npm run build`, `npm test`, `npm run check:content`, and `npm run check:build -- /lecture/logic/`. Install once with root `npm ci`; do not add a child lockfile.
- Entry/chapter imports and Vue relative imports stay course-local. Use relative/base-aware asset paths and Slidev Link. Do not add unsupported --host.
- Root `npm run build` assembles this build into integrated `dist/logic/`; do not change root portal/404 ownership or deploy a second Pages artifact.
- Root docs are the current design/QA/status sources; historical pre-monorepo reports retain old paths as historical evidence.
