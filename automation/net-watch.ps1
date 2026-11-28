# net-watch.ps1 - runs by Windows Task Scheduler every 15 minutes (no Claude needed).
# Checks internet; if down, tries to reconnect Wi-Fi (current/last-good profile first, then other saved profiles).
# Logs to C:\ct\automation\net-watch.log. Keeps last good profile in last-good-profile.txt.
$ErrorActionPreference = 'SilentlyContinue'
$dir = 'C:\ct\automation'; $log = "$dir\net-watch.log"; $goodFile = "$dir\last-good-profile.txt"
function Log($m){ "$(Get-Date -Format 'yyyy-MM-dd HH:mm:ss') $m" | Add-Content $log }
function Test-Net {
  $ping = Test-Connection -ComputerName 1.1.1.1 -Count 2 -Quiet
  $dns = $false; try { $dns = [bool](Resolve-DnsName cloudflare.com -Type A -DnsOnly -QuickTimeout) } catch {}
  return ($ping -and $dns)
}
function Cur-Profile { $l = netsh wlan show interfaces | Select-String '^\s+Profile\s+:\s+(.+)$'; if($l){ $l.Matches[0].Groups[1].Value.Trim() } }
if (Test-Net) { $p = Cur-Profile; if ($p) { Set-Content $goodFile $p }; Log "OK internet up (wifi profile: $p)"; exit 0 }
Log "DOWN internet check failed; starting reconnect"
$cands = @()
$good = if (Test-Path $goodFile) { (Get-Content $goodFile -TotalCount 1).Trim() }
if ($good) { $cands += $good }
$cur = Cur-Profile; if ($cur -and $cands -notcontains $cur) { $cands += $cur }
(netsh wlan show profiles | Select-String 'All User Profile\s+:\s+(.+)$') | ForEach-Object { $n = $_.Matches[0].Groups[1].Value.Trim(); if ($cands -notcontains $n) { $cands += $n } }
Enable-NetAdapter -Name 'Wi-Fi' -Confirm:$false | Out-Null
$ok = $false
foreach ($c in $cands) {
  Log "trying wifi profile '$c'"
  netsh wlan connect name="$c" | Out-Null
  Start-Sleep -Seconds 12
  if (Test-Net) { Set-Content $goodFile $c; Log "RECOVERED on '$c'"; $ok = $true; break }
}
if (-not $ok) {
  Log "still down after all profiles; resetting Wi-Fi adapter once"
  Restart-NetAdapter -Name 'Wi-Fi' -Confirm:$false | Out-Null
  Start-Sleep -Seconds 15
  if ($good) { netsh wlan connect name="$good" | Out-Null; Start-Sleep -Seconds 12 }
  if (Test-Net) { Log "RECOVERED after adapter reset" } else { Log "FAILED still down; will retry in 15 minutes" }
}
