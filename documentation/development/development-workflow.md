# Development Workflow

## Prerequisites

- Node.js 20.9 or later (developed on Node 24)
- npm 10 or later

## Commands (run from the repository root)

| Command             | Purpose                                                      |
| ------------------- | ------------------------------------------------------------ |
| `npm install`       | Install all workspaces                                       |
| `npm run dev`       | Start the frontend at http://localhost:3000                  |
| `npm run lint`      | ESLint in every workspace                                    |
| `npm run typecheck` | `tsc --noEmit` in every workspace                            |
| `npm test`          | Vitest in every workspace                                    |
| `npm run e2e`       | Playwright browser tests (after `npm run build`)             |
| `npm run knip`      | Unused files, exports and dependencies                       |
| `npm run build`     | Production build of every workspace                          |
| `npm run format`    | Format the repository with Prettier                          |
| `npm run verify`    | Format check, lint, unused code, typecheck, test, then build |

Target one workspace with `--workspace=frontend` or `--workspace=backend`.

## Change workflow

1. Branch from `main` (`feature/<short-name>`, `fix/<short-name>`).
2. Write a failing test describing the behaviour (see
   [testing-strategy.md](../testing/testing-strategy.md)).
3. Implement the minimum to pass, then refactor.
4. Update any documentation affected by the change.
5. Commit: the pre-commit hook formats and lints the staged files; the pre-push hook runs
   types and unit tests.
6. Run `npm run verify` (and `npm run build && npm run e2e` for page or flow changes), then
   open a pull request. CI must pass before it can merge; merging deploys production (see
   [ci-cd.md](../deployment/ci-cd.md)).

## Adding dependencies

Install into the workspace that needs it (`npm install <pkg> --workspace=frontend`). Justify
every new dependency in the pull request; prefer the platform and existing tools.
