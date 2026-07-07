#!/usr/bin/env bash
# ---------------------------------------------------------------------------
# publish.sh — one-time setup + push for the Handy Tony site.
#
# What it does:
#   1. Commits the project.
#   2. Creates the GitHub repo (if needed) and pushes to it.
#   3. Sets the GitHub Actions variables (region, bucket, distribution) and
#      secrets (AWS keys) that .github/workflows/deploy.yml needs.
#
# After this runs once, every future `git push` to main automatically builds
# on GitHub and deploys to S3 — you never need to run this script again.
#
# Usage:
#   cp .env.deploy.example .env.deploy   # then fill it in
#   bash scripts/publish.sh
# ---------------------------------------------------------------------------
set -euo pipefail

cd "$(dirname "$0")/.."

# --- Load config ----------------------------------------------------------
if [[ ! -f .env.deploy ]]; then
  echo "ERROR: .env.deploy not found. Copy .env.deploy.example to .env.deploy and fill it in." >&2
  exit 1
fi
# shellcheck disable=SC1091
set -a; source .env.deploy; set +a

: "${GITHUB_REPO:?Set GITHUB_REPO in .env.deploy}"
: "${S3_BUCKET:?Set S3_BUCKET in .env.deploy}"
: "${AWS_REGION:?Set AWS_REGION in .env.deploy}"
GITHUB_VISIBILITY="${GITHUB_VISIBILITY:-private}"

# --- Preflight ------------------------------------------------------------
command -v git >/dev/null || { echo "git is required" >&2; exit 1; }
command -v gh  >/dev/null || { echo "GitHub CLI (gh) is required: https://cli.github.com" >&2; exit 1; }
gh auth status >/dev/null 2>&1 || { echo "Run 'gh auth login' first." >&2; exit 1; }

# Safety guard: make sure THIS folder is its own git repo, not nested inside a
# repo higher up (e.g. one accidentally created in your home directory). Without
# this, `git add -A` could try to stage your whole user profile.
PROJECT_DIR="$(pwd -P)"
if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  echo "No git repo here yet — initialising one."
  git init -b main -q
fi
REPO_ROOT="$(git rev-parse --show-toplevel)"
# Compare by directory identity (-ef), not string, so Windows vs MSYS path
# spellings (C:/... vs /c/...) don't cause a false mismatch.
if [[ ! "$REPO_ROOT" -ef "$PROJECT_DIR" ]]; then
  echo "ERROR: git's repo root is '$REPO_ROOT', not this project folder ('$PROJECT_DIR')." >&2
  echo "       Refusing to run so we don't stage files outside the project." >&2
  echo "       Fix: remove the stray outer repo, or run 'git init' here." >&2
  exit 1
fi

# --- Commit ---------------------------------------------------------------
git branch -M main
git add -A
if ! git diff --cached --quiet; then
  git commit -m "Deploy: publish Handy Tony site"
else
  echo "Nothing new to commit."
fi

# --- Create repo / push ---------------------------------------------------
if git remote get-url origin >/dev/null 2>&1; then
  echo "Remote 'origin' already exists — pushing."
  git push -u origin main
else
  echo "Creating GitHub repo '$GITHUB_REPO' ($GITHUB_VISIBILITY) and pushing."
  gh repo create "$GITHUB_REPO" "--$GITHUB_VISIBILITY" --source=. --remote=origin --push
fi

# --- Configure GitHub Actions variables & secrets -------------------------
echo "Setting GitHub Actions variables..."
gh variable set AWS_REGION --body "$AWS_REGION"
gh variable set S3_BUCKET  --body "$S3_BUCKET"
if [[ -n "${CLOUDFRONT_DISTRIBUTION_ID:-}" ]]; then
  gh variable set CLOUDFRONT_DISTRIBUTION_ID --body "$CLOUDFRONT_DISTRIBUTION_ID"
else
  echo "  CLOUDFRONT_DISTRIBUTION_ID is blank — skipping (CloudFront invalidation will be skipped)."
fi

if [[ -n "${AWS_ACCESS_KEY_ID:-}" && -n "${AWS_SECRET_ACCESS_KEY:-}" ]]; then
  echo "Setting GitHub Actions secrets..."
  gh secret set AWS_ACCESS_KEY_ID     --body "$AWS_ACCESS_KEY_ID"
  gh secret set AWS_SECRET_ACCESS_KEY --body "$AWS_SECRET_ACCESS_KEY"
else
  echo "WARNING: AWS keys not set in .env.deploy — set them, or add the two"
  echo "         secrets manually in GitHub → Settings → Secrets → Actions."
fi

echo
echo "Done. The deploy workflow will now run on GitHub."
echo "Watch it with:  gh run watch"
echo "Future deploys: just 'git push' — GitHub builds and ships to S3 automatically."
