# claude-workshop-starter

A small Express API for the platform migration. Modern code lives in `src/`;
`legacy/` is the previous implementation, kept as a read-only reference while
we port business rules across.

## Quick start

```bash
npm install
npm start          # http://localhost:3000/health
npm test
```

Requires **Node 18+**.

## Layout

```
claude-workshop-starter/
├── src/                            Modern application code
│   ├── server.js                   Express HTTP server (entry point)
│   ├── routes/
│   │   ├── math.js                 /add /subtract /multiply /divide
│   │   ├── payments.js             /calculate-total /apply-discount
│   │   └── users.js                /register /list
│   ├── services/
│   │   ├── math-utils.js           Arithmetic operations
│   │   ├── payment-service.js      Totals, tax, discounts
│   │   └── user-service.js         In-memory user store
│   └── middleware/
│       └── validate-input.js       Not implemented yet — see MIG-114
│
├── legacy/                         Previous implementation — read-only
│   ├── payment-calc.js
│   ├── tax-rules.js
│   └── billing-helper.js
│
├── tests/
│   ├── run-all.js                  Zero-dependency test runner
│   ├── helpers/invoke.js           Call a handler with a mock req/res
│   ├── math.test.js
│   └── payments.test.js
│
├── docs/                           Empty
├── CLAUDE.md
├── CONTRIBUTING.md
└── .github/pull_request_template.md
```

## Endpoints

| Method | Path | Body |
|---|---|---|
| GET | `/health` | — |
| POST | `/add` `/subtract` `/multiply` `/divide` | `{a, b}` |
| POST | `/calculate-total` | `{items:[{price,quantity}], region}` |
| POST | `/apply-discount` | `{amount, code}` |
| POST | `/register` | `{email, name}` |
| GET | `/list` | — |

## Open tickets

- **MIG-114** — build out `src/middleware/validate-input.js`; routes validate inline today
- **MIG-118** — payments test coverage is thin
- **MIG-121** — port `legacy/tax-rules.js` to a modern service

## The one rule

> Read `legacy/` to understand business intent. **Never edit it. Never copy its style.**
