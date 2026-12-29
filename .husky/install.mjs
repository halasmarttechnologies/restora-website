// Installs the git hooks after `npm install` (the root `prepare` script). Skipped on Vercel and
// in CI, which never commit, and wherever husky itself isn't installed: Vercel runs `prepare`
// before development packages are available, and a bare `husky` there fails the install.
if (process.env.VERCEL || process.env.CI || process.env.HUSKY === "0") process.exit(0);

try {
  const { default: husky } = await import("husky");
  console.log(husky());
} catch (error) {
  if (error?.code !== "ERR_MODULE_NOT_FOUND") throw error;
}
