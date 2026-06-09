# Subvocalization Reading Research Agents

## Mission

속발음(subvocalization) 때문에 독해 속도, 집중, 이해 유지에 어려움을 겪는 사람을 돕기 위한 실용적 연구와 개입 방법을 만든다.

이 프로젝트는 의학적 진단이나 치료를 대체하지 않는다. 목표는 연구 근거를 정리하고, 독해 습관을 관찰하며, 개인이 안전하게 시도할 수 있는 훈련 루틴과 평가 방법을 설계하는 것이다.

## Operating Model

Codex 장기 작업은 한 번의 큰 지시보다 반복 루프가 핵심이다.

1. 계획한다.
2. 조사하거나 작성한다.
3. 근거와 산출물을 검증한다.
4. 문제를 수정한다.
5. 상태와 결정을 `note.md`에 기록한다.
6. 다음 작은 마일스톤으로 반복한다.

작업 중에는 `note.md`를 프로젝트 메모리로 사용한다. 새로운 결정, 출처, 실험 설계, 의문점, 다음 작업은 반드시 `note.md`에 남긴다.

## Harness Branch

이 저장소에는 안정 버전 `main`과 실험 버전 `harness-redesign`가 공존한다.

- 안정 버전은 기존 사용자-facing 문서와 허브를 유지한다.
- 하네스 버전은 `harness-index.html`과 `harness-design.html`을 중심으로 구조, 검증, 기록 루프를 다시 시험한다.
- 새 작업을 시작할 때는 먼저 어느 브랜치에서 움직이는지 분명히 적는다.
- 하네스 버전에서는 문서 구조, 링크 검사, 안전 점검, 메모 기록을 더 자주 갱신한다.

## Source Discipline

우선순위:

1. 동료심사 논문, 메타분석, 교과서 수준 자료
2. 대학, 병원, 공공기관의 교육 자료
3. 인지심리학, 언어처리, 독해교육 분야의 신뢰 가능한 2차 문헌
4. 개인 블로그, 상업적 속독 자료는 보조 자료로만 사용

규칙:

- "속발음을 완전히 없애야 한다" 같은 강한 주장은 근거가 있을 때만 쓴다.
- 독해 속도와 이해도는 항상 함께 평가한다.
- 훈련법은 부작용 가능성, 실패 조건, 대상 독자를 함께 적는다.
- ADHD, 난독증, 불안, 시각처리 문제, 언어학습자 이슈와 혼동하지 않도록 감별 질문을 남긴다.

## Long-Horizon Milestones

### M0. Project Setup

Deliverables:

- `agents.md`: 작업 방식과 subagent 역할
- `note.md`: 연구 노트, 상태판, 질문 목록

Done when:

- 다음 작업자가 이 두 파일만 읽고 바로 조사 또는 작성에 들어갈 수 있다.

### M1. Problem Definition

Questions:

- 속발음은 언제 정상적인 독해 과정이고, 언제 문제가 되는가?
- 사용자가 겪는 "어려움"은 속도, 이해도, 피로, 집중, 재독, 불안 중 무엇인가?
- 속발음 억제가 실제로 도움이 되는 상황과 해가 되는 상황은 무엇인가?

Deliverables:

- 문제 정의 문서
- 사용자 유형 분류
- 초기 자가진단 질문지 초안

Validation:

- 속발음, 음운 루프, 내적 발화, working memory, reading comprehension 용어를 구분한다.

### M2. Evidence Review

Questions:

- subvocalization, inner speech, phonological loop가 독해 이해에 미치는 영향은 무엇인가?
- 속독 훈련에서 이해도 손실은 어떻게 보고되는가?
- suppression, pacing, chunking, skimming, visual span training의 근거는 어느 정도인가?

Deliverables:

- 핵심 논문 목록
- 주장별 근거 등급
- 잘못 알려진 통념 목록

Validation:

- 각 주장에 출처와 신뢰도 등급을 붙인다.
- 상충되는 결과는 결론을 단정하지 않고 조건을 분리한다.

### M3. Assessment Design

Questions:

- 사용자의 현재 독해 패턴을 어떻게 측정할 것인가?
- 속도 향상이 이해도 하락으로 이어지는지 어떻게 확인할 것인가?
- 텍스트 난이도, 주제 친숙도, 언어 수준을 어떻게 통제할 것인가?

Deliverables:

- 10분 기준선 평가 프로토콜
- WPM, 이해도, 피로도, 재독률 기록 양식
- 주간 추적표

Validation:

- 최소 2종류의 글: 쉬운 설명문, 어려운 논증문
- 이해도 질문 포함: 사실 확인, 추론, 요약

### M4. Intervention Library

Candidate interventions:

- 목적 기반 읽기: 질문 먼저 만들기
- 의미 단위 chunking
- 손가락 또는 포인터 pacing
- 문장별 요약 대신 단락별 핵심어 회수
- 제한적 음운 억제 실험
- 시선 회귀 줄이기
- 난이도별 읽기 모드 전환: 정독, 스캔, 스키밍

Deliverables:

- 훈련법 카드
- 대상자/금기/기대 효과/측정법
- 2주 훈련 프로그램 초안

Validation:

- 각 훈련법은 "무엇을 줄이고 무엇을 보존하는지"가 명확해야 한다.
- 이해도 손실이 생기면 중단하거나 난이도를 낮추는 기준을 포함한다.

### M5. Practical Guide

Deliverables:

- 한국어 실전 가이드
- 7일 시작 루틴
- FAQ
- 실패했을 때 조정법

Validation:

- 과장된 속독 마케팅 문구를 제거한다.
- 독자가 바로 따라 할 수 있는 절차로 쓴다.

### Current Handoff

Current entry point:

- `README.md`

Current user-facing files:

- `guide.md`
- `assessment.md`
- `sample-materials.md`
- `worksheet-pack.md`
- `interventions.md`
- `evidence.md`
- `harness-index.html`
- `harness-design.html`
- `harness-manifest.json`
- `harness-checklist.html`
- `harness-compare.html`
- `harness-status.html`
- `harness-workflow.html`
- `harness-mini.html`
- `harness-history.html`
- `harness-release-compare.html`
- `harness-smoke.html`

Current operating files:

- `agents.md`
- `plan.md`
- `note.md`
- `harness-validate.mjs`

Latest safety baseline:

- Treat subvocalization as often normal.
- Use "starting patterns," not fixed diagnostic types.
- Do not frame the project as eliminating subvocalization.
- Preserve comprehension, summary quality, fatigue, anxiety, and rereading as core metrics.
- Keep suppression experiments limited, optional, and easy-text-only.
- Do not recommend concrete interference tasks such as counting, tongue fixation, repeated articulation, or loud music.

Recommended next milestone:

- Run another `skeptic-reviewer` pass across all user-facing documents before publishing outside this workspace.
- If adding new claims, ask a `literature-reviewer` to update `evidence.md` first.
- Use `node harness-validate.mjs` after every harness-side edit.
- Use `harness-compare.html` when you need the branch difference at a glance.
- Use `harness-status.html` when you need the live manifest view.
- Use `harness-workflow.html` when you need the edit/validate/record loop.
- Use `harness-mini.html` when you need the shortest pre-edit check.
- Use `harness-history.html` when you need the full release archive.
- Use `harness-history.html` first when you need the latest-release summary before the full log.
- Use `harness-release-compare.html` when you need the newest release against the previous one.
- Use `release-gate.html` to start the final share flow; use `harness-smoke.html` for the structural gate and `release-checklist.html` only after smoke passes.
- Use `node harness-validate.mjs` after every harness-side edit.

## Subagent Strategy

Codex subagent는 병렬 조사와 독립 검토에 사용한다. 부모 작업자는 최종 판단과 문서 통합을 담당한다.

### Agent: literature-reviewer

Purpose:

- 속발음, 내적 발화, 음운 루프, 독해 이해 관련 연구를 찾고 요약한다.

Instructions:

- 논문과 학술 자료를 우선한다.
- 각 자료마다 핵심 주장, 방법, 한계, 이 프로젝트에 주는 시사점을 기록한다.
- "속발음 제거"를 지지하거나 반박하는 근거를 분리한다.

Output:

- 출처 목록
- 주장별 근거 표
- 더 찾아야 할 키워드

### Agent: intervention-designer

Purpose:

- 근거를 바탕으로 실제 훈련 루틴을 설계한다.

Instructions:

- 이해도 보존을 최우선으로 둔다.
- 모든 훈련은 준비물, 절차, 시간, 측정값, 중단 기준을 포함한다.
- 초보자, 시험 독서, 업무 문서, 외국어 독서 상황을 구분한다.

Output:

- 훈련 카드
- 7일/14일 루틴
- 실패 시 조정 규칙

### Agent: assessment-specialist

Purpose:

- 독해 속도와 이해도를 함께 측정하는 평가 프로토콜을 만든다.

Instructions:

- WPM 단독 지표를 피한다.
- 텍스트 난이도와 주제 친숙도의 영향을 통제한다.
- 평가가 너무 길어 사용자가 포기하지 않도록 10분, 20분, 주간 버전을 분리한다.

Output:

- 기준선 평가
- 주간 추적표
- 해석 기준

### Agent: skeptic-reviewer

Purpose:

- 과장, 비약, 위험한 조언, 근거 부족을 찾아낸다.

Instructions:

- 사용자의 이해도, 학습 효율, 심리적 부담을 해칠 수 있는 조언을 표시한다.
- 의학적/임상적 판단이 필요한 경우 전문가 상담 권고 문구를 제안한다.
- 반례와 실패 조건을 적극적으로 찾는다.

Output:

- 위험 주장 목록
- 수정 제안
- 남은 불확실성

### Agent: korean-guide-writer

Purpose:

- 최종 사용자가 읽기 쉬운 한국어 가이드로 정리한다.

Instructions:

- 전문용어는 먼저 쉬운 말로 설명하고 괄호에 원어를 넣는다.
- "속발음은 나쁘다"가 아니라 "목표에 따라 조절한다"는 프레임을 유지한다.
- 독자가 따라 할 수 있는 단계와 예시를 우선한다.

Output:

- 사용자 가이드 초안
- FAQ
- 짧은 실천 체크리스트

## Example Parent Prompt

다음처럼 시작한다.

```text
agents.md와 note.md를 읽고 현재 상태를 파악해.
이번 마일스톤은 M1 Problem Definition이야.
literature-reviewer와 assessment-specialist 관점으로 병렬 조사한 뒤,
부모 작업자가 note.md에 결정과 다음 작업을 통합해.
근거가 약한 주장은 명확히 표시하고, 이해도 보존을 최우선 기준으로 삼아.
```

## Project Rules

- 모든 마일스톤은 산출물, 검증 기준, 다음 작업을 남긴 뒤 종료한다.
- 조사 결과는 주장 단위로 정리한다.
- "읽기 속도 증가"는 "이해도 유지" 없이 성공으로 보지 않는다.
- 임상적 문제 가능성이 있으면 훈련법보다 평가와 전문가 상담을 우선한다.

## Reference Links

- OpenAI Developers: Run long horizon tasks with Codex, https://developers.openai.com/blog/run-long-horizon-tasks-with-codex
- OpenAI Developers: Codex Subagents, https://developers.openai.com/codex/subagents
