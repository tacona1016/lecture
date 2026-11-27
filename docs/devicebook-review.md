# DeviceBook Design Adoption — 2026-11-27

## A. 참고 사이트 분석

관찰과 프로젝트 규칙은 [design-reference.md](design-reference.md)에 구분했습니다. [홈](https://semi.euiyun.com/device/), [Crystal](https://semi.euiyun.com/device/chapters/crystal.html), [MOSFET](https://semi.euiyun.com/device/chapters/mosfet.html)의 공개 문서를 읽었습니다. 실제 Chrome은 세 URL 모두 `ERR_NETWORK_ACCESS_DENIED`였으므로 원본 CSS 수치·화면·실행 UI는 미검증입니다.

채택한 것은 목적·시각 자료·수식·조작·해석·퀴즈의 구분과 예측/목표 활동입니다. 스크롤 본문, sidebar, 3D, 추가 대형 simulator, 외부 코드·그림·본문은 가져오지 않았습니다. 현재 저장소에 맞춰 독자적으로 구현했습니다.

## B. 영구 규칙 변경

- [AGENTS.md](../AGENTS.md): Presentation Design Reference, primary reference/재사용 pattern/필수 실제 브라우저 QA/비복제/향후 변경 정책을 추가했습니다.
- [기존 Skill](../.agents/skills/slidev-seminar/SKILL.md): description 및 Read Rules→Select Pattern→Apply System→Engineering Accuracy→Presentation QA→Report를 확장했습니다. 기존 기술 검증 규칙은 전체 보존했습니다. 보호 경로여서 준비한 수정안을 사용자가 복사했고 실제 파일 일치를 확인했습니다. 새 Skill은 생성하지 않았습니다.
- [design-reference.md](design-reference.md): 요청한 14개 항목, 확인 범위·한계, 색상/type/spacing/panel/회로/수식/Lab/Quiz/접근성/저작권/신규 작성 체크리스트를 기록했습니다. 외부 사이트가 바뀌어도 이 기준은 유지합니다.

## C. 슬라이드·실습 개선

| 파일 | 결과 |
| --- | --- |
| `styles/index.css` | Warm 팔레트 유지. 8/16/24/32px 간격, objectives/회로/수식/해석/Quiz 구획을 공통화 |
| `slides.md` | Cover 설명 흐름, Start와 대상 설명 구분. 목차 번호·focus/hover·학습 경로 개선 |
| `chapters/02-boolean-algebra.md` | 수식/질문 병렬, 회로·진리표·설계 함의 연결, Gate Predict |
| `chapters/04-karnaugh-map.md` | 지도와 α/β 해석 2열, 정확한 그룹 강조, 결과 수식 패널 |
| `chapters/05-adders.md` | 기존 Full Adder Lab에 Predict 연결 |
| `chapters/09-timing-sta.md` | setup 수식 패널과 기존 Timing Lab의 Challenge |
| `components/LearningPrompt.vue` | 공유 question/첫 클릭 answer 또는 goal. 별도 Vue 상태 관리 없음 |
| `components/*Simulator.vue` 3개 | 기존 입력·계산·Reset 유지. WHY/MODEL 분리. Timing Arrival/Required를 결과 행으로 통합 |
| `scripts/check-content.mjs` | 기존 검사 유지. Lab의 2단계/prompt/answer·goal/inert/aria-hidden 검사를 추가 |
| `docs/browser-qa.md`, `implementation-status.md`, `SESSION_HANDOFF.md` | 실제 결과, 상태와 재개 절차 기록 |

공통 스타일은 12개 chapter opening과 나머지 회로·Quiz에도 적용됩니다. Adder/Timing/SRAM은 기존 경로·단계를 재사용하고 프레임/현재 단계/모델 한계를 구분했습니다. Chapter 12 Markdown과 SVG는 byte 단위로 보존했습니다.

Lab은 초기 질문/목표 → 1클릭 정답·실습 → 2클릭 WHY입니다. 초기 컨트롤은 inert이며, 역방향 이동에서도 숨김이 복원됩니다. 기존 12개 Quiz의 문제→정답→해설은 유지합니다.

### Before / After

기존 파일 202개를 `output/devicebook-baseline/`에 hash와 함께 보존했습니다. 새 Before 39개, 최종 After 477개를 캡처했습니다. [나란히 보기 HTML](../output/playwright/devicebook-comparison.html)은 로컬 검토용입니다.

| 대표 화면 (1280×720) | Before | After |
| --- | --- | --- |
| Cover | [Before](../output/playwright/devicebook-before-1280-1-0.png) | [After](../output/playwright/devicebook-after-1280-001-s0.png) |
| Contents | [Before](../output/playwright/devicebook-before-1280-toc-0.png) | [After](../output/playwright/devicebook-after-1280-002-s0.png) |
| Boolean opening | [Before](../output/playwright/devicebook-before-1280-ch02-0.png) | [After](../output/playwright/devicebook-after-1280-010-s0.png) |
| K-map | [Before](../output/playwright/devicebook-before-1280-27-0.png) | [After](../output/playwright/devicebook-after-1280-027-s0.png) |
| Adder | [Before](../output/playwright/devicebook-before-1280-op-ripple-6.png) | [After](../output/playwright/devicebook-after-1280-036-s6.png) |
| Timing | [Before](../output/playwright/devicebook-before-1280-op-setup-7.png) | [After](../output/playwright/devicebook-after-1280-063-s7.png) |
| SRAM | [Before](../output/playwright/devicebook-before-1280-op-sram-read-4.png) | [After](../output/playwright/devicebook-after-1280-087-s4.png) |
| Quiz | [Before](../output/playwright/devicebook-before-1280-quiz-ch02-2.png) | [After](../output/playwright/devicebook-after-1280-017-s2.png) |
| Gate Lab | [Before](../output/playwright/devicebook-before-1280-lab-gates-0.png) | [After 2클릭](../output/playwright/devicebook-after-1280-016-s2.png) |
| Full Adder Lab | [Before](../output/playwright/devicebook-before-1280-lab-adder-0.png) | [After 2클릭](../output/playwright/devicebook-after-1280-035-s2.png) |
| Setup Lab | [Before](../output/playwright/devicebook-before-1280-lab-timing-0.png) | [After 2클릭](../output/playwright/devicebook-after-1280-068-s2.png) |

추가: [Boolean circuit](../output/playwright/devicebook-after-1280-015-s0.png), [Predict 초기 상태](../output/playwright/devicebook-after-1280-016-s0.png), [Challenge 초기 상태](../output/playwright/devicebook-after-1280-068-s0.png). DeviceBook 원본 화면 캡처가 아닙니다.

## D. 실제 검증 결과

| 검사 | 결과 |
| --- | --- |
| `npm ci` | PASS · 711 packages, dependency/lockfile 변경 없음 |
| `npm test` | PASS · 12/12, 기존 모든 계산 테스트 |
| `npm run check:content` | PASS · 12 chapters / 93 slides / 37 aliases, 새 검사 포함 |
| `npm run build -- --base /lecture/` | PASS · Slidev 53.1.0, Node 24.20.0, `--without-notes` |
| `npm run check:build -- /lecture/` | PASS · 17 entry references, index/404 SPA fallback |
| Playwright 전체 | PASS · 1920×1080 / 1366×768 / 1280×720, 각 159상태 = 477화면. 모든 슬라이드·공개 단계 및 후진 |
| 실습/Quiz | PASS · 각 해상도 Gate 24 / FA 8, Quiz 12개 0→1→2→1→0, 6 sliders/Reset/keyboard, ±skew/0 ns/violation. 64 timing corner 및 음수 capture/required |
| 새 학습 흐름 | PASS · 3 Lab × 3해상도. 초기 정답/Tab 차단, 상태 유지/WHY 복원, 위반→0 ns PASS 목표 달성 |
| 발표 조작 | PASS · 기존 operation 9종 복원/reload, Start/12TOC/12alias reload/Footer/방향키/전체 화면/overview/Presenter/빈 notes |
| 수식/다이어그램 | PASS · 전체 KaTeX/SVG/Mermaid. Shadow DOM 24화면 대비·Noto, K-map 16셀/그룹/Gray × 3해상도 |
| 폰트 | PASS · CDP 제목 93개 및 한글 396종 custom Noto, 표/버튼/SVG/Mermaid Noto, KaTeX_Math 보존 |
| Font assets | PASS · 로컬 WOFF2 124개/CSS URL 183개, swap/unicode-range/OFL 일치, CDN 0 |
| 화면/대비 | PASS · 최종 clipping/주요 영역 겹침/contrast/math/SVG/Mermaid 오류 0. 새 label 9화면도 4.5:1 이상. 대표 화면 직접 검토 |
| Console/network | PASS · 최종 전체 오류/404/외부 실행 요청 0 |
| 보존 | PASS · 기존 수식/routes/titles/기존 reveal, 계산·입력 script, lib/tests/workflow/dependency/8 SVG 보존 |
| 공개 산출물 | PASS · source/doc/private note marker 미포함, `/lecture/`의 CSS/JS/SVG/font 경로 |
| Lint | 미실행 · 기존 lint script 없음 |
| Git diff | PASS · `git diff --check`, 기존 CRLF→LF 안내만 발생 |
| 이번 Actions/배포 | PASS · [Run 46004225555](https://github.com/tacona1016/lecture/actions/runs/46004225555), Build/Deploy 모두 success |

원자료: [검증 JSON](../output/devicebook-validation.json), `output/devicebook-{test,content,build,artifact}.log`, `output/devicebook-preservation.json`, `output/playwright/devicebook-*-report.txt`와 PNG입니다. output은 기존 ignore 정책에 따라 Git/Pages에 포함하지 않습니다. 장기 증거 보관은 별도로 수행합니다.

개발 중 Boolean 하단 설명, Full Adder 프레임 여유, Timing Footer 간섭을 레이아웃으로 해결했습니다. 새 브라우저 세션에서 전체 477화면을 검사했습니다. 마지막 Full Adder WHY 문구에 예측 조건 111을 명시한 뒤 production build/check:build와 해당 9화면(3단계 × 3해상도)을 재검사했고 PASS였습니다. 검증 JSON은 이 재검사 결과를 반영합니다. 최초 exploratory 결과와 최종 결과를 구분합니다.

## E. 향후 운영과 남은 항목

- 새 슬라이드는 주 pattern을 선택하고 공통 토큰/패널/LearningPrompt/QuizReveal 및 기존 Lab을 우선합니다. 가이드와 Skill의 6단계 workflow로 기술 검증과 실제 발표 QA를 수행합니다.
- 알려진 로컬 기능/시각 오류는 없습니다. 실제 교실 프로젝터와 원본 DeviceBook 실행 UI는 미검증입니다.
- 사용자 명시 승인 후 [Commit 3f76087](https://github.com/tacona1016/lecture/commit/3f76087fc3ba93330ca88aa15334771a976c9179)을 main에 정상 fast-forward 반영했습니다. [Actions 46004225555](https://github.com/tacona1016/lecture/actions/runs/46004225555)는 completed/success이며 Build 140523213942/Deploy 140523487759 모두 success입니다. Deploy success 로그는 2026-11-27T13:07:12.8865010Z입니다.
- 공개 주소는 https://tacona1016.github.io/lecture/ 입니다. 배포 후 실제 Chrome 재접속은 ERR_NETWORK_ACCESS_DENIED, 별도 웹 도구도 접근 불가였으므로 공개 UI는 미검증입니다. CI 로그는 `output/devicebook-ci-{build,deploy}.log`, 배포 메타데이터는 `output/devicebook-deployment.json`에 보존합니다. 후속 문서 Commit은 `[skip ci]`로 앱 소스를 유지합니다.
- `.git`은 쓰기 보호되며 오래된 initial HEAD가 남아 있습니다. 기존 M/??를 이번 변경으로 단정하거나 reset/clean하지 않습니다. Supabase/Vercel/DB/migration 변경은 없습니다.
