# Vastu Draw 1.0.8 APP-ONLY Pages upload. Project VDRW, P10. Prepared 13 Dec 2026. NOT RUN: waits for the coordinator's go.
# The relay function (sync-relay/pages/functions) is NOT included in this upload. Relay and sync stay off.
#
# Modes (one at a time; nothing uploads unless -Mode Deploy and the typed confirmation is right):
#   -Mode Check   read only: clean checkout of the commit, pre-checks (rollback ee4493f1 is read first), upload folder built.
#   -Mode Deploy  uploads the app to the Pages project vastu-draw, production branch main. Needs the typed confirmation.
#   -Mode Verify  read only: version.json shows 1.0.8, the 11 live probes, /r/ (expected 404: the relay is not deployed), internal paths 404.
#
# Usage from any folder:
#   powershell -ExecutionPolicy Bypass -File C:\ct\ops-register\projects\P10\deploy-1.0.8-app.ps1 -Mode Check -Commit <full or short SHA>
# Credentials: wrangler reads the Cloudflare token from the environment it already has. This script never prints or copies any secret.

param(
    [Parameter(Mandatory = $true)][ValidateSet('Check', 'Deploy', 'Verify')][string]$Mode,
    [Parameter(Mandatory = $true)][string]$Commit          # the exact commit to deploy (the coordinator names it; the full SHA is checked)
)

$ErrorActionPreference = 'Stop'
$repo     = 'https://github.com/FChecklist/vastu-draw.git'
$work     = Join-Path $env:TEMP ("vdrw-app-" + $Commit)
$upload   = Join-Path $work 'upload'
$project  = 'vastu-draw'
$rollback = 'ee4493f1'      # live 1.0.7 deployment (commit 4a92930). The rollback target if 1.0.8 must be undone.

function Get-Checkout {
    if (Test-Path $work) { Remove-Item -Recurse -Force $work }
    New-Item -ItemType Directory -Path $work | Out-Null
    git clone -q $repo (Join-Path $work 'src')
    Push-Location (Join-Path $work 'src')
    try {
        git checkout -q $Commit
        if ($LASTEXITCODE -ne 0) { throw "git checkout $Commit failed" }
        $full = (git rev-parse HEAD).Trim()
        if (-not $full.StartsWith($Commit)) { throw "checked out $full, expected $Commit" }
        Write-Host "Checkout: $full"
        return $full
    } finally { Pop-Location }
}

function Build-Upload {
    $src = Join-Path $work 'src'
    if (Test-Path $upload) { Remove-Item -Recurse -Force $upload }
    New-Item -ItemType Directory -Path $upload | Out-Null
    # git checkout-index writes the commit's files with Windows paths (tar under Git Bash cannot read them).
    Push-Location $src
    try {
        "C:\Users\Dell\AppData\Local\snip\bin\snip.exe" run -- git checkout-index -a -f --prefix="$upload\"
        if ($LASTEXITCODE -ne 0) { throw "git checkout-index failed (exit $LASTEXITCODE)" }
    } finally { Pop-Location }
    $made = (Get-ChildItem -Path $upload -Recurse -File | Measure-Object).Count
    if ($made -lt 20) { throw "upload folder has only $made files: build failed" }
    # Internal paths never go to the public site. Direct upload ignores .assetsignore, so prune here.
    foreach ($p in '.github', 'docs', 'project', 'sync-relay', 'e2e', 'models', 'audit-reports', 'node_modules', 'functions') {
        $t = Join-Path $upload $p; if (Test-Path $t) { Remove-Item -Recurse -Force $t }
    }
    Get-ChildItem -Path $upload -Recurse -File -Include '*.test.js', '*.py', 'DEPLOYS.md', 'VERSIONING.md', 'READING-RULES.md', 'TEST-REPORT-*.md', 'package.json', 'package-lock.json', 'playwright.config.js', '.assetsignore', '.gitignore', '.gitattributes', 'check_live.py' | Remove-Item -Force
    if (Test-Path (Join-Path $upload 'sync-relay')) { throw 'sync-relay was not pruned' }
    if (Test-Path (Join-Path $upload 'functions')) { throw 'functions/ must not be in the app upload' }
    return (Get-ChildItem -Path $upload -Recurse -File | Measure-Object).Count
}

switch ($Mode) {
    'Check' {
        $full = Get-Checkout
        Write-Host "Pre-check (read first): the rollback deployment is $rollback (live 1.0.7). Current Pages deployments (read only):"
        npx --yes wrangler@3 pages deployment list --project-name $project 2>&1 | Select-Object -First 25
        if ($LASTEXITCODE -ne 0) { throw 'could not read the live deployment list: stop' }
        $n = Build-Upload
        Write-Host "Upload folder: $upload ($n files). No relay function. CHECK OK for $full. Nothing uploaded."
        Write-Host "Rollback if needed: Pages dashboard > vastu-draw > Deployments > the $rollback deployment > Rollback to this deployment."
    }
    'Deploy' {
        $full = Get-Checkout
        $n = Build-Upload
        Write-Host "About to upload $n app files from $full to Pages project $project (production, branch main). No relay function."
        Write-Host "Rollback id: $rollback (restore from the Pages dashboard if 1.0.8 must be undone)."
        $answer = Read-Host "Type DEPLOY-APP-$($Commit.Substring(0, [Math]::Min(8, $Commit.Length))) only after the coordinator's go"
        if ($answer -ne "DEPLOY-APP-$($Commit.Substring(0, [Math]::Min(8, $Commit.Length)))") { Write-Host 'Stopped. Nothing uploaded.'; exit 0 }
        npx --yes wrangler@3 pages deploy $upload --project-name $project --branch main --commit-hash $full 2>&1 | Tee-Object -FilePath (Join-Path $work 'deploy-output.txt')
        if ($LASTEXITCODE -ne 0) { throw 'deploy failed: see the output above. Live site is unchanged unless the output says otherwise.' }
        Write-Host "Deploy output in $work\deploy-output.txt. Next: -Mode Verify, then send the deployment id to the coordinator."
    }
    'Verify' {
        $base = 'https://vastu-draw.pages.dev'
        $ua = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36'
        $v = Invoke-RestMethod -Uri "$base/version.json" -UserAgent $ua
        Write-Host "version.json: app $($v.app) (expected 1.0.8)"
        try { $r = Invoke-WebRequest -Uri "$base/r/abcdef0123456789abcdef0123456789" -UserAgent $ua -UseBasicParsing; Write-Host "relay route /r/: HTTP $($r.StatusCode) (expected 404: the relay is not deployed in this upload)" }
        catch { Write-Host "relay route /r/: $($_.Exception.Response.StatusCode.value__) (404 is expected)" }
        foreach ($path in '/e2e/', '/package.json', '/functions/', '/sync-relay/', '/docs/') {
            try { $x = Invoke-WebRequest -Uri ($base + $path) -UserAgent $ua -UseBasicParsing; Write-Host "FAIL $path returned $($x.StatusCode) (must be 404)" -ForegroundColor Red }
            catch { Write-Host "$path -> $($_.Exception.Response.StatusCode.value__) (expected 404)" }
        }
        $probe = Join-Path (Split-Path -Parent $MyInvocation.MyCommand.Path) 'live-probe.py'
        python $probe "$PSScriptRoot\..\..\audit-reports\2026-12-13\vdrw-live-probe-after-1.0.8.txt" 1.0.8
    }
}
