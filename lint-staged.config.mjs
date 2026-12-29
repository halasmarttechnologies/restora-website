/**
 * Runs on `git commit`, on the staged files only, so it takes seconds: Prettier formats them
 * and ESLint fixes what it can, with each workspace's own rules. Anything left unfixed stops
 * the commit. The full checks (types, tests, build, browser tests) run in CI.
 */

/**
 * ESLint run from inside a workspace, as `npm run lint` does there, so its config's file
 * patterns and Next.js settings resolve against the workspace, not the repository root.
 */
const eslintIn = (workspace) => (files) =>
  `npm exec --workspace=${workspace} -- eslint --fix --max-warnings=0 ${files
    .map((file) => JSON.stringify(file))
    .join(" ")}`;

export default {
  "*": "prettier --write --ignore-unknown",
  "frontend/**/*.{ts,tsx,mts,mjs}": eslintIn("frontend"),
  "backend/**/*.{ts,mts,mjs}": eslintIn("backend"),
};
