# Fix GitHub Pages 404

If https://hafra161225.github.io/hafra-payment-icons/ shows **404**, follow these steps exactly.

## Step 1 — Enable Pages (one time)

1. Open https://github.com/hafra161225/hafra-payment-icons/settings/pages
2. Under **Build and deployment** → **Source**, choose **Deploy from a branch**
3. Set **Branch** to `gh-pages` and folder to **`/ (root)`**
4. Click **Save**

> Do **not** use "GitHub Actions" as the source for this setup. The workflow pushes built files to the `gh-pages` branch.

## Step 2 — Trigger deploy

Push to `main`, or go to **Actions** → **Deploy docs to GitHub Pages** → **Run workflow**.

Wait until the job shows a green checkmark.

## Step 3 — Open the site

https://hafra161225.github.io/hafra-payment-icons/

It can take 1–3 minutes after deploy before the site appears.

## Why you saw 404

The previous workflow used GitHub’s “Actions” Pages deploy, which failed with:

> Failed to create deployment (status: 404). Ensure GitHub Pages has been enabled.

Nothing was ever published, so github.io returned 404.

The updated workflow publishes to the **`gh-pages`** branch instead, which is more reliable.

## Still not working?

1. Confirm the **Actions** tab shows a successful **Deploy docs to GitHub Pages** run
2. Confirm the **`gh-pages`** branch exists on GitHub (Branches dropdown)
3. Confirm **Settings → Pages** uses branch **`gh-pages`**, folder **`/ (root)`**
4. Hard refresh the browser (`Ctrl+F5`)
