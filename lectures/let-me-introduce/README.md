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
