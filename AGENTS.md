# Agent instructions

Static website for Apex Dental Instrument Sharpening. Vite builds `src/` into `dist/`, which is served by Cloudflare Workers static assets. There is no Worker script.

## Local development

Use the `apex-dental-dev` conda environment for all local commands. It provides Node.js, npm and the GitHub CLI (`gh`).

```sh
conda env update -f environment.yaml # create or update the environment
conda activate apex-dental-dev
npm ci
npm run dev
```

In a non-interactive shell, use `conda run -n apex-dental-dev <command>` instead of activating.

Add system tools to `environment.yaml` and JavaScript packages to `package.json`. Do not install either globally.

## Before committing

Run the same checks as CI:

```sh
npm run format
npm run lint
npm run build
npm run size # checks dist/, so build first
```

Limits are set in `scripts/check-size.js`. Do not raise one just to make the check pass.

## Code

- Every HTML page must be listed in `rollupOptions.input` in `vite.config.js`, or it will not be built.
- `src/main.js` imports Bootstrap's CSS and only the JavaScript plugins the site uses. Import a plugin there before using its component.
- Install front-end libraries from npm rather than linking to a CDN.

## Deployment

GitHub Actions does all deploys. Do not run `wrangler deploy` locally.

- Pull requests deploy a preview to `workers.dev`, which is deleted when the pull request closes.
- Pushes to `master` deploy to the production domain.

Renovate manages dependency updates, including Wrangler and the GitHub Actions versions. The Node.js version is set in both `environment.yaml` and the workflows, so keep them the same.

## Commits and pull requests

- Write commit messages as a single line, with no body.
- Do not add `Co-Authored-By` or any other attribution trailers to commits.
- Do not add "Generated with Claude Code" or similar attribution to pull requests.
