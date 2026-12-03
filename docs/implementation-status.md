# Implementation status

## 2026-12-03 · Intro Password Gate 공개 배포 완료

- 사용자 추가 승인에 따라 원격 main에 앱 커밋 `ea026f8c80408261b5aeedc7f55c3dfcd40c3d72`를 반영했습니다. 부모 `42c8cee08c72dd381f8f634a2f5aeede7c9222df`에서 force 없는 fast-forward이며, Password Gate 관련 18개 파일만 변경했습니다. 기존 원격 258개 파일 중 252개는 그대로 보존되고 신규 파일 12개가 추가되었습니다. 포털·Logic·workflow·lockfile·기존 슬라이드/이미지/모션은 변경하지 않았습니다.
- [Actions Run 47109822551](https://github.com/tacona1016/lecture/actions/runs/47109822551): Build `144265275680`, Deploy `144265664127` 모두 success. npm ci, 20 tests, 콘텐츠 검사, 통합 빌드, 461개 HTML/CSS 참조 검사가 통과했고 Pages 서비스가 해당 앱 커밋의 Reported success를 반환했습니다.
- 공개 URL: https://tacona1016.github.io/lecture/let-me-introduce/ . 실제 Chrome의 새 context에서 1920×1080·1366×768·1280×720의 잠금/오답/정답/9장면/키보드/새로고침/Lock, 독립 browser context의 재입력, 포털과 Logic 공개 유지, 배포 해시 일치를 확인했습니다. 콘솔 오류·HTTP 404=0. 공개 이미지 직접 HTTP200도 확인했으며 UI 접근 억제의 한계는 그대로입니다.
- 공개 검증은 성공했습니다. 배포 전에 열었던 브라우저의 이전 HTML 캐시로 발생한 첫 검사의 Lock 대기 오류는 새 context의 canonical URL 재검사로 구분·해결했습니다. 기존 탭에서 이전 화면이 보이면 새로고침하거나 새 브라우저 세션으로 접속합니다.
- 원격 반영은 연결된 GitHub 도구를 사용했습니다. gh CLI 인증은 유효하지 않고 로컬 .git은 읽기 전용입니다. 로컬 HEAD `1d4cf1b`, 기존 미커밋 작업과 추가 사용자 Skill 설치 파일을 보존했습니다. 이후 Git 작업 전 원격 최신 main과 로컬 작업을 대조해야 합니다. 문서 결과 기록은 별도 `[skip ci]` 커밋으로 반영하여 앱을 다시 배포하지 않습니다.
- 근거: `output/intro-gate/publish-application.json`, `ci-build.log`, `ci-deploy.log`, `live-report.json`, `output/playwright/intro-live-*.png`. 평문 비밀번호는 기록·Git에 저장하지 않았고 실제 사이트 검증에 쓰인 런타임 파일도 삭제했습니다. 설정 변경은 `npm run password:intro` 후 재빌드·배포합니다.

## 2026-12-03 · Intro Password Gate (local, no push/deployment)

- Phase A–E: existing dirty workspace preserved; Intro-only standalone Vue root via `setup/main.ts`, pre-render hiding in `index.html`, inert/aria-hidden surfaces, capture-phase keyboard isolation, salted Web Crypto SHA-256, tab session/Lock and local password CLI implemented. Nine aliases and animation components preserved; CinemaScene has only an access-state mount condition.
- Phase F: final real Playwright run passed at 1920×1080, 1366×768, 1280×720 plus 390×844. Nine scenes, entry/moving/settled states, philosophy reveal/reverse, timeline/gallery/network interactions, complete keyboard forward/reverse navigation, focus trap, refresh, repeated locking, new tab/context, blocked storage, config rotation, reduced motion, presenter/fullscreen/overview/print/invalid hash and public static resources/hash checked. Integrated portal/Logic/Intro smoke and explicit browser-state bypass confirmed. Zero page/console errors, HTTP 404 or external runtime requests. 88 screenshots saved.
- Phase G: npm ci, npm test (20 tests), check:content, independent Intro build, integrated build and check:site passed (461 HTML/CSS references at /lecture/). Password CLI short-input warning verified in a real TTY, with no config written. Lockfile, slides.md, catalog, workflow, shared build/check scripts and existing animation components preserved.
- Phase H: course AGENTS/README updated with password rotation commands, session semantics, implementation and all eight static-hosting limitations. No original personal images found in the current course content; complete remote Git history/previous public artifact audit is outside this local change and remains needed if personal originals were previously published.
- Evidence: `output/intro-gate/`, `output/playwright/intro-password/`, before screen `output/playwright/intro-gate-before.png`. Test configs/builds remain separate from production hash and `dist/`.
- Complete local implementation/QA record: `docs/INTRO_PASSWORD_GATE.md`. No push or publication performed. Next user action, if desired: choose a shareable password with `npm run password:intro`, rebuild and separately authorize deployment.

## 2026-12-03 · 운영 배포 완료

사용자가 승인한 Monorepo와 Dynamic Personal Intro를 main에 반영했습니다. 배포 커밋은 cbbea1fcc8f3800d443299269fb1206651558f79입니다. [Actions Run 46972017449](https://github.com/tacona1016/lecture/actions/runs/46972017449)에서 Build와 Deploy가 모두 성공했고, Pages 배포 서비스의 Reported success를 확인했습니다.

- 포털은 https://tacona1016.github.io/lecture/ 입니다.
- Logic은 https://tacona1016.github.io/lecture/logic/ 입니다.
- 자기소개는 https://tacona1016.github.io/lecture/let-me-introduce/ 입니다.
- 원격에서 설치·테스트·콘텐츠·통합 빌드·자산461개 검사가 통과했습니다. Logic93장과 Intro9장을 하나의 Pages artifact로 배포했습니다.
- 공개 브라우저 접속은 이 실행 환경의 ERR_NETWORK_ACCESS_DENIED로 차단되었습니다. 실제 운영 UI의 직접 검증은 미완료이며, 위의 배포 성공과 구분합니다. 로컬 Playwright84화면 검증은 완료했습니다.
- 로컬 .git은 읽기 전용이어서 연결된 GitHub 도구로 검토한 파일258개를 커밋했습니다. force 없이 기존 원격 main의 자식 커밋으로 반영했습니다. 로컬 HEAD와 작업 트리는 보존했습니다. 추가로 설치된 사용자 Skill 파일은 이번 배포 커밋에 포함하지 않았습니다.
- 결과 기록은 [운영 배포 문서](DEPLOYMENT_2026-12-03.md)와 로컬 output/production-ci-evidence.json, production-tree-verification.json입니다. 다음 작업은 실제 개인 내용·사진 편집 요청 또는 공개 사이트 검증입니다.

## 2026-12-02 · Dynamic Personal Intro (로컬 구현·검증 완료)

- 새 확정9장 순서와 사용자 제공 나이/취미/관심사/철학을 JSON에 반영했습니다. Hero/Context/PersonalTimeline/InterestNetwork/PhilosophySplit와6장사진갤러리가 연결됐습니다.
- 내장 imagegen으로 익명대표/취미4사진을 만들고 자체SVG6장으로 가족사진 자리를 구성했습니다. WebP4장합계0.93MB, public-local경로입니다.
- npm ci --offline, Intro독립build, root test/content/integratedbuild/site461refs PASS. dev서버3037 HTTP200 후 종료했습니다. Before15화면, 첫화면검토 후 철학 배경과 경력카드를 수정했습니다.
- 최종3해상도 30개 상태/84캡처, 한국어Noto·대비·잘림·주요겹침·이미지10경로·키보드·Reset·재진입·reduced·Presenter·전체화면 PASS. 콘솔/Promise/네트워크404/외부요청0. 프레임표본p95=17ms/50ms초과0.
- 로컬 구현을 마쳤습니다. 다음 재개는 실제 개인 정보·사진 입력 또는 사용자 배포 요청입니다. 세부 사항은 docs/DYNAMIC_PERSONAL_INTRO.md와 최신 SESSION_HANDOFF를 읽습니다.
- 이번 변경 Commit/Push/배포는 미실행입니다.


## 2026-12-02 · Cinematic Intro 9장

- A · 기존 workspace, 템플릿 기록, 사용자 Skill 설치 파일과 미커밋 상태를 확인했습니다. 공식 frontend-design 지침은 읽기 전용으로 참고했습니다. Claude Artifact 화면은 Chrome과 웹 리더의 접근 제한으로 확인할 수 없었습니다.
- B–D · 개인 데이터 JSON과 9개 장면을 연결했습니다. SVG 조형, 글자 순차 등장, 경로 그리기, 선택형 노드·갤러리, 모자이크, 소실점 단계가 동작합니다. 슬라이드 이탈 시 조작 영역이 언마운트됩니다. 실제 화면 확인 후 표지 조형의 어두운 층과 글자 진입을 조정했습니다.
- E · 기존 alias 6개를 유지하고 3개를 추가했습니다. 포털 메타데이터와 검사를 갱신했습니다. 기존 의존성으로 루트 설치·테스트·콘텐츠 검사·통합 빌드·461개 자산 참조 검사를 통과했습니다.
- F · 세 해상도에서 81화면, 키보드·마우스, 정지 상태, reduced motion, Presenter, 390px 모바일 진입을 검증했습니다. [QA 기록](browser-qa.md)과 [편집 안내](../lectures/let-me-introduce/README.md)를 참고하세요.
- 로컬 구현·검증 완료. 원격 반영은 이번 변경의 배포 승인 후 진행할 작업입니다. 운영 URL에서의 개편 결과는 미검증입니다.

## 2026-12-01 — Let Me Introduce: 로컬 구현·검증 완료 / 원격 미반영

- Phase A 완료: 기존 Monorepo Case A를 확인했습니다. 작업 전 222개 현재 파일을 output/intro-baseline/에 hash와 사본으로 보존했고 기존 미커밋 변경을 유지했습니다.
- Phase B 완료: lectures/let-me-introduce/에 독립 workspace(7파일)를 추가했습니다. 표지에는 Let Me Introduce만, 나머지 5장은 실제 DOM 요소도 없는 빈 화면입니다. 개인 정보/예시 이력/작성 예정 문구는 없습니다. Warm Technical/로컬 Noto/980px16:9/hash/독립 CSS를 적용하고 Logic 소스는 수정하지 않았습니다.
- Phase C 완료: registry에 Intro 카드, root dev:intro/build:intro, 공통 독립 artifact 검사, root AGENTS/README와 Intro README를 추가했습니다. 기존 다중 강의 Skill/Workflow/build-site/portal 소스는 그대로 재사용했습니다.
- Phase D 완료: root npm ci713/test(root6+Logic12+Intro template)/content(Logic12·93·37+Intro6·6)/Intro build/check/통합 build/check:site461refs PASS. dev:intro 실제 startup/HTTP200 후 정상 종료했습니다. 기존 dependency 기록757개는 모두 동일하며 신규 workspace와 symlink2개만 추가했습니다.
- Phase E 완료: Playwright Intro18화면(6장×3해상도), portal3화면/2카드/키보드 이동, alias18새로고침, 전진/후진/전체화면/Presenter/custom Noto/Korean subset PASS. 원래 Logic93장·모든공개3해상도477화면 및 역방향 PASS, Gate24/FA8/Quiz12×3해상도/timing64corner/±skew/0ns/Reset/keyboard PASS. clipping/겹침/contrast/math/SVG/Mermaid/console/404/외부요청0입니다.
- Phase F 완료: 현재 작업 기준 Logic53개 소스 byte 동일, 기존 package757기록 동일, 기존 222개 파일 중 승인 범위 밖 변경/삭제0을 검증했습니다. docs/LET_ME_INTRODUCE.md, browser-qa, SESSION_HANDOFF에 결과/재개 방법을 기록했습니다. lint script는 기존 프로젝트에 없어 미실행입니다.
- 증거: output/intro-validation.json, intro-preservation.json, intro-*.log, output/playwright/intro-*.{cjs,json,png}, intro-comparison.html. 산출물에 원본 Markdown/편집 주석/개발 문서가 포함되지 않았습니다.
- 남은 작업/재개 지점: 로컬 구현은 완료했습니다. 사용자 배포 승인 전에는 멈춥니다. 승인 후 기존 미배포 Monorepo 전환과 Intro를 함께 diff 검토→Commit/Push→실제 Actions build/deploy와 공개 portal/Logic/Intro URL 검증을 진행합니다. 미완료 원격 상태를 성공으로 보고하지 않습니다.

## Lecture monorepo migration — 2026-11-30 로컬 구현·검증 완료 / 원격 미반영

- Phase A 완료: 원격 main은 5c3fe173, 로컬 initial HEAD/기존 M/?? 및 읽기 전용 .git을 확인했습니다. 206개 현재 파일을 output/monorepo-baseline/에 hash와 함께 보존했습니다. 이동 전 npm ci(711)/기존 테스트12/93장·37alias/content/build(8.21초) PASS, Before 39화면을 캡처했습니다.
- Phase B 완료: root npm workspaces(lectures/*)/단일 lockfile, private @lecture/logic, 기존 Slidev53.1.0/Vue3.5.22/font vendor를 유지했습니다. offline lock 갱신과 root npm ci(712 packages) PASS. 독립 build wrapper는 workspace cwd와 course base/--without-notes를 적용합니다.
- Phase C 완료: slides/global-bottom/chapters/components/styles/public/lib/tests/setup/강의 scripts를 lectures/logic/으로 실제 이동했습니다. entry headmatter routerMode:hash 외의 교육 본문·계산·시뮬레이터·SVG·테스트는 보존합니다. 기존 tests의 공통 pages-base import는 얇은 re-export로 유지합니다.
- Phase D 완료: 설치된 Slidev createWebHashHistory, 독립 build/test/dev startup(강의 cwd 및 localhost HTTP200), /lecture/logic/ 및 17 entry refs PASS. 모든 hash slide 진입/새로고침과 Presenter를 실제 브라우저에서 확인했습니다.
- Phase E 구현 완료: portal/index.html, assets의 독립 Warm Technical/Noto UI 및 lectures.json의 실제 Logic 카드 1개. 미제작 강의 링크는 생성하지 않았습니다.
- Phase F 구현 완료: root build-site/check-site/strict static preview, 단일 통합 dist(.nojekyll, root/logic404, portal assets, logic assets). 기존 Actions/Node 버전 유지하며 workflow는 통합 build/check:site를 실행합니다. 원격 CI는 이번 변경에 미실행입니다.
- Phase G 완료: 실제 alias37개+숫자1/25/93+prefix/presenter/click-query 등 legacy44사례, root hash 변환 PASS. unknown/future7경로는404로 유지합니다. 최초 문서404(51건)는 의도한 호환/unknown 경로이며 자산404는0입니다. 공통 테스트는 dot-segment base, namespace 충돌 및 strict HTTP404를 검증합니다.
- Phase H 완료: root/Logic AGENTS, README, 디자인 가이드의 구조 안내를 갱신했습니다. 사용자가 기존 Skill 확장안을 보호 경로에 복사했고 실제 내용 일치·root 발견 가능·Logic domain checklist 보존을 확인했습니다.
- Phase I 완료: 깨끗한 root npm ci(712 packages, 최종34초), Root6+기존Logic12 tests, content12/93/37, 통합 build, site329refs PASS. 50개 강의 파일의 이동 및 entry hash 설정 외 콘텐츠/테스트/회로/style의 byte 보존, 기존754개 version/integrity 유지 PASS.
- 실제 Playwright: 93장·전 공개 상태 × 3해상도 =477화면, clipping/주요 겹침/대비/수식/SVG/Mermaid/console/정상경로404/외부요청0. Gate24/FA8을 각 해상도에서, timing64corner/±skew/0ns/Reset/키보드, Quiz12/operation9/새학습flow/전체화면/Presenter PASS. Portal3해상도 Noto/대비(min5.52)/keyboard/overflow PASS, chapter alias reload36건 PASS.
- 해결한 환경 문제: dev smoke test가 Windows OXC native 모듈을 열고 있어 마지막 재설치가 EPERM으로 실패했습니다. 해당 모듈을 가진 본인 테스트 프로세스를 확인·종료한 뒤 동일 lockfile로 npm ci 및 모든 검사를 다시 통과했습니다. 버전·권한·보안 설정은 변경하지 않았습니다.
- 증거: [MONOREPO_MIGRATION.md](MONOREPO_MIGRATION.md), [browser-qa.md](browser-qa.md), output/monorepo-validation.json, output/monorepo-preservation.json, output/monorepo-final-*.log, [Before/After](../output/playwright/monorepo-comparison.html).
- 정확한 재개 지점: 로컬 구현/검증은 완료입니다. 승인 전 Push/배포를 하지 않습니다. 승인 시 최신 원격 main을 재조회하고 baseline/move manifest로 이번 이동50개와 신규/수정 파일만 반영합니다. 원격 workflow 및 실제 Pages404 동작은 아직 미검증이며 배포 후 확인해야 합니다. old local HEAD 기준 reset/clean/stage 전체를 하지 않습니다.

## DeviceBook design reference — 2026-11-27 main 반영 / Build·Deploy 성공

- 기준: 기존 202개 파일을 `output/devicebook-baseline/manifest.json` 및 사본으로 보존했습니다. 기존 `.git` HEAD가 오래된 상태이므로 기존 M/??를 이번 변경으로 간주하지 않습니다. 로컬 검증 후 2026-11-27 사용자가 이번 변경의 Commit·main 반영·원격 배포를 명시 승인했습니다.
- Phase A 완료: DeviceBook 홈/Crystal/MOSFET 공개 문서 분석. 실제 Chrome은 세 URL 모두 ERR_NETWORK_ACCESS_DENIED로 차단됐고, 원본 CSS 수치·실행 UI는 미검증으로 구분했습니다. 기존 로컬 대표 39개 Before 화면을 3해상도로 캡처했습니다.
- Phase B 구현: AGENTS에 Presentation Design Reference 추가, `docs/design-reference.md` 작성, 기존 Skill의 description/6단계 workflow 확장. 보호된 Skill은 준비한 파일을 사용자가 복사했고 실제 내용 일치를 확인했습니다. 기존 기술 검증 규칙은 보존했습니다.
- Phase C 구현: 공통 간격·시각 계층·수식/회로/목표 패널, Cover/Contents/12개 chapter opening, Boolean/K-map/Timing 대표 레이아웃 개선. 기존 Adder/SRAM 경로·상태는 공통 프레임과 모델 한계 구분을 적용했습니다.
- Phase D 구현: 세 Lab에 Predict 또는 Challenge→정답/실습→WHY 2단계, 공유 LearningPrompt, 숨김 제어 inert/aria-hidden. 순수 계산·입력 상태·기존 Quiz와 회로 단계는 보존했습니다.
- Phase E 완료: npm ci(711), test(12/12), check:content(12/93/37), `/lecture/` production build 및 check:build(17 entry refs/SPA fallback) 모두 PASS. 초기 Boolean/Full Adder/Timing 간섭은 레이아웃으로 해결했습니다.
- 실제 전체 QA 완료: 93장/모든 공개 단계 × 1920×1080, 1366×768, 1280×720 = 477화면 PASS. 최종 clipping/주요 영역 overlap/contrast/math/SVG/Mermaid/console/404/외부 요청 오류 0. Gate 24 / FA 8 조합을 각 해상도에서 확인했고 Timing 64 corner/±skew/0 ns/Reset, 새 Predict/Challenge와 기존 Quiz/operation/목차/alias/전체 화면/Presenter도 PASS입니다.
- 폰트: CDP 제목 93개·한글 396종 및 SVG/표/버튼/Mermaid custom Noto, KaTeX_Math 보존. WOFF2 124개/CSS URL 183개/로컬 base/OFL PASS. 공통 규칙·수식·순수 계산/입력 script·SVG 회로·기존 route/Quiz/operation·기존 dependency/workflow는 보존 검사를 통과했습니다.
- 검토 자료: [devicebook-review.md](devicebook-review.md), [design-reference.md](design-reference.md), `output/devicebook-validation.json`, [Before/After 비교](../output/playwright/devicebook-comparison.html).
- 마지막 검토: Full Adder WHY에 예측 조건 111을 명시해 현재 입력과 혼동하지 않도록 했습니다. production build/check:build 및 해당 9화면(3단계 × 3해상도) 재검사 PASS이며 최종 JSON/PNG에 반영했습니다.
- 원격 완료: [Commit 3f76087](https://github.com/tacona1016/lecture/commit/3f76087fc3ba93330ca88aa15334771a976c9179), [Run 46004225555](https://github.com/tacona1016/lecture/actions/runs/46004225555) completed/success. Build 140523213942 / Deploy 140523487759 모두 success입니다. 실제 CI 테스트 12/12, 93장/37 aliases, build 4.70초, 17개 entry refs도 PASS입니다. Deploy success는 2026-11-27T13:07:12.8865010Z입니다. 기존 187개 파일을 보존한 force=false fast-forward이며, output은 배포하지 않았습니다.
- 남은 검증: 원본 DeviceBook 실행 UI/강의실 프로젝터와 공개 Pages UI입니다. 배포 후 공개 사이트 Chrome 재접속은 ERR_NETWORK_ACCESS_DENIED, 웹 도구도 접근 불가였습니다. GitHub 배포 성공과 실제 UI 실측을 구분합니다.
- 정확한 재개 지점: 구현/전체 로컬 QA/원격 배포는 완료됐으므로 반복하지 않습니다. 최신 원격 main과 후속 문서 Commit을 대조한 뒤 네트워크가 허용된 환경에서 공개 UI를 검증합니다. 기존 `.git` initial HEAD를 근거로 reset/clean하거나 전체 M/??를 다시 반영하지 않습니다. 같은 네트워크 차단 때문에 재배포하지 않습니다.

## Warm Technical migration — 2026-11-08 main 반영 / Build·Deploy 성공

- 기준: 현재 93장, 기존 미커밋/기반 변경을 포함한 57개 파일을 `output/warm-theme-baseline/`에 SHA-256과 함께 보존했습니다. 로컬 검증 보고 후 사용자가 이번 테마 배포를 명시 승인했습니다.
- 원격 완료: [Commit 9f0522d](https://github.com/tacona1016/lecture/commit/9f0522d437c4562bdb1c942b970f2592c08d7fbc), [Actions Run 42460558247](https://github.com/tacona1016/lecture/actions/runs/42460558247) completed/success. Build 128668731371와 Deploy 128668846300 모두 success이며, CI의 설치/테스트/93장/37 aliases/4.51초 build/산출물 검사도 통과했습니다. Deploy가 2026-11-08T07:53:29.3522614Z에 success를 보고했습니다.
- 공개 UI 확인: https://tacona1016.github.io/lecture/ 접속을 Playwright로 시도했지만 ERR_NETWORK_ACCESS_DENIED로 차단됐습니다. 외부 web 도구도 접근하지 못했습니다. 실제 공개 화면은 미검증입니다. 로컬 전체 검증과 GitHub 배포 성공을 구분합니다.
- 조사: 색상은 styles/index.css와 외부 SVG 7개, waveform generator에 집중되어 있습니다. Vue 계산/입력 상태와 chapter의 수식/route/reveal은 보존합니다.
- Before: Chrome/Playwright로 지정 대표 화면을 3해상도에서 39개 캡처했습니다. `output/playwright/warm-before-report.txt`, `warm-before-*.png`입니다.
- 구현 완료: 의미 기반 Warm 팔레트, light headmatter, Mermaid base theme, CSS typography, 기존 SVG recolor를 작성했습니다. 외부 SVG를 inline으로 렌더링해 같은 문서의 로컬 웹폰트를 사용할 수 있게 하고 ID 충돌을 방지합니다. 회로 좌표/연결은 바꾸지 않았습니다.
- 폰트 해결: registry는 EACCES지만 연결 GitHub 도구로 공식 Fontsource 5.3.1 패키지 전체 135개 파일(124 WOFF2)을 고정 upstream SHA `5a72889057f592bb0659629e38337359f94d53b2`에서 복사하고 각 Git blob SHA를 검증했습니다. vendor/fontsource-variable-noto-sans-kr에 보존하고 npm file dependency/lockfile로 연결했습니다. CSS import와 공개 OFL 사본을 추가했습니다. 첫 실제 브라우저 probe에서 제목·한글·SVG 모두 custom Noto font 사용, Cover 9/124 subsets, font-display swap, 외부 요청/404 0을 확인했습니다.
- AGENTS.md는 새 테마로 갱신했습니다. 보호 경로의 Skill 변경은 사용자에게 검토 가능한 전체 수정안을 제공했고, 사용자가 일반 터미널에서 복사했습니다. 실제 Skill에 Warm Technical 문구가 있는 것을 확인했습니다. 우회 쓰기/권한 변경은 하지 않았습니다.
- 대비: 실제 HTML/SVG 텍스트의 기준 미달은 0입니다. Amber는 강조 경로/도형에 사용하며 Warm Gray 위 4.27:1로 그래픽 3:1 기준을 충족합니다. Mermaid Shadow DOM의 실제 label도 8장 × 3해상도에서 Noto와 최소 10.84:1 대비를 확인했습니다.
- 전체 After: 93장, 3해상도, 모든 공개 단계 459개 화면 검사 완료. Slide 43 sampling 주석의 상단 경계 2건을 17→16px로 조정했습니다. 추가 Shadow DOM 검사에서 slide 56의 흰색 A/B/C를 발견해 Mermaid stateLabelColor를 Dark Slate로 명시했습니다. 해당 영향 범위 45개 화면을 재검사했고, 최종 잘림/대비/겹침/KaTeX/Mermaid/404/console/외부 요청 오류는 0입니다. 회로 경로/클릭 로직은 바꾸지 않았습니다.
- 명령 검증 완료: npm ci PASS(711 packages), npm test PASS(12/12), check:content PASS(12 chapters / 93 slides / 37 aliases), `/lecture/` build PASS(5.47초, --without-notes), check:build PASS(17개 참조와 SPA fallback). Lint script는 없습니다. 빌드의 PLUGIN_TIMINGS는 성능 안내이며 빌드는 성공했습니다.
- 폰트/산출물: CSS 183개 local URL, Noto WOFF2 124개, OFL 전문을 확인했습니다. Chrome CDP에서 제목 93개와 한글 393자 전부, 표/버튼/SVG/Mermaid의 실제 Noto와 수식 KaTeX를 확인했습니다. 중간 KaTeX wrapper probe는 실제 glyph leaf를 검사하도록 고쳤습니다. CDN 외부 요청은 없습니다.
- 기능 회귀 완료: 해상도별 Gate 24 / FA 8조합, Timing ±skew/0 ns/64 corner, 12개 Quiz의 0→1→2→1→0 공개, 설명 동작 9개 전진/후진/재진입/새로고침, 목차12/alias/전체 화면/Presenter/키보드/Reset PASS. 공개 build Presenter Notes는 비어 있습니다.
- 보존: chapter 12개를 포함한 보호 파일 31개 SHA, SVG 8개 geometry/극성/라벨, 기존 의존성 entry 753개가 기준과 같습니다. 기존 변경사항은 삭제하지 않았습니다.
- 결과와 재개: [WARM_TECHNICAL_MIGRATION.md](WARM_TECHNICAL_MIGRATION.md), [SESSION_HANDOFF.md](SESSION_HANDOFF.md), 배포 전 `output/warm-validation.json`과 배포 후 `output/warm-theme-deployment.json`을 읽습니다. 구현/로컬 검증/원격 배포는 완료됐으므로 반복하지 않습니다. 다음 단계는 네트워크가 허용된 브라우저에서 공개 테마·목차·chapter/실습을 확인하는 것입니다. 실제 교실 프로젝터 확인도 미수행입니다. 배포 결과 문서 3개는 `[skip ci]`로 별도 정리하며 앱은 변경하지 않습니다.

## 세션 마감 — 2026-11-08

다음 세션의 시작 문서는 [SESSION_HANDOFF.md](SESSION_HANDOFF.md)입니다. 강의 기능은 b73e882로 이미 원격 반영·배포됐으며 이번 마감은 문서 3개(인수인계, 이 상태 기록, presenter-review의 최종 배포 결과)만 별도 Commit 대상으로 지정합니다. 이전에 로컬에만 보관한 배포 결과를 이번 사용자 요청에 따라 Git에 저장합니다. 기존 코드와 다른 변경은 보존합니다.

마감 재검사: npm test 12/12 PASS, check:content 93장/37 alias PASS, `/lecture/` build PASS(4.77초), check:build 17개 참조 PASS. Lint는 script가 없어 미실행입니다. 기존 Playwright 결과는 보존했으며 문서만 수정해 UI 검사를 반복하지 않았습니다. 새 기능과 공개 설정 변경은 없습니다. 문서 Commit은 `[skip ci]`로 기능 재배포를 생략합니다.

## Presenter-first 고도화 — 2026-11-08 최종 확인: main / Build / Deploy 성공

승인된 35개 파일을 [Commit b73e882](https://github.com/tacona1016/lecture/commit/b73e882b148d65881a1f9ae1c809609f34245c43)로 main에 반영했습니다. [Actions Run 42378565373](https://github.com/tacona1016/lecture/actions/runs/42378565373)은 completed/success이며 build `128421148091`, deploy `128421246024` 모두 success입니다. main HEAD도 이 Commit과 일치합니다.

- CI 실제 로그: npm ci 710 packages, tests 12/pass 12, 12 chapters/93 slides/37 aliases, `slidev build --without-notes --base /lecture/`, 17개 산출물 참조 검사 모두 성공.
- Deploy 실제 로그: `2026-11-07T13:49:45.7441569Z Reported success!`, environment URL https://tacona1016.github.io/lecture/ .
- 공개 URL 실제 Playwright 접속은 `net::ERR_NETWORK_ACCESS_DENIED`로 차단됐습니다. 별도 web 도구도 URL에 접근하지 못했습니다. 공개 화면 UI는 미검증이며 배포 성공과 구분합니다.
- 구현·로컬 검증·원격 반영은 완료됐습니다. 남은 확인은 네트워크가 허용된 브라우저에서 위 사이트의 Footer `93`, 목차 12개, chapter alias 새로고침 및 실습을 확인하는 것입니다. 완료된 npm 설치/빌드/전체 화면 검사/Commit/Push를 재개 시 반복하지 마세요.
- 원격 결과는 `output/presenter-deployment.json`과 `output/presenter-validation.json`에 저장했습니다. 배포 직후에는 이 단락과 presenter-review의 최종 결과를 로컬에만 보관했습니다. 이후 사용자의 세션 정리 요청에 따라 위 마감 문서 Commit에 포함합니다. 강의 산출물은 변경하지 않습니다.
- 로컬 `.git`은 쓰기 제한으로 initial HEAD에 남아 있어 이미 원격 반영된 파일도 변경으로 표시됩니다. 원격 반영 실패로 오해해 재Push하거나 reset하지 마세요.

아래는 반영 직전 체크포인트로 Commit에 포함된 기록입니다.

- 기준: 현재 working tree의 90장. 이전 복구 변경을 포함한 40개 파일을 `output/presenter-baseline/`에 보존했습니다. 사용자가 검증 보고 후 이번 고도화의 Commit·main 반영·재배포를 명시 승인했습니다.
- Phase A 완료: 90장 × 3해상도 = 270개 실제 화면 및 contact sheet 검토. 결과와 우선순위는 `docs/presenter-review.md`에 기록했습니다.
- Phase B 완료: 공통 QuizReveal, 12개 quiz alias, 정답/해설의 두 클릭 공개, Cover 충돌 수정, 본문 대비와 footer step 표시를 구현했습니다. 12개 퀴즈 전진/후진/위치 유지 검사 및 build/check:build 통과.
- Phase C 완료: HA→FA 2단계, CLA 유도 3단계, Ripple 6단계, Latch 4단계, Setup 7단계, Hold 4단계, SRAM Hold/Read/Write 경로 표시를 작성했습니다. Setup 동작 1장, SRAM 분리 2장을 추가해 총 93장입니다. 12챕터 순서와 기존 alias는 유지합니다. 9개 설명 동작의 전진·후진·다음 장에서 복귀·새로고침 검증 PASS.
- Phase D 완료: 기존 3개 lab에 gate 기호, full-adder block, 실시간 setup timeline을 추가했습니다. 기존 logic.mjs와 계산 호출은 보존했습니다. Gate 24/FA 8조합, Timing 기본·경계·음수·64 corner, Tab/Space/마우스/Reset 검증 PASS.
- Phase E 화면 확인: 93장 × 세 해상도의 초기/최종 상태 342개 촬영, contact sheet 4개 검토. Footer 여백 침범 35/68/89 수정 후 9 frames 재검사 PASS. 기본 도구막대의 Footer 링크 클릭 방해를 중앙 배치로 수정했고 최종 45개 대표 화면의 hit test와 세 해상도 클릭도 PASS. Console/network/수식/Mermaid/SVG 오류 및 남은 clipping 0.
- 계산 검사: 기존 10개 + 새 ripple/geometry 2개 = 12개 테스트 PASS. 추가 dependency와 기존 계산 함수 변경은 없습니다.
- 최종 명령: npm ci PASS(710 packages), npm test PASS(12), check:content PASS(93장/37 alias), build -- --base /lecture/ PASS, check:build -- /lecture/ PASS(17 refs). Git diff --check PASS. 설치·완료된 전체 검사를 재개 시 중복 실행하지 않았으며 수정 영향 범위만 추가 검증했습니다.
- 발표 조작: Start/12개 목차 왕복/alias 새로고침/방향키/중앙 Contents/전체 화면/Overview/Presenter Mode PASS. Presenter 내부 전진·후진 PASS, Notes는 비어 있습니다.
- 보존: package.json·package-lock·기존 logic/test·Workflow·SRAM SVG 두 개의 시작 시점 해시 일치. dist 296개 파일에서 내부 문서·로컬 메모·source notes 12개 제외 확인.
- 문서: 전체 결과와 Before/After 링크는 `docs/presenter-review.md`, 재현 절차는 `docs/browser-qa.md`. 상세 결과는 ignored `output/presenter-validation.json`, `output/playwright/presenter-after-verified.json`입니다. 로컬 강의 보조 메모는 ignored `output/presenter-notes.md`에만 있습니다.
- 반영 직전 체크포인트: 확인된 로컬 제품 오류는 없습니다. GitHub main HEAD는 `9984d36bc07aff78ef47a842981fcc8e5e7c158b`이며 이전 CI 복구 후 추가 변경이 없습니다. 새 Actions/Pages 결과는 이 Commit 작성 시점에는 미검증입니다. 공개 설정은 변경하지 않습니다.
- 다음 정확한 재개 지점: 승인된 이번 변경만 현재 main을 부모로 Commit한 뒤 expected SHA를 지정해 fast-forward로 반영합니다. 새 Actions Run의 Build/Deploy 및 공개 URL UI를 검증합니다. 로컬 .git은 쓰기 제한 상태이므로 기존 HEAD/변경을 reset하지 마세요. gh 인증/네트워크 조회는 차단되어 연결된 GitHub 도구를 사용합니다. 최종 원격 결과는 Run과 최종 작업 보고를 확인하세요.

## 최종 결과 — 2026-11-06

- 승인된 16개 파일을 원격 main에 반영했습니다. Commit: [`9984d36bc07aff78ef47a842981fcc8e5e7c158b`](https://github.com/tacona1016/lecture/commit/9984d36bc07aff78ef47a842981fcc8e5e7c158b).
- 새 [Actions Run 42233786239](https://github.com/tacona1016/lecture/actions/runs/42233786239): completed / success. build job `127946032180`, deploy job `127946304564` 모두 success입니다.
- 새 CI에서 npm ci, 10개 논리 테스트, 12챕터/90장 검사, `/lecture/` build, 실제 asset 18개 검사, Pages configure/upload/deploy 전부 통과했습니다.
- Deploy 로그: `2026-11-06T14:27:44Z Reported success!`, environment URL: https://tacona1016.github.io/lecture/ . 원격 main HEAD도 위 Commit과 일치합니다.
- 로컬 검증: root와 prefix의 UI 실습/목차 모두 PASS, 90장 × 두 해상도 180개 화면 PASS. 기존 성공한 검사를 재개 후 반복하지 않았습니다. 최종 dist는 `/lecture/`용으로 복원했습니다.
- 발표자 노트 주석 12개가 빌드 JavaScript에 포함되지 않았음을 추가 확인했습니다.
- 공개 사이트의 실제 browser UI는 환경의 outbound 네트워크 제한 때문에 미검증입니다. 이전 접속 시 `net::ERR_NETWORK_ACCESS_DENIED`를 확인했습니다. 배포 성공과 실제 화면 접속 확인을 구분합니다.
- 로컬 `.git`은 쓰기 제한으로 HEAD가 initial `1d4cf1b`에 남아 있습니다. 원격 Commit은 연결된 GitHub 도구로 생성/반영했습니다. 로컬 Git 상태에 수정으로 보이는 16개 파일은 이미 원격에 반영되었으므로 중복 Commit/Push하지 마세요.
- 이 최종 결과 단락은 배포 완료 후 로컬 진행 문서에 추가한 기록입니다. 불필요한 재배포를 피하기 위해 이 문서 갱신만으로 추가 Push하지 않았습니다.

현재 남은 것은 공개 URL을 일반 브라우저에서 확인하는 일과, 필요할 경우 쓰기 가능한 일반 터미널에서 로컬 Git 메타데이터를 원격과 동기화하는 일입니다. 코드/의존성/빌드 실패는 남아 있지 않습니다.

## 원격 반영 직전 체크포인트 — CI 복구 및 실제 브라우저 검증

2026-11-06 · 로컬 구현/검증 완료. 기존 원격 Run의 Build/Deploy 복구 완료. 사용자가 검증된 16개 파일의 원격 Commit·반영·재배포를 승인했습니다. 아래는 원격 반영 직전 검증 체크포인트이며, 후속 Run 결과는 배포 Workflow에서 확인합니다.

### 완료된 작업

- 저장소: `https://github.com/tacona1016/lecture.git`, 기본/작업 브랜치 main. 작업 시작 시 변경사항 없음.
- Node 24.20.0 / npm 11.19.0 / Slidev 53.1.0 / Vue 3.5.22. CI와 로컬 버전 일치.
- 실제 실패 Run: [42229136937 attempt 1](https://github.com/tacona1016/lecture/actions/runs/42229136937/attempts/1), build job의 Configure Pages 단계.
- 오류: `Get Pages site failed ... Error: Not Found` / `HttpError: Not Found`.
- npm ci, 논리/콘텐츠 검사, static build는 최초 CI에서도 성공했습니다. 설치·lockfile·Node 호환성 문제는 실패 원인이 아니었습니다.
- 사용자가 Settings → Pages → Source를 GitHub Actions로 설정했다고 확인했습니다. 실패 job을 한 번 재실행했습니다.
- [attempt 2](https://github.com/tacona1016/lecture/actions/runs/42229136937/attempts/2)에서 build/deploy 모두 success, artifact `github-pages` 업로드 성공.
- Deploy 로그: `Reported success!`, `Evaluated environment url: https://tacona1016.github.io/lecture/`.
- 실제 배포된 commit: `1d4cf1be13912196bdc56d78e62c7385e9849797` (initial). 아래 로컬 수정은 이 배포에 아직 포함되지 않았습니다.

### 로컬 수정

- LocalDiagram의 src를 `images/...`로 통일해 실제 img와 Slidev preload가 같은 base 경로를 쓰도록 수정했습니다. 실제 7건의 preload 404를 재현한 뒤 제거했습니다.
- 로컬 favicon과 지원되는 `lang: ko` 설정을 적용해 외부 favicon 요청과 잘못된 HTML 언어 설정을 수정했습니다.
- MUX/DEMUX는 좌우 배치, Mealy는 LR 방향으로 표시하고 latch/SRAM 파형 두 개의 높이를 제한했습니다. 실제 잘림이 있던 slide 20/43/56/86을 수정했습니다.
- `check:build`를 추가해 index.html의 script/CSS/preload/favicon 참조와 404.html을 검증하고 CI build 직후 실행합니다. 수정 전 dist에서 누락된 `/lecture/cover.svg`를 잡고, 수정 후 18개 참조가 통과하는 것을 확인했습니다.
- 챕터 순서·88장 교육 내용·3개 simulator 계산·의존성 버전·package-lock.json은 보존했습니다.
- `Unknown argument: host`는 재현했으나 현재 dev script는 이미 `slidev`이므로 추가 변경하지 않았습니다.

### 검증 결과

| Check | Result |
| --- | --- |
| `npm ci` | PASS, 710 packages. 오프라인 캐시 설치와 일반 명령 모두 성공 |
| `npm test` | PASS, 10 tests. Gate 24 / full adder 8 / 8-bit add 65,536 / timing / K-map / Gray / FSM / yield / Pages base |
| `npm run check:content` | PASS, 12 chapters, 88 teaching slides, 90 total, 16 aliases |
| `npm run build` | PASS, root build |
| `npm run build -- --base /lecture/` | PASS, CI와 같은 notes 제외 build |
| `npm run check:build` + prefix 검사 | PASS, 각 18개 실제 asset 참조 및 SPA fallback |
| Playwright: 90장 × 2 해상도 | PASS, 180 screenshots. clipping 0, math errors 0, broken images 0, Mermaid errors 0, console errors 0, 실패 응답 0 |
| Playwright: navigation, labs | PASS, root 및 prefix에서 각각 12개 TOC 왕복, 좌우 이동, gate 24조합, adder 8조합, timing 경계/양·음 skew, slider 6개 키보드, Reset |
| `git diff --check` | PASS |
| lockfile diff | 변경 없음 |
| 기존 GitHub Actions build/deploy | PASS, initial commit의 attempt 2 |
| 후속 로컬 수정 GitHub Actions | 이 체크포인트에서는 미검증, 승인 후 원격 반영/추적 진행 |
| 로컬 Commit | 차단, `.git/index.lock: Permission denied` (.git 쓰기 제한) |
| 공개 사이트 실제 browser 접속 | 차단, `net::ERR_NETWORK_ACCESS_DENIED` |

산출물: `output/playwright/scan-final-report.txt`, `interactions-final-report.txt`, `interactions-root-report.txt`, `repair-1920-001.png`부터 `repair-1366-090.png`까지.
Playwright CLI는 캐시/registry 경로를 output 내부로 설정하고 격리된 headless Chrome으로 실행했습니다. 환경에서 Chrome의 내부 sandbox와 GPU process 실행이 실패하여 테스트 세션에만 `chromiumSandbox: false`, `--disable-gpu`, `--in-process-gpu`를 사용했습니다. 사이트 코드나 OS 보안 설정은 변경하지 않았습니다.

### 중단 시 재개 지점

완료된 설치·논리 테스트·180장 화면 검사를 반복할 필요는 없습니다. 먼저 Git diff와 위 결과 파일이 유지되는지 확인하세요.
현재 dist가 root build이면 최종 산출물은 아래 명령으로 `/lecture/`에 맞춥니다.

```powershell
npm run build -- --base /lecture/
npm run check:build -- /lecture/
git diff --check
git status --short
```

최종 dist도 `/lecture/`로 복원하고 산출물 검사를 통과했습니다. 위 빌드는 dist가 바뀌지 않았다면 반복하지 않아도 됩니다.

이번 수정 16개 파일만 stage/Commit하려 했으나 `.git/index.lock: Permission denied`로 중단됐습니다. index와 로컬 HEAD는 변경하지 못했습니다.
이 환경의 .git 쓰기 제한을 변경하거나 우회하지 마세요. 사용자는 일반 터미널에서 Commit할 수 있으며, 원격 반영을 승인한 경우에는 연결된 GitHub 도구로 같은 수정안을 Commit할 수 있습니다.
사용자가 이번 16개 파일의 원격 main 반영을 승인했습니다. 승인은 이 수정안에 한정됩니다.
승인된 경우 대상 `tacona1016/lecture`의 main HEAD를 다시 확인하고 수정 Commit을 반영한 뒤 새 Actions Run의 build/deploy를 추적합니다.
원격 shell network가 차단되어 gh 인증/조회는 실패했지만 연결된 GitHub 도구로 로그 조회와 기존 Run 재실행은 성공했습니다.
Pages settings API는 연결 도구에서 지원하지 않아 설정 변경은 사용자가 직접 수행했습니다.

## 최초 구현 기록 — 아래 차단/미완료 표시는 당시 상태입니다

2026-11-06 · 콘텐츠/구현 코드 작성 및 의존성 없는 검증 완료. **설치·빌드·실제 Slidev UI 검증은 차단 상태입니다. 배포 준비 완료로 간주하지 마세요.**

- 입력: AGENTS.md, CODEX_PROMPT.md, slidev-seminar 및 Playwright 스킬 전체 확인.
- 기존 상태: Git 저장소가 아니며 기존 애플리케이션/lockfile이 없습니다. 원격 작업 없음.
- 환경: Node 24.20.0, npm 11.19.0, Playwright CLI 0.1.23.
- 기본 구조/테마/3개 실습/순수 계산 함수, 목차, 공식 Pages workflow와 README 작성 완료.
- 제한: npm registry 네트워크 EACCES. 기본 Playwright 캐시 폴더 EPERM. 캐시 경로 조정 후에도 browser session 시작이 실패합니다.

| Chapters | Content | Checks |
| --- | --- | --- |
| 01–04 | 7 / 8 / 7 / 7장 작성 | carry/overflow 전수, gate 24조합, K-map 16행 자동 통과 |
| 05–08 | 8 / 7 / 7 / 7장 작성 | Full adder 8행, FSM 1,024개 입력열 자동 통과; counter/shift 수동 검산 |
| 09–12 | 8 / 7 / 7 / 8장 작성 | setup 경계/양·음 skew/hold 부호, Gray 인접성, SRAM yield 자동 통과 |

체크포인트 1: 01–04 완료. 진법/overflow, 4:1 MUX, K-map 16개 행 검산 완료.

체크포인트 2: 05–08 완료. Mealy는 에지 전, Moore는 에지 후 출력으로 trace 관찰 시점을 명시했습니다.

체크포인트 3: 12개 챕터, 교육 슬라이드 88장 작성 완료(표지/목차 포함 90장 예정).

체크포인트 4: 목차·3개 실습·7개 SVG·테마·Node preview·Pages base 계산·GitHub Pages workflow 작성 완료.

## 확인한 결과

| Command / check | Result |
| --- | --- |
| `npm test` | PASS: 10 tests, 0 failures |
| Gate | 6 gates × 4 inputs = 24조합 |
| Full adder | 8조합, 정수 합과 검산 |
| 8-bit addition | 65,536조합, unsigned carry와 signed overflow 각각 확인 |
| Timing | 양/음 skew, 0 ns PASS, −0.1 ns VIOLATION, 소수 경계와 hold 부호 |
| FSM | 모든 10-bit 입력열 1,024개에서 매 bit의 101 suffix와 Moore/Mealy 비교 |
| `npm run check:content` | PASS: 12개 파일 순서, 88개 본문/90개 총 slide, 16개 alias 고유성, 목차 목적지, SVG 참조 |
| SVG XML parse | PASS: 7개 SVG. 6T는 교차 CMOS inverter 4T + WL access NMOS 2T로 작성 |
| `node --check` | PASS: lib/logic.mjs, scripts/preview.mjs, scripts/pages-base.mjs, scripts/check-content.mjs |
| `npm install` | FAIL: registry.npmjs.org 접근 EACCES |
| Offline lock generation | FAIL: ENOTCACHED, Slidev 캐시 없음 |
| `npm ci` | FAIL: 설치 실패로 package-lock.json이 없음 |
| `npm run build` | FAIL: 의존성 설치가 없어 slidev executable 없음 |
| Playwright CLI open | FAIL: 초기 EPERM, 경로 조정 후 Session closed. Edge 로그에 GPU process exit 및 GPU unusable 기록. Chrome GPU 옵션 변경 후에도 세션이 완료되지 않아 중단 |

콘텐츠 검사에서 `Design & Check a Sequence` 제목을 인식하지 못하던 검산 검사식을 수정한 후 통과했습니다.
이 검사는 Markdown 구조 검사이며, 실제로 TOC를 클릭하거나 Vue/KaTeX/Mermaid를 렌더링한 결과가 아닙니다.

## 미검증 사항

- Vue SFC/Slidev 파서·의존성 호환성 및 실제 빌드.
- 목차 클릭, alias 직접 접속/새로고침, 키보드 이동, Presenter/전체 화면.
- 실제 UI의 gate/adder 전 조합, timing 경계와 Reset/키보드 조작.
- 1920×1080 / 1366×768 전체 90장 clipping·겹침·KaTeX·Mermaid·console/network.
- root 및 GitHub Pages prefix의 production asset 경로와 preview 서버 동작.
- GitHub Actions 실제 실행 및 공개 배포. 현재 Git 저장소/remote가 없어 run 로그가 없습니다. 따라서 gh-fix-ci 적용 조건도 발생하지 않았습니다.

## 정확한 재개 지점

네트워크가 허용되고 브라우저를 실행할 수 있는 환경에서 C:\lecture를 엽니다.
원래 파일 AGENTS.md, CODEX_PROMPT.md, .agents/skills/slidev-seminar/SKILL.md는 보존했습니다.
공식 scaffold 다운로드도 차단되어 공식 디렉터리/문서에 맞춰 소스를 직접 구성했습니다.
실제 생성하지 못한 lockfile이나 screenshot, dist를 통과 산출물로 꾸미지 않았습니다.

```powershell
cd C:\lecture
npm install
npm ci
npm test
npm run check:content
npm run build
npm run preview
```

1. package-lock.json 생성 후 의존성/Slidev 컴파일 오류가 있으면 먼저 수정합니다.
2. docs/browser-qa.md를 따라 root build의 실제 90장을 두 해상도에서 확인합니다.
3. preview를 종료한 뒤 `npm run build -- --base /qa-course/`, `npm run preview -- --base /qa-course/`를 실행합니다.
4. prefix 아래 링크·SVG·CSS·JS와 모든 alias를 확인하고 3개 실습 UI를 검사합니다.
5. `output/playwright/`에 screenshots와 console/network 결과를 남기고 이 문서와 README의 최초 설치 제한 문구를 갱신합니다.
6. 사용자가 의도한 저장소와 remote를 정한 후 lockfile 포함 업로드 및 Pages Source 설정을 수행할 수 있습니다. 자동으로 Push하지 마세요.

선택한 Slidev 53.1.0은 Node ≥22.22.0을 요구하므로 package engine을 이에 맞췄습니다. 실제 Node 24.20.0 환경과 workflow의 Node 버전을 일치시켰습니다.

## 보존/원격 작업

Git 초기화·commit·push·repository 생성·visibility 변경·Pages 활성화 모두 수행하지 않았습니다.
Workflow는 npm ci, tests, notes 제외 build와 공식 configure/upload/deploy Pages actions를 사용합니다.
Build는 contents/pages read, deploy는 pages write/id-token write만 사용하며 Configure Pages의 enablement는 false입니다.
Lockfile과 로컬 빌드·UI 검증이 완료되기 전에는 현재 workflow를 배포 검증 완료로 보고하지 마세요.
