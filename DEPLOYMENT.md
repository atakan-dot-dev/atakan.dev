# Deploying the Portfolio to GitHub Pages

[![Deploy Portfolio to GitHub Pages](https://github.com/atakantunali/atakan.dev/actions/workflows/deploy.yml/badge.svg)](https://github.com/atakantunali/atakan.dev/actions/workflows/deploy.yml)

This site is a static Next.js export that deploys to GitHub Pages via the `gh-pages` branch. The custom domain `atakan.dev` is configured automatically through a `CNAME` file included in every build.

---

## One-time setup

### 1. Create a GitHub repository

Go to [github.com/new](https://github.com/new) and create a new repository. It can be named anything (e.g. `portfolio` or `atakan.dev`). It does **not** need to be named `username.github.io` — the custom domain handles routing.

### 2. Add the remote and push source code

From the project root on your machine:

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

### 3. Enable GitHub Pages

1. Open the repository on GitHub → **Settings** → **Pages**
2. Under **Source**, choose **Deploy from a branch**
3. Select the `gh-pages` branch and `/ (root)` folder → **Save**

### 4. Configure DNS for atakan.dev

Add the following records at your domain registrar (e.g. Cloudflare, Namecheap, Google Domains):

| Type  | Name | Value                   |
|-------|------|-------------------------|
| A     | @    | 185.199.108.153         |
| A     | @    | 185.199.109.153         |
| A     | @    | 185.199.110.153         |
| A     | @    | 185.199.111.153         |
| CNAME | www  | YOUR_USERNAME.github.io |

> DNS changes can take a few minutes to a few hours to propagate.

### 5. Confirm the custom domain in GitHub

Back in **Settings** → **Pages**, enter `atakan.dev` in the **Custom domain** field and click **Save**. GitHub will verify DNS and issue a free HTTPS certificate automatically.

---

## Deploying

### Automatic (recommended)

After the one-time setup, every push to `main` triggers a GitHub Actions workflow (`.github/workflows/deploy.yml`) that:

1. Installs dependencies with pnpm
2. Runs `next build` → outputs the static site to `artifacts/portfolio/out/`
3. Pushes the `out/` folder to the `gh-pages` branch using `peaceiris/actions-gh-pages`

GitHub Pages picks up the new branch commit and publishes within ~1 minute. No local command needed.

**Required repository secret:**

Go to your GitHub repo → **Settings** → **Secrets and variables** → **Actions** → **New repository secret**:

| Secret name       | Value                                             |
|-------------------|---------------------------------------------------|
| `GITHUB_USERNAME` | Your GitHub username (e.g. `atakantunali`)        |

`GITHUB_TOKEN` is provided automatically by GitHub Actions — no setup needed.

### Manual (fallback)

You can still deploy locally if needed:

```bash
# From the repo root:
pnpm --filter @workspace/portfolio run deploy

# Or from inside artifacts/portfolio:
pnpm run deploy
```

This command:
1. Runs `next build` → outputs the static site to `out/`
2. Pushes the `out/` folder to the `gh-pages` branch (including the `CNAME` and `.nojekyll` files)

GitHub Pages picks up the new branch commit and publishes within ~1 minute.

---

## Environment variables

| Variable                | Required | Purpose                                              |
|-------------------------|----------|------------------------------------------------------|
| `GITHUB_USERNAME`       | Yes      | Fetches your public repos at build time              |
| `GITHUB_TOKEN`          | No       | Raises the GitHub API rate limit (useful for CI)     |
| `NEXT_PUBLIC_BASE_PATH` | No       | Set to `/repo-name` only if NOT using a custom domain|

For `atakan.dev` (custom domain), leave `NEXT_PUBLIC_BASE_PATH` unset.

---

## Notes

- The `CNAME` file lives in `artifacts/portfolio/public/CNAME` and is automatically copied into every build.
- The `.nojekyll` file in `public/` prevents GitHub from running Jekyll on the output, which would break Next.js static files.
- The source code lives on `main`; the compiled static site lives on `gh-pages`. Never manually edit the `gh-pages` branch.
