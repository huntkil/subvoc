# Harness Redesign

브랜치 `harness-redesign`는 기존 툴킷을 유지하면서, 에이전트가 더 안정적으로 작업할 수 있는 하네스 버전을 실험하기 위한 분기다.

## 목적

- 문서를 덜 큰 덩어리로 나누고, 필요한 만큼만 보이게 한다.
- 계획, 증거, 훈련, 검증, 운영을 분리해서 유지한다.
- 사람이 직접 코드를 쓰는 대신, 에이전트가 정해진 구조 안에서 반복 작업을 수행하게 한다.
- 변경은 작게 만들고, 검증은 기계적으로 돌린다.

## 핵심 원칙

1. 지도는 짧게, 본문은 분리한다.
2. 중요한 규칙은 문서가 아니라 검사로도 확인한다.
3. 계획은 임시 메모가 아니라 저장되는 산출물로 남긴다.
4. 새 작업은 항상 검증 기준과 함께 정의한다.
5. 사용자용 문서, 연구용 문서, 운영용 문서를 섞지 않는다.

## 구조

### Entry layer

- `harness-index.html`: 하네스 버전의 시작 화면
- `library.html`: 전 문서 열람

### Learning layer

- `guide.html`
- `basic-training.html`
- `training-materials.html`
- `word-drills.html`

### Measurement layer

- `assessment.html`
- `sample-materials.html`
- `worksheet-pack.html`
- `first-week-flow.html`
- `genre-practice.html`

### Policy layer

- `interventions.html`
- `evidence.html`
- `release-checklist.html`

### Operating layer

- `agents.md`
- `plan.md`
- `note.md`

## Work loop

1. 계획한다.
2. 작은 단위로 만든다.
3. 문서와 링크를 갱신한다.
4. 안전 기준과 검증을 확인한다.
5. 실패나 의문을 `note.md`에 기록한다.
6. 다음 단계로 넘긴다.

## Harness checks

이 브랜치에서는 다음을 매 변경마다 본다.

- 링크가 모두 맞는가
- 사용자용 문서와 연구용 메모가 섞이지 않았는가
- 안전 기준이 하위 페이지에도 남아 있는가
- 새 문서가 기존 흐름과 충돌하지 않는가
- 새 페이지가 단독으로 사용 가능한가

## Branch rule

- `main`은 안정 버전이다.
- `harness-redesign`는 구조를 바꾸는 실험 버전이다.
- 실험이 끝나면 본문을 옮기거나, 필요한 것만 역수입한다.

## Next step

하네스 버전의 첫 화면인 `harness-index.html`을 만들고, 그 페이지에서 현재 구조와 검증 루프를 한눈에 보이게 한다.
