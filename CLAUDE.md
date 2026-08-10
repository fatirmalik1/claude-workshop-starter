# CLAUDE.md

> **This file is intentionally minimal. You will build it out live in Session 1.**
>
> `CLAUDE.md` is the project memory Claude Code reads automatically at the start
> of every session. Everything you would otherwise repeat in each prompt belongs
> here instead.

## Project

`claude-workshop-starter` — a small Express API used across all six workshop
sessions. Node 18+, CommonJS, zero test framework (custom runner in `tests/`).

## Commands

```bash
npm install     # install dependencies
npm start       # run the server on :3000
npm test        # run the test suite
```

---

## TODO — build these sections together in Session 1

- [ ] **Architecture** — what lives in `src/`, `legacy/`, `tests/`, `docs/`
- [ ] **The legacy rule** — read `legacy/` for intent, never edit it, never copy its patterns
- [ ] **Code style** — module system, error handling, naming, no new dependencies
- [ ] **Testing** — how to add a test, what the custom runner supports,
      and `tests/helpers/invoke.js` for middleware and route handlers
- [ ] **Definition of done** — tests pass, no legacy edits, docs updated
- [ ] **What Claude should always do** — plan before editing, run tests after changing code
- [ ] **What Claude should never do** — touch `legacy/`, add dependencies, refactor beyond scope
