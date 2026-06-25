# Documentation website

The **Hafra Payment Icons** docs site is a static React app in the `preview/` folder. It includes installation guides, API reference, and a live icon gallery.

> Maintainer note: see the sections below for building and deploying the docs site.

## Local development

```bash
npm install
npm run preview
```

Open http://localhost:5173/

## Build for production

```bash
npm run build:docs
```

Output goes to `docs-dist/`. Preview the built site:

```bash
npm run preview:docs
```

## Host on GitHub Pages (free)

GitHub Pages lets you host static websites directly from a repository. This project includes an automated workflow.

### Step 1 — Push to GitHub

Create a repository on GitHub and push this project:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/hafra161225/hafra-payment-icons.git
git push -u origin main
```

### Step 2 — Enable GitHub Pages

1. Open your repo on GitHub
2. Go to **Settings** → **Pages**
3. Under **Build and deployment**, set **Source** to **GitHub Actions**

### Step 3 — Deploy

Every push to `main` triggers `.github/workflows/deploy-pages.yml`, which builds and deploys the docs site.

You can also deploy manually from the **Actions** tab → **Deploy docs to GitHub Pages** → **Run workflow**.

### Step 4 — Visit your site

Your documentation will be live at:

```
https://hafra161225.github.io/hafra-payment-icons/
```

### If your repo has a different name

Edit `.github/workflows/deploy-pages.yml` and change:

```yaml
PAGES_BASE: /hafra-payment-icons/
```

to match your repository name (with leading and trailing slashes):

```yaml
PAGES_BASE: /your-repo-name/
```

## Manual deploy (alternative)

If you prefer not to use GitHub Actions:

```bash
npm install -g gh-pages   # one-time
npm run build:docs
npx gh-pages -d docs-dist
```

Then in **Settings** → **Pages**, set Source to **Deploy from a branch** and select the `gh-pages` branch.

## What the site includes

| Section | Description |
|---------|-------------|
| **Install** | npm / yarn / pnpm install commands |
| **Usage** | Code examples for React and Next.js |
| **API** | Full prop reference for `PaidIcon` and `PaidIconWithText` |
| **Providers** | All bank and MoMo provider IDs |
| **Gallery** | Live preview with color picker |

## Using the npm package in your own website

This docs site is for **showcasing** the library. To use icons in **your** React app:

```bash
npm install hafra-payment-icons
```

```tsx
import { PaidIcon, PaidIconWithText } from "hafra-payment-icons";

export function Checkout() {
  return (
    <div>
      <PaidIcon provider="mpamba" size={32} color="#39A935" />
      <PaidIconWithText provider="national-bank" size={28} color="#2E3192" />
    </div>
  );
}
```

See the live docs or [README.md](../README.md) for the full API.
