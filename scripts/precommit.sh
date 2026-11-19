#!/bin/sh

set -eu

script_dir=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
cd "$script_dir/.."

echo "==> Running ESLint"
npm run lint

echo "==> Running TypeScript typecheck"
npm run typecheck

echo "==> Auditing dependencies (fail on high or critical vulnerabilities)"
npm run audit
