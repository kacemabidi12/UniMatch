# Security & removing secrets before pushing

This project previously contained sensitive values (MongoDB connection URI and JWT secret) in `backend/.env`. Those values have been sanitized in the working tree. Before pushing this repository to a public GitHub remote, follow the steps below to ensure secrets are removed from both the working tree and git history.

1) Create local .env files (do NOT commit them)

  - Copy the example:
    ```bash
    cp backend/.env.example backend/.env
    # Edit backend/.env and fill real values
    ```

2) Stop tracking the now-sanitized `backend/.env` (if it was previously committed)

  If `backend/.env` was already committed, remove it from the index (keeps local file):
  ```bash
  git rm --cached backend/.env
  git commit -m "Remove backend .env from repository"
  ```

3) Add sensitive files to `.gitignore` (already added in repo root and backend/.gitignore)

4) Purge secrets from git history (optional but recommended for public repos)

  Option A — using BFG Repo-Cleaner (easy):
  ```bash
  # install BFG (https://rtyley.github.io/bfg-repo-cleaner/)
  # Example: remove the literal secret string
  bfg --replace-text passwords.txt
  # or to remove all .env files from history
  bfg --delete-files ".env"
  git reflog expire --expire=now --all && git gc --prune=now --aggressive
  ```

  Option B — using git filter-repo (recommended modern tool):
  ```bash
  # Install git-filter-repo
  git filter-repo --invert-paths --paths backend/.env
  ```

  After history rewrite, force-push to remote (careful):
  ```bash
  git push --force origin main
  ```

5) Verify no secrets are present

  - Search for common keys:
    ```bash
    git grep -n "MONGODB_URI\|JWT_SECRET\|SECRET" || true
    ```

6) Add a GitHub remote and push

  ```bash
  git remote add origin git@github.com:<your-username>/<repo>.git
  git branch -M main
  git push -u origin main
  ```

Notes
- Do not publish real credentials in public repos. Use GitHub Secrets or environment variables in deployment.
- If you need help purging history, back up your repository first.
