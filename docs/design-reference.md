# Presentation Design Reference

디자인 기준일: 2026-11-27. 이 문서는 Engineering Lectures의 지속적인 디자인 기준입니다. 외부 사이트가 바뀌어도 자동으로 따라 바꾸지 않습니다. 사용자가 새로운 디자인 변경을 명시적으로 요청할 때 기준을 갱신합니다.

구조 안내(2026-11-30): 디자인 값은 그대로이며 강의 소스만 `lectures/<slug>/`로 이동했습니다. 아래 `styles/`, `components/`, `lib/`, `slides.md` 및 Markdown 예시는 선택한 강의 root 기준입니다. 현재 구현은 `lectures/logic/`입니다. Root `portal/`은 같은 팔레트/로컬 Noto를 사용하는 가벼운 강의 선택 페이지이며 슬라이드 전용 16:9/980px 제약은 강의에 적용합니다. 공통 문서는 root docs, root AGENTS/Skill에 유지합니다.

통합 검증은 root `npm ci`, `npm test`, `npm run check:content`, `npm run build`, `npm run check:site`입니다. Logic URL은 `/lecture/logic/#/...`, portal은 `/lecture/`입니다. 옛 보고서의 `/lecture/` Slidev 경로는 당시 이력이며 현재 강의 base는 `/lecture/logic/`입니다. 이 구조 안내는 색상·Typography·교육 패턴을 바꾸지 않습니다.

## 1. Design Philosophy

강사가 회로를 가리키고, 질문하고, 결과를 공개하면서 설명하는 발표자료입니다. 한 슬라이드에는 한 가지 주요 학습 메시지를 둡니다. 개념을 읽는 시간보다 회로·파형을 보고 이유를 설명하는 시간을 우선합니다.

챕터 단위 권장 흐름은 **Concept → Diagram (Visual Explanation) → Equation (Mathematical Model) → Interactive Example → Design Implication → Quiz**입니다. 각 장에 여섯 요소를 모두 넣거나, 기존 정확한 콘텐츠의 순서를 기계적으로 바꾸지 않습니다. 실습이 없는 장은 기존 worked example과 단계별 시각화로 연결합니다.

## 2. External Reference URL

Primary reference: [DeviceBook](https://semi.euiyun.com/device/).

함께 확인한 공개 페이지: [Crystal](https://semi.euiyun.com/device/chapters/crystal.html), [MOSFET](https://semi.euiyun.com/device/chapters/mosfet.html).

2026-11-27 세 URL을 실제 Chrome/Playwright로 열었으나 `net::ERR_NETWORK_ACCESS_DENIED`였습니다. 공개 웹 읽기 도구로 문서 내용은 확인했습니다. 원본 사이트의 실제 화면, CSS, 글꼴 크기·비율, 문단 폭, 행간, 카드 간격, 색상값 및 실행 중 시뮬레이터의 동작은 **미검증**입니다. 오류 화면은 `output/playwright/devicebook-reference-access.png`이며 원본 디자인 스크린샷이 아닙니다.

아래 관찰은 공개 문서 내용에 한정합니다. 이 문서의 구체적인 색상·크기·레이아웃은 프로젝트에서 독자적으로 정한 규칙입니다. 외부 HTML/CSS/JS/SVG/그림/본문을 복사하지 않았습니다.

## 3. Reference에서 확인한 디자인·교육 패턴

| 확인한 공개 내용 | 확인 범위 | 채택한 일반 패턴 |
| --- | --- | --- |
| 홈은 학습 개요, 시작·실험실 링크, 챕터와 학습 경로를 구분하고, 개념→그림→수식→실습→퀴즈 순서를 안내합니다. | 홈의 문서 구조·링크·설명 | 시작 동작을 명확히 하고 목차에서 전체 과정을 읽게 합니다. |
| Crystal은 Chapter/제목/목표, 설명·수식·도해 caption, 조작 입력 및 목표형 활동을 구분합니다. | Crystal의 heading·텍스트·control label | 목적·시각 자료·해석을 분리하고 조작 전에 과제를 제시합니다. |
| MOSFET은 애니메이션, 단계별 수식 유도, 입력과 계산 결과, 근사·과장·한계 설명을 함께 제공합니다. | MOSFET의 문서·수식·입력/결과 label | 조작→변화→값→이유를 연결하고, 모델 한계를 결과 가까이 둡니다. |

Predict/Challenge는 예측과 목표 달성을 위한 교육적 패턴으로 채택합니다. 원본 활동의 코드·문제·그림은 가져오지 않습니다. 원본의 상호작용을 실제 실행해 검증했다고 주장하지 않습니다.

## 4. Slidev용으로 재해석한 사항

- 세로 스크롤·고정 사이드바 대신 980px, 16:9의 한 화면을 사용합니다. 공통 Footer Contents와 기존 챕터 alias를 유지합니다.
- 장문 설명은 복사하지 않습니다. 기존 수식·정의·주의사항은 보존하고, 그림과 해석의 관계를 분명히 합니다.
- 클릭은 설명에 필요한 순서에 사용합니다. 기존 Quiz는 문제→정답→이유의 2클릭을 유지합니다.
- 기존 세 Lab은 처음에 Predict/Challenge, 첫 클릭에 정답/목표와 실습, 두 번째 클릭에 WHY를 보여줍니다. 숨겨진 실습은 `inert`와 `aria-hidden`으로 키보드·보조기기에서도 접근을 막습니다. 위치를 예약해 공개 시 레이아웃이 움직이지 않습니다.
- 기존 회로/Timing/SRAM의 전진·후진 단계, 식·좌표·신호 극성·계산 함수를 유지합니다. 설명 단계는 물리적 전파 지연을 측정한 시간이 아닙니다.
- 새 Backend, LMS, 로그인, 점수 저장, 대형 시뮬레이터를 추가하지 않습니다.

## 5. Color Palette

`styles/index.css`의 의미 기반 토큰을 재사용합니다. 새로운 장식용 팔레트를 만들지 않습니다.

| Token | Value | 용도 |
| --- | --- | --- |
| `--bg` | `#F7F5EF` | Warm Ivory canvas |
| `--surface` | `#FFFFFF` | 수식·회로·실습 패널 |
| `--surface-alt` | `#EEECE5` | 표 header·보조 영역 |
| `--text` | `#26343C` | 본문·신호 label |
| `--muted` | `#536068` | caption·비활성 신호 |
| `--accent` | `#086F69` | Deep Teal 강조·핵심 수식 |
| `--border` | `#D9D5CB` | 비핵심 구획 경계 |
| `--signal-active` | `#B45217` | Amber 활성 경로 |
| `--signal-high` | `#086F69` | HIGH + 1 label |
| `--signal-low` | `#536068` | LOW + 0 label |
| `--success` | `#1C7346` | PASS + slack 값 |
| `--danger` | `#AF3434` | VIOLATION + slack 값 |

옅은 border는 정보 구획에만 사용합니다. 상태·조작 가능 여부를 border 색 하나로 전달하지 않습니다. 실제 배경 위의 대비를 검사하며, Amber를 작은 본문 글자에 사용하지 않습니다.

## 6. Typography

| 역할 | 980px canvas 기준 | 굵기/규칙 |
| --- | --- | --- |
| Cover title | 52px | 700, 짧은 줄 |
| Chapter title | 40px | 700 |
| Slide title | 36px | 700 |
| Body | 21px | 400, line-height 1.45 |
| Technical/table labels | 17–19px | 숫자·단위의 대응을 유지 |
| Caption/model caveat | 15–16px | 본문과 충분한 대비 |
| Activity eyebrow | 11–14px | 보조 분류용, 학습 정보의 유일한 전달 수단으로 쓰지 않음 |

Noto Sans KR Variable은 로컬 Fontsource vendor/file dependency로 번들합니다. weights 100–900, unicode-range, font-display swap 및 fallback을 보존합니다. 실행 중 Google Fonts/CDN 요청을 추가하지 않습니다. 신호명/숫자/코드는 Consolas 계열을 사용할 수 있습니다. KaTeX 내부 수학 글꼴을 덮어쓰지 않습니다.

English heading과 표준 용어, 한국어 존댓말 설명을 사용합니다. 긴 문장을 잘라 내용·전제를 없애기보다 구조를 나누고, 실제 발표 화면을 보고 조절합니다.

## 7. Layout & Spacing

- 공통 canvas padding: top 30px, 좌우 46px, bottom 46px. Footer 위 최소 8px 안전 영역을 둡니다.
- 간격 토큰: `--space-1:8px`, `--space-2:16px`, `--space-3:24px`, `--space-4:32px`. 패널 안쪽은 14–20px, 2열 gap은 24–25px을 기준으로 합니다.
- 제목→핵심 문장→주요 시각 자료→해석 순서가 한눈에 보이게 합니다. 여러 강조 박스를 같은 비중으로 쌓지 않습니다.
- 공통 `.panel`, `.formula-panel`, `.two-col`, `.diagram`, `.stage-caption`, `.model-note`를 우선합니다. 새 스타일은 재사용 가능한 의미 중심 이름을 사용합니다.
- 챕터 시작은 Chapter Number/Title/lead/선수 지식/2–3 objectives입니다. 목차는 기존 12개 카드와 안정적인 Link를 유지합니다.

| Pattern | 우선 배치 | 기존 구현에서 재사용할 요소 |
| --- | --- | --- |
| Concept | 큰 제목, 1–2문장, 개념도 | `.concept-question`, `.diagram`, `.panel` |
| Diagram | 큰 회로/파형, label, 짧은 해석 | `LocalDiagram`, presenter SVG, `StageCaption` |
| Equation | 큰 식, 항의 의미, 단위·가정 | `.formula-panel`, `.equation-model`, KaTeX |
| Comparison | 동일 기준의 2열 또는 표 | `.two-col`, 공통 table |
| Interactive | 과제→입력→시각화→결과→WHY/MODEL | `LearningPrompt` + 기존 Lab |
| Predict/Challenge | 질문/목표→공개→이유 | `LearningPrompt`, Slidev clicks |
| Quiz | 처음 질문, 1회 정답, 2회 해설 | `QuizReveal` |

`.map-example`은 지도와 그룹 해석을 나란히 두는 작은 비교 패턴입니다. α/β 문자와 위치를 함께 표시하고, Gray 순서와 그룹 셀을 별도로 검증합니다.

## 8. Engineering Diagrams

회로가 주인공입니다. 비활성 선은 Slate, 활성 경로는 Amber, HIGH/LOW는 색과 1/0을 함께 씁니다. 방향·극성·에지·bit width·단위를 명시합니다. SVG의 연결 좌표, transistor polarity, inversion bubble, SRAM Q/QB·BL/BLB·WL은 디자인 작업에서 바꾸지 않습니다.

외부 배포 SVG는 저장소에서 독자 제작하거나 배포 가능한 라이선스만 사용합니다. 현재 `LocalDiagram`/`diagram-artwork.mjs`가 신뢰된 로컬 SVG를 inline으로 렌더링하고 ID/CSS를 instance별로 한정합니다. 이 방식을 유지해 웹폰트와 접근 가능한 이름을 공유합니다.

Mermaid는 기존 `setup/mermaid.ts`를 사용합니다. Noto 로딩 후 label을 측정하고 `stateLabelColor`를 Dark Slate로 명시합니다. Shadow DOM 안의 실제 label도 검사합니다. 개념도·단순 지연 모델·실제 전기적 해석은 구별합니다.

## 9. Equation Styling

핵심 식은 `.formula-panel` 안에 크게 배치합니다. 긴 유도는 `aligned` 또는 기존 v-click 단계를 사용하며 전진·후진 상태를 검사합니다. 식을 이미지로 만들거나 억지로 줄여 읽을 수 없게 하지 않습니다.

Boolean `+`는 OR임을 유지합니다. signed overflow/unsigned carry를 분리합니다. `skew = capture − launch`, setup max와 hold min, uncertainty의 부호와 단위를 보존합니다. 식과 회로·진리표·출력값은 서로 일치해야 합니다.

## 10. Interactive Lab Design

기존 `LogicGateSimulator`, `FullAdderSimulator`, `SetupTimingSimulator`를 재사용합니다. 조작은 semantic button/select/range, 즉시 결과는 output과 숫자·단위로 표시합니다. 입력·그림·진리표 또는 타임라인이 서로 연결되어야 합니다.

입력 이벤트의 키 전파 차단, Tab/Space/방향키, Reset, 포커스 표시를 유지합니다. 계산은 기존 `lib/logic.mjs`를 호출합니다. 새 디자인 설명 때문에 기존 출력이나 상태를 재정의하지 않습니다.

WHY는 결과의 원인, MODEL은 해석의 범위입니다. 예: XOR/OR의 차이, `A+B+Cin=2Cout+Sum`, 다른 조건 고정 시 skew와 setup slack의 관계입니다. Challenge의 목표는 현재 PASS/VIOLATION 및 slack 값으로 확인하고 점수·계정 기능을 만들지 않습니다.

## 11. Quiz / Predict / Challenge Design

- Quiz: 질문은 즉시, 정답은 1클릭, 해설은 2클릭. 기존 `QuizReveal :step="$clicks"`와 `#answer`/`#explanation`을 보존합니다.
- Predict: 먼저 질문하고, 첫 클릭에 정답·실습을 보여주며 입력을 바꿔 확인합니다. 두 번째 클릭에 이유를 읽습니다. 초기 상태에 정답이 노출되지 않아야 합니다.
- Challenge: 측정 가능한 목표를 처음부터 제시합니다. 조작·결과·해석을 구분하며 0 ns 같은 경계값의 의미를 설명합니다.
- 레이아웃 공간을 예약합니다. 후진 시 정답과 WHY가 다시 숨고, 숨겨진 컨트롤이 Tab 순서에 들어오지 않아야 합니다.

예시(실제 세 Lab의 공통 형태):

```md
---
routeAlias: lab-gates
clicks: 2
class: lab-slide
---
# Logic Gate Simulator
<LearningPrompt :step="$clicks">
A=B=1일 때 XOR와 OR의 출력은 같을까요?
<template #answer>XOR = 0 · OR = 1</template>
</LearningPrompt>
<div v-click="1" :inert="$clicks < 1" :aria-hidden="$clicks < 1">
<LogicGateSimulator :step="$clicks" />
</div>
```

## 12. Accessibility

실제 합성 배경에서 일반 텍스트 대비 4.5:1, 큰 텍스트 3:1, 중요한 그래픽 3:1을 확인합니다. 색만으로 상태를 구분하지 않습니다. Focus-visible, accessible name, live output, 숨김 정보의 `aria-hidden`/`inert`, reduced-motion을 유지합니다.

Noto가 실제 한글 glyph에 쓰이는지, fallback에 빠지지 않는지 확인합니다. 멀리서 읽을 수 있는 회로 label을 우선하고 작은 caption에 필수 정답·수식을 몰아넣지 않습니다.

## 13. Before/After QA Checklist

- [ ] Git 상태·기존 변경을 확인하고 변경 전 파일/hash 및 대표 화면을 보존합니다.
- [ ] Cover, Contents, Boolean, K-map, Adder, Timing, SRAM, Quiz, 세 Lab을 3해상도에서 비교합니다.
- [ ] 실제 전체 슬라이드와 공개 단계에서 clipping/overlap 및 Footer 간섭을 검사합니다.
- [ ] 1920×1080 / 1366×768 / 1280×720에서 폰트·대비·KaTeX·SVG·Mermaid를 확인합니다.
- [ ] Reveal 정방향/역방향, 숨김 컨트롤 Tab, Quiz 정답 노출 여부를 확인합니다.
- [ ] Gate 24조합, Full Adder 8조합, setup ±skew/0 ns/음수 slack/corner, Reset, 마우스/키보드를 검사합니다.
- [ ] Start/12개 목차/alias 직접 접근·새로고침/좌우 이동/전체 화면/Presenter Mode를 검사합니다.
- [ ] Console/404/외부 폰트 요청, `/lecture/`의 CSS/JS/SVG/WOFF2 경로를 검사합니다.
- [ ] npm ci/test/check:content/build/check:build를 실행하고 공개 산출물에 내부 메모가 없는지 확인합니다.
- [ ] 실제 결과·차단 항목·증거 경로를 기록합니다. 성공한 빌드를 공개 UI 검증으로 대신하지 않습니다.

## 14. New Slide Authoring Checklist

- [ ] AGENTS, 이 문서, 기존 Skill·스타일·컴포넌트를 읽습니다.
- [ ] 한 가지 메시지와 주 pattern을 선택하고 챕터 설명 흐름에 연결합니다.
- [ ] 12개 챕터 순서·routeAlias·목차·프레임워크·Pages 정책을 보존합니다.
- [ ] 공통 색상·폰트·spacing/panel을 재사용합니다. 새 local override를 최소화합니다.
- [ ] 수식·진리표·회로·수치·극성·단위·가정·모델 한계를 검산합니다.
- [ ] Predict/Challenge는 기존 Lab을 먼저 재사용하고 질문→결과→이유를 설계합니다.
- [ ] 출처·자산 배포 권리를 확인하며 외부 코드·본문·자산을 복제하지 않습니다.
- [ ] 기존 테스트와 실제 Playwright QA를 통과하고 변경·미검증 사항을 보고합니다.
- [ ] docs/implementation-status.md에 재개 지점을 남깁니다. 새 Push/배포는 이번 변경의 명시 승인이 있어야 합니다.
