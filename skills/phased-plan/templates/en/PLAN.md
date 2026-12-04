# Plan: <Project or Update Name>

- **Status:** 📝 Draft | ✅ Approved | 🟡 In progress | ✅ Completed
- **Created:** YYYY-MM-DD · **Last updated:** YYYY-MM-DD
- **Current phase:** <N — name>
- **Full review:** after each phase | at the end only | none

## 1. Goal

<Two or three sentences: what will exist when this is done, and for whom.>

**Out of scope:** <what this plan deliberately does not cover>

## 2. Requirements

- [ ] <Must-have 1>
- [ ] <Must-have 2>
- Nice to have: <...>

## 3. Approach

<Short description of the architecture/approach, main modules, data model, integrations. Link to `docs/architecture.md` if it exists.>

## 4. Global Constraints

<Exact values and rules every phase must respect, written once: versions, limits, naming, data formats, performance budgets.>
- <e.g. Node 22, PostgreSQL 16; money stored as integer VND; API errors use { code, message }>

## 5. Review Focus

<Inputs or failure modes the requirements imply but no test covers yet; each assigned to a phase.>
- <e.g. duplicate submission of the same order → Phase 2>

## 6. Decisions

| Date | Decision | Reason |
|---|---|---|
| YYYY-MM-DD | <e.g. PostgreSQL instead of SQLite> | <why> |

**Open questions:** <questions still waiting for an answer>

## 7. Phases

### Phase 1 — <Name>  ·  ⬜ Not started

**Goal:** <what works at the end of this phase>

**Tasks**
- [ ] <task>
- [ ] <task>

**Files:** <exact paths to create or change>

**Interfaces:** <functions, endpoints, schemas, components this phase uses and provides>

**Acceptance criteria**
- [ ] <observable, checkable result>
- [ ] Checks pass: `<check command>`

**Testing:** <tests to add; commands and expected results, e.g. `npm test` → all pass>

**Risks:** <what could go wrong>

**Judgment calls:** <filled in during the phase: decision · why · cost if wrong>

**Result:** <filled in when done: what was built, check results, deviations, follow-ups>

---

### Phase 2 — <Name>  ·  ⬜ Not started

<same structure>

---

### Phase 3 — <Name>  ·  ⬜ Not started

<same structure>

## 8. Progress Log

| Date | Phase | Outcome | Commits | Tests |
|---|---|---|---|---|
| YYYY-MM-DD | Plan | Plan approved | — | — |

<!-- Status legend: ⬜ Not started · 🟡 In progress · ✅ Done · ⚠️ Done with issues · ⛔ Blocked -->
