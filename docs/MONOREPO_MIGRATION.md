# Lecture Monorepo Migration — 2026-11-30

## Scope and source preservation

단일 Logic 강의를 `lectures/logic/` 독립 workspace로 이동하고 root는 강의 선택 포털/통합 빌드로 전환합니다. 203 PROJECT 알림 시스템과 관계없는 작업이며 다른 저장소/DB/Vercel은 변경하지 않습니다. 이번 구조 변경의 원격 Commit/Push/Pages 배포는 승인받지 않았으므로 수행하지 않습니다.

시작 시 206개 현재 파일을 `output/monorepo-baseline/`에 SHA-256과 함께 보존했습니다. `.git`은 쓰기 보호 상태이며 initial HEAD 1d4cf1b가 남아 있습니다. 원격 main은 2026-11-30 read-only 조회에서 `5c3fe173fccc4ea7335ba71cecf0ad9d2dfca12b`였습니다. 기존 M/??를 미반영 변경으로 단정하거나 reset/clean하지 않습니다. 별도의 `.agents/skills/slidev-` 미추적 파일도 그대로 보존합니다.

강의 소스 50개 파일을 실제 이동했습니다. entry headmatter의 `routerMode: hash` 추가 외에 12개 chapter Markdown, components, styles, public SVG/라이선스, libraries, 기존 tests, setup, 강의 검사/생성 script는 byte 단위로 보존합니다. Root `pages-base.mjs`는 공통으로 유지하며 기존 테스트 import를 위해 강의 내 얇은 re-export를 추가했습니다. 이동 목록/보존 검사는 `output/monorepo-moves.json`, `output/monorepo-preservation.json`입니다.

## Before / After

```text
Before: root slides.md + chapters/components/styles/public/lib/tests/setup,
        단일 package/build, /lecture/ Slidev

After:
root package.json + package-lock.json + lectures.json
├── portal/index.html + 404.html + assets/        # 정적 강의 선택 UI
├── lectures/logic/                             # @lecture/logic
│   ├── AGENTS.md / package.json / slides.md / global-bottom.vue
│   └── chapters/components/styles/setup/public/lib/scripts/tests
├── scripts/                                    # registry/build/check/preview/compatibility
├── tests/site.test.mjs                         # 실제 HTTP 404 및 경로 검사
├── vendor/fontsource-variable-noto-sans-kr/     # 기존 공식 폰트 그대로
├── docs/                                      # 공통 가이드/QA/이력
└── dist/                                      # 통합 artifact, Git 제외
    ├── index.html / 404.html / .nojekyll / assets/ / licenses/
    └── logic/index.html + 404.html + assets/images/licenses/...
```

Root framework는 HTML/CSS/ES modules뿐입니다. 실제 강의 카드 하나만 표시하고 미제작 강의의 디렉터리/링크는 만들지 않았습니다. 포털에도 기존 Warm 팔레트/로컬 Noto/OFL을 사용합니다. 각 강의는 자체 public/components/styles/setup을 검색하므로 포털이나 다른 강의의 전역 스타일을 끌어오지 않습니다.

## Workspaces and build contract

최종 변경 목록은50개 이동/기존12개 수정/신규16개입니다. 기존 source206개를 모두 보존하고 최종222개 파일을 확인했으며, `output/monorepo-change-manifest.json`이 이번 차이만 담습니다. 기존 사용자 미추적 파일은 포함하지 않습니다. Root/문서의 로컬 링크118개와 `git diff --check`도 통과했습니다.

- root `workspaces: ["lectures/*"]` 및 단일 lockfile, child private package `@lecture/logic`입니다. 기존 Slidev 53.1.0/Vue 3.5.22 및 기존 lock의 754개 version/integrity를 보존했습니다.
- child font dependency는 `file:../../vendor/fontsource-variable-noto-sans-kr`입니다. 새 npm/UI dependency를 추가하지 않았습니다. root npm ci 한 번으로 712 packages를 설치했습니다.
- 각 workspace는 dev/build/test/check:content/check:build를 제공하며 registry에 실제 package/metadata를 등록합니다. 미등록 workspace와 중복/위험 slug는 오류로 처리합니다.
- 공통 build-lecture wrapper는 강의 cwd에 있는 Slidev CLI를 선택하고 notes 제외 및 기본 course base를 적용합니다. 다른 강의에 다른 버전이 필요한 경우에도 그 workspace 해석을 사용합니다.
- content checker는 `output/content-report.json`에 실제 total/aliases를 기록합니다. Root는 이를 읽고 legacy Logic의 실제 경로 allowlist를 만듭니다.
- build-site는 검증된 root dist만 청소한 뒤 강의별 build/check 및 dist 복사, portal/font/호환 모듈 생성과 `.nojekyll`을 수행합니다. Sources/docs/QA/비공개 노트를 복사하지 않습니다.

## Commands

```powershell
npm ci
npm run dev:logic
npm test
npm run check:content
npm run build
npm run check:site
npm run preview
```

기본 통합 preview는 http://127.0.0.1:4173/lecture/ 입니다. 실제 QA는 `--port 4192`에서 실행합니다. 독립 명령은 `npm run <script> --workspace @lecture/logic`, 또는 설치 후 `cd lectures/logic`에서 `npm run <script>`입니다. Child 기본 build/preview base는 `/lecture/logic/`이며 child dist는 통합 dist와 구분합니다. `--host`는 사용하지 않습니다.

기존 `dev`는 dev:logic, `check:build -- /lecture/`는 통합 site check의 호환 명령입니다. Root build/check/preview의 `--base /<repo>/` override 및 GITHUB_REPOSITORY/BASE_PATH 계산을 지원합니다. 사용자 site의 root base는 `/`, course는 `/<slug>/`입니다.

## URLs and legacy links

| 목적 | 새 경로 |
| --- | --- |
| Portal | `/lecture/` |
| Logic | `/lecture/logic/` → `#/1` |
| Chapter | `/lecture/logic/#/ch05` |
| Lab reveal | `/lecture/logic/#/lab-timing?clicks=2` |
| Presenter | `/lecture/logic/#/presenter/ch05` |

설치된 Slidev 53.1.0의 `client/setup/main.ts`가 hash 모드에서 `createWebHashHistory(import.meta.env.BASE_URL)`를 사용함을 확인했습니다. 공식 [hosting](https://sli.dev/guide/hosting) 및 [npm workspaces](https://docs.npmjs.com/cli/v11/using-npm/workspaces/) 지침과 실제 설치 코드/빌드 동작을 함께 확인합니다.

`scripts/legacy-routing.mjs`는 실제 Logic alias 37개, 유효 숫자 1–93, 설치된 presenter/overview/entry/notes/print 경로만 처리합니다. `/lecture/ch05`→`/lecture/logic/#/ch05`, 새 prefix의 history `/lecture/logic/ch05`도 같은 hash로 변환합니다. `?clicks=`는 hash query로 보존하고 `location.replace`로 무한 왕복/불필요한 history를 피합니다. Root hash 공유 링크도 명시한 경로에 한해 처리합니다.

`/lecture/` 자체, unknown/범위 밖 슬라이드/위험 경로/향후 sram·device·architecture는 Logic으로 보내지 않습니다. Canonical `logic/#/...`는 다시 변환하지 않습니다. `notes`는 공개 build에서 비어 있으며 노트를 추가 노출하지 않습니다.

GitHub Pages의 missing history URL은 **root 404.html / HTTP 404**로 응답하며 그 안의 module이 허용된 경로만 이동시킵니다. 처음 한 번의 document 404는 예상된 호환 경로입니다. JS 미지원 환경은 404의 포털 링크를 사용합니다. Canonical hash 링크는 서버에 fragment를 보내지 않으므로 history rewrite가 필요 없습니다. 모든 정적 호스트가 같은 404 처리 규칙을 갖는다고 가정하지 않습니다. Preview는 strict files/root404 상태로 이 동작을 재현하며 무조건 200 SPA fallback을 사용하지 않습니다.

## GitHub Actions

Checkout/setup-node(24.20.0)/root npm ci → root 전체 tests/content → BASE_PATH 계산 → 통합 build → check:site → root dist 한 개 upload → needs:build deploy입니다. 기존 Actions 버전, main push/dispatch, least-privilege permissions와 github-pages environment를 유지했습니다. 새 workflow의 실제 원격 Run은 이번 변경을 Push하지 않아 미검증입니다.

## Validation checkpoints

- Before: npm ci(711), 기존 12 tests, content(12/93/37), `/lecture/` build(8.21초) PASS. Before 대표 PNG 39개.
- Workspace: offline lock 갱신 및 root npm ci(712) PASS. 기존 754 version/integrity와 모든 강의 계산 테스트를 보존했습니다.
- Root tests: 공통 6 + 기존 Logic 12 PASS. dot-segment base와 포털/옛 Logic alias를 점유하는 신규 강의 slug를 거부합니다. 기존 계산 테스트는 수정하지 않았습니다.
- Integrated build: `/lecture/logic/` Slidev(6.22초) 및 child 17 entry refs PASS. Site check는 portal + Logic HTML/CSS 참조 329개/폰트/404/.nojekyll/공개 산출물 범위를 PASS했습니다.
- 전체 화면: 1920×1080 / 1366×768 / 1280×720, 93장·모든 reveal 총 477화면 PASS. Font/console/404/external request/geometry/overlap/contrast/math/SVG/Mermaid 오류 0.
- Portal3해상도 실제 Noto/contrast min5.52/키보드 시작/가로 overflow 없음. 모든 chapter alias 새로고침36건 PASS. legacy44사례/37alias/클릭query/Presenter/root hash 변환과 unknown7경로 PASS. 정상 강의 자산404는0이고 의도한 legacy/unknown 문서404는51건입니다.
- 기존 Gate24/FA8을 각 해상도에서, Setup ±skew/0ns/음수slack/64corner/Reset/Tab/Space/마우스, Quiz12/operation9/학습flow/전체화면/Presenter/빈 notes를 검증했습니다. CDP 제목93개/한글396종·SVG·표·버튼·Mermaid Noto, KaTeX_Math 보존, Mermaid Shadow DOM24화면 PASS.
- 최종 root npm ci(712/34초), tests18/18, check:content, build, check:site PASS. 독립 workspace build/test와 dev 진입도 확인했습니다. Windows dev 프로세스가 잡은 native module의 재설치 EPERM은 해당 본인 프로세스 종료 후 동일 버전으로 해결했습니다.
- 보호된 기존 Skill은 사용자가 복사했고 실제 내용 일치 및 기존 Logic domain checklist 보존을 확인했습니다. 현재 알려진 로컬 기능 오류는 없습니다.
- 이번 구조 변경의 원격 Actions Run/실제 GitHub Pages HTTP404 실측/배포는 **미실행·미검증**입니다. 로컬 strict preview 검증과 구분합니다. 새 원격 반영 승인도 없습니다.

최종 자료: `output/monorepo-validation.json`, `output/monorepo-preservation.json`, `output/monorepo-final-*.log`, `output/playwright/monorepo-*-report.txt`, [Before/After 비교](../output/playwright/monorepo-comparison.html). [새 포털](../output/playwright/monorepo-portal-1280.png), [이동 후 Logic Cover](../output/playwright/monorepo-after-1280-001-s0.png), [Timing Lab](../output/playwright/monorepo-after-1280-068-s2.png)을 직접 확인할 수 있습니다. QA 자료는 Git/배포에서 제외합니다.

## Adding another lecture

README의 절차대로 `lectures/<slug>/`의 private workspace/실제 커리큘럼/독립 검사와 content report를 구성하고 `lectures.json` 한 항목을 추가합니다. Root build/portal/site checker는 등록 목록을 재사용합니다. 다른 강의의 공개 assets나 routes를 침범하지 않으며 공통 디자인/기술 규칙과 전체 QA를 적용합니다. 예시 sram/device/architecture는 현재 승인된 콘텐츠를 뜻하지 않습니다.

Root AGENTS는 공통 규칙, `lectures/logic/AGENTS.md`는 Logic의 12개 챕터를 유지합니다. 기존 root-discoverable Skill을 확장하며 기술 검증 체크리스트는 삭제하지 않습니다. 보호 경로 적용 상태는 최신 implementation-status/SESSION_HANDOFF에서 확인합니다.
