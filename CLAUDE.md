# payments-api: notes for coding agents

- Amounts are integer cents. Never use floating point for money.
- Run `npm test` before proposing a change; add a test for every bug fix.
- Never read or print `.env` files, keys or customer data. Use the fixtures in `test/`.
- Deploys happen only through the `deploy` workflow, which a reviewer approves. Don't run `scripts/deploy.sh`.
- Open a pull request for every change; the default branch needs a review and a passing `ci` check.
