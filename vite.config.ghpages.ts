import { defineConfig, type UserConfig } from "vite";
import baseConfig from "./vite.config";

/**
 * GitHub Pages–specific build configuration.
 *
 * The regular `npm run build` uses vite.config.ts (base: "/") which is the
 * correct default for Vercel and custom domains. GitHub Pages project sites
 * are served from https://<user>.github.io/<repository>/, so this companion
 * config sets the Vite `base` accordingly.
 *
 * The included GitHub Actions workflow exports GITHUB_REPOSITORY and this
 * file derives "/<repository-name>/" automatically.
 *
 * Local usage:
 *   npm run build -- --config vite.config.ghpages.ts
 *   BASE_PATH=/my-repo/ npm run build -- --config vite.config.ghpages.ts
 */
const repository = process.env.GITHUB_REPOSITORY ?? "";
const repositoryName = repository.includes("/") ? repository.split("/")[1] : "";
const base = process.env.BASE_PATH ?? (repositoryName ? `/${repositoryName}/` : "./");

const ghPagesConfig: UserConfig = {
  ...(baseConfig as UserConfig),
  base,
};

export default defineConfig(ghPagesConfig);
