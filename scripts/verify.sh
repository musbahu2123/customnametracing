#!/usr/bin/env bash
# scripts/verify.sh
# Custom Name Tracing - pre-deploy verification checklist (CI / Linux / Vercel).
# Run from the project root: bash scripts/verify.sh

set -u
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT" || exit 1
FAIL=0

step() { printf '\n== %s ==\n' "$1"; }

# 1. No em or en dashes in source or messages
step "1. Em/en dash check"
if grep -rP '\x{2014}|\x{2013}' src messages 2>/dev/null; then
  echo "FAIL: em/en dashes found"
  FAIL=$((FAIL + 1))
else
  echo "PASS: none found"
fi

# 2. Key files present
step "2. Key files"
missing=0
for f in next.config.ts package.json src/proxy.ts src/i18n/routing.ts \
  "src/app/[locale]/layout.tsx" src/app/admin/layout.tsx \
  src/lib/renderWorksheet.ts src/lib/pdf-from-html.ts src/app/sitemap.ts src/app/robots.ts; do
  if [ ! -f "$f" ]; then
    echo "  missing: $f"
    missing=$((missing + 1))
  fi
done
if [ "$missing" -gt 0 ]; then
  echo "FAIL: $missing file(s) missing"
  FAIL=$((FAIL + 1))
else
  echo "PASS: all present"
fi

# 3. No src/app/layout.tsx (two root layouts instead)
step "3. Root layout policy"
if [ -f "src/app/layout.tsx" ]; then
  echo "FAIL: src/app/layout.tsx must not exist"
  FAIL=$((FAIL + 1))
else
  echo "PASS: absent"
fi

# 4. TinyMCE assets copied to public
step "4. TinyMCE assets"
tmissing=0
for f in public/tinymce/tinymce.min.js public/tinymce/themes/silver/theme.min.js \
  public/tinymce/skins/ui/oxide/skin.min.css public/tinymce/plugins/lists/plugin.min.js; do
  if [ ! -f "$f" ]; then
    echo "  missing: $f"
    tmissing=$((tmissing + 1))
  fi
done
if [ "$tmissing" -gt 0 ]; then
  echo "FAIL: $tmissing TinyMCE asset(s) missing"
  FAIL=$((FAIL + 1))
else
  echo "PASS"
fi

# 5. instantInsights configured
step "5. instantInsights config"
if grep -q "instantInsights" next.config.ts; then
  echo "PASS"
else
  echo "FAIL: instantInsights missing from next.config.ts"
  FAIL=$((FAIL + 1))
fi

# 6. Production build
step "6. Build"
npm run build
if [ $? -ne 0 ]; then
  echo "FAIL: build failed"
  FAIL=$((FAIL + 1))
else
  echo "PASS: build succeeded"
fi

printf '\n'
if [ "$FAIL" -eq 0 ]; then
  echo "VERIFY PASSED (0 failures)"
else
  echo "VERIFY FAILED ($FAIL failures)"
  exit 1
fi
