# Intro Presentation Password Gate — local implementation and QA

검증일: 2026-12-03. Windows / Node 24.20.0 / Slidev 53.1.0 / installed Playwright CLI + Chrome.

## Scope and implementation

`/lecture/let-me-introduce/`에만 Warm Technical/Noto Sans KR 입력 화면을 추가했습니다. 9개 장면, 순서, routeAlias와 기존 장면별 애니메이션 소스는 유지합니다. 포털·Logic·카탈로그·배포 workflow·통합 build/check scripts·package-lock은 이번 변경에서 수정하지 않았습니다. 로컬 구현·검증 후 추가 승인에 따라 원격 main과 공개 Pages에 반영했으며 기존 대규모 미커밋 Monorepo 변경은 보존했습니다.

Slidev [Global Layers 문서](https://sli.dev/features/global-layers)와 설치된 53.1.0의 `SlidesShow.vue`, `PrintSlideClick.vue`, `setup/main.ts`, CLI Vue transform을 확인했습니다. `global-top.vue`는 인쇄 시 장면별로 생성되며 모든 route를 감싸지 않습니다. 그래서 Intro의 `setup/main.ts`에서 독립 Vue root를 한 번만 마운트합니다. `IntroPasswordGate.vue`는 해당 버전의 자동 slide-context 주입 제외 marker를 사용합니다. `CinemaScene.vue`에는 접근 상태 import와 mount 조건만 추가했습니다.

초기 HTML inline CSS부터 Slidev 표면을 숨기며 잠금 중 body의 다른 표면을 inert/aria-hidden으로 처리합니다. 캡처 단계에서 키보드 이벤트를 분리하고, 제출 키의 keyup이 Slidev로 전달되지 않게 합니다. 잠그기 직전 누르고 있던 방향키도 반복하지 않도록 Slidev 53.1.0의 `lockShortcuts()`를 함께 사용하고 눌린 키 상태를 초기화합니다. 잠금 해제 시 기존 장면이 마운트되어 원래 모션을 시작합니다. 비밀번호 표시/숨기기, Enter 제출, 오류 초기화, 초점 복원, Tab 순환, 작은 Lock 버튼과 모바일 레이아웃을 제공합니다.

## Password and tab state

```powershell
npm run password:intro
# 또는 임의 비밀번호 32자 생성·한 번 표시
npm run password:intro -- --generate
npm run build
npm run check:site
```

새 설정은 `lectures/let-me-introduce/config/access-config.json`에 salt/hash만 저장합니다. 비밀번호 평문은 Git에 저장하지 않습니다. 초기 설정은 임의 생성으로 완료했으며 사용자는 위 명령으로 공유할 비밀번호를 선택할 수 있습니다. 변경 후 재빌드가 필요합니다. 12자 미만의 수동 입력은 경고하고 기존 설정을 보존합니다.

같은 탭의 새로고침은 sessionStorage 상태를 유지합니다. 버전은 salt/hash 전체에 연결되며 새 설정을 로드하면 이전 상태를 거부합니다. Lock은 키를 삭제합니다. 고정 시간 만료는 없고 탭 세션 종료에 따릅니다. 탭 복제·브라우저 세션 복원은 브라우저가 상태를 복사/복원할 수 있습니다. 저장소가 차단되면 현재 페이지에서만 잠금을 해제하고 안내를 표시합니다.

## Files in this change

New files under `lectures/let-me-introduce/`:

- `components/IntroPasswordGate.vue`: viewport UI.
- `setup/main.ts`, `index.html`: singleton root, initial hiding and event/surface isolation.
- `lib/intro-access.mjs`, `lib/intro-access-state.ts`: Web Crypto, versioned tab state and Vue state.
- `config/access-config.json`: public salt/hash only.
- `scripts/set-password.mjs`: hidden TTY input / cryptographic random generation.
- `vite.config.ts`: disposable E2E config substitution.
- `scripts/qa-password.mjs`, `tests/password-browser.cjs`, `tests/intro-access.test.mjs`: runtime password injection, isolated builds and deterministic tests.

Changed files: root `package.json` (one password command), course `package.json` (password/browser/unit test commands), `components/CinemaScene.vue` (mount condition), course `README.md`/`AGENTS.md`, `docs/implementation-status.md`. This report is also new. No dependencies were added. The root lockfile is byte-identical to the task baseline.

## Verification results

| Command / check | Outcome |
| --- | --- |
| `npm ci` | PASS, 713 packages installed |
| `npm test` | PASS, 6 shared + 2 access + 12 Logic tests, Intro content check |
| `npm run check:content` | PASS, Intro 9 scenes / Logic 12 chapters and 93 slides |
| `npm run build:intro` | PASS, standalone `/lecture/let-me-introduce/`, without notes |
| `npm run build` | PASS, portal + Logic + Intro in one root dist |
| `npm run check:site` | PASS, 461 HTML/CSS references, scoped assets/fonts, real 404, .nojekyll |
| Browser fixture A → B | PASS, old password rejected, previous session invalidated, new password accepted |
| TTY short password | PASS, warning + exit 1, no test config written |
| Playwright | PASS at 1920×1080, 1366×768, 1280×720; mobile form at 390×844 |

Browser checks cover empty/incorrect/correct input, Enter, masked/show/hide, input-error clearing, focus/Tab, initial flash observation, hidden/inert Slidev surface, no mounted scenes while locked, shortcuts blocked while locked, normal keyboard forward/reverse navigation after unlocking, repeated Lock/unlock, refresh, independent tab/browser context, stale session version, blocked storage, hash deep link and invalid hash, all nine scenes and their entry/moving/settled frames, philosophy reveal/reverse, life/career timeline, hobby/family gallery with focus restoration, interest network, reduced motion, fullscreen and presenter. Overview and print each have one gate. Integrated portal/Logic remain public; Intro direct link shows the gate. Console/page errors, HTTP 404 and external runtime requests: zero.

Re-run standalone browser checks:

```powershell
node lectures/let-me-introduce/scripts/qa-password.mjs
```

For integrated checks, first run `npm run preview -- --port 4198` in another terminal, then set `$env:INTRO_QA_INTEGRATED='1'` and run the same QA script. Optional local environment variables `INTRO_E2E_PASSWORD` and `INTRO_E2E_REPLACEMENT` inject test values; defaults are generated at runtime. Ports 4201 and 4202 are temporary strict static fixtures. QA builds only under ignored `output/intro-gate/site-0` and `site-1`. Never publish these test builds or set `INTRO_ACCESS_TEST_CONFIG` for the normal Pages build. Runtime plaintext code is deleted on completion.

Evidence (ignored local artifacts):

- `output/intro-gate/browser-report.txt`: final passed=true, three resolutions, no issues/errors/bad/external requests, integrated=true.
- `output/playwright/intro-gate-before.png`: representative before image.
- `output/playwright/intro-password/`: 88 screenshots (locked, all scene entry/moving/settled/reveal, mobile).
- `output/intro-gate/intro-build.log`, `integrated-build.log`, `fixture-*-build.log`: build logs.
- `output/intro-gate/preservation.json`: baseline hashes confirm slides, animation components, lockfile, catalog, workflow and shared scripts unchanged; root package script and CinemaScene mount condition are intentional changes.

## Public resources and remaining limits

This is a UI access prompt, not server authentication. Direct HTTP requests to the profile stand-in image and JavaScript bundles returned 200 without a password. The hash is present in the bundle. On the integrated build, setting the versioned sessionStorage value from that public configuration bypassed the prompt, as expected. No assets are encrypted or server-blocked.

README lists all eight requested limitations, including direct image access, public source/history, and lack of actual family/personal-data privacy. Current course data references anonymous/generated stand-ins; local HEAD contains no tracked Intro originals. Local history does not establish the complete remote publication history. If actual originals or personal details were previously published, inspect remote Git history, previous Pages artifacts and public URLs separately. Real privacy requires authentication-capable hosting or encrypted static assets. Browser close/restore behavior follows the browser's sessionStorage semantics.

## Production deployment — 2026-12-03

- Application commit: [ea026f8c80408261b5aeedc7f55c3dfcd40c3d72](https://github.com/tacona1016/lecture/commit/ea026f8c80408261b5aeedc7f55c3dfcd40c3d72). Parent: `42c8cee08c72dd381f8f634a2f5aeede7c9222df`. Source tree: `d1dd3afe97a6030ef6490145e4d6f5f3497a0c57`. Fast-forward only; 18 files changed, no file removals. All other remote blobs preserved.
- [Actions Run 47109822551](https://github.com/tacona1016/lecture/actions/runs/47109822551): Build `144265275680` and Deploy `144265664127` succeeded. CI installed dependencies, passed 20 tests and all content/build/site checks, and published one artifact (Logic 93 slides + Intro 9 scenes + portal). Pages reported success for the application commit.
- Public URL: https://tacona1016.github.io/lecture/let-me-introduce/ . A new real Chrome context verified this canonical URL at 1920×1080, 1366×768 and 1280×720: prompt first, incorrect/correct password, all nine scenes, native keyboard navigation, refresh session and Lock. A separate context required input again. The live bundle contains the same hash as the local deployment config. Portal and Logic remain public. Console/page errors and HTTP404: zero.
- A pre-deployment CLI tab reused older HTML during the first check; a fresh context resolved the test's missing Lock state. The final production check passed without query-string cache busting. Returning visitors with an already cached old page can refresh or open a fresh browser session.
- Public profile image still returns HTTP200 without the password, confirming the documented static-hosting limitation. Source, hash and assets remain public.
- Local evidence: `output/intro-gate/live-report.json`, `ci-build.log`, `ci-deploy.log`, `publish-application.json`, `output/playwright/intro-live-*.png`. The live password was injected through masked TTY input and the transient runtime source was deleted. No plaintext password was committed.
- Existing dependency audit output reported 10 findings (4 low, 6 high). Dependencies were unchanged; no forced audit fix or framework migration was performed in this deployment.
- GitHub CLI auth was unavailable, so the connected GitHub tools updated main. Local `.git`/HEAD and pre-existing dirty workspace remain unchanged. Before future Git work, compare the current remote main instead of pushing the stale local HEAD. This deployment record is committed separately with `[skip ci]`; the deployed app version remains the application commit above.
