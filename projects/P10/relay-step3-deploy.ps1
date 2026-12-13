# Vastu Draw relay, STEP 3: Pages upload that includes the relay function. Checklist rows 051, 055, 084, 085 (and 044, 060, 066 follow).
# Project VDRW, P10. Prepared 13 Dec 2026. NOT RUN YET: the coordinator must confirm (a) the RELAY service binding
# on the Pages project vastu-draw is in place (Step 2, owner click) and (b) two audits passed on the exact deploy commit.
#
# Modes (one at a time; nothing deploys unless -Mode Deploy and the typed confirmation is right):
#   -Mode Check   read only: clean checkout of the commit, pre-checks, upload folder built and listed, nothing uploaded.
#   -Mode Deploy  uploads to the Pages project vastu-draw (production, branch main). Needs the confirmation text.
#   -Mode Verify  read only: /version.json, the 11 live probes, and the relay route /r/.
#
# Usage from any folder:
#   powershell -ExecutionPolicy Bypass -File C:\ct\ops-register\projects\P10\relay-step3-deploy.ps1 -Mode Check
# Credentials: wrangler reads the Cloudflare token from the environment it already has. This script never prints,
# copies or writes any token or secret value. Do not add one to this file.

param(
    [Parameter(Mandatory = $true)][ValidateSet('Check', 'Deploy', 'Verify')][string]$Mode,
    [string]$Commit = '58db6aed'          # the exact main commit to deploy (short form; the full SHA is resolved in the checkout)
)

$ErrorActionPreference = 'Stop'
$repo    = 'https://github.com/FChecklist/vastu-draw.git'
$work    = Join-Path $env:TEMP ("vdrw-step3-" + $Commit)
$upload  = Join-Path $work 'upload'
$project = 'vastu-draw'
$rollbackDeployment = 'ee4493f1'      # live 1.0.7 deployment (commit 4a92930); rollback target if this deploy must be undone
$rollbackDetail = 'Pages dashboard: vastu-draw > Deployments > the ee4493f1 deployment > Rollback to this deployment. Or read the id from: npx wrangler@3 pages deployment list --project-name vastu-draw'

function Get-Checkout {
    # A fresh clean clone each time: never a folder with local changes.
    if (Test-Path $work) { Remove-Item -Recurse -Force $work }
    New-Item -ItemType Directory -Path $work | Out-Null
    git clone -q $repo (Join-Path $work 'src')
    Push-Location (Join-Path $work 'src')
    try {
        git checkout -q $Commit
        $full = (git rev-parse HEAD).Trim()
        if (-not $full.StartsWith($Commit)) { throw "checked out $full, expected $Commit" }
        Write-Host "Checkout: $full"
        return $full
    } finally { Pop-Location }
}

function Build-Upload {
    # Build the upload folder the same way as 1.0.7 (clean folder from the commit, internal paths removed).
    $src = Join-Path $work 'src'
    if (Test-Path $upload) { Remove-Item -Recurse -Force $upload }
    New-Item -ItemType Directory -Path $upload | Out-Null
    Push-Location $src
    try { git archive HEAD | tar -x -C $upload } finally { Pop-Location }
    # Internal paths: never published (same list as .assetsignore; prune here because direct upload ignores that file).
    foreach ($p in '.github', 'docs', 'project', 'sync-relay', 'e2e', 'models', 'audit-reports', 'node_modules', 'vendor-tests') {
        $t = Join-Path $upload $p; if (Test-Path $t) { Remove-Item -Recurse -Force $t }
    }
    Get-ChildItem -Path $upload -Recurse -File -Include '*.test.js', '*.py', 'DEPLOYS.md', 'VERSIONING.md', 'READING-RULES.md', 'TEST-REPORT-*.md', 'package.json', 'package-lock.json', 'playwright.config.js', 'playwright.config.ts', '.assetsignore', '.gitignore', '.gitattributes' | Remove-Item -Force
    # The relay function: Pages builds functions only from a root functions/ folder.
    $fn = Join-Path $src 'sync-relay/pages/functions'
    if (-not (Test-Path (Join-Path $fn 'r/[[path]].js'))) { throw 'relay function sync-relay/pages/functions/r/[[path]].js is missing in this commit' }
    Copy-Item -Recurse -Force $fn (Join-Path $upload 'functions')
    return (Get-ChildItem -Path $upload -Recurse -File | Measure-Object).Count
}

switch ($Mode) {
    'Check' {
        $full = Get-Checkout
        Write-Host "Pre-check 1: rollback deployment for the live app is $rollbackDeployment (read first; see the message below)."
        Write-Host "Pre-check 2: the live deployment list (read only):"
        npx --yes wrangler@3 pages deployment list --project-name $project 2>&1 | Select-Object -First 25
        $n = Build-Upload
        Write-Host "Upload folder: $upload ($n files). Relay function present: functions/r/[[path]].js"
        if (Test-Path (Join-Path $upload 'sync-relay')) { throw 'sync-relay was not pruned' }
        Write-Host "CHECK OK for $full. Nothing uploaded. Next: the coordinator confirms the binding and the two audits on $full."
        Write-Host "Rollback: $rollbackDetail"
    }
    'Deploy' {
        $full = Get-Checkout
        $n = Build-Upload
        Write-Host "About to upload $n files from commit $full to the Pages project $project, production branch main."
        Write-Host "Rollback id to restore if needed: $rollbackDeployment ($rollbackDetail)"
        $answer = Read-Host "Type DEPLOY-$Commit only if the binding and both audits are confirmed by the coordinator"
        if ($answer -ne "DEPLOY-$Commit") { Write-Host 'Stopped. Nothing uploaded.'; exit 0 }
        npx --yes wrangler@3 pages deploy $upload --project-name $project --branch main --commit-hash $full 2>&1 | Tee-Object -FilePath (Join-Path $work 'deploy-output.txt')
        Write-Host "Deploy output saved in $work\deploy-output.txt. Next: run -Mode Verify, and send the deployment id to the coordinator."
    }
    'Verify' {
        $base = 'https://vastu-draw.pages.dev'
        $ua = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36'
        $v = Invoke-RestMethod -Uri "$base/version.json" -UserAgent $ua
        Write-Host "version.json: app $($v.app)"
        # Relay route: the Worker answers a GET on a room with no drawing name with JSON that has "rev".
        try {
            $r = Invoke-WebRequest -Uri "$base/r/abcdef0123456789abcdef0123456789" -UserAgent $ua -UseBasicParsing
            Write-Host "relay route /r/: HTTP $($r.StatusCode) (expected 200 with a JSON body that has rev)"
            Write-Host $r.Content
        } catch {
            Write-Host "relay route /r/: $($_.Exception.Response.StatusCode.value__) (FAIL if 404)" -ForegroundColor Red
        }
        # Internal paths must not be published (audit G item 4): these must all be 404.
        foreach ($path in '/e2e/', '/package.json', '/functions/', '/playwright.config.js', '/sync-relay/') {
            try { $x = Invoke-WebRequest -Uri ($base + $path) -UserAgent $ua -UseBasicParsing; Write-Host "FAIL $path returned $($x.StatusCode) (must be 404)" -ForegroundColor Red }
            catch { Write-Host "$path -> $($_.Exception.Response.StatusCode.value__) (expected 404)" }
        }
        Write-Host "Manual check (owner or coordinator): Cloudflare dashboard > Pages project vastu-draw > Settings > Functions > Service bindings shows RELAY -> vastu-draw-sync."
        Write-Host "Manual check: Cloudflare rate-limit rule on /r/* exists (owner step)."
        $probe = Join-Path (Split-Path -Parent $MyInvocation.MyCommand.Path) 'live-probe.py'
        python $probe "$PSScriptRoot\..\..\audit-reports\2026-12-13\vdrw-live-probe-after-step3.txt"
    }
}
