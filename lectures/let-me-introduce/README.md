# Let Me Introduce

9장짜리 발표자 조작형 자기소개 초안입니다. Noto Sans KR, Warm Technical, 980px·16:9, Slidev hash routing을 사용합니다.

## 실행

저장소 루트에서 실행합니다.

```powershell
npm ci
npm run dev:intro
npm run build:intro
npm run build
npm run check:site
npm run preview
```

단독 산출물은 `lectures/let-me-introduce/dist/`, 통합 산출물은 루트 `dist/let-me-introduce/`입니다. 통합 미리보기의 기본 주소는 `http://127.0.0.1:4173/lecture/let-me-introduce/`입니다. 공개 목표 주소는 `https://tacona1016.github.io/lecture/let-me-introduce/`입니다.

## 9개 장면

| 순서 | 장면 | 조작·모션 |
| --- | --- | --- |
| 1 | 이름과 대표 사진 | 이름 등장, 사진 마스크 공개, 약한 Parallax |
| 2 | 출생지·현재 거주지·가족 | 세 정보 카드와 연결선의 순차 등장 |
| 3 | 0~36세 인생 타임라인 | 곡선 그리기, 현재 나이 강조, 지점 선택 |
| 4 | 목공·사진·별보기 | 사진 3패널, 선택 확대와 복귀 |
| 5 | 회사 경력 타임라인 | 구간별 진행선, 경력 카드·상세 선택 |
| 6 | SRAM·STCO·AI·자동화 | 칩 중심 연결선과 독립 관심사 카드 강조 |
| 7 | 일이관지·강강약강 | 두 키워드의 분할 화면과 한 단계 공개 |
| 8 | 가족 사진 | 6장 콜라주, 사진 확대와 항목 이동 |
| 9 | 마무리 | 첫 장의 사진과 모티프를 되돌리는 엔딩 |

좌우 방향키와 Space로 진행합니다. 7장은 Space 한 번으로 두 번째 키워드를 공개하며 ←로 복원합니다. 하단 표시를 누르면 해당 장면으로 바로 이동합니다. `F`는 전체 화면입니다. Slidev Presenter Mode와 시스템 동작 줄이기 설정을 지원합니다.

카드와 노드는 클릭·Enter·Space로 선택합니다. 조작부에 초점이 있을 때 방향키는 해당 항목 안에서 이동하고 Esc는 선택을 닫습니다. 갤러리를 닫으면 선택했던 사진에 초점이 돌아옵니다. 타임라인의 Reset은 기본 선택으로 돌아갑니다.

## 텍스트 교체

[content/intro-data.json](content/intro-data.json)에서 편집합니다. 이름, 지역, 가족관계, 회사명·성과는 아직 입력되지 않았습니다. 현재 나이 36, 취미 3개, 관심사 4개, 철학 2개는 사용자가 제공한 정보입니다.

| 필드 | 입력할 내용 |
| --- | --- |
| `name` | 실제 표시할 이름. 현재 `YOUR NAME` |
| `profilePhoto` | 대표 사진의 public 기준 상대 경로 |
| `birthPlace`, `currentResidence`, `familySummary` | 출생지, 거주지, 가족관계. 빈 문자열이면 정보 입력 표시 |
| `age`, `lifeTimeline` | 현재 나이와 지점 배열. 각 항목은 `age`, `title`, `detail` |
| `hobbies` | `title`, `detail`, `image`, `alt` 배열 |
| `careerTimeline` | `title`, `period`, `role`, `focus` 문자열 배열, `detail`. 현재 세 항목은 편집용 Milestone |
| `interests` | 네 항목의 `title`, `detail` |
| `philosophy` | 두 항목의 `keyword`, `note`. 짧은 설명은 note에 추가 |
| `familyPhotos` | `title`, `detail`, `image`, `alt` 배열 |
| `closingMessage` | 마무리 문구. 현재 THANK YOU |

인생 타임라인은 나이를 오름차순으로 정리하며 첫 지점은 0세, 마지막 지점은 `age`와 맞춥니다. 6개를 넘으면 다음 페이지로 이동할 수 있습니다. 경력은 페이지당 3개, 가족 사진은 페이지당 6개입니다. 날짜는 사용자가 제공한 시점만 입력합니다. 사진과 제목을 수정해도 모션 코드를 바꿀 필요가 없습니다.

## 임시 이미지와 교체

원본 폴더는 이 workspace의 `public/images/placeholder/`입니다.

| 파일 | 사용 위치 | 현재 이미지 |
| --- | --- | --- |
| `profile.webp` | 1·9장 | 반투명 유리 뒤의 익명 실루엣 생성 이미지 |
| `hobby-woodwork.webp` | 4장 목공 | 목공 도구와 나무 작업대 생성 이미지 |
| `hobby-photography.webp` | 4장 사진 | 카메라·인화지 정물 생성 이미지 |
| `hobby-stargazing.webp` | 4장 별보기 | 밤하늘과 망원경 생성 이미지 |
| `family-01.svg` ~ `family-06.svg` | 8장 | 인물 없는 풍경·실내 정물 일러스트 |

사진 파일을 같은 위치에 교체하거나 `public/images/personal/` 등에 새 파일을 넣고 JSON의 경로를 바꾸세요. 예를 들어 파일이 `public/images/personal/portrait.webp`이면 값은 `images/personal/portrait.webp`입니다. 경로에는 강의 base나 `public/`을 붙이지 않습니다. 이미지 대체 텍스트도 함께 작성하세요. 자동 중앙 크롭을 사용하므로 중요한 피사체를 중앙에 두거나 `FrameCollection.vue`·`PersonalHero.vue`의 object-position을 조정할 수 있습니다.

이미지 생성은 내장 imagegen을 사용했습니다. 프롬프트는 각각 Warm Technical에 어울리는 익명 유리 실루엣, 절제된 목공 정물, 카메라 정물, 별이 보이는 망원경 장면을 요청했습니다. 실명·가족·경력 사실은 생성하지 않았습니다. 전체 생성 프롬프트는 로컬 `output/dynamic-intro-assets.md`에, PNG 원본은 `output/dynamic-original-images/`에 보관했습니다. 실제 배포에는 WebP 4개와 SVG 6개를 사용합니다.

## 코드와 검증

- `slides.md`가 장면 순서와 기존 alias `intro-cover`, `intro-02`~`intro-09`를 유지합니다.
- `content/scenes.ts`가 장면 키와 제목을 정의합니다.
- `CinemaScene.vue`가 활성 장면만 마운트하고, 장면별 Vue 컴포넌트가 선택·초점·유한 모션을 관리합니다.
- 공통 디자인은 `styles/index.css`, 개인 발표 작성 규칙은 이 폴더의 `AGENTS.md`입니다.
- 루트에서 `npm test`, `npm run check:content`, `npm run build`, `npm run check:site`를 실행합니다. 콘텐츠 검사는 순서, 나이 범위, 데이터 형식과 로컬 이미지 존재 여부도 확인합니다.

GitHub Pages는 공개 사이트입니다. 실물 사진·가족 정보·회사 정보는 공개 가능한 자료만 넣으세요. 통합 공개 빌드는 `--without-notes`를 사용합니다. Push와 공개 배포는 해당 변경의 별도 승인 후 진행합니다.

## Presentation Password Gate

Intro에만 적용하는 UI 접근 억제 화면입니다. 포털과 Logic Design은 기존대로 공개됩니다. 비밀번호를 입력하면 기존 9개 장면과 현재 hash 경로가 표시됩니다. 우측 상단 `Lock`으로 다시 잠글 수 있습니다.

같은 탭에서는 `sessionStorage`의 `lecture:intro:unlocked`로 새로고침 후에도 상태를 유지합니다. 설정의 salt/hash가 바뀌면 새 빌드를 불러올 때 이전 상태는 무효화됩니다. 탭 세션이 종료되면 재입력합니다. 브라우저의 탭 복제·세션 복원 기능은 sessionStorage를 복사하거나 복원할 수 있으므로 확실히 다시 입력하려면 Lock을 누르세요. 고정 시간 만료는 없으며, 저장소를 사용할 수 없으면 현재 페이지에서만 잠금 해제됩니다. localStorage에는 접근 상태를 저장하지 않습니다.

### 비밀번호 설정·변경

저장소 루트의 대화형 터미널에서 실행합니다. 새 비밀번호는 화면에 표시되지 않고 두 번 확인하며, 12자 미만이면 경고 후 설정을 보존합니다. 빈 입력은 안전한 임의 비밀번호를 생성해 터미널에 한 번 표시합니다.

```powershell
npm run password:intro
# 또는 32자 임의 비밀번호 생성
npm run password:intro -- --generate
npm run build
npm run check:site
```

초기 설정도 같은 명령을 사용합니다. 이번 구현에는 안전한 임의 비밀번호로 초기화한 설정이 들어 있습니다. 공유할 비밀번호는 로컬 명령으로 직접 설정하고 별도로 전달하세요. 평문을 명령 인자·소스·Git에 적지 마세요. 생성된 비밀번호를 따로 보관하지 않았다면 다시 설정합니다.

설정 파일은 `config/access-config.json`이며 32-byte 임의 salt와 SHA-256 hash만 저장합니다. UTF-8 `${salt}:${password}`를 해시하며 브라우저 Web Crypto로 비교합니다. 평문과 입력 내용은 서버로 보내지 않습니다. 비밀번호는 공백·대소문자를 포함해 입력한 그대로 비교합니다. Web Crypto가 가능한 HTTPS 또는 localhost에서 실행하세요. 비밀번호 변경 후 **재빌드가 필요**하며, 공개 사이트 반영에는 사용자가 별도로 승인한 배포가 필요합니다.

### 구현·브라우저 검증

Slidev 53.1.0은 `global-top.vue`를 인쇄 시 장면별로 생성하며 일부 route에는 생성하지 않습니다. 따라서 `setup/main.ts`가 Slidev 바깥에 하나의 Vue root를 마운트합니다. `index.html`의 inline CSS가 JavaScript 실행 전 화면 노출을 막고, 잠금 중 Slidev 표면은 숨김·inert·aria-hidden 처리합니다. 키 입력은 capture 단계에서 차단하고 제출 키의 keyup도 처리합니다. `CinemaScene.vue`는 잠금 중 장면 콘텐츠를 마운트하지 않아 해제 시 기존 모션을 시작합니다.

```powershell
npm test
npm run check:content
npm run build:intro
npm run build
npm run check:site
# 설치된 playwright-cli와 Chrome을 사용하는 실제 브라우저 QA
node lectures/let-me-introduce/scripts/qa-password.mjs
```

QA는 매번 생성한 임의 비밀번호를 런타임에 주입합니다. 필요하면 로컬 환경 변수 `INTRO_E2E_PASSWORD`와 `INTRO_E2E_REPLACEMENT`로 서로 다른 테스트 값을 주입할 수 있습니다. 소스에 평문을 고정하지 마세요. `INTRO_ACCESS_TEST_CONFIG`는 QA용 Vite 설정 교체이며 정상 빌드 시에는 설정하지 않습니다. QA는 `output/intro-gate/site-0`, `site-1`에만 테스트 빌드를 생성하고 실제 `config/access-config.json`과 통합 `dist/`를 보존합니다. 런타임 코드 파일은 종료 시 삭제합니다. 테스트는 UI 동작 검증이며 서버 측 보호 검증이 아닙니다. 결과는 `output/intro-gate/browser-report.txt`, 대표 및 장면별 화면은 `output/playwright/intro-password/`에 저장합니다.

### 공개 정적 호스팅의 한계

1. GitHub Pages는 공개 정적 호스팅입니다.
2. Password Gate는 UI 수준의 접근 억제입니다. 서버 측 접근제어가 아닙니다.
3. 개발자 도구로 JavaScript나 sessionStorage를 변경하여 잠금을 우회할 수 있습니다.
4. JavaScript 번들과 이미지 파일 URL에 직접 접근할 수 있으며, HTML·JS·이미지는 암호화되지 않습니다.
5. 비밀번호 검증용 salt와 hash도 브라우저로 전달됩니다. SHA-256은 평문을 바로 읽지 못하게 할 뿐이며 오프라인 추측을 방지하지 않습니다.
6. 가족 사진과 개인정보가 실제 비공개 처리되지는 않습니다.
7. 소스 저장소가 공개되어 있으면 원본 데이터도 공개될 수 있습니다. 현재 소스는 익명 대표 이미지와 인물 없는 가족 stand-in을 사용하지만, 이미 공개한 실제 사진·개인정보가 있다면 Git 이력·과거 Pages 빌드 산출물·공개 URL도 별도로 점검해야 합니다. 이 기능으로 과거 공개 자료가 회수되지 않습니다.
8. 실제 비공개가 필요하면 인증 지원 호스팅이나 정적 자산 암호화 방식으로 이전해야 합니다.
