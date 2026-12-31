# RTL Typography Consistency

## Goal

Reduce oversized Arabic headings and improve visual consistency across the
bilingual site while preserving the existing English typography.

## Acceptance criteria

- Arabic display headings use a smaller responsive scale across shared and
  page-specific sections.
- English heading sizes remain unchanged.
- RTL heading sizes remain usable on desktop and mobile.
- The typography scale and language-specific exceptions are documented.

## Context snapshot

This task continued from work already underway before the current session
context. The initial pre-change Git snapshot is unavailable here. The branch is
`main` at `d1d43c8`; existing uncommitted changes in `package.json` were
preserved and not included in this task.

## Implementation and verification

RTL tokens and page-specific heading exceptions were updated, followed by
focused linting, browser checks, project lint/build checks, and the governance
gate. See [report.md](./report.md) for results and evidence.
