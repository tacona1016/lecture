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

## Presentation Password Gate

- This is a UI access prompt on public static hosting, not server authentication. Do not describe it as Secure Login or Private Authentication.
- Keep the prompt course-local. `setup/main.ts` owns one viewport-level Vue root for slides, presenter, overview and print; do not add per-slide gates. The component opts out of Slidev 53.1.0 automatic slide-context injection.
- Keep the inline pre-render hiding rule in `index.html`, inert/aria-hidden surfaces and capture-phase keyboard isolation. Mount CinemaScene content only after unlocking so opening animations start on entry.
- Persist access only in sessionStorage, bound to the salt/hash configuration; Lock clears it. No localStorage access state. Browser users can modify this state and bypass the prompt.
- Never put plaintext passwords in Git, Markdown, Vue, test fixtures or command arguments. Use local `npm run password:intro` (12+ characters), or `npm run password:intro -- --generate`; rebuild after changing the salt/hash in `config/access-config.json`.
- Test passwords are injected at runtime with disposable hashes/builds under ignored `output/`; never publish an `INTRO_ACCESS_TEST_CONFIG` build.
- JavaScript, verification hashes, images and personal data remain publicly accessible. If actual privacy is needed, review authentication-capable hosting or encrypted static assets, plus Git history and old build artifacts.
