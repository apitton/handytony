# Deployment

The site is deployed with a **GitHub Actions → S3** pipeline:

```
git push  ─▶  GitHub builds (npm ci + vite build)  ─▶  aws s3 sync dist/  ─▶  CloudFront invalidate
```

Once set up, **deploying is just `git push`** — GitHub does the build and ships
it to your S3 bucket. You never build or upload from your laptop.

The pipeline lives in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

---

## One-time setup

### 1. AWS side (do this once)

You need the S3 bucket + CloudFront + certificate already in place (see the
hosting notes). Then create an **IAM user** for GitHub to deploy with:

- Programmatic access (access key + secret).
- A policy allowing, at minimum:
  - `s3:ListBucket`, `s3:PutObject`, `s3:DeleteObject` on your bucket (and its `/*`)
  - `cloudfront:CreateInvalidation` on your distribution

Note the **access key**, **secret**, **region**, **bucket name**, and
**CloudFront distribution ID**.

### 2. Configure and publish

```bash
cp .env.deploy.example .env.deploy   # fill in the values (keys, bucket, region…)
bash scripts/publish.sh              # run in Git Bash
```

`scripts/publish.sh` will:
1. Commit the project.
2. Create the GitHub repo and push to it.
3. Set the GitHub Actions **variables** (`AWS_REGION`, `S3_BUCKET`,
   `CLOUDFRONT_DISTRIBUTION_ID`) and **secrets** (`AWS_ACCESS_KEY_ID`,
   `AWS_SECRET_ACCESS_KEY`).

`.env.deploy` is gitignored, so your keys never land in the repo.

That's it — the first deploy runs automatically. Watch it with `gh run watch`
or in the repo's **Actions** tab.

---

## Everyday use

```bash
git add -A
git commit -m "Update services page"
git push
```

GitHub rebuilds and redeploys in ~1–2 minutes. Done.

To trigger a deploy without a code change, use the **Actions → Build & Deploy
to S3 → Run workflow** button (the workflow allows `workflow_dispatch`).

---

## What the workflow uploads

- All hashed assets (`/assets/*`) are sent with a **1-year immutable** cache —
  safe because Vite fingerprints every file.
- `index.html` is re-uploaded with **`no-cache`** so new deploys appear
  immediately.
- `--delete` removes files from the bucket that no longer exist in the build.
- If `CLOUDFRONT_DISTRIBUTION_ID` is set, the CloudFront edge cache is
  invalidated (`/*`) at the end.

---

## Reference: settings the workflow reads

| Kind | Name | Example |
|------|------|---------|
| Variable | `AWS_REGION` | `eu-west-2` |
| Variable | `S3_BUCKET` | `handytony-site` |
| Variable | `CLOUDFRONT_DISTRIBUTION_ID` | `E1A2B3C4D5E6F7` (optional) |
| Secret | `AWS_ACCESS_KEY_ID` | `AKIA…` |
| Secret | `AWS_SECRET_ACCESS_KEY` | `••••` |

You can view/edit these any time under **GitHub → repo → Settings →
Secrets and variables → Actions**.

### More secure alternative: OIDC (no long-lived keys)

Instead of storing AWS keys as secrets you can let GitHub assume an IAM role via
OpenID Connect. Create a role trusting
`token.actions.githubusercontent.com` for your repo, then replace the
"Configure AWS credentials" step's key inputs with `role-to-assume:
arn:aws:iam::<acct>:role/<role>`. The workflow already requests
`id-token: write`, so no other change is needed.
