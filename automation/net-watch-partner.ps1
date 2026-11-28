# net-watch-partner.ps1 - runs by Task Scheduler (SYSTEM) every 15 min on the PARTNER laptop, no Claude needed.
# Internet counts as UP if direct HTTPS works OR the proxy tunnel to the boss laptop (127.0.0.1:3128) works.
# If both fail: reconnect Wi-Fi (last-good profile first, then other saved profiles), adapter reset last. Log: C:\dev\net-watch.log
$ErrorActionPreference='SilentlyContinue'
$dir='C:\dev'; $log="$dir\net-watch.log"; $goodFile="$dir\last-good-profile.txt"
function Log($m){ "$(Get-Date -Format 'yyyy-MM-dd HH:mm:ss') $m" | Add-Content $log }
function Test-Direct { curl.exe -s -m 10 --ssl-no-revoke -o NUL -w '%{http_code}' https://cloudflare.com 2>$null | ForEach-Object { $_ -match '^[23]' } }
function Test-Proxy { curl.exe -s -m 15 --ssl-no-revoke -x http://127.0.0.1:3128 -o NUL -w '%{http_code}' https://cloudflare.com 2>$null | ForEach-Object { $_ -match '^[23]' } }
function Cur-Profile { $l = netsh wlan show interfaces | Select-String '^\s+Profile\s+:\s+(.+)$'; if($l){ $l.Matches[0].Groups[1].Value.Trim() } }
if (Test-Direct) { $p=Cur-Profile; if($p){Set-Content $goodFile $p}; Log "OK direct internet (wifi: $p)"; exit 0 }
if (Test-Proxy) { Log "OK via boss laptop proxy (own internet down)"; }
else { Log "DOWN no direct, no proxy" }

# Always try to restore OWN internet if direct is down
Log "direct down: trying wifi reconnect"
$cands=@(); $good= if(Test-Path $goodFile){(Get-Content $goodFile -TotalCount 1).Trim()}
if($good){$cands+=$good}; $cur=Cur-Profile; if($cur -and $cands -notcontains $cur){$cands+=$cur}
(netsh wlan show profiles | Select-String 'All User Profile\s+:\s+(.+)$') | ForEach-Object { $n=$_.Matches[0].Groups[1].Value.Trim(); if($cands -notcontains $n){$cands+=$n} }
Enable-NetAdapter -Name 'Wi-Fi' -Confirm:$false | Out-Null
foreach($c in $cands){ Log "trying '$c'"; netsh wlan connect name="$c" | Out-Null; Start-Sleep 12; if(Test-Direct){ Set-Content $goodFile $c; Log "RECOVERED own internet on '$c'"; exit 0 } }
Log "own internet still down after all profiles; resetting adapter"
Restart-NetAdapter -Name 'Wi-Fi' -Confirm:$false | Out-Null; Start-Sleep 15
if($good){ netsh wlan connect name="$good" | Out-Null; Start-Sleep 12 }
if(Test-Direct){ Log "RECOVERED after adapter reset" } elseif (Test-Proxy) { Log "still no own internet; boss proxy works" } else { Log "FAILED completely; retry in 15 min" }
