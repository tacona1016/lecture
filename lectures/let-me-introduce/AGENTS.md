# Let Me Introduce

Follow root AGENTS.md and these personal-presentation rules inside this workspace.

- Preserve the nine-scene order: name/photo, context, life timeline, hobbies, career, interests, philosophy, family gallery, closing. Keep existing hash aliases stable.
- Use Warm Technical, local Noto Sans KR, 980px/16:9 and a presenter-friendly composition. Give each scene a distinct finite motion. Opening and closing share the photo motif.
- Store editable material in `content/intro-data.json`. Approved facts are age36, hobbies 목공/사진/별보기, interests SRAM/STCO/AI/자동화, philosophy 일이관지/강강약강. Other details require user input.
- The user explicitly authorizes editable name/context/career placeholders and generated stand-in images. Clearly document them. Use anonymous artwork and person-free family stand-ins. Never present fabricated employers, roles, achievements, family members or locations as facts.
- Keep generated stand-ins in `public/images/placeholder/`. Use base-aware course-local paths and meaningful alt text. Keep source notes and replacement instructions in the workspace README.
- Prefer Slidev click state, Vue transitions and scoped CSS transform/opacity. Reset local selections on re-entry and clean up animation state on slide exit.
- Keep native keyboard navigation, accessible controls, focus restoration, reduced motion and legible print/overview compositions.
- Run root tests/content/build/site checks plus actual three-resolution Playwright QA after changes. Inspect initial, moving and settled frames, images, Korean fonts, clipping, interaction, fast navigation and inactive animation state.
- Use the root integrated Pages artifact, `--without-notes` and the course base. Publish when explicitly authorized.
