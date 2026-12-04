#!/usr/bin/env bash
# 사용법: ./deploy.sh [repo-name]
set -euo pipefail
cd "$(dirname "$0")"
REPO="${1:-travel-guide}"
URL="https://github.com/AEnngel/${REPO}.git"

git remote remove origin 2>/dev/null || true
git remote add origin "$URL"

python3 build.py
git add -A
git diff --cached --quiet || git -c user.name="AEnngel" -c user.email="AEnngel@users.noreply.github.com" \
  commit -m "${2:-여행 노트 사이트 업데이트}"

# 원격에 이미 커밋이 있으면 합칩니다 (README만 있는 경우 등)
if git fetch origin main 2>/dev/null; then
  if ! git merge-base --is-ancestor origin/main HEAD 2>/dev/null; then
    git pull --no-rebase --allow-unrelated-histories -q origin main -m "원격 README와 병합" || true
  fi
fi

git push -u origin main
echo "pushed to $URL"
