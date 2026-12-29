# CI/CD

How a change gets from a laptop to www.restora.ae, and what checks it on the way. Every stage
runs the same commands you can run locally, so a failure can always be reproduced.

```text
commit ──► push ──► pull request ──► merge to main ──► production ──► live check
  │          │           │                 │               │              │
lint-staged  types +   CI + CodeQL +     (protected:     Vercel        browser tests
(format,     unit      Vercel preview    "CI passed"     deploys       on the live site,
 lint)       tests                       required)       main          and every morning
```

## 1. On your machine: git hooks

Installed by `npm install` (the `prepare` script runs `.husky/install.mjs`). It skips
Vercel and CI, which never commit, and does nothing where husky isn't installed.

| Hook         | Runs                                                   | Time      |
| ------------ | ------------------------------------------------------ | --------- |
| `pre-commit` | `lint-staged`: Prettier and ESLint on the staged files | seconds   |
| `pre-push`   | `npm run typecheck && npm test`                        | about 30s |

A failing hook stops the commit or push. `git commit --no-verify` skips the hooks, but CI
runs the same checks, so there is no way around them into `main`.

Before opening a pull request, run everything CI runs except the browser tests:

```bash
npm run verify          # format, lint, unused code, types, unit tests, build
npm run build && npm run e2e   # browser tests against the production build
```

## 2. Pull request: CI (`.github/workflows/ci.yml`)

Runs on every pull request and every push to `main`. The jobs run side by side, so the name
of the failing job tells you where to look.

| Job                          | What it checks                                                                       |
| ---------------------------- | ------------------------------------------------------------------------------------ |
| Format, lint and unused code | Prettier, ESLint (no warnings allowed), knip: no unused files, exports or packages   |
| Types                        | Strict TypeScript in both workspaces, including the generated Next.js route types    |
| Unit tests and coverage      | Vitest; fails if coverage drops below the thresholds in each `vitest.config`         |
| Build and browser tests      | Production build, then Playwright on desktop and phone: every page, booking, headers |
| Dependency security          | `npm audit` of what ships to visitors; new dependencies in a pull request reviewed   |
| **CI passed**                | Waits for all of the above. **The check `main` requires.**                           |

Reports are kept for 14 days as run artifacts: `coverage` always, `playwright-report` when the
browser tests fail (open `index.html`: each failure has a screenshot and a trace).

Alongside CI:

- **CodeQL** (`codeql.yml`) scans the TypeScript and the workflows for security problems on
  every pull request and weekly. Findings appear in the Security tab.
- **Vercel** builds a preview of every pull request and posts its link on the pull request.
  Look at it on a phone and on desktop before merging.
- **Dependabot** (`dependabot.yml`) opens weekly pull requests for npm packages and GitHub
  Actions, which go through the same CI.

## 3. Merge: branch protection on `main`

`main` only accepts changes through a pull request whose **CI passed** check is green, and
the branch must be up to date with `main` first. Nobody pushes to `main` directly, admins
included. Settings → Branches shows the rule.

## 4. Production: Vercel

Merging into `main` deploys production on Vercel (see
[deployment-guide.md](deployment-guide.md)). Nothing else deploys it.

## 5. After the deploy: production check (`production-check.yml`)

When Vercel reports a successful deploy of `main`, the browser tests run again against
**www.restora.ae** itself. They also run every morning at 08:00 Dubai time, to catch
problems a code change doesn't cause (certificate, DNS, hosting). A failure sends GitHub's
failure notification. Run it by hand from the Actions tab, against any address.

Analytics requests are blocked in every browser test, so test runs never count as visits.

## Rolling back

Vercel keeps every deployment. In the Vercel dashboard → Deployments, open the last good
production deployment and choose **Promote to Production**: the site is back in seconds.
Then fix forward with a pull request (or revert the bad one with GitHub's **Revert** button).

## Pinned actions

Every GitHub Action is pinned to a full commit SHA, with its version in a comment, so a
compromised or retagged action can't change what runs. Dependabot keeps the pins current.
