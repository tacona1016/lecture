# Engineering Lectures

Slidev + Vue 3 + Markdown 기반의 공개 공학 강의 모음입니다. **루트는 강의 포털, 각 강의는 독립 npm workspace**이며 GitHub Pages에는 하나의 통합 정적 artifact만 배포합니다. 새로운 Backend/UI framework를 사용하지 않습니다.

Logic Design Fundamentals는 12개 챕터와 실습을 담은 93장 강의입니다. Let Me Introduce는 경로, 관계도, 갤러리를 조작하는 9장 자기소개 발표입니다. [구현 상태](docs/implementation-status.md)에서 로컬 검증과 배포 이력을 확인할 수 있습니다.

## Structure

```text
lecture/
├── AGENTS.md                    # 공통 설계/보안/monorepo 규칙
├── .agents/skills/slidev-seminar/ # 모든 강의의 작성·검증 workflow
├── lectures.json                # 실제 등록 강의 목록
├── package.json / package-lock.json
├── vendor/fontsource-variable-noto-sans-kr/
├── portal/                      # HTML/CSS/JS, framework 없음
├── lectures/logic/              # @lecture/logic 독립 Slidev 프로젝트
│   ├── AGENTS.md / package.json / slides.md / global-bottom.vue
│   └── chapters/ components/ styles/ setup/ public/ lib/ scripts/ tests/
├── lectures/let-me-introduce/   # @lecture/let-me-introduce 개인 발표용 9장
│   └── package.json / slides.md / styles/ / public/ / scripts/ / README.md
├── scripts/                     # 전체 build/check/preview/legacy routing
├── tests/                       # 공통 라우팅/정적 호스팅 검사
├── docs/
└── dist/                        # 생성 artifact, Git 제외
    ├── index.html / 404.html / .nojekyll / assets/
    ├── logic/                   # Logic index/404/assets/images/fonts
    └── let-me-introduce/         # Intro index/404/assets/fonts
```

`dist/`, `node_modules/`, `output/`는 root와 각 workspace에서 모두 Git에 포함하지 않습니다. 과거 상태/QA 문서는 당시 경로를 유지하므로 현재 경로는 이 README 및 최신 문서 섹션을 기준으로 합니다.

## Install, Develop, Test

Node.js **24.20.0** 권장, 최소 **22.22.0**입니다. Slidev **53.1.0**, Vue **3.5.22** 등 기존 버전을 유지합니다. Root에서 한 번 설치하며 child lockfile은 만들지 않습니다.

```powershell
npm ci
npm run dev:logic
npm run dev:intro
npm test
npm run check:content
npm run build
npm run check:site
npm run preview
```

- `dev:logic` (또는 `dev`)은 workspace cwd에서 `slidev`를 실행합니다. 지원하지 않는 `--host`를 추가하지 않습니다.
- `dev:intro`는 Let Me Introduce 개발 서버, `build:intro`는 Intro만 빌드합니다. 실행/수정/슬라이드 추가 방법은 [Intro README](lectures/let-me-introduce/README.md)에 있습니다. 통합 배포에는 root `build`를 사용합니다.
- `npm test`는 root 공통 테스트와 모든 workspace의 기존 계산 테스트를 실행합니다.
- `check:content`는 강의별 검사를 실행합니다. `check:build`는 통합 `check:site`의 호환 명령입니다.
- `build`는 portal + 모든 등록 강의를 만들며 각각 notes를 제외합니다.
- 기본 preview는 **http://127.0.0.1:4173/lecture/** 입니다. `npm run preview -- --port 4192`로 port를 바꿀 수 있습니다. Strict static server이며 누락 경로는 실제 404로 응답합니다.

Windows에서 실행 중인 Slidev dev 서버가 `.node` 모듈을 열고 있으면 재설치의 unlink가 EPERM으로 실패할 수 있습니다. 본인이 실행한 dev 서버를 정상 종료한 후 `npm ci`를 다시 실행하세요. 이 경우 버전 변경이나 `audit fix --force`는 필요하지 않습니다.

Logic만 독립적으로 개발·빌드·검사할 수도 있습니다.

```powershell
npm run dev --workspace @lecture/logic
npm run build --workspace @lecture/logic
npm run test --workspace @lecture/logic
npm run check:content --workspace @lecture/logic
npm run check:build --workspace @lecture/logic -- /lecture/logic/
npm run preview --workspace @lecture/logic
```

개별 빌드는 `lectures/logic/dist/`, 전체 빌드는 root `dist/logic/`에 배치합니다. 개별 기본 build/preview base도 `/lecture/logic/`입니다. 공개 배포와 이전 URL 호환 검증은 **통합** preview로 수행합니다.

## URLs and GitHub Pages

다음은 이번 구조의 배포 대상 주소이며, 로컬 검증만으로 실제 원격 전환을 주장하지 않습니다.

| 역할 | 주소/경로 |
| --- | --- |
| Portal | `https://tacona1016.github.io/lecture/` |
| Logic cover | `/lecture/logic/` 또는 `/lecture/logic/#/1` |
| Intro cover | `/lecture/let-me-introduce/` 또는 `/lecture/let-me-introduce/#/1` |
| Chapter | `/lecture/logic/#/ch05` |
| Lab | `/lecture/logic/#/lab-timing?clicks=2` |
| Presenter | `/lecture/logic/#/presenter/ch05` |

기존 `/lecture/1`, `/25`, `/toc`, `/ch05`, `/lab-timing` 및 실제 별칭·발표 경로는 새 Logic hash 경로로 변환합니다. 슬라이드 범위와 alias allowlist 밖의 경로, 향후 `/lecture/sram/`, `/device/` 등은 가로채지 않습니다. `/lecture/` 자체는 포털입니다.

GitHub Pages의 unknown history URL은 root `404.html`을 **HTTP 404**로 전달한 뒤, 그 HTML의 작은 모듈이 허용된 경로만 `location.replace`합니다. 최초 404 transport는 정상적인 호환 처리의 일부입니다. 새 canonical hash 경로는 서버에 history 경로를 보내지 않아 직접 진입/새로고침에서 404가 필요 없습니다. JS를 끈 경우 404의 포털 링크를 이용합니다. Preview가 이를 200 SPA fallback으로 숨기지 않습니다.

```powershell
npm run build -- --base /sample-repository/
npm run check:site -- --base /sample-repository/
npm run preview -- --base /sample-repository/
```

Root `scripts/pages-base.mjs`는 프로젝트 site `/<repo>/`, 사용자 site `/`를 계산합니다. 강의 base는 root base + slug입니다. 자산은 각 `/.../<slug>/` 안에 배치하며 다른 강의의 public/styles/components를 공유 검색하지 않습니다.

기존 `.github/workflows/deploy.yml`은 main push/수동 dispatch, Node/Actions 버전, 최소 권한, build→deploy, github-pages environment를 유지합니다. root npm ci → 전체 tests/content → 통합 build → check:site → **root dist 한 개** upload/deploy 순서입니다. 강의별 별도 Pages 배포를 만들지 않습니다.

## Add a Lecture

향후 예시는 `lectures/sram/`, `lectures/device/`, `lectures/architecture/`입니다. 현재 빈 프로젝트나 비활성 링크는 만들지 않았습니다.

1. Root AGENTS, [디자인 가이드](docs/design-reference.md), 기존 Skill 및 해당 강의의 기술 전제를 읽고 실제 커리큘럼/slug를 정합니다.
2. `lectures/<slug>/`에 독립 Slidev entry/chapters/components/styles/setup/public/lib/tests를 작성합니다. 필요한 작은 디자인 패턴을 재사용하되 다른 강의의 globals를 직접 끌어오지 않습니다.
3. private package `@lecture/<slug>`를 지정합니다. 필요한 Slidev/Vue dependency만 정확한 버전으로 선언합니다. Noto dependency는 `file:../../vendor/fontsource-variable-noto-sans-kr`입니다.
4. dev/test/check:content/check:build를 강의 cwd 기준으로 구성합니다. build는 기존 공통 wrapper `node ../../scripts/build-lecture.mjs --without-notes`를 재사용할 수 있습니다. `routerMode: hash`와 course-local assets를 적용합니다.
5. `check:content`는 강의별 제약을 검사하고 `output/content-report.json`에 `{ "total": <실제 장수>, "aliases": [<실제 alias>] }`를 씁니다. Logic의 12장 전용 검사 규칙을 다른 강의에 그대로 강제하지 않습니다.
6. `lectures.json`에 slug/package/title/subtitle/description/metadata 한 항목을 추가합니다. 독립 workspace를 등록하지 않으면 build 검사가 오류를 냅니다. 포털 카드와 통합 build는 등록 목록을 사용하므로 root 코드를 다시 바꾸지 않습니다.
7. root에서 `npm install --package-lock-only`로 lock을 정합하게 갱신하고 `npm ci`로 재현합니다. child lockfile을 추가하지 않습니다.
8. root test/content/build/check:site 및 Playwright로 새 강의와 기존 강의의 경로/모든 화면·공개 단계를 검사합니다. 실제 원격 배포는 해당 변경의 승인이 있어야 합니다.

## Common Design and Presentation

Warm Technical / Noto Sans KR Variable / 980px 16:9 / KaTeX math fonts를 유지합니다. 색과 상태 label, 질문→시각화→수식→실습→설계 함의를 연결하는 디자인은 [design-reference](docs/design-reference.md)에 있습니다. 기존 Predict/Challenge/Quiz와 실제 브라우저 검증 규칙을 재사용합니다.

공식 Fontsource 5.3.1 전체 원본과 [출처](vendor/fontsource-variable-noto-sans-kr/UPSTREAM.md), [OFL](lectures/logic/public/licenses/noto-sans-kr-OFL.txt)를 유지합니다. 폰트는 로컬 file dependency/Unicode subsets/font-display swap이며 런타임 CDN 요청이 없습니다. Portal은 vendor CSS/WOFF2를 자체 assets에, Logic은 Vite가 course-scoped assets에 번들합니다.

←/→는 공개 단계와 슬라이드 이동, Tab/Space는 Lab 입력, Footer Contents는 강의 목차입니다. Presenter Mode는 유지하되 공개 build에는 발표자 노트가 없습니다. 내부 메모는 공개 저장소/산출물에 넣지 않습니다.

## Logic Design Curriculum

표지·3×4 클릭 목차와 91장의 교육 슬라이드, 총 93장입니다. 목차는 슬라이드 번호 대신 안정적인 alias를 사용합니다.
Setup 동작/수식과 SRAM Hold/Read/Write의 학습 목표를 분리해 기존 90장에서 3장을 추가했습니다.

| Chapter | Slides | Landing alias |
| --- | ---: | --- |
| 01 Number Systems & Data Representation | 7 | ch01 |
| 02 Boolean Algebra & Logic Gates | 8 | ch02 |
| 03 Combinational Circuits | 7 | ch03 |
| 04 Karnaugh Map & Logic Minimization | 7 | ch04 |
| 05 Adders & Arithmetic Circuits | 8 | ch05 |
| 06 Latches & Flip-Flops | 7 | ch06 |
| 07 Sequential Circuits | 7 | ch07 |
| 08 Finite State Machines (Moore & Mealy) | 7 | ch08 |
| 09 Timing Constraints & Static Timing Analysis | 9 | ch09 |
| 10 Metastability & Clock Domain Crossing | 7 | ch10 |
| 11 Control Unit & Microcode — Advanced / Elective | 7 | ch11 |
| 12 SRAM Memory | 10 | ch12 |

11장은 선택 심화입니다. SRAM의 필수 선수 과정이 아닙니다.
세 실습의 alias는 `lab-gates`, `lab-adder`, `lab-timing`입니다. 모두 브라우저에서 계산하며 Reset을 제공합니다.
`lectures/logic/lib/logic.mjs`를 Vue와 Node 테스트가 공유합니다. SRAM·CDC 파형은 개념 도식이며 SPICE/실측 데이터가 아닙니다.


## Sources and assets

각 챕터의 Markdown 주석에 기술 참고문헌을 기록했습니다. 그림과 toy ISA는 이 프로젝트에서 직접 작성했습니다.
외부 이미지·비공개 공정 수치·PDK·회사 회로·학생 정보는 포함하지 않습니다.
GitHub Pages 파일은 저장소 visibility와 별개로 공개될 수 있습니다.

- Harris & Harris, *Digital Design and Computer Architecture*, 2nd ed.
- Mano & Ciletti, *Digital Design*, 5th ed.
- Weste & Harris, *CMOS VLSI Design*, 4th ed.
- [Ginosar, Metastability and Synchronizers: A Tutorial](https://ran.net.technion.ac.il/files/2016/06/MetastabilitySynchronizersTutorialIEEEDT2011.pdf)
- [Harris, Memory lecture](https://pages.hmc.edu/harris/class/e158/01/lect11.pdf)
- [Slidev imports](https://sli.dev/features/importing-slides), [Link/routeAlias](https://sli.dev/builtin/components#link), [static hosting](https://sli.dev/guide/hosting)
