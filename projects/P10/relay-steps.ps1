# Vastu Draw relay steps 0 to 5 (project VDRW, P10). Checklist rows 051, 055, 083, 084, 085.
#
# How to use: run one step at a time. Each step prints what it does and the expected output.
# Steps 0 and 4 only read. Step 1 changes the Worker and is blocked until you type the confirmation.
# Steps 2 and 3 are NOT run by this script: step 2 is a Cloudflare dashboard setting (owner only);
# step 3 is the Pages upload (coordinator gate). The script prints what to do.
#
# Usage (PowerShell, from the repo root of vastu-draw):
#   powershell -ExecutionPolicy Bypass -File projects/P10/relay-steps.ps1 -Step 0
# Replace the number with the step you are on. Nothing runs unless -Step is given.
# Never paste API tokens or account secrets into this file or into chat.

param(
    [Parameter(Mandatory = $true)][ValidateRange(0, 5)][int]$Step
)

$ErrorActionPreference = 'Stop'
$relayDir = Join-Path (Get-Location) 'sync-relay'
$liveUrl  = 'https://vastu-draw.pages.dev/r/abcdef0123456789abcdef0123456789'

if (-not (Test-Path $relayDir)) {
    Write-Host "Run this from the vastu-draw repo root (folder sync-relay not found)." -ForegroundColor Red
    exit 1
}

switch ($Step) {
    0 {
        Write-Host "STEP 0: record the current Worker version (rollback). READ ONLY." -ForegroundColor Cyan
        Write-Host "Expected: a list of deployments, each with an id. Write the id of the CURRENT one in the evidence note before step 1."
        Push-Location $relayDir
        try { & wrangler deployments list } finally { Pop-Location }
    }
    1 {
        Write-Host "STEP 1: deploy the Worker vastu-draw-sync. CHANGES THE LIVE WORKER." -ForegroundColor Yellow
        Write-Host "Only run after the owner has confirmed in chat. Step 0 id must be written down first."
        $answer = Read-Host "Type OWNER-CONFIRMED to continue (anything else stops)"
        if ($answer -ne 'OWNER-CONFIRMED') { Write-Host "Stopped. Nothing changed."; exit 0 }
        Push-Location $relayDir
        try { & wrangler deploy } finally { Pop-Location }
        Write-Host "Expected: a line 'Uploaded vastu-draw-sync' and a 'Current Version ID'. Write that version id down."
    }
    2 {
        Write-Host "STEP 2: service binding (Cloudflare dashboard, OWNER ONLY). NOT run by this script." -ForegroundColor Yellow
        Write-Host "1. Cloudflare dashboard > Workers & Pages > project vastu-draw > Settings > Functions > Service bindings."
        Write-Host "2. Add binding: variable name RELAY, service vastu-draw-sync. Save."
        Write-Host "Expected: the binding RELAY appears in the list. Tell the coordinator when it is saved."
    }
    3 {
        Write-Host "STEP 3: Pages upload with sync-relay/pages/functions. COORDINATOR GATE. NOT run by this script." -ForegroundColor Yellow
        Write-Host "Deploy from a clean checkout of the agreed commit (head SHA and CI green first). Tell the builder the deploy id."
        Write-Host "Expected: the Pages deploy shows the function r/[[path]] in its file list."
    }
    4 {
        Write-Host "STEP 4: check the relay answers. READ ONLY." -ForegroundColor Cyan
        Write-Host "Expected: a status code that is NOT 404 (the Worker answers, for example 400, 405 or 426)."
        $code = & curl.exe -s -o NUL -w "%{http_code}" $liveUrl
        Write-Host "Status code: $code"
        if ($code -eq '404') { Write-Host "FAIL: still 404. Step 2 or 3 is not done." -ForegroundColor Red; exit 1 }
        Write-Host "PASS: not 404."
    }
    5 {
        Write-Host "STEP 5: tell the builder. NO command." -ForegroundColor Cyan
        Write-Host "Send the coordinator: relay up, Worker version id from step 1, Pages deploy id from step 3."
        Write-Host "The builder then runs the five relay checks read-only and saves the reports."
    }
}
