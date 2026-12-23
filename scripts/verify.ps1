# scripts/verify.ps1
# Custom Name Tracing - pre-deploy verification checklist (Windows).
# Run from the project root: pwsh -File scripts\verify.ps1

$ErrorActionPreference = "Continue"
$Root = Split-Path -Parent $PSScriptRoot
Set-Location $Root
$fail = 0

function Step([string]$msg) { Write-Host "`n== $msg ==" -ForegroundColor Cyan }

# 1. No em or en dashes anywhere in source or messages
Step "1. Em/en dash check"
$dashes = Get-ChildItem -Path "src", "messages" -Recurse -File -Include "*.ts", "*.tsx", "*.json" |
  Select-String -Pattern "[\u2014\u2013]" -ErrorAction SilentlyContinue
if ($dashes) {
  Write-Host "FAIL: em/en dashes found" -ForegroundColor Red
  $dashes | ForEach-Object { Write-Host "  $($_.Path):$($_.LineNumber)" }
  $fail++
} else {
  Write-Host "PASS: none found" -ForegroundColor Green
}

# 2. Key files present
Step "2. Key files"
$required = @(
  "next.config.ts",
  "package.json",
  "src\proxy.ts",
  "src\i18n\routing.ts",
  "src\app\[locale]\layout.tsx",
  "src\app\admin\layout.tsx",
  "src\lib\renderWorksheet.ts",
  "src\lib\pdf-from-html.ts",
  "src\app\sitemap.ts",
  "src\app\robots.ts"
)
$missing = @($required | Where-Object { -not (Test-Path -LiteralPath $_) })
if ($missing.Count -gt 0) {
  Write-Host "FAIL missing:" -ForegroundColor Red
  $missing | ForEach-Object { Write-Host "  $_" }
  $fail++
} else {
  Write-Host "PASS: all present" -ForegroundColor Green
}

# 3. No src/app/layout.tsx (two root layouts instead)
Step "3. Root layout policy"
if (Test-Path -LiteralPath "src\app\layout.tsx") {
  Write-Host "FAIL: src\app\layout.tsx must not exist" -ForegroundColor Red
  $fail++
} else {
  Write-Host "PASS: absent" -ForegroundColor Green
}

# 4. TinyMCE assets copied to public
Step "4. TinyMCE assets"
$tinymce = @(
  "public\tinymce\tinymce.min.js",
  "public\tinymce\themes\silver\theme.min.js",
  "public\tinymce\skins\ui\oxide\skin.min.css",
  "public\tinymce\plugins\lists\plugin.min.js"
)
$tMissing = @($tinymce | Where-Object { -not (Test-Path -LiteralPath $_) })
if ($tMissing.Count -gt 0) {
  Write-Host "FAIL missing:" -ForegroundColor Red
  $tMissing | ForEach-Object { Write-Host "  $_" }
  $fail++
} else {
  Write-Host "PASS" -ForegroundColor Green
}

# 5. instantInsights configured
Step "5. instantInsights config"
if (Select-String -Path "next.config.ts" -Pattern "instantInsights" -Quiet) {
  Write-Host "PASS" -ForegroundColor Green
} else {
  Write-Host "FAIL: instantInsights missing from next.config.ts" -ForegroundColor Red
  $fail++
}

# 6. Production build
Step "6. Build"
npm run build
if ($LASTEXITCODE -ne 0) {
  Write-Host "FAIL: build exited with $LASTEXITCODE" -ForegroundColor Red
  $fail++
} else {
  Write-Host "PASS: build succeeded" -ForegroundColor Green
}

Write-Host ""
if ($fail -eq 0) {
  Write-Host "VERIFY PASSED (0 failures)" -ForegroundColor Green
} else {
  Write-Host "VERIFY FAILED ($fail failures)" -ForegroundColor Red
  exit 1
}
