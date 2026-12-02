# Let Me Introduce — Workspace Addition

2026-12-02 최신 버전은 사용자 제공 취미·관심사·철학과 교체용 사진을 반영한 [Dynamic Personal Intro](DYNAMIC_PERSONAL_INTRO.md)입니다. 편집은 현재 workspace README를 기준으로 합니다.


2026-12-02 기준 현재 Intro는 9장 시네마틱 발표입니다. 편집은 [현재 workspace 안내](../lectures/let-me-introduce/README.md), 검증은 [브라우저 QA](browser-qa.md)를 참고하세요. 아래는 최초 6장 workspace를 추가했을 때의 기록입니다.

검증일: 2026-12-01. 이 문서는 새 자기소개 발표의 로컬 구현 결과입니다. **원격 Push/공개 배포는 수행하지 않았습니다.**

## Scope and structure

시작 시 이미 `lectures/logic/`, root portal, npm workspaces와 통합 build가 구현되어 있어 Case A로 진행했습니다. 기존 Monorepo 미커밋 작업을 보존하고 다음 workspace만 추가했습니다.

```text
lectures/let-me-introduce/
├── package.json
├── slides.md
├── styles/index.css
├── scripts/check-content.mjs
├── public/favicon.svg
├── public/licenses/noto-sans-kr-OFL.txt
└── README.md
```

초기 슬라이드는 **총 6장**입니다. 1장은 `Let Me Introduce`만 표시하고 2–6장은 화면 요소 없이 비어 있습니다. `intro-cover`, `intro-02` … `intro-06` alias를 사용합니다. 이름·직책·사진·날짜·연락처·예시 이력·작성 예정 문구는 없습니다.

## Integration and design

- `lectures.json`에 실제 Intro 카드 한 개를 추가했습니다. Logic 카드 메타데이터는 그대로입니다.
- root package에 `dev:intro`/`build:intro`만 추가하고 기존 전체 build/test/content/site/preview 구조를 재사용합니다.
- Slidev 53.1.0 / theme-default 0.25.0 / Vue 3.5.22 / 로컬 Noto vendor를 유지합니다. Root lock에 신규 workspace와 symlink 두 기록만 추가했으며 기존 757개 package 기록을 변경하지 않았습니다.
- Warm Ivory 배경, Dark Slate 52px 표지 제목, Deep Teal의 짧은 선과 Noto를 적용했습니다. 필요한 작은 course-local CSS만 작성하고 Logic의 대형 스타일·전역 컴포넌트·기술 콘텐츠는 복사하지 않았습니다.
- `canvasWidth: 980`, `aspectRatio: 16/9`, light schema, hash router, transition none입니다. 설치된 Slidev가 실제 내부 높이를 552px로 정규화하는 것은 기존 버전의 동작입니다.
- Root 공통 artifact 검사를 `scripts/check-lecture-build.mjs`로 추가하여 신규 workspace에서 재사용합니다. 기존 Logic 검사/계산 함수/Workflow/공통 builder/portal 소스/Skill은 수정하지 않았습니다.
- root AGENTS에 자기소개 템플릿의 명시적 예외와 개인 정보 임의 작성 금지를 추가했습니다. 교육 강의의 내용 충실성 규칙은 유지합니다.

## Commands and editing

```powershell
npm ci
npm run dev:intro
npm run build:intro
npm test
npm run check:content
npm run build
npm run check:site
npm run preview
```

원본은 [slides.md](../lectures/let-me-introduce/slides.md)입니다. 초기 검사 모드 `blankTemplate: true`는 제목+빈5장 상태를 엄격히 확인합니다. 사용자가 실제 내용을 작성하기 시작할 때 `false`로 바꾸고 각 slide 블록을 편집합니다. 자세한 슬라이드 추가/alias/장수 메타데이터 갱신 방법은 [workspace README](../lectures/let-me-introduce/README.md)에 있습니다.

독립 산출물은 `lectures/let-me-introduce/dist/`, 통합 산출물은 root `dist/let-me-introduce/`입니다. 전체 배포에는 반드시 root `npm run build`를 사용합니다. 모든 공개 build는 `--without-notes`입니다. 사용자 개인 정보는 명시적으로 공개하기로 한 자료만 추가해야 하며 source HTML 주석/notes도 비공개 보관 수단이 아닙니다.

## Verification

| 검사 | 결과 |
| --- | --- |
| Root `npm ci` | PASS · 713 packages, root lock 재현 |
| `npm test` | PASS · root 6 + Logic 12 deterministic tests + Intro 초기 template 검사 |
| `check:content` | PASS · Logic 12챕터/93장/37alias + Intro 6장/6alias |
| `build:intro`, 독립 `check:build` | PASS · 기본 base `/lecture/let-me-introduce/`, 자산 7개 참조/폰트/license |
| 통합 `build`, `check:site` | PASS · portal + 2 workspaces, 461 HTML/CSS 참조, scoped assets/404/.nojekyll |
| `dev:intro -- --port 3034` | PASS · 정확한 entry / HTTP 200; 확인 후 정상 종료 |
| Intro 실제 Playwright | PASS · 6장×3해상도 18화면, 빈5장, 18 alias 새로고침, 전진/후진, 전체 화면/Presenter |
| 로컬 Noto/자산 격리 | PASS · CDP 실제 custom font 확인, Korean subset 로딩, 외부/다른 강의 자산 요청 0 |
| Logic 실제 회귀 검사 | PASS · 93장/모든 reveal × 3해상도 =477화면, clipping/overlap/contrast/math/SVG/Mermaid/console/network 오류 0; Gate24/FA8/Quiz12 ×3해상도, timing64corner |
| lint | 미실행 · root/기존 workspace에 lint script 없음 |
| GitHub Actions / GitHub Pages | 미검증 · 이번 변경 Push/배포 미실행 |

브라우저 해상도는 1920×1080 / 1366×768 / 1280×720입니다. Intro/portal에서는 콘솔 오류, 네트워크 404, 외부 요청과 course base 이탈이 모두 0입니다. 표지/빈 화면/포털 대표 이미지를 실제로 열어 육안 검토했습니다.

## Evidence and preservation

- 작업 전 현재 파일 222개를 `output/intro-baseline/`에 SHA-256 및 사본으로 보존했습니다.
- `output/intro-preservation.json`은 이번 변경만 분리하고 기존 Logic 53개 파일/기존 dependencies/기존 미커밋 작업 보존을 확인합니다.
- 명령 로그: `output/intro-{ci,test,content,intro,introcheck,build,site}.log`, dev 결과 `output/intro-dev.json`.
- 실제 브라우저: `output/playwright/intro-ui.cjs`, `intro-ui-result.txt`, `intro-logic-*.cjs` 및 결과 파일.
- Before: `output/playwright/intro-before-{portal,logic}-{1920,1366,1280}.png`.
- After: `output/playwright/intro-after-portal-*.png`, `intro-slide-{1..6}-*.png`. 새 Intro의 Before 화면은 프로젝트가 존재하지 않아 없습니다.
- output/dist/node_modules는 Git 제외입니다. 영구 문서에는 확인 결과와 재실행 방법을 남기고 배포 artifact에 개발 문서/원본 Markdown을 넣지 않습니다.

대표 화면: [표지](../output/playwright/intro-slide-1-1366.png), [빈 슬라이드](../output/playwright/intro-slide-6-1280.png), [통합 포털](../output/playwright/intro-after-portal-1920.png).

## Deployment and next session

목표 URL은 https://tacona1016.github.io/lecture/let-me-introduce/ 입니다. 로컬 preview는 `http://127.0.0.1:4173/lecture/`와 그 하위 Intro 경로입니다. hash 직접 링크와 새로고침은 통합 strict static preview에서 HTTP 200으로 검증했습니다.

현재 이 저장소는 기존 Monorepo 전환도 미커밋 상태입니다. Intro 파일만 이전 단일 강의 remote에 올리면 실행되지 않으므로, 배포 승인 후 기존 Monorepo 변경과 이번 Intro 변경을 함께 검토해야 합니다. 승인 전 Commit/Push/Workflow 실행/Pages 설정 변경을 하지 않습니다. 로컬 `.git` 쓰기는 환경에서 제한되어 있으며 원격 상태는 이번 작업에서 변경하지 않았습니다.

Supabase/Vercel/DB migration은 이 정적 사이트에 적용하지 않으며 이번 작업에서 변경하지 않았습니다. Production/Actions 성공은 원격 배포 후 실제 Run과 공개 주소를 확인해야 보고할 수 있습니다.
