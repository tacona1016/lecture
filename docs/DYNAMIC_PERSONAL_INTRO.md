# Dynamic Personal Intro

2026-12-02 작업 기록입니다. 목표는 개인 내용과 사진을 교체해서 바로 발표할 수 있는 9장 초안입니다.

## 장면과 구현

| 장면 | 데이터 | 구현 |
| --- | --- | --- |
| 1 이름·사진 | name, profilePhoto | PersonalHero · 이름 순차 등장·사진 마스크·약한 포인터 반응 |
| 2 배경 정보 | birthPlace, currentResidence, familySummary | PersonalContext · 정보 카드 정렬과 연결선 |
| 3 0~36세 | age, lifeTimeline | PersonalTimeline life · 경로 그리기·현재36 강조·지점 선택 |
| 4 취미 | hobbies | FrameCollection practice · 목공/사진/별보기 사진과 확대 |
| 5 회사 경력 | careerTimeline | PersonalTimeline career · 선택 카드·경로·기간/역할/키워드 |
| 6 관심사 | interests | InterestNetwork · SRAM/STCO/AI/자동화와 중앙 칩 연결 |
| 7 철학 | philosophy | PhilosophySplit · 일이관지/강강약강 단계 공개와 복원 |
| 8 가족 사진 | familyPhotos | FrameCollection beyond · 6개 프레임 콜라주·확대/초점복귀 |
| 9 마무리 | closingMessage | PersonalHero closing · 표지 사진 모티프 재사용 |

공통 shell은 `CinemaScene.vue`입니다. 활성 장면에만 로컬 컴포넌트를 마운트하여 선택 상태와 모션을 재진입 시 초기화합니다. Slidev의 `v-motion`, 클릭 단계, Vue Transition, 유한 CSS/SVG 모션을 사용하며 기존 런타임 의존성을 사용합니다.

사용자가 제공한 값은 나이36, 목공·사진·별보기, SRAM·STCO·AI·자동화, 일이관지·강강약강입니다. 이름은 YOUR NAME, 지역·가족관계·경력 세부는 편집용 필드입니다. 기간과 역할도 직접 입력하도록 구성했습니다. 인생 타임라인의 연령별 제목은 이야기 입력을 위한 골격입니다.

## 참조와 제작

Claude Artifact `https://claude.ai/artifact/Cy2d8Vn63CnzCtonA1LSah`는 이번에도 웹 도구와 실제 Chrome에서 접근이 제한되었습니다. 원본의 효과와 수치는 확인하지 못했습니다. 요청한 cinematic/interactive/Warm Technical 방향을 기준으로 기존 프로젝트에서 독립 구현했습니다.

기존 slidev-seminar/Slidev 지침과 Playwright 절차를 사용했습니다. 이미지 제작에는 imagegen Skill과 내장 생성 도구를 적용했습니다. 실제 개인 사진은 추가하지 않았습니다.

대표사진과 취미 3장은 익명 실루엣·도구·카메라·별보기 정물/풍경 생성 이미지입니다. 가족 자리는 인물 없는 자체 SVG 6장입니다. 공개 배포 파일은 `public/images/placeholder/` 아래 WebP4개와 SVG6개입니다. 전체 생성 프롬프트/출처는 로컬 `output/dynamic-intro-assets.md`, 원본 PNG는 `output/dynamic-original-images/`에 있습니다. WebP 형식 최적화로 사진4장 합계 약10.1MB를 약0.93MB로 줄였습니다.

## 편집과 실행

[Intro README](../lectures/let-me-introduce/README.md)의 필드/파일 표를 기준으로 [개인 데이터](../lectures/let-me-introduce/content/intro-data.json)를 편집합니다. 사진은 public 기준 상대경로를 쓰고 대체 텍스트를 입력합니다. 사용자가 제공할 실제 이름, 지역, 가족관계, 경력, 사진과 선택 사항인 설명문이 남아 있습니다.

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

목표 URL은 `https://tacona1016.github.io/lecture/let-me-introduce/`입니다. 통합 빌드의 포털과 Logic 경로를 함께 사용하며 공개 notes 제외 정책을 적용합니다.

## 검증 진행

- npm ci --offline, Intro 독립 build, 루트 test/content/integrated build/check:site 통과했습니다.
- dev:intro -- --port 3037 실제 시작 및 HTTP200 확인 후 정상 종료했습니다.
- 작업 초기307개 파일을 스냅샷으로 보관했고, 현재 Logic53소스/lockfile/배포 workflow는 스냅샷과 일치합니다. 이번에 생성된 PNG는 원본 checksum 확인 후 공개 폴더에서 WebP로 교체했습니다.
- Before 15화면을 캡처했습니다. 첫 렌더링을 보고 철학 배경의 글자 겹침과 경력 카드 강조를 보정했습니다.
- 최종 Playwright는 세 해상도에서 30개 장면·공개 상태와 84개 캡처를 검증했습니다. 실제 Noto/텍스트 대비/잘림/주요 겹침/이미지10경로/키보드/Reset/재진입/reduced motion/Presenter/전체화면 검사가 통과했습니다. 콘솔·Promise·네트워크404·외부자산·scope이탈 오류는 0입니다. 390px 모바일은 첫 화면 접근과 가로 넘침을 확인했습니다.
- 1366×768 headless Chrome의 짧은 탐색 표본에서 프레임 간격 p95는17ms, 50ms 초과 표본0이었습니다. 활성/정지 구간의 메인스레드 작업은 각각95/16ms 표본입니다. 이 수치는 해당 브라우저의 짧은 탐색 구간에서 측정했습니다.

로컬 구현과 검증 범위이며 이번 변경의 원격 Commit/Push/공개 배포는 수행하지 않았습니다.

## 변경 파일

- 신규 컴포넌트는 PersonalHero.vue, PersonalContext.vue, PersonalTimeline.vue, InterestNetwork.vue, PhilosophySplit.vue입니다.
- 기존 CinemaScene.vue, FrameCollection.vue, slides.md, content/scenes.ts, content/intro-data.json, scripts/check-content.mjs, Intro README/AGENTS를 수정했습니다.
- 신규 공개 자산은 profile.webp, hobby-woodwork.webp, hobby-photography.webp, hobby-stargazing.webp와 family-01.svg~family-06.svg입니다.
- 루트 문서는 이 보고서, implementation-status, browser-qa, SESSION_HANDOFF와 이전 Intro 안내의 최신 연결을 갱신했습니다.
- 검증 결과는 output/playwright/dynamic-{screens,actions}.json, 이미지 프롬프트는 output/dynamic-intro-assets.md, 소스 보존 결과는 output/dynamic-preservation.json입니다.

[최종 장면 모음](../output/playwright/dynamic-overview.png)을 확인하세요.

[실제 모션 GIF](../output/playwright/dynamic-motion.gif)는 66프레임, 약 7.24초입니다. 독립 RAF 계측은 첫 로드 후 안정화 표본 5개에서 각각 0회를 기록했습니다.
