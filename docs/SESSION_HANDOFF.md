# Session Handoff

## DeviceBook design reference — 2026-11-27 (최신 상태, 이 섹션 우선)

### 현재 목표와 완료 상태

이번 작업은 DeviceBook의 교육 패턴을 기존 Slidev 발표자료에 독자적으로 재해석하고, 향후 모든 슬라이드에 재사용할 영구 규칙을 만드는 것입니다. **로컬 구현·전체 검증·Commit·main 반영·Pages Build/Deploy 완료**입니다. 2026-11-27 사용자의 명시 승인에 따라 배포했습니다. 공개 사이트 실제 UI는 실행 환경의 네트워크 차단으로 미검증입니다. 아래 11월 8일 기록은 이전 Warm 테마 배포의 이력입니다.

- 저장소 `tacona1016/lecture`, 로컬 `C:\lecture`, 브랜치 `main`, Pages `https://tacona1016.github.io/lecture/`, base `/lecture/`입니다.
- 12개 챕터/93장/37 aliases/980px·16:9/Warm Technical/Noto Sans KR/KaTeX/기존 계산·회로·Quiz·라우팅을 유지합니다. 프레임워크·의존성·배포 workflow를 바꾸지 않았습니다.
- 2026-11-27 사용자가 이번 변경에 대해 “git commit, push, 원격 배포 해줘”라고 명시 승인했습니다. 최신 원격 tree에 이번 파일만 반영하고 force=false를 유지합니다.

### 구현과 주요 설계 결정

- 참조 홈/Crystal/MOSFET 실제 Chrome 접근은 모두 `ERR_NETWORK_ACCESS_DENIED`였습니다. 공개 웹 문서는 확인했으나 원본 CSS 크기·여백·색상·실행 UI는 확인했다고 주장하지 않습니다. 외부 코드·본문·자산은 복제하지 않았습니다.
- [design-reference.md](design-reference.md): 14개 항목의 영구 기준. 확인된 관찰과 자체 디자인을 구분하고, 외부 사이트가 바뀌어도 사용자의 디자인 변경 요청 전까지 기준을 유지합니다.
- `AGENTS.md`의 Presentation Design Reference와 기존 Skill의 description/6단계 workflow를 실제 갱신했습니다. 보호된 Skill은 준비안을 사용자가 복사했고 실제 일치와 기존 기술 검증 규칙 보존을 확인했습니다.
- 챕터 흐름은 Concept→Diagram→Equation→Interactive→Design Implication→Quiz를 우선합니다. 주 pattern은 Concept/Diagram/Equation/Comparison/Interactive/Predict/Challenge/Quiz 중 하나입니다. 한 장에 모두 넣지 않습니다.
- 공통 styles: 의미 기반 기존 Warm 팔레트 그대로, 8/16/24/32px spacing, chapter objectives, 회로/수식/해석/Quiz 패널. Cover/Contents, Boolean·K-map·Timing 대표 레이아웃을 개선했습니다. Adder/SRAM은 기존 단계·신호 경로에 프레임과 모델 한계 구분을 적용합니다.
- 새 `components/LearningPrompt.vue`와 기존 세 Lab: 초기 질문/목표→1클릭 정답·실습→2클릭 WHY. 숨긴 실습은 `inert`/`aria-hidden` 처리합니다. 별도 발표 상태 관리는 만들지 않았고 입력값은 공개 단계를 바꿔도 유지됩니다.
- Gate/Full Adder는 Predict, Setup Timing은 음수 slack→0 ns 이상으로 복구하는 Challenge입니다. 기존 순수 계산과 입력/Reset script는 presentation prop 외에 동일합니다. 기존 12 Quiz와 9 operation의 진행 논리는 보존했습니다.

### 핵심 수정 파일

- 규칙/문서: `AGENTS.md`, `.agents/skills/slidev-seminar/SKILL.md`, `docs/design-reference.md`, `docs/devicebook-review.md`, `docs/browser-qa.md`, `docs/implementation-status.md`, 이 문서.
- 화면: `styles/index.css`, `slides.md`, `chapters/02-boolean-algebra.md`, `04-karnaugh-map.md`, `05-adders.md`, `09-timing-sta.md`.
- 컴포넌트/검사: `components/LearningPrompt.vue`, `LogicGateSimulator.vue`, `FullAdderSimulator.vue`, `SetupTimingSimulator.vue`, `scripts/check-content.mjs`.
- 구조는 기존 entry→chapter Markdown→Vue/pure lib→로컬 SVG/Mermaid/KaTeX입니다. `lib/logic.mjs`, `lib/presentation.mjs`, 기존 tests, 8 SVG, Chapter 12, font vendor/package/lock, global-bottom 및 workflow는 baseline과 byte 단위로 동일합니다.

### 테스트와 발견·해결한 문제

- npm ci PASS(711), npm test PASS(12/12), check:content PASS(12/93/37), `npm run build -- --base /lecture/` PASS(`--without-notes`), check:build PASS(17 refs/SPA fallback). lint script는 없습니다.
- 실제 Playwright 전체: 1920×1080 / 1366×768 / 1280×720, 각 159상태 = 477화면. 정·역방향 포함 clipping/주요 영역 겹침/contrast/math/SVG/Mermaid/console/404/외부 실행 요청 오류 0.
- Gate 24/FA 8을 각 해상도에서, Timing ±skew/0 ns/음수 slack/64 corner/6 sliders/Reset을 확인했습니다. Quiz 12개, 기존 operation 9종 복원, 새 Lab 3×3 공개·inert·키보드·입력 유지·목표 달성, Start/12 TOC/alias reload/전체 화면/Presenter/빈 notes PASS입니다.
- 폰트: 실제 CDP 제목 93개와 한글 396종 custom Noto. SVG/표/버튼/Mermaid Noto, 수식 KaTeX_Math, WOFF2 124개/CSS URL 183개/OFL/로컬 base PASS. Mermaid Shadow DOM 24화면, K-map 16셀/그룹/Gray × 3해상도도 검증했습니다.
- 초기 Boolean 하단 설명, Full Adder 프레임 여유, Timing Lab Footer 간섭은 여백·결과 행 통합으로 수정하고 최종 전체 검사에서 재확인했습니다. 알려진 로컬 기능/시각 오류는 없습니다.
- 마지막 Full Adder WHY 문구에는 예측 조건 111을 명시했습니다. 이후 production build/check:build 및 해당 9화면을 재검사해 PASS였고, `output/playwright/devicebook-audit-verified.json`과 최종 JSON/PNG에 반영했습니다.
- 증거: [devicebook-review.md](devicebook-review.md), `output/devicebook-validation.json`, `output/devicebook-preservation.json`, `output/devicebook-{test,content,build,artifact}.log`, `output/playwright/devicebook-*.{cjs,json,png}`. Before 39개/After 477개와 [비교 HTML](../output/playwright/devicebook-comparison.html)을 보관했습니다. output은 ignore되며 Git/배포에는 포함하지 않습니다.

### GitHub / Supabase / Vercel 및 보존 주의

- 앱 Commit: [3f76087fc3ba93330ca88aa15334771a976c9179](https://github.com/tacona1016/lecture/commit/3f76087fc3ba93330ca88aa15334771a976c9179), parent `764f9ded756764ede9aa7f4a69f97faaec445007`. 변경 18개/기존 187개 보존, GitHub 연결 도구로 force=false fast-forward 반영을 확인했습니다. 로컬 `.git` 보호를 우회하지 않았습니다.
- [Actions 46004225555](https://github.com/tacona1016/lecture/actions/runs/46004225555): completed/success. Build `140523213942`, Deploy `140523487759` 모두 success. CI 설치 711 packages/테스트 12/12/93장·37 alias/build 4.70초/17개 entry refs 검사 PASS입니다. 배포 성공 로그는 `2026-11-27T13:07:12.8865010Z Reported success!`입니다.
- Pages: https://tacona1016.github.io/lecture/ . 배포 완료 후 실제 Chrome 재접속은 `ERR_NETWORK_ACCESS_DENIED`, 별도 웹 도구도 접근 불가였습니다. UI/Network 404의 공개 환경 실측은 미검증이며, 로컬 477+9화면 PASS와 구분합니다. `output/playwright/devicebook-deployed-access.png`, `output/devicebook-ci-{build,deploy}.log`, `output/devicebook-deployment.json`에 증거를 보존합니다.
- 배포 결과를 적는 후속 문서 Commit은 `[skip ci]`로 앱 소스를 유지하며 main에 반영합니다. 최종 문서 Commit hash는 `output/devicebook-deployment.json`과 원격 main에서 확인합니다. 이 문서에 자기 자신의 Commit hash를 재귀적으로 기록하지 않습니다.
- 로컬 `.git`은 쓰기 보호되며 initial HEAD `1d4cf1be13912196bdc56d78e62c7385e9849797`가 남아 있습니다. 기존 M/??에는 이미 원격 반영된 이전 작업도 포함됩니다. reset/clean/stage 전체/force push를 하지 않습니다.
- 시작 시 202개 파일을 `output/devicebook-baseline/manifest.json`과 사본으로 보존했습니다. 이번 변경은 이 baseline과의 차이로 구분합니다. 보호된 Skill은 사용자 복사로만 갱신했습니다. 현재 git diff의 CRLF→LF 안내를 파일 손실로 해석하지 않습니다.
- 이번 변경은 기존 15개 수정 + 3개 신규 = 18개 파일이며, 나머지 기존 187개는 동일합니다. `output/devicebook-change-manifest.json`과 `output/devicebook-changes.patch`가 이번 차이만 담습니다. output을 삭제하면 해당 로컬 증거도 사라지므로 필요한 동안 보존합니다.
- Supabase/Vercel/DB/migration 변경은 없습니다. 이 저장소에 연동 설정/의존성은 없으며 이번에 외부 계정 리소스를 확인하지 않았습니다. 외부 계정 전체 상태는 미확인입니다.

### 남은 작업과 정확한 재개 순서

1. 이 최신 섹션, AGENTS, 디자인 가이드/Skill/검토 보고서를 읽고 Git 상태와 baseline 차이를 확인합니다. 완료한 구현·전체 QA를 이유 없이 반복하지 않습니다.
2. 원본 DeviceBook의 실제 UI, 실제 강의실 프로젝터 환경은 미검증입니다. 필요할 때 네트워크가 허용된 일반 브라우저/현장 환경에서 확인합니다. 원본 미확인 CSS를 추정해 기록하지 않습니다.
3. 이번 변경은 이미 배포됐습니다. 원격 main/tree와 `output/devicebook-deployment.json`을 대조하고 재Commit/재Push/재배포하지 않습니다. 이후 새 변경은 그 시점의 사용자 승인 범위에 따라 진행합니다. 오래된 local HEAD 기준 전체 diff를 그대로 올리지 않습니다.
4. 네트워크가 허용된 환경에서 공개 Pages의 테마·Start/목차·alias reload·Quiz/Lab·console/404를 확인합니다. 동일한 네트워크 차단만으로 코드를 수정하거나 재배포하지 않습니다. 실제 새 CI 실패가 있을 때만 gh-fix-ci를 적용합니다.
5. 로컬 재검사가 필요하면 `npm run preview -- --base /lecture/ --port 4181` 후 browser-qa의 기존 CLI 절차/`devicebook-*` QA script를 사용합니다. 새 기능은 별도 요청 전 시작하지 않습니다.

## 압축 후 재개 요약 — 2026-11-08 (이 섹션 우선)

아래 내용이 현재 상태입니다. 뒤의 세부 이력은 각 기록 시점의 상태이며, 이전 Commit의 미배포·승인 대기·검사 수치를 현재 상태로 해석하지 마세요. 이번 요청은 Context 보존을 위한 문서 정리입니다. 새로운 기능 개발이나 설정 변경을 시작하지 않습니다.

### 목표와 유지할 요구사항

- 프로젝트는 `C:\lecture`, 저장소는 `tacona1016/lecture`, 브랜치는 `main`입니다. Slidev + Vue 3 기반의 공개 정적 강의이며 GitHub Pages 주소는 https://tacona1016.github.io/lecture/ , base는 `/lecture/`입니다.
- 현재 목표였던 **강의자 발표 중심 고도화와 Warm Technical 테마 이관은 구현·검증·배포 완료**입니다. 별도로 승인된 새 기능 과제는 없습니다.
- 12개 챕터의 순서, 93개 슬라이드, 37개 alias, Markdown 관리, 논리식·회로 연결·계산 함수·입출력·공개 단계·라우팅을 유지합니다. 한 장의 핵심 개념과 강사의 설명 순서를 우선합니다.
- 새 Backend/DB/LMS/UI framework를 도입하지 않습니다. 공개 산출물은 `--without-notes`로 빌드하며 내부 메모·비공개 자료·환경 파일을 포함하지 않습니다.

### 완료 사항과 주요 설계 결정

- 발표 기능: Quiz 12개의 문제→정답→해설 공개, 회로/Timing/SRAM 설명 9종의 전진·후진·복원, Gate/Full Adder/Setup Lab 3종, 목차/alias/전체 화면/Presenter/키보드/Reset을 구현하고 검증했습니다.
- 확정 테마: Warm Ivory `#F7F5EF`, White panel, Dark Slate `#26343C`, Deep Teal `#086F69`, Amber 활성 경로 `#B45217`입니다. HIGH/LOW는 숫자·문자, PASS/VIOLATION은 라벨을 함께 표시합니다. 기존 Dark Navy/Cyan 요구사항은 최신 테마 요청으로 대체됐습니다.
- 980px / 16:9 canvas, Cover 52px·Chapter 40px·Slide Title 36px·기본 본문 21px입니다. 레이아웃별 크기는 실제 화면 기준으로 조절했고 기술 설명을 삭제하지 않았습니다.
- Noto Sans KR Variable은 **공식 Fontsource 5.3.1 전체 원본을 vendor로 보존한 npm file dependency**입니다. Registry EACCES는 이 방식으로 해결했습니다. package.json/lockfile/vendor를 함께 유지하세요. 124 WOFF2, Unicode ranges, weights 100–900, swap, fallback을 사용하며 CDN에 의존하지 않습니다. KaTeX 수학 글꼴과 monospace는 보존합니다.
- Fontsource upstream은 `fontsource/font-files`의 `5a72889057f592bb0659629e38337359f94d53b2`입니다. 원본 135개 파일의 Git blob SHA를 검증했고 추가 출처 문서까지 vendor 총 136개 파일입니다. OFL 전문을 배포에 포함합니다.
- 외부 SVG를 `<img>`로 표시하면 문서의 웹폰트를 공유하지 못하므로 신뢰한 저장소 SVG만 inline 렌더링합니다. helper가 ID/href/url과 CSS selector를 instance별로 한정합니다. 회로 좌표·소자·극성은 보존했습니다.
- Mermaid는 로컬 Noto 로딩 후 label 크기를 측정합니다. `stateLabelColor`를 Dark Slate로 명시해야 합니다. 자동 파생에 맡기면 흰색 stateBkg로부터 흰 글자를 얻어 상태명이 보이지 않을 수 있습니다.
- 기술 전제는 유지합니다: signed overflow와 unsigned carry 구분, `skew = capture − launch`, Setup max/Hold min 경로 구분, SRAM Q/QB·BL/BLB·WL 극성 보존, 교육용 개념도를 SPICE 결과로 표현하지 않습니다.

### 코드 구조와 수정한 핵심 파일

| 위치 | 역할과 보존할 사항 |
| --- | --- |
| `slides.md`, `chapters/*.md` | Cover/목차/12개 import와 본문. 테마 작업은 entry의 schema/font만 변경했고 chapter 12개는 기준과 byte 동일합니다. |
| `styles/index.css`, `styles/fonts.css` | 의미 기반 색상 토큰, typography, 상태/focus/diagram 스타일, 공식 폰트 CSS import |
| `components/LocalDiagram.vue`, `lib/diagram-artwork.mjs` | 저장소 SVG의 inline 렌더링·ID/CSS scope |
| `components/SramOperation.vue` | 같은 6T artwork를 inline 재사용. 변경은 그림 embedding과 색상 범례이며 기존 상태/step/경로 조건은 보존합니다. |
| `components/*Simulator.vue`, `GateSymbol.vue`, `FullAdderDiagram.vue`, `SetupTimeline.vue` | 기존 계산/입력과 신호·수식·진리표·시간축 표시. 테마 이관에서 계산/입력 코드는 변경하지 않았습니다. |
| `QuizReveal.vue`, `RippleCarryDemo.vue`, `LatchWaveformDemo.vue`, `SetupWalkthrough.vue`, `HoldWalkthrough.vue`, `StageCaption.vue` | 기존 발표 단계와 시각화. components 디렉터리에 있습니다. |
| `lib/logic.mjs`, `lib/presentation.mjs`, `tests/*.test.mjs` | 논리/산술/Timing 및 표시 geometry 계산과 12개 deterministic tests |
| `setup/mermaid.ts`, `public/images/*.svg`, `public/favicon.svg`, `scripts/draw-waveforms.py` | Warm 다이어그램 설정·기존 SVG 8개 recolor·재생성 색상/폰트 |
| `vendor/fontsource-variable-noto-sans-kr/`, `package.json`, `package-lock.json`, `public/licenses/noto-sans-kr-OFL.txt` | 공식 폰트·출처·의존성 정합성·공개 OFL |
| `global-bottom.vue`, `.github/workflows/deploy.yml` | 기존 발표 Footer와 배포 구조. 테마 작업에서는 기준과 동일합니다. |
| `AGENTS.md`, `.agents/skills/slidev-seminar/SKILL.md` | Warm Technical 지침 반영 완료. 보호된 Skill은 사용자가 제공된 파일을 복사했고 실제 반영을 확인했습니다. |

상세 보고서는 [WARM_TECHNICAL_MIGRATION.md](WARM_TECHNICAL_MIGRATION.md), 재현 절차는 [browser-qa.md](browser-qa.md), 단계별 이력은 [implementation-status.md](implementation-status.md)입니다.

### 검증 완료와 오류 상태

- 로컬 `npm ci`, `npm test` 12/12, `check:content` 12 chapters / 93 slides / 37 aliases, `npm run build -- --base /lecture/`, `check:build -- /lecture/` 모두 PASS입니다. Lint script는 없습니다.
- 실제 Playwright: 1920×1080 / 1366×768 / 1280×720, 모든 공개 단계 459개 화면과 수정 범위 45개 재검사, 별도 Mermaid Shadow DOM 24개 검사 PASS입니다. Gate 24 / Full Adder 8조합을 각 해상도에서, Timing ±skew/0 ns/64 corner, Quiz/Reset/Tab/Space/방향키/마우스/발표 도구를 검증했습니다.
- Chrome CDP에서 제목 93개·한글 393자 전부·SVG/표/버튼/Mermaid의 실제 custom Noto와 수식의 KaTeX를 확인했습니다. Noto WOFF2 124개와 CSS URL 183개가 base 아래 존재하고, OFL이 포함되며, 외부 요청/404/console 오류는 0입니다.
- 해결한 시각 오류: slide 43 sampling 주석의 경계는 font 17→16px로 수정했고, slide 56 상태명 A/B/C의 흰색 글자는 Mermaid `stateLabelColor` 지정으로 수정했습니다. 알려진 로컬 기능/시각 오류는 없습니다.
- 미완료 검증은 **공개 사이트 UI 및 실제 교실 프로젝터**입니다. 공개 접속은 Playwright `net::ERR_NETWORK_ACCESS_DENIED`, 별도 web 도구도 접근 불가였습니다. 배포 성공을 실제 공개 UI 검증으로 바꾸어 보고하지 마세요. 동일한 차단만으로 코드를 수정하거나 반복 배포하지 않습니다.
- `PLUGIN_TIMINGS`와 deploy-pages@v4의 Node 20→24 runner 경고는 비차단 안내였습니다. 실제 CI 실패는 없습니다. npm audit fix --force, 불필요한 major update나 workflow 변경을 시작하지 마세요.

### GitHub / Supabase / Vercel 및 현재 Git 상태

- Warm 배포: [9f0522d437c4562bdb1c942b970f2592c08d7fbc](https://github.com/tacona1016/lecture/commit/9f0522d437c4562bdb1c942b970f2592c08d7fbc), 162개 파일. 기존 원격 파일 40개를 보존한 fast-forward입니다.
- 배포 결과 문서 3개: [764f9ded756764ede9aa7f4a69f97faaec445007](https://github.com/tacona1016/lecture/commit/764f9ded756764ede9aa7f4a69f97faaec445007)로 원격 반영 완료했습니다. `[skip ci]` 문서 커밋이며 앱 배포 내용은 9f0522d와 같습니다. 이번 압축 준비 직전에 원격 main이 764f9de인 것을 재확인했습니다.
- [Actions 42460558247](https://github.com/tacona1016/lecture/actions/runs/42460558247): completed/success. Build `128668731371`, Deploy `128668846300` 모두 success입니다. CI에서도 npm ci 711 packages, tests 12/12, 93장/37 alias, build 4.51초, 산출물 검사를 통과했습니다. Deploy success 시각은 `2026-11-08T07:53:29.3522614Z`입니다.
- 사용자 배포 승인에 따라 GitHub 연결 도구로 반영했습니다. 로컬 `.git`은 쓰기 제한으로 initial HEAD `1d4cf1be13912196bdc56d78e62c7385e9849797`에 남아 있어 이미 반영된 파일도 M/??로 보입니다. 앞선 재개 점검에서 원격 202개 파일과 로컬이 일치함을 확인했습니다(EOL 정규화 포함). reset/clean/force push로 정리하지 마세요.
- `gh auth status`의 마지막 확인 결과는 tacona1016 token invalid입니다. 연결 GitHub 도구는 정상 동작했습니다. 인증을 임의 변경하거나 비밀값을 출력하지 않습니다. 원격 변경 시 최신 parent/tree와 예상 SHA를 검증하고 force=false를 유지합니다.
- **이번 Context 요약 수정은 SESSION_HANDOFF.md에만 로컬 저장하며 새 Commit/Push/배포는 수행하지 않습니다.** 다음 세션에서 이 문서의 요약 추가분을 미반영 변경으로 구분하세요. 이전 배포 승인을 별개 기능·설정 변경에 자동 재사용하지 않습니다.
- Supabase/Vercel 의존성과 `supabase/config.toml`, `.supabase`, `vercel.json`, `.vercel/project.json`은 없습니다. 이 프로젝트는 해당 서비스와 연결되지 않았고 DB/migration/Vercel 배포 변경은 없습니다. 외부 계정 전체의 리소스 상태는 미확인입니다.

### 다음 세션의 정확한 순서

1. 이 요약과 AGENTS.md, Warm 보고서를 읽고 cwd/브랜치/Git 상태를 확인합니다. 실제 교육 콘텐츠/화면을 수정할 때 기존 slidev-seminar 및 playwright Skill을 사용하고, 실제 Actions 실패가 있을 때만 gh-fix-ci를 적용합니다.
2. 원격 main을 read-only로 조회해 764f9de 이후 변경이 있는지 확인합니다. 로컬 initial HEAD로 미반영 범위를 판단하지 말고 tree/파일별 SHA로 대조합니다. 이번 로컬 인수인계 요약은 보존합니다.
3. 네트워크가 허용된 환경에서 공개 사이트의 Warm 배경/폰트, Start/목차 12개, chapter alias 직접 접근·새로고침, Quiz/실습, 콘솔/404를 확인합니다. 네트워크 차단이 유지되면 미검증으로 남기며 성공한 배포를 반복하지 않습니다.
4. 공개 화면이나 새 요청에서 실제 문제가 발견된 경우에만 범위를 정해 수정하고 필요한 테스트를 재실행합니다. 새 checkout/의존성 변경은 `npm ci`, 코드 변경 후 `npm test`, `npm run check:content`, `npm run build -- --base /lecture/`, `npm run check:build -- /lecture/`를 사용합니다. 로컬 preview는 `npm run preview -- --base /lecture/ --port 4181`입니다.
5. 미지정 기능을 새로 개발하지 않습니다. 실제 프로젝터 확인은 별도 환경이 필요합니다. 새 원격 반영은 해당 작업의 승인 범위를 먼저 확인합니다.

검증 artifact는 ignored output에 있습니다: `warm-theme-baseline/manifest.json`, `warm-validation.json`, `warm-theme-deployment.json`, `warm-current-tree.json`, `warm-ci-build.log`, `warm-ci-deploy.log`, `playwright/warm-before-*.png`, `warm-after-*.png`, `warm-audit-verified.json` 등입니다. 새 checkout에서 없는 것은 정상일 수 있습니다. 현재 테스트 브라우저 warm은 닫았습니다. Windows Playwright 설정은 `output/playwright/repair.config.json`이며 CLI 사용 시 `PWTEST_DAEMON_SESSION_DIR=C:/lecture/output/playwright/daemon`, `PWTEST_SERVER_REGISTRY=C:/lecture/output/playwright/registry`, `PLAYWRIGHT_BROWSERS_PATH=C:/lecture/output/playwright/browsers`를 사용했습니다. 실행 기록과 이번에 실제 재실행한 검사는 구분해 보고하세요.

## 최신 상태: Warm Technical migration (2026-11-08)

새 요청에 따라 테마를 **Warm Technical / Warm Ivory / Deep Teal / Noto Sans KR Variable**로 변경했습니다. 사용자가 이번 migration의 배포를 명시 승인했고, **main 반영 및 GitHub Actions Build/Deploy가 모두 성공**했습니다. 아래 b73e882/15badfda 이력은 이전 기능/정리 버전입니다.

- 배포 Commit: [9f0522d437c4562bdb1c942b970f2592c08d7fbc](https://github.com/tacona1016/lecture/commit/9f0522d437c4562bdb1c942b970f2592c08d7fbc), 변경 162개 파일. Parent는 15badfda이며 다른 원격 변경은 없었습니다. 162개 blob SHA와 범위 밖 기존 파일 40개 보존을 검증한 뒤 force 없이 main을 갱신했습니다.
- [Actions Run 42460558247](https://github.com/tacona1016/lecture/actions/runs/42460558247): completed/success. Build 128668731371, Deploy 128668846300 모두 success입니다. CI에서도 npm ci 711 packages, tests 12/12, 93장/37 alias, `/lecture/` build 4.51초와 산출물 검사 PASS입니다.
- Pages: https://tacona1016.github.io/lecture/ . Deploy 로그는 2026-11-08T07:53:29.3522614Z에 Reported success를 기록했습니다. 실제 공개 브라우저 접속은 ERR_NETWORK_ACCESS_DENIED이며 외부 web 도구도 접근하지 못했습니다. 공개 UI는 미검증입니다.

- 다음 세션은 [WARM_TECHNICAL_MIGRATION.md](WARM_TECHNICAL_MIGRATION.md)와 AGENTS.md, 실제 갱신된 slidev-seminar Skill부터 읽습니다.
- 12개 chapter/93장과 기존 계산/입력/route/reveal은 보존했습니다. 31개 보호 파일 SHA와 SVG 8개 geometry/극성/라벨을 비교 검증했습니다.
- 공식 Fontsource 5.3.1 패키지를 고정 upstream에서 blob SHA 검증 후 vendor로 포함했습니다. npm file dependency와 lockfile, public OFL을 함께 유지합니다. 폰트/CDN 네트워크 제한은 이 방식으로 해결했습니다.
- npm ci/test/content/build/check:build PASS. 전체 459개 상태, 수정 범위 45개 재검사, Mermaid Shadow DOM 24개 검사, 모든 실습/퀴즈/발표 도구 회귀 PASS. 실제 한글 393자·제목 93개와 SVG/표/버튼/Mermaid에서 Noto, 수식에서 KaTeX를 확인했습니다.
- 작업 기준 snapshot은 output/warm-theme-baseline/manifest.json, 결과는 output/warm-validation.json입니다. source의 LocalDiagram/SramOperation은 동일 SVG를 inline으로 표시하고 CSS/ID를 instance별로 한정합니다.
- Warm 배포는 완료됐습니다. 다음 세션의 첫 작업은 네트워크가 허용된 일반 브라우저에서 새 테마·목차 12개·chapter 새로고침·실습을 확인하는 것입니다. 완료된 파일 업로드/Commit/배포/로컬 전체 검증을 반복하지 마세요. 향후 별개 변경에는 이번 배포 승인을 자동 재사용하지 않습니다.
- 배포 기록은 output/warm-theme-deployment.json과 warm-ci-build.log, warm-ci-deploy.log에 있습니다. output/warm-validation.json은 배포 전 로컬 검증 기록입니다. 이 문서 등 배포 결과 3개 문서는 별도 `[skip ci]` 정리 Commit에 반영하며 앱 산출물을 바꾸지 않습니다.
- 알려진 로컬 시각/기능 오류는 없습니다. 실제 프로젝터 확인은 미수행입니다. Git 쓰기 제한/기존 dirty는 아래 주의 사항과 동일하며 원격과 비교하지 않고 reset/clean하지 않습니다.
- 재개 점검: package.json에 Supabase/Vercel 의존성이 없고 supabase/config.toml, .supabase, vercel.json, .vercel/project.json도 없습니다. 이 프로젝트는 GitHub Pages를 사용하므로 해당 서비스의 변경/배포/migration은 없습니다. 계정 전체의 원격 Supabase/Vercel 리소스 상태는 미확인입니다.

아래는 테마 변경 이전 세션 정리 기록입니다.

최종 정리일: 2026-11-08 (Asia/Seoul). 강의 기능 구현과 GitHub Pages 배포는 완료됐습니다. 공개 사이트의 실제 브라우저 UI 확인만 환경 제한으로 남아 있습니다. 새로운 기능 개발은 시작하지 않고 세션을 종료합니다.

## 프로젝트와 브랜치

- 프로젝트: Logic Design Fundamentals / Logic Design Seminar.
- 위치: `C:\lecture`, 저장소: [tacona1016/lecture](https://github.com/tacona1016/lecture), 작업·기본 브랜치: `main`.
- 정적 Slidev + Vue 3 + Markdown, SVG, Mermaid, KaTeX. 현재 로컬은 Warm Technical이며 강의자 발표 중심입니다.
- 공개 주소: https://tacona1016.github.io/lecture/ , Pages base: `/lecture/`.
- 실제 확인한 환경: Node 24.20.0, npm 11.19.0, Slidev 53.1.0, Vue 3.5.22. package.json의 Node 최소 버전은 22.22.0입니다.
- 배포: `.github/workflows/deploy.yml`. main push와 workflow_dispatch, 공식 GitHub Pages Actions, `--without-notes` 정책입니다.
- 12개 챕터의 순서와 `ch01`…`ch12` alias를 보존했습니다. 총 93장(교육 91장 + Cover/Contents 2장), alias 37개입니다. Chapter 09는 9장, Chapter 12는 10장, 나머지 장수는 `npm run check:content`에서 확인합니다.

## 이번 작업의 목표와 완료 사항

이전 개발 목표는 강의자가 설명하는 순서에 맞게 회로·파형·정답을 공개하고, 발표 화면과 조작을 개선하는 것이었습니다. 이번 마감 작업은 검증된 상태를 보존하고 미반영 문서만 저장해 다음 세션에 인계하는 것입니다.

- 12개 Quiz: 문제는 처음부터 표시하고, 첫 클릭에 정답, 둘째 클릭에 해설을 공개합니다. 역방향 이동과 aria-hidden을 지원합니다.
- Adder: HA→FA 직관/블록/수식 2단계, CLA carry 식 전개 3단계, 4-bit Ripple Carry 6단계입니다. Carry와 signed overflow를 구분합니다.
- Latch/FF: transparency window, latch 추종, FF 상승 에지 sampling, 이상 Tcq와 실제 지연 구분의 4단계 파형입니다.
- Timing: Setup 7단계 시간축과 별도의 Hold min 경로 4단계입니다. `skew = capture − launch`입니다.
- SRAM: 검증된 기존 6T SVG 위 Hold 2단계, Read/Write 각 4단계 경로 강조입니다. Q=0 read에서 BL이 내려가며, Q←1 write는 BL=1/BLB=0입니다. 교육용 모델이며 SPICE 해석이 아닙니다.
- 기존 Lab 3개: gate 기호/수식/현재 truth row, FA block/carry, 실시간 setup timeline을 추가했습니다. Reset과 마우스/키보드 조작을 유지했습니다.
- Cover 축소와 본문 대비, Footer 여백을 수정했습니다. 기본 Slidev 도구막대가 Contents 클릭을 가로막던 문제는 Footer 중앙 배치로 해결했습니다.
- Source 계산 함수, 의존성/lockfile, 배포 Workflow, 기존 SRAM SVG를 보존했습니다. Backend나 새 대형 simulator를 추가하지 않았습니다.

## 주요 파일과 이번 마감 Commit의 범위

이미 배포된 기능 파일은 다시 Commit할 대상이 아닙니다.

| 역할 | 주요 파일 |
| --- | --- |
| 진입·목차·강의 | `slides.md`, `chapters/01-*.md`…`chapters/12-*.md` |
| 공통 화면 | `styles/index.css`, `global-bottom.vue`, `components/QuizReveal.vue`, `components/StageCaption.vue` |
| 설명 시각화 | `RippleCarryDemo.vue`, `LatchWaveformDemo.vue`, `SetupWalkthrough.vue`, `HoldWalkthrough.vue`, `SramOperation.vue` |
| Lab 시각화 | `LogicGateSimulator.vue`, `FullAdderSimulator.vue`, `SetupTimingSimulator.vue`, `GateSymbol.vue`, `FullAdderDiagram.vue`, `SetupTimeline.vue` (`components/`) |
| 계산·검증 | 기존 `lib/logic.mjs`, 새 `lib/presentation.mjs`, `tests/presentation.test.mjs`, `scripts/check-content.mjs`, `scripts/check-build.mjs` |
| 기록 | `docs/presenter-review.md`, `docs/browser-qa.md`, `docs/implementation-status.md` |

이번 마감에서 원격과 비교한 실제 미반영 차이는 배포 결과를 추가한 `docs/implementation-status.md`, `docs/presenter-review.md` 두 개였습니다. 여기에 새 `docs/SESSION_HANDOFF.md`를 더한 **문서 3개만** 정리 Commit 대상으로 지정했습니다. 애플리케이션 소스는 수정하지 않았습니다.

## 테스트와 빌드 결과

| 검사 | 이번 마감 결과 |
| --- | --- |
| `npm test` | PASS, 12/12 |
| `npm run check:content` | PASS, 12 chapters / 93 slides / 37 aliases |
| `npm run build -- --base /lecture/` | PASS, `--without-notes`, 4.77초 |
| `npm run check:build -- /lecture/` | PASS, index.html / SPA fallback / 17개 script·style·image 참조 |
| `git diff --check` | PASS, 문서 작성 후에도 재확인 |
| lint | 미실행: package.json에 lint script가 없습니다. 새 lint 도구를 추가하지 않았습니다. |
| `npm ci` | 이번 문서 마감에서는 미재실행. 이전 로컬/기능 CI에서 710 packages 설치 PASS. 의존성 변경 없음. |
| Playwright | 이전 기능 검증 PASS, 이번 문서 마감에서는 미재실행. 아래 범위를 보존합니다. |

이전 Playwright 검증: 1920×1080 / 1366×768 / 1280×720, 전체 93장의 초기·최종 상태 342개 촬영, 여백 수정 9개 재검사, 최종 대표 화면 45개와 마지막 신호 표기 3개 검사입니다. Quiz 12개, 설명 동작 9개, Gate 24조합, FA 8조합, Timing 64개 corner와 0 ns 경계, 음수 skew/slack, Reset/Tab/Space/마우스, 목차/alias/역방향/전체 화면/Overview/Presenter가 통과했습니다. 로컬 console/404/KaTeX/Mermaid/SVG 오류는 0입니다.

검사·이미지·도구 기록은 ignored `output/`에 있습니다. 새 checkout에는 없을 수 있습니다. 기록 유무를 확인하고, 없으면 [browser-qa.md](browser-qa.md)의 절차로 재현하세요. [presenter-review.md](presenter-review.md)의 Before/After 링크도 로컬 output 전용입니다.

## Commit, Push, Git 상태

- 기능 Commit: [`b73e882b148d65881a1f9ae1c809609f34245c43`](https://github.com/tacona1016/lecture/commit/b73e882b148d65881a1f9ae1c809609f34245c43), 기능 파일 35개, main 반영 확인 완료.
- 이전 CI 복구 Commit: `9984d36bc07aff78ef47a842981fcc8e5e7c158b`입니다. 둘을 새 변경으로 다시 반영하지 마세요.
- 이번 문서 Commit의 원고 작성 시점 SHA/Push 최종 결과는 **미확인**이며, 반영 후 최종 작업 보고에 실제 SHA를 남깁니다. [이 파일의 원격 이력](https://github.com/tacona1016/lecture/commits/main/docs/SESSION_HANDOFF.md)에서 정리 Commit을 찾을 수 있습니다. 원격 main에 이 문서와 문서 3개 변경이 존재하면 다시 Commit/Push하지 마세요.
- 문서만 변경하므로 정리 Commit은 `[skip ci]`를 사용해 기능 사이트를 재배포하지 않습니다. Workflow 자체는 변경하지 않습니다. [GitHub 공식 동작](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/skip-workflow-runs)을 기준으로 합니다.
- 로컬 `.git`은 쓰기 제한으로 HEAD가 initial `1d4cf1be13912196bdc56d78e62c7385e9849797`에 남아 있습니다. 따라서 이미 원격 반영된 파일도 `M`/`??`로 표시됩니다. 원격과 비교 전에는 모두 새 변경으로 취급하지 마세요.
- 마감 시작 시 `git status`의 40개 파일 중 38개는 원격 main과 Git blob SHA가 같았습니다. 나머지는 위 배포 결과 문서 2개였습니다.
- 이 환경의 GitHub 반영은 연결된 GitHub 도구로 tree/commit을 만들고, 예상 main SHA를 지정해 **force=false**로 fast-forward합니다. 로컬 `.git` 쓰기 제한을 바꾸거나 우회하지 않습니다. 기존 기록을 reset/rebase/force-push하지 않습니다.
- 이전 `gh auth status`는 인증 실패, 직접 네트워크 조회는 차단됐습니다. 이번 마감에서 gh 인증을 다시 변경하지 않았으며 현재 CLI 인증 상태는 미확인입니다. 연결 도구로는 원격 main 읽기가 성공했습니다.

## 배포 상태와 남은 작업

- GitHub Pages 기능 배포: [Actions Run 42378565373](https://github.com/tacona1016/lecture/actions/runs/42378565373), Build `128421148091` / Deploy `128421246024` 모두 success입니다.
- Deploy 로그: `2026-11-07T13:49:45.7441569Z Reported success!`. 대상 URL은 https://tacona1016.github.io/lecture/ 입니다.
- 공개 URL의 실제 UI는 **미확인**입니다. 마지막 Playwright 접속은 `net::ERR_NETWORK_ACCESS_DENIED`, 별도 web 도구도 접근 불가였습니다. 배포 실패로 해석하거나 근거 없이 코드를 고치지 마세요.
- 알려진 미완료 기능은 없습니다. 남은 확인은 네트워크가 허용된 브라우저에서 Footer 총 93장, 목차 12개, chapter alias 직접 접속/새로고침, 퀴즈/실습 동작을 확인하는 것입니다.
- 실제 교실 프로젝터의 대비·한글 글꼴·발표 키보드 검증은 미확인입니다.
- Supabase: 프로젝트에서 사용하지 않으며 관련 코드/설정 변경과 migration 적용은 없습니다. 외부 계정·리소스 상태는 미확인입니다.
- Vercel: 이 프로젝트의 배포 대상이 아니며 관련 설정/배포 변경은 없습니다. 외부 Vercel 계정·프로젝트 상태는 미확인입니다.

## 다음 세션의 첫 작업과 재개 순서

1. 이 문서와 `AGENTS.md`를 읽고 현재 cwd/브랜치/Git 상태를 확인합니다. `CODEX_PROMPT.md`는 원래 요구사항, 현재 고도화 결과는 이 문서와 presenter-review를 함께 봅니다.
2. **원격 main과 이 문서의 파일 이력부터 조회**합니다. 일반 gh가 가능하면 아래 GET 명령을 사용하고, 차단되면 연결 GitHub 도구의 동일 API를 사용합니다. 로컬 initial HEAD만 보고 새 작업 여부를 판단하지 마세요.

   ```powershell
   git status --short
   git diff --stat
   gh api repos/tacona1016/lecture/git/ref/heads/main
   gh api 'repos/tacona1016/lecture/commits?path=docs/SESSION_HANDOFF.md&per_page=1'
   ```

3. 네트워크가 허용되면 공개 URL을 검증하고 결과를 기록합니다. 동일한 환경 차단이 반복되면 미확인으로 남깁니다. 이미 성공한 기능 Commit/CI를 반복 Push하지 마세요.
4. 로컬 재현이 필요할 때만 아래 명령을 사용합니다. 새 checkout/의존성 변경 시 `npm ci`를 먼저 실행합니다.

   ```powershell
   npm test
   npm run check:content
   npm run build -- --base /lecture/
   npm run check:build -- /lecture/
   npm run preview -- --base /lecture/ --port 4180
   ```

5. 이후 개발은 사용자가 새로 지정한 범위에서 시작합니다. 교육 슬라이드/수식/시뮬레이션을 바꾸면 `.agents/skills/slidev-seminar/SKILL.md`와 설치된 Playwright workflow를 따릅니다. 실제 Actions 실패 시 `gh-fix-ci`와 실제 로그를 사용합니다.

## 재개 시 주의 사항

- `git clean`, reset, 파일 삭제로 dirty 상태를 정리하지 마세요. 다른 변경은 보존하고 원격 tree와 파일별로 비교합니다. 로컬 Git 동기화가 필요하면 쓰기 가능한 일반 환경에서 기존 변경을 먼저 백업·비교해야 합니다.
- `output/`, `dist/`, `node_modules/`, 로컬 발표 메모와 환경 파일은 Commit하지 않습니다. 노트가 없는 공개 build의 Presenter Mode에 비공개 메모가 있다고 가정하지 마세요.
- 기본 chapter alias와 12개 순서, 기존 `lib/logic.mjs`, SRAM 소자 연결·BL/BLB 극성, skew 부호를 함부로 바꾸지 않습니다.
- 테스트 규칙 완화, `npm audit fix --force`, 위험한 major update, 새 Backend/DB/LMS/대형 simulator를 이 정리 작업의 연장으로 시작하지 않습니다.
- 문서 3개를 원격 저장하고 결과를 확인한 뒤 이 세션은 종료합니다. 추가 기능 개발은 별도 요청을 기다립니다.
