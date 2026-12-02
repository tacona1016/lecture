# Session Handoff

## 2026-12-03 · 운영 배포 완료

사용자가 승인한 Monorepo와 Dynamic Personal Intro를 main에 반영했습니다. 배포 커밋은 cbbea1fcc8f3800d443299269fb1206651558f79입니다. [Actions Run 46972017449](https://github.com/tacona1016/lecture/actions/runs/46972017449)에서 Build와 Deploy가 모두 성공했고, Pages 배포 서비스의 Reported success를 확인했습니다.

- 포털은 https://tacona1016.github.io/lecture/ 입니다.
- Logic은 https://tacona1016.github.io/lecture/logic/ 입니다.
- 자기소개는 https://tacona1016.github.io/lecture/let-me-introduce/ 입니다.
- 원격에서 설치·테스트·콘텐츠·통합 빌드·자산461개 검사가 통과했습니다. Logic93장과 Intro9장을 하나의 Pages artifact로 배포했습니다.
- 공개 브라우저 접속은 이 실행 환경의 ERR_NETWORK_ACCESS_DENIED로 차단되었습니다. 실제 운영 UI의 직접 검증은 미완료이며, 위의 배포 성공과 구분합니다. 로컬 Playwright84화면 검증은 완료했습니다.
- 로컬 .git은 읽기 전용이어서 연결된 GitHub 도구로 검토한 파일258개를 커밋했습니다. force 없이 기존 원격 main의 자식 커밋으로 반영했습니다. 로컬 HEAD와 작업 트리는 보존했습니다. 추가로 설치된 사용자 Skill 파일은 이번 배포 커밋에 포함하지 않았습니다.
- 결과 기록은 [운영 배포 문서](DEPLOYMENT_2026-12-03.md)와 로컬 output/production-ci-evidence.json, production-tree-verification.json입니다. 다음 작업은 실제 개인 내용·사진 편집 요청 또는 공개 사이트 검증입니다.

## 2026-12-02 · Dynamic Personal Intro (최신)

현재 로컬 구현과 검증을 완료했습니다. 순서는 이름·사진 → 지역·가족 → 0~36세 → 취미 → 회사 경력 → 관심사 → 철학 → 가족 사진 → 마무리입니다. 아래 Cinematic 9장과 빈 6장 기록은 이전 버전입니다.

### 편집할 데이터와 소스

- 콘텐츠 파일은 lectures/let-me-introduce/content/intro-data.json입니다. 사용자가 제공한 나이 36, 취미 목공·사진·별보기, 관심사 SRAM·STCO·AI·자동화, 철학 일이관지·강강약강을 반영했습니다. 이름은 YOUR NAME이며 지역·가족관계·경력 세부는 입력을 기다리는 필드입니다.
- 새 컴포넌트는 PersonalHero, PersonalContext, PersonalTimeline, InterestNetwork, PhilosophySplit입니다. FrameCollection은 취미 3장과 가족 6장의 확대·초점 복귀에 재사용합니다. CinemaScene이 활성 장면만 마운트합니다. 기존 intro-cover 및 intro-02~09 alias를 유지하며 철학 장면은 1클릭 공개입니다.
- public/images/placeholder/에는 대표·취미 생성 사진 WebP 4개와 인물 없는 가족 자리 SVG 6개가 있습니다. 사진 4개 합계는 약 0.93MB입니다. JSON에는 public 기준 상대 경로를 입력합니다. 원본과 프롬프트는 ignored output/dynamic-original-images/와 output/dynamic-intro-assets.md에 보관했습니다.

### 완료한 검증

- npm ci --offline, dev:intro 실제 시작·HTTP200 후 종료, Intro 독립 build, 루트 test/content/integrated build/check:site를 통과했습니다. 루트 6개와 Logic 12개 테스트, Intro 콘텐츠 검사가 모두 성공했습니다. 통합 검사는 자산 참조 461개를 확인했습니다.
- 3개 해상도에서 30개 상태와 84개 캡처를 검사했습니다. 이미지 10개 경로, 실제 폰트 75개 표본과 한글 45개 표본을 확인했습니다. 잘림·주요 겹침·대비·키보드·Reset·재진입·Reduced Motion·Presenter·전체 화면 검사가 통과했고 콘솔·404·외부 요청 오류는 0입니다.
- Before 15화면을 보관했습니다. 첫 검토에서 철학 배경 대비와 경력 선택 카드 강조를 개선한 후 다시 검증했습니다. 결과는 output/playwright/dynamic-qa-summary.json, 화면은 dynamic-overview.png, 모션은 dynamic-motion.gif입니다.
- 작업 초기 스냅샷은 output/dynamic-baseline/에 있습니다. Logic 53개 파일, lockfile, Workflow는 동일합니다. 이번에 생성한 PNG는 원본 checksum을 확인한 후 public에서 WebP로 바꿨습니다.

### Git과 다음 세션

Git 브랜치는 main, 로컬 HEAD는 1d4cf1be13912196bdc56d78e62c7385e9849797입니다. 이번 변경은 Commit·Push·공개 배포 전입니다. 원격 main은 이번 요청에서 다시 조회하지 않았습니다. 아래의 5c3fe173은 이전 확인값입니다. 이 정적 프로젝트는 Supabase/Vercel/DB를 사용하지 않으며 관련 변경도 없습니다.

다음 세션은 [Intro README](../lectures/let-me-introduce/README.md), [상세 결과](DYNAMIC_PERSONAL_INTRO.md), Intro AGENTS를 읽고 재개합니다. 사용자 정보·사진 요청이면 JSON과 public 이미지를 편집한 뒤 test → check:content → build → check:site → Playwright를 수행합니다. 개발은 npm run dev:intro, 미리보기는 npm run preview입니다. 이번 QA preview는4196에서 열어 두었습니다.

배포 요청이 들어오면 기존 미커밋 Monorepo 이동과 이번 변경을 함께 검토합니다. 사용자의 기존 변경과 설치 Skill을 보존하고, 최신 원격 상태와 실제 Actions·공개 URL을 확인합니다.

## 2026-12-02 · Cinematic Intro (이전 버전)

로컬 `main`에서 기존 6장 템플릿을 9장 발표로 확장했습니다. 사용자가 실제 자기소개 정보를 제공하면 [콘텐츠 JSON](../lectures/let-me-introduce/content/intro-data.json)부터 편집합니다. 아래의 6장 검사와 `blankTemplate` 설정은 이전 버전의 기록입니다.

- `lectures/let-me-introduce/slides.md`가 장면 순서와 alias, `content/scenes.ts`가 제목을 관리합니다. Vue 컴포넌트와 CSS에서 조형·경로·갤러리·모자이크를 그립니다. 별도 GSAP 런타임 설치 없이 Slidev의 클릭 단계, v-motion, 유한한 CSS/SVG 모션을 사용했습니다. 이름·소개·이력·작업·사진·목표·연락처는 비어 있습니다.
- 기존 소스에서 이어 받아 9장 콘텐츠 검사, 로컬 작성 규칙과 문서를 갱신했습니다. 표지의 하단 조형 대비와 글자 순차 진입을 보강했습니다. Presenter 검사는 현재 장면 DOM이 준비될 때까지 기다려 확인합니다.
- 오프라인 npm ci, 루트 테스트·콘텐츠 검사·통합 빌드·사이트 검사 통과. 최종 manifest는 포털 아래 Logic 93장, Intro 9장입니다. 두 workspace가 사용하는 CSS/JS/폰트 등 461개 참조를 확인했습니다.
- Playwright에서 9장 × 3해상도 × 3시점의 화면, 빠른 탐색·재진입·직접 URL 새로고침·전체 화면·Presenter·카드 및 노드 조작·동작 줄이기를 확인했습니다. 브라우저 한정 QA 데이터로 사진 경로, 페이지가 둘 이상인 목록과 연락처 출력을 확인했습니다. [화면 검증 기록](browser-qa.md)
- GitHub에서 조회한 원격 main은 `5c3fe173fccc4ea7335ba71cecf0ad9d2dfca12b`, 로컬 HEAD는 `1d4cf1be13912196bdc56d78e62c7385e9849797`입니다. 이전 버전의 Pages run 46004225555가 있으며 이번 개편 커밋·Push·배포는 없습니다. 이 사이트는 GitHub Pages를 사용하고 Supabase 및 Vercel 연동은 없습니다.
- 다음 세션은 [Intro README](../lectures/let-me-introduce/README.md)와 [Intro AGENTS](../lectures/let-me-introduce/AGENTS.md)를 읽고 `npm run dev:intro`로 재개합니다. `npm run build`, `npm run check:site`, `npm run preview`로 배포 경로를 재현합니다. 배포 요청이 들어오면 원격 main과 로컬의 기존 모노레포 이동을 함께 대조하고, 기존 사용자 작업과 설치된 Skill 파일을 보존합니다.

## Let Me Introduce — 2026-12-01 (이전 6장 템플릿)

**목표와 현재 상태:** 기존 Monorepo를 보존하면서 빈 자기소개 Slidev workspace를 추가했습니다. 로컬 구현/전체 테스트/실제 브라우저 검증이 완료됐습니다. 이번 변경의 Commit/Push/공개 배포는 승인되지 않아 수행하지 않았습니다. 기존 Monorepo 전환도 아직 원격 미반영입니다.

### 완료 사항과 주요 파일

- Repository C:\lecture, origin tacona1016/lecture, branch main. 시작 시 미커밋 작업 다수 및 .git/.agents 읽기 전용을 확인했습니다. 기존 자료는 output/intro-baseline/의222개 사본/SHA-256으로 보존했습니다. 이전의203 PROJECT 작업은 이 정적 저장소와 무관합니다.
- 새 lectures/let-me-introduce/ private workspace @lecture/let-me-introduce. package.json / slides.md / styles/index.css / scripts/check-content.mjs / public/favicon.svg / public/licenses/noto-sans-kr-OFL.txt / README.md 7파일입니다. 빈 components/대형 복사본/개인 데이터는 만들지 않았습니다.
- 정확히6장: 표지는 Let Me Introduce만, 다음5장은 빈 화면입니다. aliases intro-cover, intro-02~06. Warm Technical, 로컬Noto, canvas980/16:9, hash router, transition none, without-notes를 유지합니다. Logic globals/CSS/교육 내용은 가져오지 않습니다.
- blankTemplate:true는 초기6장/빈5장 상태를 검사합니다. 사용자가 나중에 내용 작성을 요청하면 false로 바꾸고 각 slide body를 편집합니다. 새 alias는 고유해야 하며 장수 변경 시 lectures.json metadata도 갱신합니다. 임의의 개인 정보/예시 이력을 작성하지 않습니다.
- root package에 dev:intro/build:intro, lectures.json에 실제 Intro카드(자기소개 프레젠테이션)를 추가했습니다. root scripts/check-lecture-build.mjs는 새로운 독립 artifact 검사입니다. 기존 builder/Workflow/portal 소스/Skill은 이미 다중 강의를 지원하여 변경하지 않았습니다.
- AGENTS에는 개인 발표의 빈 template 예외/개인 정보 금지를 추가했습니다. 공통 교육 정확성 규칙은 그대로입니다. Root README와 docs/LET_ME_INTRODUCE.md, browser-qa, implementation-status를 갱신했습니다.

### 검증 결과

- npm ci713, npm test(root6 + Logic12 + Intro content-template check), check:content(Logic12/93/37+Intro6/6), build:intro/독립artifact, 통합build/check:site461refs PASS. 실제 dev:intro -- --port 3034 시작/HTTP200 후 정상 종료했습니다. lint script는 없어 미실행입니다.
- Playwright Intro6장×3해상도18화면: 빈5장 DOM요소0, alias18reload/좌우/전체화면/Presenter/실제Noto/Korean subset PASS. Portal2카드/키보드/각3해상도 PASS. Intro console/network404/external/강의scope이탈0.
- Logic 통합 산출물93장/모든공개477화면(3해상도) 및 역방향 PASS. clipping/겹침/contrast/math/SVG/Mermaid/console/network문제0. 제목93개CDP Noto PASS. Gate24/FA8/Quiz12×3해상도/timing64corner/±skew/0ns/Reset/keyboard PASS.
- 기존 Logic53개 파일 byte 동일, 기존 package757기록 모두동일입니다. Lock에는 Introworkspace와 symlink2개만 추가했습니다. 기존222개 파일 중 이번 승인 범위 밖 변경/삭제0입니다. 독립Intro/base/license/font, 전체 단일artifact, public개발문서/편집주석제외도 확인했습니다.
- 증거: output/intro-validation.json / intro-preservation.json / intro-{ci,test,content,intro,introcheck,build,site}.log / intro-dev.json / output/playwright/intro-*.{cjs,json,png} / intro-comparison.html. output/dist/node_modules는 ignored입니다.

### Git·외부 서비스·남은 작업

- 이번 작업의 commit hash: 없음. Push: 미실행. Local HEAD는 기존1d4cf1be13912196bdc56d78e62c7385e9849797이며 기존 변경을 보존했습니다. 원격 main의 이번 시점 최신값은 미확인(아래 기존 원격 정보는 이전 확인 이력). 현재 작업의 Actions/Pages 배포는 미실행/미검증입니다.
- Supabase/DB/migration과 Vercel은 이 프로젝트에서 사용하지 않으며 이번 변경 없음. 외부 서비스 현재 상태는 이번 작업 범위 밖/미확인입니다. 어떤 운영 데이터도 변경하지 않았습니다.
- 목표URL: https://tacona1016.github.io/lecture/let-me-introduce/ . Root는포털, Logic은/lecture/logic/, Intro는/lecture/let-me-introduce/이며 한 통합dist artifact입니다.
- 사용자 추가 승인 전에는 원격Commit/Push/Workflow/공개설정을 변경하지 않습니다. 과거 DeviceBook 배포 승인을 이번 추가 기능 승인으로 재사용하지 않습니다.
- 기존 Monorepo 전환의 이동/D/M/??가 함께 보이므로 이번 Intro7파일만 이전remote단일강의에 올리면 안 됩니다. 배포 승인이 오면 이전구조변경+Intro를 함께 검토하되 무관한 사용자파일 .agents/skills/slidev-는 보존/제외합니다. .git/.agents 쓰기제한을 우회하지 않습니다.

### 다음 세션의 구체적 순서

1. 이 최신 섹션, root AGENTS, Intro README, docs/LET_ME_INTRODUCE.md를 읽고 git status/branch/remote와 registry2개를 확인합니다. 이번 로컬 구현은 이미 완료됐으므로 그대로 반복 작성하지 않습니다.
2. 내용 작성 요청이면 slides.md blankTemplate:false로 전환 후 요청한 정보만 넣습니다. 현재 범위는 빈6장 유지이며 임의로 내용을 추가하지 않습니다.
3. 변경이 있으면 root npm test → check:content → build → check:site → npm run preview로 검증합니다. 깨끗한 설치가 필요하면 본인이 실행한 dev 서버부터 종료하고 npm ci를 실행합니다. 지원하지 않는 --host를 추가하지 않습니다.
4. 별도 배포 승인이 오면 최신 원격main/기존로컬변경을 재확인하고 Monorepo+Intro diff를 검토하여 안전한 Commit/Push 경로를 준비합니다. 무단reset/clean/force push 금지.
5. Push 후 새 Actions Build/Deploy 로그와 실제 공개 portal/Logic/Intro, font/JS/CSS/SVG/hash reload를 확인한 뒤에만 배포 완료로 보고합니다.


## Lecture monorepo — 2026-11-30 (이전 작업 이력)

**현재 목표: 기존 Logic 강의를 독립 workspace로 이동하고 root 강의 포털/통합 Pages artifact를 만드는 작업입니다. 로컬 구현·테스트·전체 브라우저 검증은 완료했고 이번 변경의 원격 Commit/Push/배포는 미실행입니다.** 아래 11월27일 배포는 이전 단일 강의 버전의 이력입니다. 203 PROJECT 작업은 이 저장소에서 수행하지 않았습니다.

### 구조와 핵심 결정

- Root package는 engineering-lectures, workspaces는 lectures/*, 단일 root lockfile입니다. 등록 데이터는 lectures.json이며 실제 @lecture/logic 한 개만 등록했습니다. 빈 SRAM/Device/Architecture 프로젝트를 만들지 않았습니다.
- Root portal/은 framework 없는 HTML/CSS/module, 배포 root /lecture/입니다. Logic은 lectures/logic/(50개 파일 실제 이동), 배포 /lecture/logic/#/... 입니다. slides/global-bottom/chapters/components/styles/public/lib/tests/setup/강의 scripts가 모두 lecture-local입니다.
- 기존12챕터/93장/37aliases/본문/수식·진리표/회로/계산/실습/Quiz/reveal/디자인은 보존했습니다. entry의 routerMode:hash만 추가했으며 다른 이동 소스는 byte 동일합니다. 원래 tests의 pages-base import는 lecture scripts의 얇은 re-export로 유지했습니다.
- Root scripts/build-site.mjs는 각 등록 workspace 검사/build/check/복사를 한 root dist로 통합합니다. .nojekyll, root/lecture404, portal assets 및 scoped Logic assets를 만들며 public notes를 제외합니다. 기존 Node24.20.0/Actions 버전/권한/build→deploy/환경은 유지했습니다.
- Hash router는 설치된 Slidev53.1.0 지원을 확인했습니다. Legacy는 실제alias37/유효숫자1–93/검증한발표경로만 새hash로 연결합니다. unknown/future-course는 가로채지 않으며 신규 slug가 옛Logic alias/포털 namespace와 충돌하면 build가 거부합니다.
- Preview는 missing path에 root404/HTTP404를 돌려주는 strict static server입니다. Legacy redirect의 최초 document404와 canonical hash 경로의 asset404를 구분합니다. query/reveal 상태를 hash query로 보존하고 location.replace로 무한 redirect를 피합니다.
- Root AGENTS는 공통 규칙, lectures/logic/AGENTS.md는 canonical12 규칙입니다. 기존 Skill의 다중 강의10단계 절차는 사용자가 보호 경로에 복사했고 내용 일치/기술 checklist 보존/root 발견 가능을 확인했습니다. docs/design-reference.md의 디자인 값은 유지하고 경로 범위만 갱신했습니다.

### 검증과 해결한 문제

- 이동 전 npm ci711/test12/content12·93·37/build8.21초 PASS, Before39화면. 206개 파일을 output/monorepo-baseline/에 SHA-256/사본으로 보존했습니다.
- 최종 root npm ci712(34초), root6+원래Logic12 tests =18/18, content12/93/37, 통합 build 및 site check329refs PASS. 독립 workspace build/test와 dev startup/localhost HTTP200도 확인했습니다.
- 기존754개 package version/integrity를 보존했고 child font dependency는 file:../../vendor/fontsource-variable-noto-sans-kr입니다. Child lockfile이나 신규 UI/framework dependency는 없습니다.
- 실제 Playwright 전체 477상태(93장/모든공개 ×3해상도) PASS. clipping/주요겹침/contrast/math/SVG/Mermaid/console/정상경로404/외부요청0입니다. Gate24/FA8을 각각3해상도에서, timing64corner/±skew/0ns/Reset/keyboard, Quiz12/operation9/학습flow/전체화면/Presenter를 확인했습니다.
- Portal3해상도 실제Noto/contrast min5.52/keyboard/overflow PASS, chapter alias reload36, legacy44(실제37alias 포함)/rootHash/unknown7 PASS. 예상 document404는51, 자산404는0입니다.
- CDP 제목93/한글396종·SVG/표/버튼/Mermaid Noto, KaTeX_Math 보존, Mermaid Shadow DOM24화면/K-map16셀 검증 PASS입니다.
- Dot-segment base 허용은 테스트로 발견해 검증을 강화했습니다. Windows dev smoke test 프로세스가 OXC .node를 열고 있어서 최종 재설치가 EPERM이었으나, 모듈 보유와 시작 시각으로 본인 프로세스를 확인·종료하고 같은 lock으로 설치/전체검사를 재통과했습니다. 보안/권한 설정이나 dependency 버전을 바꾸지 않았습니다.
- 현재 알려진 로컬 기능/화면 오류는 없습니다. 실제 원격 Actions/GitHub Pages의404와 새 공개UI는 아직 검증하지 않았습니다.

### 재개 자료와 명령

- [README](../README.md), [MONOREPO_MIGRATION](MONOREPO_MIGRATION.md), [browser-qa](browser-qa.md), [implementation-status](implementation-status.md)가 현재 구조의 기준입니다.
- 순서: root npm ci → npm test → npm run check:content → npm run build → npm run check:site → npm run preview. 기본 preview http://127.0.0.1:4173/lecture/ , QA 서버는4192입니다. 개발은 npm run dev:logic. --host를 추가하지 않습니다. Windows 재설치 전 본인이 켠 dev 서버를 종료합니다.
- output/monorepo-{validation,preservation,moves}.json, output/monorepo-baseline/manifest.json, output/monorepo-final-*.log, output/playwright/monorepo-*.{cjs,json,png}, [비교 HTML](../output/playwright/monorepo-comparison.html)을 보관합니다. output/dist/node_modules는 Git 제외입니다.
- 독립 강의 실행은 npm run <script> --workspace @lecture/logic 또는 강의 cwd에서 실행합니다. 각 강의의 check:content는 output/content-report.json의 total/aliases 계약을 따릅니다. 신규 강의는 README 절차로 실제 workspace와 registry를 추가하며 root builder는 그대로 재사용합니다.

### Git·배포·주의사항

- 시작 시 원격 main은 5c3fe173fccc4ea7335ba71cecf0ad9d2dfca12b, local main HEAD는 쓰기 보호로 1d4cf1b입니다. Remote push/공개 배포는 이번 구조 변경의 별도 승인이 필요합니다. 이전 DeviceBook 승인에 기대어 반영하지 않습니다.
- old local HEAD와 다수 M/D/??를 근거로 reset/clean/전체 staging하지 않습니다. 원격 반영 시 최신main/tree와 baseline/move manifest를 비교해50개 rename과 이번 root 신규·수정 파일만 선택합니다. Git은 이후 commit에서 동일 blob의 rename을 추적할 수 있습니다.
- 미추적 .agents/skills/slidev-는 기존 사용자 파일이므로 보존했고 migration/publish 대상에서 제외합니다. .git/.agents 권한을 우회하지 않았습니다. Supabase/Vercel/DB/migration 변경은 없습니다.
- 재개 검토: 최신 원격 main은 여전히 5c3fe173이며 최근 Actions 46004225555(success)는 이전 앱3f76087 배포입니다. Supabase/Vercel 설정파일·의존성이 없음을 확인했고 외부 계정 리소스는 조회·변경하지 않았습니다.
- 최종 inventory는50개 이동/기존12개 수정/신규16개이며 전체현재파일222개(기존 사용자 미추적 파일 포함)입니다. output/monorepo-change-manifest.json에 이번 변경만 기록했습니다. 문서 로컬 링크118개와 git diff --check PASS입니다. CLI 점검 중 생성한 본인 소유의 빈 임시 파일1개만 확인 후 제거했고 기존 파일은 삭제하지 않았습니다.
- 다음 정확한 작업: 사용자가 원격 반영을 승인하면 최신 main 재조회→이동/수정 diff 검토→정상 fast-forward→새 Actions Build/Deploy→실제 Pages root portal/logic hash/legacy404 검증입니다. 승인 전에는 완료한 개발·QA를 반복하거나 배포하지 않습니다.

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
