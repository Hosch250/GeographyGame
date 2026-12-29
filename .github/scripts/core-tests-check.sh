#!/usr/bin/env bash
# Tells the Deploy workflow whether GeographyGame.CoreTests differs from the version a person last approved.
# An approval is a successful deployment to the core-tests environment, which GitHub only starts once its required
# reviewer says yes. It is kept by GitHub, not in the repository, so no commit can approve itself.
# Needs full history, the gh CLI with GH_TOKEN, and GITHUB_REPOSITORY, GITHUB_OUTPUT and GITHUB_STEP_SUMMARY.
set -euo pipefail

folder=GeographyGame.CoreTests
environment=core-tests
api="repos/$GITHUB_REPOSITORY"

current=$(git rev-parse "HEAD:$folder" 2>/dev/null || echo none)

# The newest deployment that succeeded. GitHub later marks older ones inactive, so any success in its history counts.
approved_commit=""
deployments=$(gh api "$api/deployments?environment=$environment&per_page=100" --jq '.[] | "\(.id) \(.sha)"')
while read -r id sha; do
  [ -n "$id" ] || continue
  succeeded=$(gh api "$api/deployments/$id/statuses?per_page=100" --jq 'any(.[]; .state == "success")')
  if [ "$succeeded" = true ]; then
    approved_commit=$sha
    break
  fi
done <<< "$deployments"

approved=""
if [ -n "$approved_commit" ] && git cat-file -e "$approved_commit^{commit}" 2>/dev/null; then
  approved=$(git rev-parse "$approved_commit:$folder" 2>/dev/null || echo none)
fi

if [ "$current" = "$approved" ] && [ "$current" != none ]; then
  echo "changed=false" >> "$GITHUB_OUTPUT"
  echo "The core tests are the ones approved at $approved_commit."
  exit 0
fi

# GitHub makes a missing environment on first use, with no reviewer, and would then approve this by itself
reviewers=$(gh api "$api/environments/$environment" --jq '[.protection_rules[]? | select(.type == "required_reviewers") | .reviewers[]?] | length' 2>/dev/null || true)
if ! [[ "$reviewers" =~ ^[1-9][0-9]*$ ]]; then
  echo "::error::The core tests changed, but the $environment environment has no required reviewer to approve them. Set it up as infra/README.md says, then run this again."
  exit 1
fi

echo "changed=true" >> "$GITHUB_OUTPUT"
echo "::warning::The core tests changed. A person has to approve them before this deploys."

# nothing approved yet: show the whole folder, as a diff from an empty tree
from=${approved_commit:-}
if [ -z "$approved" ]; then
  from=$(git hash-object -t tree /dev/null)
fi
git diff "$from" HEAD -- "$folder" > core-tests.diff
cat core-tests.diff
{
  echo "## The core tests changed"
  echo
  if [ -n "$approved" ]; then
    echo "Changes since the version approved at $approved_commit:"
  else
    echo "No version has been approved yet, so this is the whole folder:"
  fi
  echo
  git diff --stat "$from" HEAD -- "$folder" | sed 's/^/    /'
  echo
  # indented, so nothing in the diff can end a code block; a summary can hold 1 MiB
  head -c 600000 core-tests.diff | sed 's/^/    /'
  echo
  if [ "$(wc -c < core-tests.diff)" -gt 600000 ]; then
    echo "The rest of the diff is in this job's log."
  fi
} >> "$GITHUB_STEP_SUMMARY"
