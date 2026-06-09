# Subvocalization Research Notes

## Current Status

Date: 2026-06-09

Status:

- M0 Project Setup: complete
- M1 Problem Definition: draft complete
- M2 Evidence Review: draft complete
- M3 Assessment Design: draft complete
- M4 Intervention Library: draft complete
- M5 Practical Guide: draft complete
- M6 Document Cleanup: complete
- M7 Intervention Card Pack: complete
- M8 Sample Materials: complete
- M9 Review And Risk Audit: second pass complete
- M10 Packaging And Handoff: complete
- M11 Printable Worksheet Pack: complete
- M12 First Week Flow: complete
- M13 Genre Practice: complete
- M14 Web Page Split: complete
- M15 Basic Training Page: complete
- M16 Word Drill Page: complete
- M17 Harness Redesign: in progress with live status page, workflow page, mini check, history page, release comparison page, smoke test, validation script, and structured manifest changelog with latest-release summary; `release-gate.html` now sits in front of smoke and release approval

Current objective:

속발음 때문에 독해에 어려움을 겪는 사람을 돕기 위한 장기 연구 프로젝트의 M1-M17 초안을 작성했고, 사용자용/실습용/연구용/운영용 산출물을 별도 파일로 분리했다. `README.html`, `interventions.html`, `sample-materials.html`, `worksheet-pack.html`, `release-gate.html`, `release-checklist.html`, `first-week-flow.html`, `genre-practice.html`, `basic-training.html`, `training-materials.html`, `word-drills.html`, `harness-index.html`, `harness-design.html`, `harness-manifest.json`, `harness-checklist.html`, `harness-compare.html`, `harness-status.html`, `harness-workflow.html`, `harness-mini.html`, `harness-history.html`, `harness-release-compare.html`, `harness-smoke.html`, `harness-smoke.mjs`, `harness-validate.mjs`, `index.html`, `app.html`, `library.html`도 생성했으며, 사용자-facing 문서의 2차 안전성 리뷰와 최종 패키징, 최신 이력 요약을 반영했다. 다음 유용한 작업은 `release-gate.html`에서 전체 경로를 보고, `harness-smoke.html`로 구조를 확인한 뒤 `release-checklist.html`로 최종 공개 검토를 하는 것이다.

Current safety baseline:

- 최신 사용자-facing 기준은 `README.html`, `guide.html`, `basic-training.html`, `training-materials.html`, `word-drills.html`, `harness-index.html`, `harness-design.html`, `harness-manifest.json`, `harness-checklist.html`, `harness-compare.html`, `harness-status.html`, `harness-workflow.html`, `harness-mini.html`, `harness-history.html`, `harness-release-compare.html`, `harness-smoke.html`, `assessment.html`, `sample-materials.html`, `worksheet-pack.html`, `first-week-flow.html`, `genre-practice.html`, `evidence.html`, `interventions.html`, `index.html`, `app.html`, `library.html`을 우선한다.
- 아래의 오래된 연구 메모리에 남아 있는 `Type A-E`, `Suppression-Obsessed`, 20%p/10-20%p 같은 수치 중단 기준, 입술/턱/혀/숫자 세기식 억제 기법은 최신 기준으로 대체되었다.
- 현재 기준은 고정 유형이 아니라 "시작 패턴"이며, 중단 기준은 이해도, 요약 품질, 피로, 불안, 자기감시의 분명한 악화다.
- 속발음 억제는 일반 훈련이 아니라 쉬운 글에서만 가능한 제한적 안전성 확인 실험이다. 구체적인 방해 과제는 권하지 않는다.

## Working Hypothesis

속발음은 독해에서 항상 제거해야 하는 장애물이 아니다. 많은 독자에게 음운 처리와 내적 발화는 이해, 기억, 문장 구조 처리에 도움을 줄 수 있다.

문제가 되는 경우는 다음과 같을 수 있다.

- 모든 텍스트를 실제 말하기 속도에 가깝게 읽어 속도가 과도하게 제한된다.
- 쉬운 글에서도 단어 하나하나를 마음속으로 발음하느라 의미 단위 처리가 늦다.
- 속발음 억제에 집착해 오히려 이해도와 집중이 떨어진다.
- 불안, 완벽주의, 재독 습관, 낮은 어휘 친숙도, ADHD, 난독증 같은 다른 요인을 속발음 문제로 오해한다.

따라서 목표는 "속발음 제거"가 아니라 "읽기 목적과 텍스트 난이도에 맞춘 내적 발화 조절"이다.

## Core Research Questions

1. 속발음은 독해 이해와 작업기억에서 어떤 기능을 하는가?
2. 속발음이 독해 속도를 제한하는 조건은 무엇인가?
3. 속발음을 줄이는 훈련은 어떤 독자와 텍스트에서 효과적일 수 있는가?
4. 속발음을 줄이면 이해도, 기억, 피로도는 어떻게 변하는가?
5. 일반 독자, 시험 준비생, 업무 문서 독자, 외국어 학습자에게 다른 접근이 필요한가?
6. 속발음 문제가 아니라 다른 문제일 가능성을 어떻게 선별할 것인가?

## M1 Problem Definition

### Core Definition

이 프로젝트에서 "속발음 문제"는 속발음이 있다는 사실 자체가 아니라, 읽기 목적에 비해 내적 발화가 과도한 비용을 만들고 독해 성과를 떨어뜨리는 상태를 뜻한다.

속발음은 다음 기능을 할 수 있다.

- 단어의 음운 형태를 유지해 문장 이해를 돕는다.
- 낯선 단어, 복잡한 문장, 기억해야 할 문구를 작업기억에 붙잡아 둔다.
- 글의 어조, 문장 구조, 논리 연결을 따라가게 한다.
- 외국어 독서에서 철자, 소리, 의미를 연결하는 발판이 된다.

따라서 목표는 "속발음 제거"가 아니라 "목적, 난이도, 이해도에 맞춘 조절"이다.

### Normal Subvocalization

속발음이 정상 독해 과정으로 볼 수 있는 경우:

| Situation | Why it can be normal |
| --- | --- |
| 어려운 개념, 논증, 전문용어를 읽는다. | 음운적 재현이 작업기억과 문장 구조 추적을 도울 수 있다. |
| 정확한 문구를 기억해야 한다. | 법률, 시험, 정의, 인용문처럼 단어 순서가 중요할 때 내적 발화가 도움이 될 수 있다. |
| 외국어 또는 익숙하지 않은 문체를 읽는다. | 소리와 의미를 연결하며 처리하는 과정이 자연스럽다. |
| 문학, 시, 연설문처럼 리듬과 어조가 의미에 중요하다. | 내적 음성이 문체와 감정 이해에 기여할 수 있다. |
| 천천히 읽지만 이해도와 기억이 높고 피로가 낮다. | 속도보다 정확성이 중요한 목적에서는 문제가 아닐 수 있다. |

### Potentially Problematic Subvocalization

속발음이 문제가 될 수 있는 경우:

| Pattern | Problem signal | What to check first |
| --- | --- | --- |
| 쉬운 글도 말하는 속도 이상으로 빨라지지 않는다. | 시간 압박이 크고 처리량이 낮다. | 텍스트 난이도, 어휘 친숙도, 목적 설정 |
| 모든 단어를 같은 강도로 마음속에서 발음한다. | 핵심/비핵심 구분이 약하고 문단 의미를 늦게 잡는다. | 의미 단위 chunking 가능 여부 |
| 속발음을 억제하려 하면 이해도가 급락한다. | 억제 훈련이 현재 독자에게 맞지 않을 수 있다. | 억제보다 조절 훈련 필요 |
| 같은 줄이나 문장을 반복해서 읽는다. | 속발음보다 주의, 불안, 완벽주의, 시선 회귀가 핵심일 수 있다. | 재독 원인, 집중 이탈, 불안 |
| 읽고 나면 피로하지만 요약이 약하다. | 내적 낭독은 했지만 의미 구성은 약할 수 있다. | 단락 요지 회수, 질문 기반 읽기 |
| 특정 상황에서만 심해진다. | 시험 불안, 시간 제한, 낯선 주제의 영향일 수 있다. | 상황별 기록 |

### Boundary Rule

속발음 조절이 필요한지 판단할 때는 세 가지를 함께 본다.

1. Speed: 목적에 비해 읽기 속도가 지나치게 느린가?
2. Comprehension: 속도를 높이면 이해도와 기억이 얼마나 떨어지는가?
3. Cost: 피로, 불안, 재독, 회피가 함께 나타나는가?

속발음이 있어도 이해도, 기억, 목적 달성이 좋고 피로가 낮으면 우선 문제로 보지 않는다. 반대로 속발음을 줄여 속도는 빨라졌지만 이해도가 떨어지면 개선으로 보지 않는다.

### Differential Questions

속발음 문제로 보기 전에 확인할 가능성:

- 어휘 부족: 모르는 단어가 많아 느린가?
- 배경지식 부족: 주제가 낯설어 문장마다 멈추는가?
- 문장 구조 난이도: 긴 문장, 중첩 구조, 추상어 때문에 느린가?
- 집중 문제: 읽는 중 생각이 자주 벗어나는가?
- 불안/완벽주의: 완벽히 이해해야 한다는 압박 때문에 재독하는가?
- 시각 피로: 눈의 피로, 줄 놓침, 두통이 있는가?
- 난독증/언어처리 문제: 오래 지속된 읽기 어려움이 있고 학업/업무 기능에 영향을 주는가?
- 외국어 독서: 발음, 번역, 의미 처리가 동시에 일어나는가?

## Initial Self-Diagnosis Questionnaire

Scoring:

- 0 = 전혀 아니다
- 1 = 가끔 그렇다
- 2 = 자주 그렇다
- 3 = 거의 항상 그렇다

Interpretation:

- 이 질문지는 진단 도구가 아니다.
- 점수는 사용자 유형과 다음 평가 방향을 잡기 위한 출발점이다.
- 총점보다 "어떤 묶음에서 높은가"를 본다.

### Common Questions

| No. | Question | Signal |
| --- | --- | --- |
| C1 | 쉬운 글을 읽을 때도 모든 단어를 마음속으로 또렷하게 발음한다. | word-by-word |
| C2 | 읽는 속도가 실제 말하기 속도와 비슷하다고 느낀다. | speed bottleneck |
| C3 | 빨리 읽으려고 하면 내용이 거의 남지 않는다. | comprehension risk |
| C4 | 같은 문장이나 줄로 자주 되돌아간다. | regression/attention |
| C5 | 다 읽고 나면 단어는 본 것 같은데 요지가 흐릿하다. | meaning integration |
| C6 | 어려운 글보다 쉬운 글에서도 같은 문제가 생긴다. | possible habit issue |
| C7 | 시험, 업무, 마감 상황에서 속발음이 더 강해진다. | anxiety/context |
| C8 | 속발음을 없애려는 시도를 한 뒤 독해가 더 불편해졌다. | suppression risk |
| C9 | 외국어 글을 읽을 때 발음이나 번역이 머릿속에서 멈추지 않는다. | second-language |
| C10 | 눈의 피로, 두통, 줄 놓침 때문에 재독이 늘어난다. | visual/medical check |

### Type A. Slow-but-accurate Reader

High-signal questions:

- A1. 이해도는 좋은 편이지만 시간이 항상 부족하다.
- A2. 중요한 글을 읽을 때 문장 하나하나를 거의 암송하듯 읽는다.
- A3. 읽은 뒤 설명은 잘하지만 처리량이 낮다.
- A4. 쉬운 정보 탐색 글도 정독 모드로 읽는다.

Likely first step:

- 읽기 목적을 먼저 정하고 scan/skim/read/study 모드를 구분한다.
- "빠르게 읽기"보다 "정독하지 않아도 되는 부분을 식별하기"를 먼저 훈련한다.

### Type B. Word-by-word Reader

High-signal questions:

- B1. 조사, 접속어, 익숙한 단어까지 모두 같은 강도로 속발음한다.
- B2. 문장을 끝까지 읽어야 의미가 잡히고, 중간에는 구조가 보이지 않는다.
- B3. 한 단락을 읽고 핵심어 2-3개를 바로 떠올리기 어렵다.
- B4. 단어별 발음은 또렷하지만 문단 요약은 약하다.

Likely first step:

- 의미 단위 chunking과 단락 핵심어 회수를 평가한다.
- 속발음 억제보다 "발음 단위 줄이기"를 먼저 본다.

### Type C. Suppression-Obsessed Reader

High-signal questions:

- C11. 속발음은 나쁜 습관이라 반드시 없애야 한다고 믿는다.
- C12. 속발음을 없애려고 음악, 숫자 세기, 혀 고정 등을 시도했다.
- C13. 억제 중에는 빨라지지만 이해도와 기억이 떨어진다.
- C14. 읽는 동안 속발음을 하고 있는지 감시하느라 내용에 덜 집중한다.

Likely first step:

- 속발음 감시를 줄이고 이해도 기준선을 회복한다.
- 억제 훈련은 중단 기준을 둔 제한 실험으로만 다룬다.

### Type D. Attention/Anxiety-Linked Reader

High-signal questions:

- D1. 글을 읽다가 다른 생각으로 자주 빠진다.
- D2. 완벽히 이해하지 못했다는 느낌 때문에 같은 문장을 반복한다.
- D3. 시간 제한이 있으면 평소보다 훨씬 느려진다.
- D4. 읽기 전부터 실패할 것 같다는 압박이 크다.

Likely first step:

- 속발음 자체보다 재독 트리거, 불안, 주의 이탈을 기록한다.
- 짧은 세션과 목적 질문을 먼저 적용한다.

### Type E. Second-Language Reader

High-signal questions:

- E1. 외국어 단어를 볼 때 발음 확인과 한국어 번역이 동시에 일어난다.
- E2. 익숙한 단어는 빠르지만 낯선 단어가 나오면 전체 흐름이 멈춘다.
- E3. 소리 내어 읽으면 이해가 나아지는 문장이 많다.
- E4. 문법 구조보다 단어 발음에 주의가 묶인다.

Likely first step:

- 속발음 억제보다 어휘 친숙도, 구문 단위 처리, 번역 의존도를 분리 측정한다.
- 외국어 독서에서는 음운 처리를 무조건 줄이지 않는다.

## M1 Weak Claims Marked For Verification

| Claim | Status | Why it needs verification |
| --- | --- | --- |
| 쉬운 글에서는 속발음을 줄여도 이해도를 유지할 수 있다. | 검증 필요 | 독자 수준, 글 난이도, 측정 방식에 따라 달라질 수 있다. |
| 포인터 pacing은 속발음 문제 독자에게 효과적이다. | 검증 필요 | 시선 회귀 감소와 이해도 유지 근거를 분리해서 확인해야 한다. |
| 단락 핵심어 회수는 word-by-word 독자의 의미 통합을 개선한다. | 검증 필요 | 실용적 가설이지만 직접 연구 근거 확인 필요. |
| 속발음 강도 1-5점 자가평가는 변화 추적에 충분하다. | 검증 필요 | 주관 척도의 신뢰도와 실제 독해 성과와의 관계 확인 필요. |
| 외국어 독자에게 속발음은 대체로 보존해야 한다. | 검증 필요 | 언어 숙련도, 문자 체계, 학습 목적에 따라 달라질 수 있다. |
| 재독이 많은 경우 속발음보다 불안/주의 문제가 핵심일 수 있다. | 검증 필요 | 감별 질문은 타당하지만 실제 선별 기준은 추가 근거 필요. |
| 속발음을 완전히 제거하는 접근은 위험할 수 있다. | 검증 필요 | 이해도 손실 근거는 있으나 "위험"의 범위와 조건을 정교화해야 한다. |
| 한국어 독해 속도는 WPM보다 어절/분, 글자/분을 함께 봐야 한다. | 검증 필요 | 한국어 독해 평가 관행과 지표 근거 확인 필요. |

## M2 Evidence Review

### Practical Conclusion

현재 근거가 지지하는 방향은 "속발음 제거"가 아니라 "읽기 목적과 텍스트 난이도에 맞춘 내적 발화 조절"이다.

가장 강한 근거:

- 음운 처리와 내적 발화는 숙련 독해에서도 사라지는 단순한 나쁜 습관이 아니다.
- 속독 훈련이나 RSVP 앱처럼 읽기 속도를 크게 올리면서 이해도를 그대로 유지한다는 주장은 강한 근거가 부족하다.
- 내적 발화 억제는 쉬운 글에서는 영향이 작을 수 있지만, 어려운 글, 문장 통합, 추론, 정확한 문구 기억에서는 이해를 해칠 수 있다.
- skimming은 유용한 읽기 모드지만, full comprehension을 유지하는 reading과 같은 것이 아니다.

### Key Sources

| Source | Evidence type | Main use in this project |
| --- | --- | --- |
| Leinenger, 2014, Phonological coding during reading | Review | phonological coding, inner speech, subvocalization을 같은 개념으로 뭉뚱그리지 않기 위한 핵심 배경 |
| Rayner et al., 2016, So Much to Read, So Little Time | Review | 속독, RSVP, skimming, 시선 운동, 이해도 손실에 대한 핵심 검토 |
| Coltheart, Avons & Trollope, 1990 | Experimental study | articulatory suppression이 문장 이해의 음운 코드 사용에 영향을 줄 수 있다는 근거 |
| Slowiaczek & Clifton, 1980 | Experimental study | subvocalization 차단이 문장 내/문장 간 의미 통합을 요구하는 이해에 손상을 줄 수 있다는 근거 |
| Daneman & Newson, 1992 | Experimental study | 정상 묵독에서 concurrent speaking이 이해를 떨어뜨릴 수 있고 개인차가 있다는 근거 |
| Hardyck & Petrinovich, 1970 | Older biofeedback study | 쉬운 글에서는 speech-muscle activity 감소가 큰 손실 없이 가능할 수 있으나 어려운 글에서는 손상이 생길 수 있다는 조건부 근거 |
| Baddeley, Gathercole & Papagno, 1998 | Review/theory | phonological loop가 낯선 음운 형태와 새로운 단어 학습에 중요하다는 배경 |
| Baddeley, 1984 | Review/theory | reading과 working memory, articulatory loop 연결 배경 |
| Alderson-Day & Fernyhough, 2015 | Review | inner speech가 단일 현상이 아니라 condensed/expanded, speaking/hearing 등 다양한 형태라는 배경 |
| Norris et al., 2018 | Experimental study/review context | articulatory suppression이 모든 phonological processing을 단순히 제거하지 않는다는 주의점 |
| Chung/Legge visual span studies | Perceptual learning/low vision context | visual span training은 저시력/주변시 맥락 근거가 강하고 일반 독자의 속독 근거로 일반화하면 안 됨 |
| Korean reading speed app / Korean MNREAD studies | Measurement studies | 한국어 읽기 속도 측정은 WPM을 쓰는 연구도 있으나 글자/어절/이해도 병행 필요성을 남김 |

### Claim Ratings

| Claim | Evidence rating | Current judgment |
| --- | --- | --- |
| 속발음/음운 코딩은 숙련 묵독에서도 정상적으로 나타날 수 있다. | High | 정상 독해의 일부로 본다. 문제 여부는 비용과 목적 적합성으로 판단한다. |
| 속발음은 항상 나쁜 습관이며 제거해야 한다. | Strong evidence against | 프로젝트 금지 프레임. "제거" 대신 "조절"을 쓴다. |
| 내적 발화 억제는 이해를 해칠 수 있다. | Moderate-High | 특히 어려운 글, 문장 통합, 추론, 정확한 단어 순서 기억에서 주의한다. |
| 쉬운 글에서는 속발음을 일부 줄여도 이해도 손실이 작을 수 있다. | Moderate, conditional | 텍스트 난이도와 독자 수준에 따라 달라진다. 검증 필요 |
| phonological loop는 독해 관련 verbal memory를 지지한다. | High for verbal memory, Moderate for comprehension | 독해는 어휘, 문법, 배경지식, 주의, 시선 운동도 함께 작동한다. |
| 속독은 속도 2-3배 증가와 완전한 이해도 유지를 동시에 달성한다. | Strong evidence against | 고속 처리는 대개 skimming에 가깝고 세부 이해와 추론은 손실될 수 있다. |
| skimming은 목적에 따라 유용하다. | Moderate-High | 핵심 정보 탐색과 요지 파악에는 유용하지만 정독을 대체하지 않는다. |
| articulatory suppression은 일반 독자에게 좋은 훈련법이다. | Low | 연구 조작에 가깝다. 실전 훈련으로 쓰려면 제한적 실험과 중단 기준이 필요하다. |
| chunking/meaning-unit reading은 word-by-word 독자에게 도움이 될 수 있다. | Low-Moderate | 읽기 유창성 관점에서는 그럴듯하지만 subvocalization-specific 근거는 약하다. 검증 필요 |
| pointer pacing은 속발음을 줄인다. | Low | 주의 유지나 재독 감소 효과와 속발음 감소 효과를 분리해야 한다. 검증 필요 |
| visual-span training은 일반 독자의 속발음 문제 해결책이다. | Low | 저시력/주변시 읽기 근거를 일반 속독으로 일반화하지 않는다. 검증 필요 |
| 외국어 독자는 속발음을 대체로 보존해야 한다. | Moderate-Low | 낯선 단어와 음운 학습에는 도움이 될 수 있으나 숙련도, 문자 체계, 목적에 따라 다르다. 검증 필요 |
| 한국어 독해 속도는 WPM만으로 충분히 평가된다. | Low | 한국어 연구에서도 WPM을 쓰지만, 사용자 평가에서는 어절/분, 글자/분, 이해도 문항을 병행한다. 검증 필요 |

### Myths To Reject

| Myth | Replacement |
| --- | --- |
| 속발음을 없애면 누구나 빠르고 정확하게 읽는다. | 속발음은 목적과 난이도에 맞춰 조절한다. |
| 이해도 손실 없는 극단적 속독이 가능하다. | 속도와 이해도 사이에는 trade-off가 있다. |
| 되돌아읽기는 항상 나쁜 습관이다. | 일부 회귀는 오해를 고치고 이해를 회복하는 기능을 한다. |
| RSVP나 한 단어씩 빠르게 보여주는 앱은 눈 움직임 낭비를 제거한다. | 시선 운동 중에도 인지 처리가 계속되며, 문맥과 되돌아읽기 기회가 사라질 수 있다. |
| 속발음 억제 훈련은 곧 독해력 향상 훈련이다. | 억제는 실험 조작에 가깝고, 실전 훈련은 이해도 기준선과 중단 기준이 필요하다. |
| 한국어도 영어 WPM 기준만 쓰면 된다. | 한국어는 어절, 글자, 문장 난이도, 이해도를 함께 기록한다. |

### Intervention Implications

M4에서 훈련법을 만들 때 적용할 규칙:

- 먼저 reading mode를 구분한다: scan, skim, read, study.
- 쉬운 글에서만 속도 실험을 시작한다.
- 어려운 글, 시험 지문, 법률/의료/계약 문서는 속도 훈련 대상에서 제외한다.
- 속발음 억제는 일반 훈련법이 아니라 "제한 실험"으로만 둔다.
- chunking, 목적 질문, 단락 핵심어 회수는 속발음 억제가 아니라 의미 처리 강화 훈련으로 분류한다.
- pointer pacing은 속발음 개선법이 아니라 시선/주의 조절 후보로 분류한다.
- 모든 훈련은 이해도, 요약 품질, 피로도, 재독률을 함께 본다.

### Remaining Uncertainties

- 어떤 독자가 word-by-word inner speech를 줄여도 이해도 손실이 없는가?
- pacing, chunking, purpose-setting이 실제로 속발음을 줄이는가, 아니면 주의와 전략 사용을 개선하는가?
- EMG나 실험실 suppression 없이 속발음을 신뢰도 있게 측정할 방법은 무엇인가?
- 한국어에서는 어절/분, 글자/분, WPM 중 무엇이 실용 평가에 가장 좋은가?
- L2 독자, 난독증, ADHD, 불안성 재독, 시각 피로 독자는 어떻게 분리 평가해야 하는가?

### M2 Guardrails

- 속도 향상은 이해도 유지 없이는 성공으로 보지 않는다.
- 억제 중 이해도, 기억, 집중, 피로가 악화되면 즉시 중단한다.
- "분당 수천 단어", "속발음 제거", "이해도 손실 없는 속독" 같은 문구는 쓰지 않는다.
- 자가진단 점수는 단독 결론에 쓰지 않고 실제 텍스트 기반 기준선 평가와 연결한다.
- 의학적/임상적 가능성이 있으면 속발음 훈련보다 평가와 전문가 상담 권고를 우선한다.

## M3 Assessment Design

### Assessment Principle

속발음 문제는 주관적 느낌만으로 판단하지 않는다. 기준선 평가는 항상 다음 네 축을 함께 본다.

1. Speed: 얼마나 빨리 읽었는가?
2. Comprehension: 핵심 내용을 얼마나 정확히 이해했는가?
3. Retention: 읽은 뒤 요지와 근거를 회수할 수 있는가?
4. Cost: 피로, 불안, 재독, 속발음 감시가 얼마나 컸는가?

속도가 빨라도 이해도와 요약 품질이 떨어지면 개선이 아니다. 반대로 속도가 느려도 이해도, 기억, 피로가 양호하고 읽기 목적을 달성했다면 속발음 자체를 문제로 보지 않는다.

### Text Selection Rules

평가 텍스트는 사용자가 직접 고르되 다음 조건을 맞춘다.

| Text type | Length | Difficulty | Purpose |
| --- | --- | --- | --- |
| Easy explanatory text | 600-900 Korean characters | 낯선 전문용어가 거의 없고 배경지식 의존이 낮음 | 쉬운 글에서도 word-by-word 병목이 있는지 확인 |
| Difficult argumentative text | 900-1,400 Korean characters | 추상어, 논증 구조, 반론/근거가 포함됨 | 정확한 이해가 필요한 글에서 속도-이해도 균형 확인 |
| Optional work/study text | 700-1,200 Korean characters | 실제 사용자가 자주 읽는 종류 | 평가 결과의 실전 전이 확인 |

Control rules:

- 처음 보는 글을 사용한다.
- 너무 흥미 있거나 이미 잘 아는 주제는 피한다.
- 표, 수식, 이미지 의존도가 큰 글은 M3 기준선에서는 제외한다.
- 법률, 의료, 계약, 고위험 의사결정 문서는 속도 실험 대상으로 쓰지 않는다.
- 외국어 독자는 모국어 텍스트와 외국어 텍스트를 분리해서 평가한다.

### Metrics

| Metric | How to record | Why it matters |
| --- | --- | --- |
| Characters per minute | 공백 제외 글자 수 / 읽은 분 | 한국어 텍스트량을 단순하게 기록 |
| Eojeol per minute | 띄어쓰기 기준 어절 수 / 읽은 분 | 한국어의 단어형 처리 속도 근사치 |
| Comprehension score | 5문항 중 정답 수 | 속도 향상이 이해 손실을 만들었는지 확인 |
| Summary quality | 0-3점 | 문단 의미 통합과 기억 확인 |
| Fatigue | 1-5점 | 속도 훈련의 비용 확인 |
| Subvocalization intensity | 1-5점 | 내적 발화 주관 강도 추적 |
| Rereading count | 되돌아간 문장/줄 수 대략 기록 | 주의, 불안, 이해 실패 신호 |
| Confidence | 1-5점 | 이해했다고 느끼는 정도와 실제 점수 차이 확인 |
| Topic familiarity | 1-5점 | 배경지식 때문에 속도와 이해도가 왜곡되는지 확인 |
| Anxiety/pressure | 1-5점 | 시간 제한, 완벽주의, 시험 압박 영향을 확인 |
| Purpose fit | 1-5점 | 읽기 목적에 맞게 충분히 읽었는지 확인 |

Summary quality scale:

- 0: 거의 기억하지 못함
- 1: 단어 몇 개만 회수
- 2: 핵심 주장 또는 정보는 회수하지만 근거/관계가 약함
- 3: 핵심 주장, 근거, 관계를 간단히 설명 가능

### 10-Minute Baseline Protocol

Purpose:

처음 시작하는 사용자가 부담 없이 현재 독해 패턴을 확인한다.

Materials:

- 쉬운 설명문 1개
- 어려운 논증문 1개
- 각 글당 이해도 질문 5개: 사실 2개, 추론 2개, 요지 1개

Procedure:

1. 오늘 컨디션, 주제 친숙도, 예상 난이도를 1-5점으로 기록한다.
2. 타이머를 준비한다.
3. 쉬운 글을 평소 방식으로 읽는다.
4. 읽은 시간을 초 단위로 기록한다.
5. 글을 덮고 2문장 이내로 요약한다.
6. 이해도 질문 5개에 답한다.
7. 피로도, 속발음 강도, 자신감, 재독 횟수, 불안/압박을 기록한다.
8. 같은 절차를 어려운 글에 반복한다.

Scoring formula:

- 글자/분 = 공백 제외 글자 수 / 읽은 초 * 60
- 어절/분 = 띄어쓰기 기준 어절 수 / 읽은 초 * 60
- 이해도 = 정답 수 / 5 * 100
- 총 비용 = 피로도 + 속발음 강도 + 재독 부담

Do not:

- 첫 평가에서 속발음을 억제하려고 하지 않는다.
- 빨리 읽으려는 실험을 하지 않는다.
- 이해도 질문을 보면서 글을 다시 확인하지 않는다.

### 20-Minute Baseline Protocol

Purpose:

평소 읽기와 속도 조절 시도를 비교한다.

Materials:

- 쉬운 설명문 2개
- 어려운 논증문 2개

Procedure:

1. 쉬운 글 A와 어려운 글 A는 평소 방식으로 읽는다.
2. 쉬운 글 B와 어려운 글 B는 "조금 더 빠르게, 그러나 이해를 유지한다"는 목표로 읽는다.
3. 각 글마다 시간, 이해도, 요약, 피로도, 속발음 강도, 재독 횟수를 기록한다.
4. 평소 방식과 빠른 방식의 차이를 비교한다.

Interpretation:

- 빠른 방식에서 이해도 80% 이상, 요약 2점 이상, 피로도 증가 1점 이하라면 속도 조절 실험 가능성이 있다.
- 빠른 방식에서 이해도 20%p 이상 하락하거나 요약이 0-1점이면 억제/속도 실험을 중단한다.
- 어려운 글에서만 점수가 급락하면 난이도별 reading mode 구분이 필요하다.

### Weekly Tracking Sheet

| Date | Text type | Topic familiarity | Mode | Characters/min | Eojeol/min | Comprehension % | Summary 0-3 | Fatigue 1-5 | Subvocal 1-5 | Rereads | Anxiety 1-5 | Purpose fit 1-5 | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| YYYY-MM-DD | easy/difficult/work/L2 | 1-5 | normal/skim/read/study |  |  |  |  |  |  |  |  |  |  |

Weekly review questions:

- 속도는 올랐지만 이해도나 요약 품질이 떨어졌는가?
- 쉬운 글과 어려운 글의 차이가 큰가?
- 피로도 또는 재독률이 줄었는가?
- 속발음 강도보다 읽기 목적 달성이 좋아졌는가?
- 특정 상황, 시간대, 주제에서만 문제가 심해지는가?

### Type Mapping Rules

| Pattern in assessment | Likely type | First interpretation |
| --- | --- | --- |
| 이해도 80% 이상, 요약 2-3점, 속도만 낮음 | Type A. Slow-but-accurate | 속발음 문제라기보다 목적별 읽기 모드 전환이 우선 |
| 쉬운 글에서도 속도 낮고 요약 0-1점 | Type B. Word-by-word | 단어별 낭독은 있지만 의미 단위 통합이 약할 수 있음 |
| 빠른 방식에서 속도 상승, 이해도 20%p 이상 하락 | Type C. Suppression-Obsessed risk | 억제보다 이해도 기준선 회복 필요 |
| 재독 횟수 높고 자신감 낮으며 피로/불안 높음 | Type D. Attention/Anxiety-linked | 속발음보다 재독 트리거와 주의 이탈 확인 필요 |
| 모국어는 양호하나 외국어에서 속도/이해도 급락 | Type E. Second-language | 어휘 친숙도, 구문 처리, 번역 의존도 분리 필요 |
| 눈 피로, 두통, 줄 놓침이 높은 재독과 함께 나타남 | Visual/medical check | 훈련보다 시각 환경 점검 또는 전문가 상담 우선 |

### Red Flags

다음이 있으면 속발음 훈련보다 평가, 환경 조정, 전문가 상담 권고를 우선한다.

- 눈 통증, 두통, 복시, 줄 놓침이 반복된다.
- 읽기 어려움이 어릴 때부터 지속되어 학업/업무 기능에 큰 영향을 준다.
- 문장을 읽어도 단어 인식 자체가 자주 무너진다.
- 불안이나 완벽주의 때문에 읽기 회피가 심하다.
- 속발음 억제 시도 후 이해도, 집중, 수면, 불안이 악화된다.

### M3 Validation Checklist

- 쉬운 글과 어려운 글을 분리한다.
- 속도와 이해도를 동시에 기록한다.
- 요약 품질과 피로도를 포함한다.
- 한국어에서는 글자/분과 어절/분을 함께 기록한다.
- 자가진단 점수만으로 유형을 확정하지 않는다.
- 평가 결과가 훈련 처방이 아니라 다음 실험의 출발점임을 명시한다.

## M4 Intervention Library

### Intervention Principle

훈련의 목표는 속발음을 없애는 것이 아니다. 목표는 읽기 목적에 맞게 주의, 속도, 의미 단위 처리, 재독을 조절하면서 이해도를 보존하는 것이다.

모든 훈련은 다음 조건을 만족해야 한다.

- 쉬운 글에서 먼저 시도한다.
- M3 기준선보다 이해도와 요약 품질이 떨어지면 성공으로 보지 않는다.
- 속도, 이해도, 요약, 피로, 재독, 속발음 강도를 함께 기록한다.
- 어려운 논증문, 시험 지문, 법률/의료/계약 문서에는 속도 실험을 적용하지 않는다.
- 억제 훈련은 일반 처방이 아니라 제한적 실험으로만 둔다.

### Card 1. Purpose Question

Target types:

- Type A: 모든 글을 정독하는 slow-but-accurate reader
- Type D: 불안 때문에 같은 문장을 반복하는 reader
- 업무/시험 독자: 제한 시간 안에 정보 우선순위가 필요한 경우

Do not use when:

- 글의 세부 문구를 정확히 외워야 하는 경우
- 법률, 의료, 계약처럼 누락 위험이 큰 글
- 처음 배우는 개념이라 전체 구조를 천천히 익혀야 하는 경우

Expected mechanism:

- 단어별 내적 낭독보다 "무엇을 찾아야 하는가"를 먼저 활성화한다.
- 정독할 부분과 넘길 부분을 구분해 불필요한 속발음 부담을 줄인다.

Procedure:

1. 읽기 전 30초 동안 질문 1개를 고른다.
2. 질문 유형을 표시한다: 정보 찾기, 요지 파악, 주장 평가, 기억/학습.
3. 글을 읽는 동안 질문과 관련 없는 세부는 표시만 하고 멈추지 않는다.
4. 읽은 뒤 질문에 1-2문장으로 답한다.

Session length:

- 5-8분
- 쉬운 설명문 1개 또는 업무 문서 일부

Metrics:

- 목적 적합도 1-5
- 이해도 0-5
- 요약 품질 0-3
- 재독 횟수
- 피로도 1-5

Stop criteria:

- 목적 질문 때문에 글의 핵심을 과도하게 놓친다.
- 이해도 20%p 이상 하락한다.
- 불안이 올라가서 질문을 계속 바꾸게 된다.

### Card 2. Mode Switching

Target types:

- Type A: 모든 글을 read/study 모드로 읽는 독자
- Type C: 속발음 제거와 빠른 읽기를 혼동하는 독자
- Type D: 시간 제한에서 읽기 방식이 무너지는 독자

Modes:

| Mode | Goal | Acceptable comprehension |
| --- | --- | --- |
| Scan | 특정 정보 찾기 | 찾은 정보의 정확성 |
| Skim | 구조와 요지 파악 | 요지와 큰 흐름 |
| Read | 일반 이해 | 핵심 주장과 근거 |
| Study | 기억과 적용 | 세부, 구조, 회상 |

Expected mechanism:

- "빠르게 읽기"를 하나의 기술로 보지 않고 목적별 읽기 방식으로 분리한다.
- 속발음 강도를 줄이는 대신 필요한 곳에만 내적 발화를 배분한다.

Procedure:

1. 글을 읽기 전에 mode를 하나 고른다.
2. mode별 성공 기준을 정한다.
3. 같은 글을 다시 읽지 않고, 정해진 mode로 한 번 읽는다.
4. 읽은 뒤 성공 기준만 평가한다.

Session length:

- 10분
- 쉬운 글 2개를 서로 다른 mode로 읽는다.

Metrics:

- mode 선택 적합도 1-5
- 목적 적합도 1-5
- 이해도 또는 정보 찾기 정확도
- 피로도
- 속발음 강도

Stop criteria:

- skim/scan을 full comprehension 실패로 오해한다.
- study가 필요한 글을 scan으로 처리하려 한다.
- mode 전환이 불안이나 자기감시를 키운다.

### Card 3. Meaning-Unit Chunking

Target types:

- Type B: 단어별로 끊어 읽고 문단 의미가 약한 독자
- Type A: 정확하지만 처리량이 낮은 독자
- 외국어 중급 독자: 단어는 알지만 구문 단위 처리가 느린 경우

Do not use when:

- 단어 인식 자체가 불안정한 초보 독자
- 매우 어려운 외국어 문장
- 속도를 올리려는 압박이 큰 시험 직전

Expected mechanism:

- 내적 발화 단위를 단어 하나에서 의미 덩어리로 넓힌다.
- 문장 구조와 핵심 관계를 먼저 잡게 한다.

Procedure:

1. 쉬운 설명문에서 4-6문장을 고른다.
2. 각 문장을 2-4개의 의미 단위로 슬래시(`/`) 표시한다.
3. 표시한 단위별로 마음속에서 짧게 읽는다.
4. 문장 전체를 다시 보고 핵심 관계를 말한다: 원인, 대조, 예시, 결론.
5. 다음 문단은 표시 없이 같은 방식으로 읽어본다.

Example:

```text
속발음은 / 모든 경우에 제거할 대상이 아니라 / 읽기 목적과 난이도에 따라 / 조절할 수 있는 과정이다.
```

Session length:

- 8-12분
- 1회 1문단

Metrics:

- 문장별 chunk 수
- 요약 품질 0-3
- 이해도 0-5
- 속발음 강도 1-5
- 피로도 1-5

Stop criteria:

- slash 표시 자체에 집착해 읽기 흐름이 깨진다.
- 표시 후에도 요약 품질이 개선되지 않는다.
- 어려운 글에서 피로가 급격히 올라간다.

### Card 4. Paragraph Keyword Recall

Target types:

- Type B: 단어는 읽었지만 문단 요지가 흐릿한 독자
- Type D: 재독이 많고 읽은 내용이 남지 않는 독자
- Type A: 세부는 기억하지만 핵심 압축이 느린 독자

Do not use when:

- 문학 감상처럼 문체와 분위기가 핵심인 경우
- 세부 암기가 목표인 study mode

Expected mechanism:

- 문장별 내적 낭독을 문단 단위 의미 회수로 바꾼다.
- 읽은 뒤 남는 정보가 단어열이 아니라 핵심어와 관계가 되게 한다.

Procedure:

1. 한 문단을 평소처럼 읽는다.
2. 글을 보지 않고 핵심어 2-3개를 적는다.
3. 핵심어 사이 관계를 하나 고른다: 원인, 비교, 문제-해결, 주장-근거.
4. 한 문장으로 문단 기능을 말한다.
5. 원문을 다시 보고 빠진 핵심어가 있는지 확인한다.

Session length:

- 10분
- 3-4문단

Metrics:

- 핵심어 회수 0-3
- 문단 기능 설명 0-3
- 재독 횟수
- 요약 품질
- 피로도

Stop criteria:

- 핵심어를 너무 많이 적어 사실상 필사를 한다.
- 정확한 세부를 요구하는 글에서 핵심어만 보고 판단한다.
- 회수 훈련이 불안을 키워 매 문장마다 멈춘다.

### Card 5. Gentle Pacing

Target types:

- Type D: 줄 놓침, 재독, 주의 이탈이 잦은 독자
- Type A/B: 쉬운 글에서 시선 정체가 긴 독자

Do not use when:

- 이해도 하락이 이미 큰 독자
- 눈 통증, 복시, 두통이 있는 경우
- 어려운 논증문이나 세부 정확성이 중요한 글

Expected mechanism:

- 속발음 자체를 직접 줄이는 훈련이 아니라 시선 정체와 불필요한 재독을 줄이는 주의 보조 도구다.

Procedure:

1. 쉬운 설명문을 고른다.
2. 손가락, 펜, 커서 중 하나로 줄 아래를 천천히 따라간다.
3. 평소보다 5-10% 빠른 느낌까지만 속도를 올린다.
4. 이해가 흔들리면 즉시 속도를 낮춘다.
5. 읽은 뒤 이해도와 요약 품질을 확인한다.

Session length:

- 5-7분
- 하루 1회 이상 반복하지 않는다.

Metrics:

- 글자/분, 어절/분
- 이해도 0-5
- 재독 횟수
- 피로도
- 눈 피로 여부

Stop criteria:

- 이해도 20%p 이상 하락
- 눈 피로, 두통, 초조함 증가
- 포인터를 따라가는 데 주의가 빼앗김

### Card 6. Limited Suppression Experiment

Target types:

- Type C 중에서도 기준선 이해도가 안정적이고, 쉬운 글에서만 실험하려는 독자
- "속발음을 줄이면 어떻게 되는지"를 안전하게 확인하고 싶은 독자

Do not use when:

- 어려운 글, 외국어 글, 시험 지문, 학습용 글
- 억제 시도 후 이해도나 불안이 악화된 경험이 있는 경우
- Type D 불안/주의 문제가 높은 경우
- 아동, 난독증 의심, ADHD/불안 증상이 강한 경우

Expected mechanism:

- 훈련법이라기보다 안전성 확인 실험이다.
- 속발음 억제가 본인에게 도움이 되는지보다, 이해도 비용이 얼마나 큰지 확인한다.

Procedure:

1. 쉬운 설명문 두 개를 준비한다.
2. 글 A는 평소처럼 읽고 M3 지표를 기록한다.
3. 글 B는 아주 약한 억제 조건으로 읽는다. 예: 입술과 턱 힘을 빼고 단어별 발음을 따라가지 않으려 한다.
4. 숫자 세기, 혀 고정, 강한 음악, 반복 발성은 쓰지 않는다.
5. 두 조건의 이해도, 요약, 피로, 불안을 비교한다.

Session length:

- 10분
- 주 1회 이하

Metrics:

- 이해도 차이
- 요약 품질 차이
- 속도 차이
- 피로도 차이
- 불안/압박 차이

Stop criteria:

- 이해도 10-20%p 이상 하락
- 요약 품질 1점 이상 하락
- 피로, 불안, 자기감시가 상승
- 실험 뒤 평소 읽기에서도 속발음 감시가 생김

### Card 7. Reread Gate

Target types:

- Type D: 같은 문장을 자동으로 반복하는 독자
- Type A: 완벽히 이해하려고 과도하게 되돌아가는 독자

Do not use when:

- 문장의 정확한 해석이 필수인 법률/계약/의료 문서
- 실제로 이해 실패가 잦은 어려운 학습 글

Expected mechanism:

- 모든 재독을 금지하지 않고, 재독 조건을 명시해 자동 회귀를 줄인다.
- 재독을 불안 반응이 아니라 이해 회복 전략으로 제한한다.

Procedure:

1. 읽기 전 재독 허용 조건을 정한다.
2. 허용 조건: 지시어가 불명확함, 논리 연결을 놓침, 핵심 용어 정의를 놓침.
3. 허용되지 않는 조건: 찜찜함, 완벽히 기억하고 싶은 느낌, 속발음이 약했다는 감시.
4. 재독하고 싶을 때 표시만 하고 문단 끝까지 간다.
5. 문단 끝에서 필요한 표시만 다시 확인한다.

Session length:

- 10분

Metrics:

- 표시한 재독 후보 수
- 실제 재독 수
- 이해도
- 불안/압박 1-5
- 목적 적합도

Stop criteria:

- 재독 제한 때문에 이해도나 불안이 악화된다.
- 중요한 글에서 필요한 재독까지 억제한다.

### Type-Based First Intervention

| Type | Start with | Avoid at first |
| --- | --- | --- |
| Type A. Slow-but-accurate | Purpose Question, Mode Switching | Limited Suppression |
| Type B. Word-by-word | Meaning-Unit Chunking, Paragraph Keyword Recall | Pacing before comprehension stabilizes |
| Type C. Suppression-Obsessed | Mode Switching, baseline recovery | Suppression experiments |
| Type D. Attention/Anxiety-linked | Purpose Question, Reread Gate | Speed pressure, suppression |
| Type E. Second-language | Chunking, vocabulary/context separation | Removing phonological support |

### 7-Day Starter Routine

| Day | Task | Duration |
| --- | --- | --- |
| 1 | M3 10-minute baseline | 10 min |
| 2 | Purpose Question on easy text | 5-8 min |
| 3 | Meaning-Unit Chunking on 1 paragraph | 8-12 min |
| 4 | Rest or normal reading log only | 3 min |
| 5 | Paragraph Keyword Recall | 10 min |
| 6 | Mode Switching with scan/skim/read comparison | 10 min |
| 7 | Repeat short baseline and compare with Day 1 | 10 min |

Rule:

- If comprehension drops, repeat the previous stable day instead of increasing difficulty.
- Do not add suppression experiments during the first 7 days.

### 14-Day Extension

| Days | Focus |
| --- | --- |
| 1-3 | Baseline, Purpose Question, Chunking |
| 4-6 | Paragraph Keyword Recall and Mode Switching |
| 7 | Short reassessment |
| 8-10 | Add Reread Gate or Gentle Pacing only if M3 shows need |
| 11-13 | Apply best card to real work/study text |
| 14 | Reassess and choose next two-week focus |

Progress rule:

- Improve only one variable at a time: speed, reread count, fatigue, or summary quality.
- 이해도 80% 미만이 반복되면 속도 목표를 버리고 난이도 또는 전략을 조정한다.

### M4 Validation Checklist

- 각 카드가 줄이려는 것과 보존하려는 것이 명확하다.
- 모든 카드에 중단 기준이 있다.
- 억제 실험은 훈련 카드가 아니라 안전성 확인 실험으로 분리되어 있다.
- Type별 시작 카드가 M3 평가 결과와 연결된다.
- 7일 루틴은 suppression 없이 시작한다.

## M5 Practical Guide

### Title

속발음 때문에 읽기가 느린 사람을 위한 7일 시작 가이드

### Core Message

속발음은 반드시 없애야 하는 나쁜 습관이 아니다. 어려운 글, 낯선 단어, 외국어, 정확한 문구를 기억해야 하는 글에서는 마음속 소리가 이해를 도울 수 있다.

문제가 되는 것은 속발음 자체가 아니라, 모든 글을 단어 하나하나 마음속으로 읽느라 목적에 맞는 속도와 이해를 얻지 못하는 상태다. 이 가이드의 목표는 속발음을 제거하는 것이 아니라 조절하는 것이다.

성공 기준은 빠르게 읽는 것이 아니다. 성공 기준은 다음 세 가지다.

1. 이해도가 유지된다.
2. 읽은 뒤 핵심을 말할 수 있다.
3. 피로와 재독이 줄어든다.

### Before You Start

먼저 다음 중 하나라도 해당하면 속도 훈련보다 점검이 먼저다.

- 읽을 때 눈 통증, 두통, 복시, 줄 놓침이 자주 있다.
- 어릴 때부터 읽기 어려움이 커서 학업이나 업무에 지속적으로 영향을 줬다.
- 글을 읽으면 불안이 심해지고 읽기 자체를 피하게 된다.
- 속발음을 없애려는 시도 뒤 이해도, 집중, 수면, 불안이 나빠졌다.
- 외국어 글에서만 문제가 심하다.

이 경우에는 이 가이드를 진단처럼 쓰지 않는다. 읽기 환경, 시각 문제, 주의/불안, 언어 수준을 따로 확인해야 한다.

### Basic Rules

1. 속도만 빨라지고 이해가 떨어지면 성공이 아니다.
2. 어려운 글에서는 천천히 읽어도 된다.
3. 작은 속도 실험은 쉬운 글에서만 한다.
4. 속발음을 억지로 없애려 하지 않는다.
5. 매번 이해도, 요약, 피로도를 함께 본다.
6. 첫 7일에는 속발음 억제 실험을 하지 않는다.

### Step 1. 10-Minute Baseline

첫날에는 고치려 하지 말고 현재 상태만 잰다.

Materials:

- 쉬운 설명문 1개: 600-900자
- 어려운 논증문 1개: 900-1,400자
- 각 글마다 질문 5개: 사실 2개, 추론 2개, 요지 1개

Record:

| Item | Easy text | Difficult text |
| --- | --- | --- |
| 읽은 시간 |  |  |
| 공백 제외 글자/분 |  |  |
| 어절/분 |  |  |
| 이해도 0-5 |  |  |
| 요약 0-3 |  |  |
| 피로 1-5 |  |  |
| 속발음 강도 1-5 |  |  |
| 재독 횟수 |  |  |
| 불안/압박 1-5 |  |  |

Rules:

- 평소처럼 읽는다.
- 속발음을 억제하지 않는다.
- 빨리 읽으려 하지 않는다.
- 질문을 풀 때 원문을 다시 보지 않는다.

Interpretation:

- 이해도는 높고 속도만 낮으면, 먼저 읽기 목적과 모드를 바꿔본다.
- 쉬운 글에서도 요약이 약하면, 의미 단위 읽기와 문단 핵심어 회수를 먼저 한다.
- 속발음을 억제하면 이해도가 떨어지는 사람은 억제 훈련을 하지 않는다.
- 재독과 불안이 높으면 속도보다 재독 조건과 불안 트리거를 먼저 본다.

### Step 2. Choose One Starting Path

| Your pattern | Start here | Avoid first |
| --- | --- | --- |
| 이해는 좋은데 너무 느림 | 목적 질문, 모드 전환 | 속발음 억제 |
| 단어는 읽는데 요지가 흐림 | 의미 단위 나누기, 문단 핵심어 회수 | 빠르게 밀어붙이기 |
| 속발음을 없애려다 이해가 무너짐 | 기준선 회복, 모드 전환 | 억제 실험 |
| 같은 문장을 반복해서 읽음 | 목적 질문, 재독 게이트 | 속도 압박 |
| 외국어에서만 심함 | 어휘/구문 분리, 의미 단위 읽기 | 발음 지원 제거 |

### 7-Day Starter Routine

Day 1:

- 10분 기준선 평가를 한다.
- 아무것도 고치려 하지 않는다.

Day 2:

- 쉬운 글을 읽기 전 질문 하나를 정한다.
- 예: "이 글의 핵심 주장은 무엇인가?"
- 읽은 뒤 1-2문장으로 답한다.

Day 3:

- 쉬운 문단 하나를 고른다.
- 문장을 2-4개의 의미 단위로 나눈다.
- 예: "속발음은 / 제거할 대상이 아니라 / 목적에 따라 / 조절할 과정이다."

Day 4:

- 쉬거나 평소 읽기만 기록한다.
- 피로가 있으면 훈련하지 않는다.

Day 5:

- 문단 하나를 읽고 글을 덮는다.
- 핵심어 2-3개만 적는다.
- 핵심어 사이 관계를 말한다: 원인, 대조, 예시, 주장-근거.

Day 6:

- 같은 난이도의 글 2개를 준비한다.
- 하나는 skim: 구조와 요지만 본다.
- 하나는 read: 핵심 주장과 근거를 이해한다.
- 두 방식의 이해도와 피로를 비교한다.

Day 7:

- Day 1과 같은 방식으로 짧게 다시 평가한다.
- 좋아졌는지 볼 때 속도만 보지 않는다.
- 이해도, 요약, 피로, 재독을 함께 본다.

First-week rule:

- 첫 7일 동안은 속발음 억제 실험을 하지 않는다.
- 이해도가 떨어지면 난이도를 낮추거나 전날 훈련으로 돌아간다.
- 속도가 올랐어도 요약이 약해졌다면 실패로 본다.

### How To Adjust

If comprehension drops:

- 속도 목표를 버린다.
- 어려운 글 대신 쉬운 설명문으로 돌아간다.
- 목적 질문 또는 의미 단위 나누기만 한다.

If fatigue rises:

- 세션을 5분으로 줄인다.
- 하루 쉰다.
- pacing이나 억제 실험을 중단한다.

If rereading increases:

- 문장을 다시 읽기 전에 문단 끝까지 간다.
- 재독할 조건을 정한다: 지시어가 불명확함, 논리 연결을 놓침, 핵심 용어 정의를 놓침.
- 찜찜함만으로는 바로 돌아가지 않는다.

If subvocalization monitoring increases:

- 속발음이 있는지 감시하지 않는다.
- 읽은 뒤 요약과 이해도만 확인한다.
- 억제 실험은 중단한다.

If L2 reading is the issue:

- 발음과 의미 연결을 무조건 끊지 않는다.
- 모르는 단어, 구문 난이도, 번역 습관을 따로 기록한다.
- 익숙한 쉬운 글에서만 의미 단위 읽기를 시도한다.

### FAQ

Q. 속발음을 없애야 빨리 읽을 수 있나요?

A. 아니다. 속발음은 이해와 기억을 도울 수 있다. 목표는 제거가 아니라 조절이다. 쉬운 글에서 단어별 마음속 낭독을 줄일 수는 있지만, 어려운 글에서는 내적 발화가 필요할 수 있다.

Q. 속발음이 있으면 독해를 못하는 건가요?

A. 아니다. 속발음이 있어도 이해도와 기억이 좋고 목적을 달성한다면 문제로 보지 않는다.

Q. 빨리 읽으면 이해도가 떨어지는 게 정상인가요?

A. 자주 그렇다. 특히 어려운 글, 낯선 주제, 추론이 필요한 글에서는 속도를 올리면 이해도가 떨어질 수 있다. 그래서 항상 이해도와 요약을 같이 기록해야 한다.

Q. 손가락이나 펜으로 따라 읽으면 도움이 되나요?

A. 일부 사람에게는 재독과 시선 정체를 줄이는 데 도움이 될 수 있다. 하지만 속발음 자체를 고치는 방법으로 보기는 어렵다. 이해도가 떨어지거나 눈이 피로하면 중단한다.

Q. 음악을 틀거나 숫자를 세면서 속발음을 막아도 되나요?

A. 일반 훈련으로 권하지 않는다. 이런 억제는 이해를 해칠 수 있다. 실험하더라도 쉬운 글에서 짧게, 이해도와 피로를 비교하는 방식으로만 한다.

Q. 시험 지문에도 이 방법을 써도 되나요?

A. 시험 지문에는 무리한 속도 실험이나 억제 실험을 하지 않는다. 시험에는 목적 질문, 문단 핵심어 회수, 모드 구분처럼 이해를 보존하는 전략부터 적용한다.

Q. 외국어 글을 읽을 때 속발음이 심한데 없애야 하나요?

A. 아니다. 외국어에서는 발음, 철자, 의미 연결이 학습 과정일 수 있다. 먼저 어휘 친숙도와 구문 난이도를 분리해서 본다.

Q. 얼마나 빨라져야 성공인가요?

A. 정해진 숫자가 없다. 본인 기준선보다 이해도와 요약이 유지되면서 피로와 재독이 줄면 성공이다.

### One-Page Checklist

Before reading:

- 이 글을 왜 읽는가?
- scan, skim, read, study 중 무엇인가?
- 이해도와 기억 중 무엇이 중요한가?

During reading:

- 쉬운 글에서만 속도 조절을 시도한다.
- 어려운 글은 이해를 우선한다.
- 재독은 조건을 정해서 한다.

After reading:

- 핵심을 1-2문장으로 말한다.
- 이해도와 피로를 기록한다.
- 속도만 보고 판단하지 않는다.

Stop if:

- 이해도가 떨어진다.
- 요약이 약해진다.
- 피로, 불안, 눈 통증이 오른다.
- 속발음 감시가 읽기보다 커진다.

### M5 Validation Checklist

- "속발음 제거"를 목표로 삼지 않는다.
- 사용자가 첫날부터 따라 할 수 있다.
- 7일 루틴에 억제 실험이 없다.
- FAQ가 속독 통념을 바로잡는다.
- 실패 시 조정법이 이해도 보존을 우선한다.

## Definitions To Stabilize

- Subvocalization: 겉으로 소리 내지 않지만 단어를 마음속으로 발음하거나 조음 움직임과 연결해 처리하는 현상
- Inner speech: 머릿속 말, 자기 대화, 문장화된 사고
- Phonological loop: 작업기억에서 음운 정보를 잠시 유지하고 반복하는 체계
- Reading comprehension: 단어 해독이 아니라 의미 구성, 추론, 기억, 적용까지 포함하는 이해
- WPM: words per minute. 한국어에서는 어절/분, 글자/분, 문장 난이도까지 함께 고려해야 함

## Initial User Typology

### Type A. Slow-but-accurate Reader

Pattern:

- 이해도는 높지만 매우 느리다.
- 전문서, 논문, 시험 지문에서 시간이 부족하다.

Likely focus:

- 목적 기반 읽기
- chunking
- 중요도 판단
- 전체 구조 먼저 파악

### Type B. Word-by-word Reader

Pattern:

- 쉬운 글도 단어별로 끊어 읽는다.
- 문단의 큰 의미를 놓친다.

Likely focus:

- 의미 단위 묶기
- 단락 핵심어 회수
- 포인터 pacing

### Type C. Suppression-Obsessed Reader

Pattern:

- 속발음을 없애려 하지만 이해도가 무너진다.
- 속독 조언을 많이 시도했으나 피로가 크다.

Likely focus:

- 억제보다 조절
- 이해도 기준 회복
- 텍스트 난이도별 읽기 모드 구분

### Type D. Attention/Anxiety-Linked Reader

Pattern:

- 같은 줄을 반복해서 읽는다.
- 속발음보다 집중 이탈, 불안, 완벽주의가 더 큰 문제일 수 있다.

Likely focus:

- 짧은 세션
- 목적 질문
- 재독 제한
- 필요 시 전문가 상담 권고

### Type E. Second-Language Reader

Pattern:

- 외국어 텍스트에서 발음, 번역, 의미 처리가 함께 걸린다.

Likely focus:

- 어휘 친숙도
- 구문 단위 처리
- 소리와 의미 연결을 무조건 억제하지 않기

## Evidence Claims To Verify

| Claim | Current confidence | Notes |
| --- | --- | --- |
| 속발음은 독해 이해에 일부 기능적 역할을 한다. | High | M2 초안 기준: 정상 독해의 일부로 볼 근거가 강함 |
| 속발음을 완전히 제거하면 이해도가 떨어질 수 있다. | Moderate-High | M2 초안 기준: 어려운 글과 통합 이해에서 특히 주의 |
| 쉬운 글에서는 단어별 속발음을 줄이고 의미 단위 처리를 늘릴 수 있다. | Low-Medium | 실용적으로 그럴듯하지만 근거 확인 필요. 검증 필요 |
| 포인터 pacing은 일부 독자의 재독과 시선 정체를 줄일 수 있다. | Low | 경험적 조언과 연구 근거 분리 필요. 검증 필요 |
| 모든 독자에게 같은 속발음 억제 훈련을 적용하면 위험하다. | Moderate | "위험"의 강도는 검증 필요지만 일괄 적용 금지는 타당 |

## Risks And Guardrails

- 속발음 억제가 이해도 저하를 만들면 즉시 중단한다.
- 시험, 법률, 의료, 계약 문서처럼 정확성이 중요한 글에는 무리한 속도 훈련을 적용하지 않는다.
- 난독증, ADHD, 시각 문제, 언어 이해 문제 가능성이 있으면 단순 속발음 훈련으로 해결하려 하지 않는다.
- "분당 몇 천 단어" 같은 비현실적 목표를 세우지 않는다.

## Next Actions

1. `guide.html`, `assessment.html`, `evidence.html`, `interventions.html`를 skeptic-reviewer 관점으로 점검한다.
2. 발견된 과장, 진단처럼 읽힐 수 있는 문장, 안전 기준 누락을 수정한다.
3. `guide.html`를 더 짧고 일반 사용자 친화적으로 다듬는다.
4. `assessment.html`에 샘플 글과 문항을 추가할지 결정한다.
5. 한국어 독해 속도 지표 관련 근거를 보강한다.

## Search Keywords

- subvocalization reading comprehension
- inner speech reading
- phonological loop reading comprehension
- articulatory suppression reading
- speed reading comprehension tradeoff
- reading fluency silent reading
- eye movements regressions reading comprehension
- rapid serial visual presentation comprehension

## Decision Log

### 2026-06-04

Decision:

프로젝트 목표를 "속발음 제거"가 아니라 "읽기 목적에 맞춘 속발음 조절과 이해도 보존"으로 둔다.

Reason:

속발음은 정상 독해와 이해에 기여할 수 있으므로, 무조건 억제하는 접근은 사용자를 해칠 수 있다. 장기 연구는 속도와 이해도를 함께 측정해야 한다.

### 2026-06-04

Decision:

`agents.html`는 운영 규칙과 subagent 역할을 담고, `note.html`는 연구 메모리와 상태판으로 사용한다.

Reason:

장기 작업에서 spec, plan, status, decisions를 파일에 남겨야 작업 drift를 줄이고 다음 세션이나 subagent가 이어받기 쉽다.

### 2026-06-04

Decision:

M2 Evidence Review의 결론은 "속발음 제거"가 아니라 "내적 발화 조절"로 둔다.

Reason:

문헌 검토와 subagent 검토 결과, 음운 코딩과 내적 발화는 독해 이해와 verbal memory에 기여할 수 있다. 속도 향상만 추구하는 억제 접근은 이해도 손실 가능성이 있어 안전한 실전 가이드의 중심 원리가 될 수 없다.

### 2026-06-04

Decision:

M3 Assessment Design은 글자/분, 어절/분, 이해도, 요약 품질, 피로도, 재독률, 속발음 강도를 함께 기록한다.

Reason:

속발음 문제는 주관적 강도나 속도 하나만으로 판단할 수 없다. 한국어 기준선 평가는 텍스트량 지표와 이해도 지표를 병행해야 하며, 훈련 성공 기준은 "속도 증가"가 아니라 "이해도와 비용을 함께 고려한 목적 달성"이어야 한다.

### 2026-06-04

Decision:

M4 Intervention Library는 목적 질문, mode switching, meaning-unit chunking, paragraph keyword recall, gentle pacing, reread gate를 중심 훈련으로 두고, suppression은 제한적 실험으로만 둔다.

Reason:

M2 근거상 속발음 억제는 이해도 손실 가능성이 있어 일반 훈련으로 쓰기 어렵다. M4 훈련은 속발음 제거보다 의미 처리 강화, 목적별 읽기, 불필요한 재독 감소를 우선해야 한다.

### 2026-06-04

Decision:

M5 Practical Guide는 "속발음을 없애는 법"이 아니라 "이해를 지키며 읽기 목적에 맞게 조절하는 7일 시작 가이드"로 작성한다.

Reason:

최종 사용자는 연구 논문보다 바로 실행할 수 있는 순서와 중단 기준이 필요하다. 첫 주에는 억제 실험을 제외하고, 기준선 평가와 안전한 의미 처리 훈련만 포함해야 한다.

### 2026-06-04

Decision:

`note.html`의 내용을 `guide.html`, `assessment.html`, `evidence.html`, `plan.html`로 분리한다.

Reason:

`note.html`는 장기 연구 메모리로 커졌기 때문에 최종 사용자가 바로 쓰기 어렵다. 산출물을 역할별로 분리하면 사용자, 연구자, 다음 작업자가 각각 필요한 문서만 읽을 수 있다.

### 2026-06-04

Decision:

M4 훈련 카드를 `interventions.html`로 독립 분리한다.

Reason:

사용자 가이드와 평가 양식에서 훈련 상세를 모두 담으면 문서가 길어진다. 훈련 카드를 독립 문서로 두면 M3 평가 결과에 따라 필요한 카드만 선택하기 쉽고, safety review도 카드 단위로 수행할 수 있다.

### 2026-06-05

Decision:

사용자-facing 문서에서는 진단/유형처럼 보이는 표현을 "시작 패턴"으로 낮추고, 속발음 억제는 일반 훈련이 아니라 제한적 안전성 확인 실험으로만 둔다. 수치 중단 기준보다 이해도, 요약 품질, 피로, 불안, 자기감시 악화를 우선한다.

Reason:

속발음은 정상 독해 과정의 일부일 수 있고, 억제 조작은 이해도 손실 가능성이 있다. 사용자가 속도 향상이나 제거 프레임으로 오해하지 않도록 보수적 표현과 명확한 중단 기준을 모든 사용자-facing 문서에 남겨야 한다.

### 2026-06-05

Decision:

M8 Sample Materials를 `sample-materials.html`로 독립 생성한다. 쉬운 설명문 A/B, 어려운 논증문 1개, 각 5문항, 정답 기준, 요약 채점 예시, 기록 양식, 중단 기준을 포함한다.

Reason:

`assessment.html`가 실제로 쓰이려면 사용자가 평가용 글과 문항을 따로 찾아야 하는 부담을 줄여야 한다. 샘플 자료는 규준이나 진단 목적이 아니라 동일 사용자 안에서 속도, 이해도, 요약 품질, 피로, 불안, 재독 변화를 관찰하기 위한 출발점이다.

### 2026-06-05

Decision:

M6 Document Cleanup에서 `guide.html`를 7일 실행 가이드 중심으로 압축하고, 평가표/샘플 글/훈련 카드/근거 요약은 각각 `assessment.html`, `sample-materials.html`, `interventions.html`, `evidence.html`로 연결한다.

Reason:

최종 사용자가 첫 화면에서 긴 연구 메모리나 세부 양식을 모두 읽지 않아도 시작할 수 있어야 한다. `guide.html`는 방향과 안전 기준을 제공하고, 세부 실행 자료는 전용 문서가 맡는 구조가 더 유지보수하기 쉽다.

### 2026-06-05

Decision:

툴킷의 진입점으로 `README.html`를 만든다. 사용 순서는 `guide.html` -> `assessment.html` + `sample-materials.html` -> `interventions.html` -> `evidence.html`로 둔다.

Reason:

문서가 여러 개로 분리되었기 때문에 처음 들어오는 사용자나 다음 작업자가 어느 파일부터 봐야 하는지 명확해야 한다. README는 연구 메모리가 아니라 사용 순서, 안전 기준, 파일 역할만 짧게 안내한다.

### 2026-06-05

Decision:

M10 Packaging And Handoff를 완료 처리한다. `README.html`에 현재 사용자-facing 파일, 안전 기준, 추천 다음 작업을 남기고, `plan.html`의 다음 행동을 인쇄용 워크시트 팩 또는 2차 skeptic review로 전환한다.

Reason:

장기 작업은 이어받는 사람이 현재 기준과 다음 행동을 빠르게 파악해야 한다. 특히 `note.html`에는 오래된 초안 표현이 남아 있으므로, 최신 기준은 README와 사용자-facing 파일을 우선한다는 handoff가 필요하다.

### 2026-06-05

Decision:

M11 Printable Worksheet Pack을 `worksheet-pack.html`로 생성한다. 사용자 기록지, 요약 답안지, 문항 답안지, 쉬운 글 A/B, 어려운 글, 채점자용 정답 기준, 해석 체크를 한 파일에 둔다.

Reason:

`assessment.html`와 `sample-materials.html`는 설명과 자료가 분리되어 있어 출력 상황에서는 번거롭다. 워크시트 팩은 종이 기반 평가를 한 파일로 실행하게 하되, 진단이 아니라 동일 사용자 안의 변화 관찰이라는 안전 기준을 유지한다.

### 2026-06-05

Decision:

M9 Review And Risk Audit의 2차 pass를 완료한다. `interventions.html`에서 줄 놓침을 반복 시 점검 신호로 분리하고, 억제 카드는 `Suppression Cost Check`로 좁혔다. `worksheet-pack.html`와 `sample-materials.html`에는 독립 실행 시 필요한 중단 기준을 보강했다. `guide.html`, `assessment.html`, `evidence.html`에서는 모드 설명, 심리 원인처럼 보이는 패턴명, 조건부 근거 표현을 더 보수적으로 낮췄다.

Reason:

2차 skeptic review에서 남은 위험은 명백한 과장보다 문서 간 미세한 불일치였다. 특히 줄 놓침, 억제 실험, 심리 원인처럼 보이는 패턴명, 수치 기준은 사용자가 자가진단이나 무리한 훈련으로 오해할 수 있으므로 사용자-facing 문서에서 더 보수적으로 정리했다.

### 2026-06-05

Decision:

M12 First Week Flow를 `first-week-flow.html`로 추가한다. 첫 7일 동안의 행동과 `continue / switch / stop and reassess` 판정을 한 장으로 정리한다. `assessment.html`와 `worksheet-pack.html`에도 같은 판정 템플릿을 붙여, 실제 사용자가 한 세션 뒤 다음 행동을 바로 고를 수 있게 한다.

Reason:

문서가 안전하더라도 길면 실제 사용자는 어디서 시작할지 멈춘다. 첫 주 의사결정 흐름을 분리하면 오너가 지적한 “흐름이 분산되어 있다”는 문제를 줄이고, 작은 성공/중단을 한 번에 판정할 수 있다.

### 2026-06-05

Decision:

M14 Web Page Split을 완료한다. `README.html`, `guide.html`, `assessment.html`, `sample-materials.html`, `worksheet-pack.html`, `first-week-flow.html`, `genre-practice.html`, `interventions.html`, `evidence.html`, `release-checklist.html`, `plan.html`, `agents.html`, `note.html`을 각각 독립 HTML 페이지로 제공하고, `index.html`, `app.html`, `library.html`은 HTML 페이지만 가리키도록 정리한다.

Reason:

사용자가 md 파일을 따라다니지 않고도 웹에서 바로 본문을 읽을 수 있어야 한다. 웹 허브와 라이브러리는 HTML 페이지로만 연결해야 검색, 공유, 외부 검토, 브라우저 내 프리뷰가 더 일관적이다.

## External References

- OpenAI Developers, Run long horizon tasks with Codex: https://developers.openai.com/blog/run-long-horizon-tasks-with-codex
- OpenAI Developers, Codex Subagents: https://developers.openai.com/codex/subagents
- Leinenger, Phonological coding during reading: https://pmc.ncbi.nlm.nih.gov/articles/PMC4211933/
- Leinenger, Phonological recoding under articulatory suppression: https://pmc.ncbi.nlm.nih.gov/articles/PMC5809545/
- Rayner et al., So Much to Read, So Little Time: How Do We Read, and Can Speed Reading Help?: https://pubmed.ncbi.nlm.nih.gov/26769745/
- Rayner et al. full article page: https://journals.sagepub.com/doi/10.1177/1529100615623267
- Coltheart et al., Articulatory Suppression and Phonological Codes in Reading for Meaning: https://journals.sagepub.com/doi/10.1080/14640749008401227
- Slowiaczek & Clifton, Subvocalization and Reading for Meaning: https://colab.ws/articles/10.1016%2FS0022-5371%2880%2990628-3
- Daneman & Newson, Assessing the Importance of Subvocalization during Normal Silent Reading: https://eric.ed.gov/?id=EJ481168
- Baddeley, Gathercole & Papagno, The phonological loop as a language learning device: https://pubmed.ncbi.nlm.nih.gov/9450375/
- Alderson-Day & Fernyhough, Inner Speech: https://pmc.ncbi.nlm.nih.gov/articles/PMC4538954/
- Korean Version Self-testing Application for Reading Speed: https://pubmed.ncbi.nlm.nih.gov/28534345/
- Korean version of the MNREAD acuity chart: https://pubmed.ncbi.nlm.nih.gov/38548804/


### 2026-06-05

Decision:

M15 Basic Training Page를 `basic-training.html`로 추가한다. 목적 질문을 가장 기본 훈련으로 분리하고, 예제, 기록 템플릿, 중단 기준, 관련 이미지를 함께 제공한다.

### 2026-06-08

Decision:

M16 Word Drill Page를 `word-drills.html`로 추가한다. 단어만 따로 훈련할 수 있도록 100개 단어 카드와 예시 답을 제공한다.

### 2026-06-08

Decision:

M17 Harness Redesign를 추가한다. `harness-index.html`, `harness-design.html`, `harness-manifest.json`, `harness-checklist.html`, `harness-compare.html`, `harness-status.html`, `harness-workflow.html`, `harness-mini.html`을 만들어 하네스 엔지니어링 방식의 대체 버전을 실험한다.

Reason:

문서와 검증 루프를 더 강하게 분리한 다른 버전을 시험해야 한다. 에이전트가 구조 안에서 더 안정적으로 작업할 수 있게 하려면, 지도와 정책과 실행 화면을 분리한 하네스가 필요하다.

Reason:

기본 훈련과 분리된 단어 전용 루틴이 필요했다. 일반어와 읽기 전이용 단어를 함께 묶고, 한 화면에서 바로 답과 예시를 확인할 수 있게 하면 모바일 훈련에 더 적합하다.

Reason:

사용자가 "기본이 되는 훈련"을 따로 요청했기 때문에, 훈련 카드 목록 안에 묻히지 않도록 독립 페이지가 필요하다. 목적 질문은 첫 단계에서 가장 재사용성이 높고, 이후 모든 카드의 공통 전제가 된다.
