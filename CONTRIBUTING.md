# Contributing

## Branch naming

```
<type>/<issue-number>-<short-slug>
```

Examples: `fix/12-divide-validation`, `feat/18-user-email-check`, `chore/21-docs`.

Types: `feat` · `fix` · `refactor` · `test` · `docs` · `chore`

## Commit messages

[Conventional Commits](https://www.conventionalcommits.org/):

```
type(scope): subject (#N)

- what changed and why
- second bullet if needed
```

Keep the subject under 72 characters. Always reference the issue number.

## Pull request expectations

1. One PR per issue. The body must contain `Closes #N`.
2. Fill in `.github/pull_request_template.md` completely.
3. `npm test` must pass before you open the PR.
4. **No edits under `legacy/`.** If a change genuinely requires one, open a
   separate issue and escalate — do not bundle it.
5. No new npm dependencies without discussion.
6. Squash merge.

## Testing

There is no test framework here — `tests/run-all.js` is a small synchronous
runner. It gives you `describe`, `it`, and `expect(...)` with `toBe`,
`toBeCloseTo`, `toEqual` and `toThrow`.

Because it is synchronous and we take no new dependencies, route and middleware
behaviour is asserted by invoking the handler directly with a mock request and
response:

```js
const invoke = require('./helpers/invoke');
const res = invoke(myMiddleware, { body: { email: 'a@b.com' } });
// res.status · res.body · res.nextCalled
```

See `tests/helpers/invoke.js`. Use it rather than adding supertest or similar.

## Working with Claude Code on this repo

- Use **Plan mode** before any implementation prompt. Read the plan, push back, then approve.
- Scope every write prompt to explicit files.
- Review the diff yourself before you ask Claude to commit.
- Keep "review" and "merge" as two separate prompts.
