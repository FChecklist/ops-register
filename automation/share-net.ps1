# share-net.ps1: keeps boss-proxy.py running and the ssh -R tunnel to the partner laptop alive. Started by task BossShare at logon and every 15 min (idempotent).
$dir='C:\ct\automation'
if (-not (Get-NetTCPConnection -LocalPort 3128 -State Listen -ErrorAction SilentlyContinue)) {
  Start-Process python -ArgumentList "$dir\boss-proxy.py" -WindowStyle Hidden
  Start-Sleep 2
}
$t = Get-CimInstance Win32_Process -Filter "Name='ssh.exe'" | Where-Object { $_.CommandLine -match '-R 3128' }
if (-not $t) {
  Start-Process ssh -ArgumentList '-i C:\Users\Dell\.ssh\id_ed25519_boss -o BatchMode=yes -o ServerAliveInterval=30 -o ExitOnForwardFailure=yes -N -R 3128:127.0.0.1:3128 raaja@192.168.50.2' -WindowStyle Hidden
}
adb reverse tcp:3128 tcp:3128 | Out-Null
