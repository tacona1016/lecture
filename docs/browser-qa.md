# Browser QA — Playwright CLI

## 운영 배포 확인 · 2026-12-03

[Actions Run 46972017449](https://github.com/tacona1016/lecture/actions/runs/46972017449)의 Build/Deploy와 Pages 서비스 배포 성공을 확인했습니다. 공개 포털·Logic·Intro URL은 실제 Chrome과 웹 도구에서 접속을 시도했으나 실행 환경의 ERR_NETWORK_ACCESS_DENIED로 차단됐습니다. 운영 UI 검증은 미완료입니다. 원시 결과와 접근 오류 화면은 output/playwright/production-live.txt 및 production-*-access.png에 보관했습니다. 아래 Dynamic QA는 로컬 통합 산출물 검증 기록입니다.


## Dynamic Personal Intro · 2026-12-02

Before 15화면을 보관하고 새 9장을 /lecture/let-me-introduce/에서 검증했습니다. Claude Artifact는 Chrome에서 ERR_NETWORK_ACCESS_DENIED였습니다.

- 1920×1080, 1366×768, 1280×720에서 30개 상태와 초기·중간·완료 84개 캡처를 검사했습니다. 실제 Noto 75개 표본, 한글 45개 표본, 이미지 10개 경로가 정상입니다.
- 타임라인 선택·Reset, 취미·가족 사진 확대·닫기·초점 복원, 관심사 키보드 선택, 철학 전진·후진, 빠른 탐색과 재진입, Presenter·전체 화면·동작 줄이기를 확인했습니다. 390px에서는 첫 화면 접근과 가로 넘침을 확인했습니다.
- 잘림·주요 겹침·텍스트 대비·이미지 오류·콘솔·Promise 거절·404·외부 자산·base 이탈 문제는 0건입니다. 반복 탐색 세 주기에서 이벤트 리스너 수가 동일했습니다.
- 별도 RAF 계측은 첫 로드 1초 동안 14회, 이후 안정화 표본 5개에서 각각 0회였습니다. actions 결과의 inlineRAF null은 QA 초기화 오류이므로 별도 dynamic-idle.json을 기준으로 합니다.
- Headless Chrome의 짧은 탐색 표본에서 프레임 간격 p95는 17ms, 50ms 초과 표본은 0개였습니다. 메인 스레드 작업 표본은 활성95ms·정지16ms입니다.
- 첫 화면 검토에서 철학의 배경 도형과 글자 겹침을 보정하고 경력 카드 강조를 개선했습니다. 그 수정 이후 빌드와 전체 검사를 수행했습니다.
- 원시 결과는 output/playwright/dynamic-{screens,actions,idle}.json, 요약은 dynamic-qa-summary.json입니다. [최종 장면 모음](../output/playwright/dynamic-overview.png)과 [모션 GIF](../output/playwright/dynamic-motion.gif), [편집 안내](DYNAMIC_PERSONAL_INTRO.md)를 참고하세요.
- 운영 사이트의 이번 개편은 배포 후 검증할 항목입니다.

## Cinematic Intro · 2026-12-02

통합 dist를 strict preview의 `/lecture/`에서 열고 실제 Chromium으로 검사했습니다. 포털의 Intro 카드를 키보드로 열어 1920×1080, 1366×768, 1280×720에서 각각 9장의 alias에 직접 진입하고 새로고침했습니다. 장면당 진입·중간·정지 상태를 캡처했습니다. CDP로 진입 모션의 재생 속도를 낮춰 초기 프레임을 관찰한 뒤 원속도로 중간·최종 상태를 확인했습니다.

- 최종 81개 캡처에서 제목과 조작부의 캔버스 이탈, 깨진 이미지, 콘솔 오류, 실패 응답, 외부 자산 요청이 없었습니다. 제목의 실제 Noto 웹폰트를 확인했습니다. 첫 검토 뒤 어두운 장면의 조형 하단 대비와 글자 순차 진입을 개선했습니다.
- 클릭·Space·Enter·방향키·Esc, 카드 상세 닫기 후 초점 복원, 노드 선택, 목표 단계 전진·후진, 모션 중 연속 방향키 이탈과 재진입, 전체 화면, Presenter 및 동작 줄이기 모드를 확인했습니다. 모바일은 390×844에서 첫 화면 진입과 가로 스크롤 유무를 확인했습니다.
- 활성 장면이 정지한 뒤 측정한 CSS 애니메이션 수는 0이었습니다. 세 번의 탐색 주기에서 window/document 이벤트 리스너 수가 증가하지 않았습니다. 1366×768 headless Chrome 탐색 표본의 프레임 간격 p95는 17ms였고 50ms를 넘은 표본은 0개였습니다. 이 수치는 해당 브라우저와 짧은 탐색 구간에서의 측정입니다.
- 브라우저 응답에만 임시 QA 데이터를 넣어 긴 목록의 다음 페이지, 소개·연락처 출력, 갤러리 이미지의 강의 base를 검증했습니다. 통합 빌드에서 기존 Logic Gate 실습도 조작했습니다.
- 로컬 증거는 `output/playwright/cinematic-{screens,actions}.json`, `cinematic-authoring.txt`, `cinematic-*-{entry,mid,settled}.png`입니다. [장면 모음](../output/playwright/cinematic-overview.png) · [실제 화면 GIF](../output/playwright/cinematic-motion.gif)

## Let Me Introduce — 2026-12-01 (최신 추가 프로젝트)

- Root npm ci/test/check:content/build/check:site PASS. 통합 artifact는 portal + Logic + Intro, 461개 HTML/CSS 참조를 포함합니다. 기본 preview는4173이며 이번 실제 검증은 npm run preview -- --port 4193에 해당하는 strict server를 사용했습니다. 주소: http://127.0.0.1:4193/lecture/ , /lecture/logic/#/1 , /lecture/let-me-introduce/#/1.
- 1920×1080 /1366×768 /1280×720에서 Intro6장×3=18화면/alias18새로고침 PASS. 표지 텍스트는 Let Me Introduce만, 빈5장은 각 layout childElementCount=0입니다. placeholder/개인 정보/Logic footer·컴포넌트가 없습니다.
- Portal2개 실제 카드/Intro 링크/키보드 Enter, 좌우 전진·후진, 전체 화면 shortcut, Presenter route, 실제 custom Noto CDP 및 한글 subset load PASS. 표지52px/980canvas/16:9 설정, Warm Ivory/Dark Slate/Teal, clipping/overflow0을 확인했습니다. 대표 PNG도 실제로 열어 검토했습니다.
- 기존 Logic53소스 byte 동일 상태에서 통합 산출물을 다시 검증했습니다. 93장/모든 reveal ×3해상도477화면 PASS; clipping/주요겹침/contrast/KaTeX/SVG/Mermaid/깨진이미지/중복SVG ID0, 역방향 복원 PASS, 제목93개 실제custom Noto PASS.
- Gate24/FullAdder8/Quiz12 각3해상도, Timing6슬라이더·키보드·±skew·0ns·음수slack·Reset·64corner PASS. 콘솔 오류/네트워크404/실패/외부요청0이며 Intro의 다른강의 자산참조0입니다.
- CLI 재실행 예: playwright-cli.cmd -s=intro open http://127.0.0.1:4193/lecture/ --config=output/playwright/repair.config.json 후 run-code --filename output/playwright/intro-ui.cjs. 아래 기존 환경 변수/Chrome workaround를 유지합니다. 재검증 로직은 intro-logic-behavior.cjs와 intro-logic-audit-all.cjs입니다.
- Before portal/Logic6화면, After Intro18/Logic477/portal3화면: output/playwright/intro-*.png. [비교 HTML](../output/playwright/intro-comparison.html), output/intro-validation.json 및 [구현/편집 안내](LET_ME_INTRODUCE.md)를 참고합니다.
- lint script 없음. 이번 추가 기능의 원격 Actions/Pages는 미실행/미검증이며 로컬 성공과 구분합니다. 기존 legacy 전체 경로 검증은 아래 이전 Monorepo QA 이력이며 해당 routing 소스는 이번 작업에서 변경하지 않았습니다.


## Monorepo migration — 2026-11-30 (현재 경로)

- Root `npm ci && npm test && npm run check:content && npm run build && npm run check:site` 후 `npm run preview -- --port 4192`로 strict static server를 실행합니다. 포털은 `http://127.0.0.1:4192/lecture/`, Logic은 `http://127.0.0.1:4192/lecture/logic/#/1`입니다.
- Preview는 GitHub Pages 관련 동작을 재현하기 위해 missing path를 root404 HTML/HTTP404로 전달합니다. 무조건200 SPA rewrite로 deep-link 성공을 위장하지 않습니다. JS 호환 모듈의 allowlist 이동과 알려지지 않은 경로의404 유지를 각각 검사합니다.
- 실제 전체 Logic 93장/전 공개 단계 × 1920×1080,1366×768,1280×720 =477화면 PASS. Clipping/겹침/contrast/math/SVG/Mermaid/console/정상URL asset404/외부 요청0. hash 직접 진입 후 reload하여 초기 상태를 검증했고 reveal 정·역방향을 확인했습니다.
- Portal3해상도 카드→Logic/키보드/실제 Noto/대비min5.52/overflow PASS. Chapter aliases12×3=36 reload PASS. legacy44사례(실제alias37+경계숫자+prefix/presenter/click-query), root hash 변환, unknown/future7경로 PASS. 이 시나리오의51 document404는 예상이며 asset404는0입니다.
- Gate24/FA8 전 조합을 각 해상도에서, timing64corner/±skew/0ns/Reset/6slider/Tab/Space/마우스, Quiz12/operation9/학습flow/목차/전체화면/Presenter/빈 notes PASS.
- 제목93개·한글396종 및 SVG/표/버튼/Mermaid custom Noto, 수식 KaTeX_Math PASS. Mermaid Shadow DOM24화면, K-map16셀/group/Gray 검증도 PASS.
- 기존 CLI 환경/repair.config.json을 그대로 사용했습니다. 예: `playwright-cli.cmd -s=mono run-code --filename output/playwright/monorepo-audit-1920.cjs`. 다른 해상도와 monorepo-{routes,behavior,learning,stages,navigation,access,font-coverage,mermaid,map,typography}.cjs가 세부 검사입니다.
- Before39/After477 및 portal PNG는 output/playwright/monorepo-*.png, [비교 HTML](../output/playwright/monorepo-comparison.html), 최종 결과는 output/monorepo-validation.json입니다. [구조/명령/제한](MONOREPO_MIGRATION.md)을 참고합니다.
- 이번 변경은 원격 미반영입니다. 실제 GitHub Pages의404·공개 UI와 새 Actions Run은 배포 승인 후 검증해야 합니다. 아래 섹션의 옛 /lecture/ Slidev 경로는 이전 이력입니다.

## DeviceBook design adoption — 2026-11-27

- 상세 결과: [devicebook-review.md](devicebook-review.md), 영구 기준: [design-reference.md](design-reference.md).
- 실제 Chrome/Playwright production preview `http://127.0.0.1:4181/lecture/`: 93장, 모든 공개 상태 × 3해상도, 총 477화면 PASS. 최종 clipping/주요 영역 겹침/contrast/math/SVG/Mermaid/console/404/외부 요청 오류 0.
- 각 해상도 Gate 24 / FA 8, Quiz 12, ±skew/0 ns/음수 slack/6 sliders/Reset, 64 timing corners, 기존 operation 9종 복원, 12 TOC/alias reload/전체 화면/Presenter PASS.
- 새 Predict/Challenge 0→1→2→1→0, 초기 inert/Tab 차단, 입력 유지/WHY 복원, 위반→0 ns PASS 달성 PASS.
- CDP 제목 93개와 한글 396종, SVG/표/버튼/Mermaid custom Noto, KaTeX_Math 보존. WOFF2 124/CSS URL 183개 로컬 base/OFL 검사 PASS.
- Before 39개, After 477개: `output/playwright/devicebook-{before,after}-*.png`. 마지막 Full Adder WHY의 조건 명시 후 9화면을 재검사해 통과했습니다. [비교 HTML](../output/playwright/devicebook-comparison.html), `output/devicebook-validation.json`, `output/playwright/devicebook-audit-verified.json`에 최종 결과를 반영했습니다.
- 기존 CLI 방식 사용. workspace daemon/registry/browser 경로와 repair.config.json, `playwright-cli.cmd -s=deviceqa run-code --filename output/playwright/devicebook-audit-1920.cjs` (1366/1280 별도 파일). 세부 검사는 `devicebook-{behavior,learning,stages,navigation,access,font-coverage,mermaid,map,typography}.cjs`. 재실행 전 최신 production build를 준비합니다.
- 원격 배포: Commit `3f76087fc3ba93330ca88aa15334771a976c9179`, [Run 46004225555](https://github.com/tacona1016/lecture/actions/runs/46004225555) Build/Deploy success. 배포 후 https://tacona1016.github.io/lecture/ Chrome 접근은 ERR_NETWORK_ACCESS_DENIED, 웹 도구도 접근 불가였습니다. 공개 UI는 미검증입니다. `devicebook-deployed-access.png`에 오류 화면을 보관했습니다.
- 참조 사이트 세 URL의 실제 browser 접근도 ERR_NETWORK_ACCESS_DENIED였습니다. 공개 문서만 확인했으며 원본 실행 UI는 미검증입니다. 로컬 477+9화면 PASS, GitHub 배포 success, 공개 UI 미검증을 구분합니다.

실제 Slidev production build를 대상으로 실행합니다. SVG 단독 렌더링은 전체 슬라이드 검증을 대신하지 않습니다.
스크린샷·JSON 결과는 `output/playwright/`에 저장하며 Git에는 포함하지 않습니다.

## 준비

1. `npm ci`, `npm test`, `npm run check:content`가 통과해야 합니다.
2. `npm run build -- --base /lecture/`를 실행합니다.
3. 별도 터미널에서 `npm run preview -- --base /lecture/`를 실행합니다.
4. 설치한 Playwright CLI를 사용합니다. Windows에서는 `playwright-cli.cmd`가 실행 정책 충돌을 피합니다.

```powershell
playwright-cli.cmd open http://127.0.0.1:4173/lecture/ --browser=chrome
playwright-cli.cmd resize 1920 1080
playwright-cli.cmd snapshot
```

Snapshot의 실제 ref로 Start와 각 chapter를 클릭합니다. 각 이동 후 snapshot을 갱신하세요.
각 chapter의 제목·목표·번호를 확인하고 Contents로 되돌아옵니다. 12개 모두 확인합니다.
←/→로 이전/다음 이동을 확인하며 lab 내부의 방향키가 Slidev로 전달되지 않는지 확인합니다.

## 전체 화면 검사

- 실제 슬라이드 container의 경계와 내부 텍스트·수식·표·SVG 경계를 비교합니다.
- 각 93장에 대해 clipping·겹침·한글 글꼴·수식·Mermaid를 확인합니다.
- 1920×1080, 1366×768, 1280×720에서 반복합니다.
- `?clicks=0`과 마지막 공개 상태를 모두 확인합니다. Footer 위 8 screen px까지 안전 여백을 확인합니다.
- Quiz는 질문만 → 정답 → 근거 → 정답 → 질문만으로 이동하며 opacity와 aria-hidden, 위치를 확인합니다.
- 회로 동작은 각 단계에서 SVG 신호·값을 확인하고, 다음 슬라이드에서 ←로 돌아와 최종 상태가 복원되는지 확인합니다.
- Gate diagram의 NOT bubble과 SRAM의 6T 연결·WL·BL/BLB를 확인합니다.
- 콘솔 오류 및 실패한 network response가 없어야 합니다.
- root `/` build와 prefix `/qa-course/` build를 모두 확인합니다.
- alias 직접 접속/새로고침, local SVG/CSS/JS 경로를 검사합니다.
- Presenter와 전체 화면·Overview도 기본 Slidev 기능으로 확인합니다. 공개 build의 Notes는 비어 있어야 합니다.
- Footer 중앙 Contents를 실제 클릭합니다. 왼쪽 아래 기본 도구막대가 클릭을 가로막지 않아야 합니다.

```powershell
playwright-cli.cmd screenshot --filename output/playwright/contents-1920.png
playwright-cli.cmd resize 1366 768
playwright-cli.cmd screenshot --filename output/playwright/contents-1366.png
playwright-cli.cmd console error
playwright-cli.cmd network
```

## 실습 검증

Gate: 각 gate에서 00, 01, 10, 11을 토글하고 Y와 표시된 진리표를 대조합니다(24조합).
Adder: A/B/Cin 8조합에서 `2*Cout+Sum=A+B+Cin`을 대조합니다.
Timing: 기본값 slack=+0.5 ns, skew=+0.5에서 +1.0 ns, skew=−0.5에서 0.0 ns PASS,
skew=−0.6에서 −0.1 ns VIOLATION을 확인합니다. 입력 slider의 step은 0.1 ns입니다.
각 실습 Reset·Tab·Space·Arrow 키 조작을 확인합니다.

Timing은 6개 slider의 min/max 64조합에서 수치·SVG 좌표·라벨 경계도 검사합니다. 음수 capture/required를 포함해야 합니다.
Gate의 논리 기호·active truth row·수식·Y, Adder의 block·Sum/Cout도 같은 입력에서 일치해야 합니다.
CLI의 `run-code`는 전체 93장 스캔과 전 조합 검사를 자동화할 때 사용할 수 있습니다.
Slidev는 방문한 슬라이드를 DOM에 보존할 수 있으므로 locator는 현재 보이는 layout 또는 정확한 lab region에 제한합니다.
일반 클릭은 먼저 최신 snapshot을 얻고 실제 ref를 사용합니다. `@playwright/test` 의존성은 추가하지 않습니다.

## 현재 결과

실행 결과와 차단 원인, 다음 재개 명령은 [implementation-status.md](implementation-status.md)에 기록합니다.
2026-11-07 presenter 고도화의 검증 범위·스크린샷·수정 이력은 [presenter-review.md](presenter-review.md)에 기록합니다.

## Warm Technical migration 검증

현재 테마는 Warm Ivory / Deep Teal / Noto Sans KR Variable입니다. [전체 결과와 Before/After](WARM_TECHNICAL_MIGRATION.md)를 참조하세요.

- 전체 93장의 모든 click 단계와 역방향을 세 해상도에서 확인합니다. 원본 장수나 기술 내용을 줄여 통과시키지 않습니다.
- document.fonts.ready 후 촬영합니다. CSS family 선언만으로 로딩 성공이라 판단하지 않습니다. Chrome CDP `CSS.getPlatformFontsForNode`로 제목/한글/표/버튼/일반 SVG/Mermaid의 실제 custom Noto와 수식의 KaTeX를 확인합니다. Wrapper 대신 실제 text leaf를 검사합니다.
- Fontsource 124개 Unicode subsets 중 사용한 범위만 요청되어야 합니다. 현재 Cover는 9개를 사용했고, 전체 강의의 한글 393자를 glyph probe로 확인했습니다.
- CSS의 non-data URL과 @import, 실제 network requests를 확인합니다. SVG data URL 안의 xmlns http 문자열은 외부 요청과 구분합니다. 폰트·KaTeX·기존 SVG preload는 모두 `/lecture/` 아래에서 성공해야 합니다.
- 일반 텍스트 4.5:1, 큰 텍스트 3:1, 중요한 경로 3:1 이상을 검사합니다. 상태는 색상과 숫자/라벨을 함께 확인합니다. Shadow DOM 안의 Mermaid node/edge label도 검사합니다. stateLabelColor의 자동 파생값이 배경색이 되지 않도록 주의합니다.
- LocalDiagram과 SRAM은 저장소 SVG를 inline으로 렌더링합니다. SVG text font 공유, instance ID/href 연결, style scope, path/좌표/트랜지스터 극성 보존을 확인합니다.
- font file dependency는 `vendor/fontsource-variable-noto-sans-kr`와 함께 보존합니다. 새 checkout에서 node_modules만 복사하거나, vendor 없이 lockfile만 반영하지 않습니다. OFL 전문은 dist/licenses에 있어야 합니다.
- 자동화 helper와 JSON/PNG는 ignored output/playwright 및 output에 있습니다. 새 checkout에서는 없는 것이 정상일 수 있습니다. 실제 테스트 결과를 재실행 여부와 구분해 기록합니다.
