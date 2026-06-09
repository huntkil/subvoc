# Subvocalization Project Plan

## Current State

Date: 2026-06-09

Completed drafts:

- M0 Project Setup
- M1 Problem Definition
- M2 Evidence Review
- M3 Assessment Design
- M4 Intervention Library
- M5 Practical Guide
- M6 Document Cleanup
- M7 Intervention Card Pack
- M8 Sample Materials
- M9 Review And Risk Audit: second pass complete
- M10 Packaging And Handoff: complete
- M11 Printable Worksheet Pack: complete
- M12 First Week Flow: complete
- M13 Genre Practice: complete
- M14 Web Page Split: complete
- M15 Basic Training Page: complete
- M16 Word Drill Page: complete
- M17 Harness Redesign: in progress

Primary files:

- `agents.html`: long-horizon operating model and subagent roles
- `README.html`: toolkit entry point and usage order
- `index.html`: Tailwind CSS web entry point
- `app.html`: Tailwind CSS interactive app version
- `library.html`: full-document web library
- `note.html`: full research memory and decision log
- `guide.html`: user-facing 7-day practical guide
- `basic-training.html`: foundational training page
- `training-materials.html`: mobile training materials
- `word-drills.html`: word-only drill page with 100 cards
- `harness-index.html`: harness engineering experimental entry point
- `harness-design.html`: harness architecture notes
- `harness-manifest.json`: machine-readable branch manifest
- `harness-checklist.html`: internal harness validation checklist
- `harness-compare.html`: main vs harness comparison view
- `harness-status.html`: live manifest status view
- `harness-workflow.html`: harness edit/validate/record loop
- `harness-mini.html`: harness shortest pre-edit check
- `harness-validate.mjs`: executable harness validation script
- `harness-manifest.json`: version 7 with reason/impact changelog and release comparison
- `harness-smoke.html`: full harness smoke test page, structural gate before release approval
- `release-gate.html`: final shared entry point that links smoke and release approval
- `harness-history.html`: full release archive with latest-release summary
- `harness-release-compare.html`: latest-vs-previous release comparison
- `assessment.html`: baseline and tracking forms
- `evidence.html`: research summary and claims
- `interventions.html`: standalone intervention card library
- `sample-materials.html`: Korean sample texts A/B, comprehension questions, answer keys, and scoring examples
- `worksheet-pack.html`: printable worksheet pack with records, texts, questions, and answer keys
- `first-week-flow.html`: one-page first-week decision tree
- `genre-practice.html`: email, instruction, table, and technical practice
- `release-checklist.html`: final pre-release checks for links, safety, and export
- `plan.html`: current project execution plan
- `README.html`: toolkit entry point and usage order

## Product Direction

The project should become a small, practical toolkit:

1. User guide for safe subvocalization regulation
2. Assessment worksheet for baseline tracking
3. Intervention card library
4. Evidence brief for claims and limitations
5. Optional future app or worksheet generator

The frame stays fixed:

- Do not promise speed-reading miracles.
- Do not treat subvocalization as always bad.
- Preserve comprehension first.
- Use speed only with comprehension, summary quality, fatigue, and rereading.

## Next Milestones

### M6. Document Cleanup

Status: complete

Goal:

Turn the draft files into polished deliverables.

Tasks:

- Remove duplication between `note.html` and split files.
- Make `guide.html` more concise for end users.
- Make `assessment.html` printable and easy to fill.
- Keep `evidence.html` source-grounded and conservative.

Done when:

- A user can start with `guide.html` without reading `note.html`.
- A researcher can audit claims from `evidence.html`.
- `note.html` remains a memory log, not the main user artifact.

### M7. Intervention Card Pack

Status: complete

Goal:

Create a standalone `interventions.html`.

Cards:

- Purpose Question
- Mode Switching
- Meaning-Unit Chunking
- Paragraph Keyword Recall
- Gentle Pacing
- Reread Gate
- Suppression Cost Check

Each card must include:

- Target starting pattern
- Do-not-use conditions
- Procedure
- Session length
- Metrics
- Stop criteria
- Expected mechanism

Done when:

- Every card can be used independently.
- Every card preserves comprehension as the primary criterion.

### M8. Sample Materials

Status: complete

Goal:

Create safe sample assessment texts and question templates.

Tasks:

- Draft two easy Korean explanatory texts for baseline/speed comparison.
- Draft one difficult Korean argumentative text.
- Create 5 comprehension questions for each.
- Create answer keys and summary scoring examples.

Done when:

- `assessment.html` can be used without hunting for sample texts.

### M9. Review And Risk Audit

Status: second pass complete

Goal:

Run a skeptic review over all user-facing documents.

Checks:

- Any overclaim about speed improvement
- Any implied medical/clinical diagnosis
- Any unsafe suppression advice
- Any missing stop criteria
- Any confusing distinction between scan, skim, read, study

Done when:

- Risky claims are downgraded or removed.
- Guardrails are visible in every user-facing document.

### M10. Packaging And Handoff

Status: complete

Goal:

Make the toolkit easy to enter, audit, and continue.

Deliverables:

- `README.html` as the entry point
- Cross-file usage order
- Current safety baseline
- Next-work handoff for long-horizon/subagent continuation

Done when:

- A new worker can identify the user-facing files, research memory, and next useful task without reading every note section.

### M11. Printable Worksheet Pack

Status: complete

Goal:

Create a paper-friendly assessment packet from `assessment.html` and `sample-materials.html`.

Deliverables:

- User record sheet
- Summary answer sheet
- Question answer sheet
- Easy text A/B
- Difficult text
- Scorer answer key
- Interpretation checklist

Done when:

- A user can print one file and run the baseline/comparison assessment without switching between documents.

### M12. First Week Flow

Status: complete

Goal:

Provide a one-page decision tree for the first 7 days.

Deliverables:

- `first-week-flow.html`
- `continue / switch / stop and reassess` template

Done when:

- A user can decide the next step after one session without rereading the whole toolkit.

## Suggested Subagent Use

### literature-reviewer

Use for:

- Updating `evidence.html`
- Checking any new claims
- Finding Korean-specific reading speed research

Prompt:

```text
Read agents.html, note.html, and evidence.html.
Audit the claims about subvocalization, phonological coding, speed reading, and Korean reading metrics.
Return unsupported claims, better sources, and recommended confidence changes.
Do not edit files.
```

### assessment-specialist

Use for:

- Improving `assessment.html`
- Designing printable forms
- Creating scoring examples

Prompt:

```text
Read agents.html, note.html, and assessment.html.
Make the assessment protocol easier to use in 10 minutes while preserving speed, comprehension, summary, fatigue, rereading, and subvocalization metrics.
Return concrete edits or a revised structure.
Do not edit files.
```

### intervention-designer

Use for:

- Creating `interventions.html`
- Refining 7-day and 14-day routines

Prompt:

```text
Read agents.html, note.html, guide.html, and assessment.html.
Create standalone intervention cards for the M4 library.
Each card must include target starting pattern, do-not-use conditions, procedure, metrics, stop criteria, and expected mechanism.
Do not edit files.
```

### skeptic-reviewer

Use for:

- Final safety audit
- Removing speed-reading overclaims
- Checking medical/clinical caveats

Prompt:

```text
Read all markdown files in /root/docs/subvoc.
Find overclaims, unsafe advice, unsupported assertions, missing stop criteria, and places where users may misread this as diagnosis.
Prioritize issues by severity.
Do not edit files.
```

### korean-guide-writer

Use for:

- Polishing `guide.html`
- Making FAQ and checklists clearer

Prompt:

```text
Read guide.html, assessment.html, and evidence.html.
Rewrite guide.html for a general Korean reader while preserving guardrails:
no speed-reading promises, no elimination framing, comprehension first.
Do not edit files.
```

## Immediate Next Action

Next useful milestone: use `release-gate.html` as the shared entry point, then `harness-smoke.html` as the structural gate, then `release-checklist.html` for the final release pass, then share only after one last human review of medical/educational caveats.
