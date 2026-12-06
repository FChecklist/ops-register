# svc.ps1 start|stop|status <part>|all  -- starts/stops ONE part at a time on its fixed port.
# Never kills by image name: only the PID (and its children) this script recorded in pids\<part>.pid.
param([Parameter(Mandatory=$true)][string]$Action, [string]$Part = "all")
$ErrorActionPreference = "Continue"
$R = "C:\work\g3\replica"
$ports = Get-Content "$R\scripts\lib\ports.json" | ConvertFrom-Json
New-Item -ItemType Directory -Force "$R\logs","$R\pids" | Out-Null
$wr = "$R\scripts\wr.cmd"
# name -> @(cwd, exe, args, port, startup wait seconds)   [exe "cmd" = a wrangler command line]
$parts = [ordered]@{
  mailsink   = @("$R", "node", "scripts\mail-sink.mjs", $ports.mailsink, 5)
  razorpay   = @("$R", "node", "scripts\razorpay-mock.mjs", $ports.razorpay, 5)
  beacon     = @("$R", "node", "scripts\beacon-stub.mjs", $ports.beacon, 8)
  moneypenny = @("$R\run\moneypenny", "node", "$R\scripts\run-moneypenny.mjs", $ports.moneypenny, 15)
  itservices = @("$R\run\itservices", "cmd", "/c $wr pages dev dist --port $($ports.itservices) --persist-to $R\data\itservices", $ports.itservices, 90)
  console    = @("$R\run\console", "cmd", "/c $wr pages dev dist --port $($ports.console) --persist-to $R\data\console", $ports.console, 90)
  housie     = @("$R\run\corporate-tambola\pages", "cmd", "/c $wr pages dev public --port $($ports.housie) --persist-to $R\data\housie", $ports.housie, 120)
  bingo      = @("$R\run\corporate-bingo\pages", "cmd", "/c $wr pages dev public --port $($ports.bingo) --persist-to $R\data\bingo", $ports.bingo, 120)
  luckydraw  = @("$R\run\corporate-luckydraw\pages", "cmd", "/c $wr pages dev public --port $($ports.luckydraw) --persist-to $R\data\luckydraw", $ports.luckydraw, 120)
  home       = @("$R\run\corporate-home", "cmd", "/c $wr pages dev dist --port $($ports.home) --persist-to $R\data\home", $ports.home, 90)
}
$minFree = 450
function Free-Mem { [math]::Round((Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory/1024) }
function Listening($p) { [bool](Get-NetTCPConnection -State Listen -LocalPort $p -ErrorAction SilentlyContinue) }
function Stop-Part($n) {
  $pf = "$R\pids\$n.pid"
  if (Test-Path $pf) { $id = [int](Get-Content $pf); & taskkill /T /F /PID $id 2>&1 | Out-Null; Remove-Item $pf -Force }
  $p = $parts[$n][3]; $c = Get-NetTCPConnection -State Listen -LocalPort $p -ErrorAction SilentlyContinue
  if ($c) { Write-Output "WARN $n : port $p still held by pid $($c[0].OwningProcess) (not started by this script; left alone)" } else { Write-Output "stopped $n" }
}
function Start-Part($n) {
  $d = $parts[$n]
  if (Listening $d[3]) { Write-Output "already up $n :$($d[3])"; return }
  $free = Free-Mem
  if ($free -lt $minFree) { Write-Output "NOT STARTED $n : only $free MB free RAM (need $minFree)"; return }
  $o = "$R\logs\$n.out.log"; $e = "$R\logs\$n.err.log"
  # started through WMI so it is NOT in the ssh session's job object (a Start-Process child dies when the ssh session closes)
  if ($d[1] -eq "cmd") { $inner = $d[2].Substring(3) } else { $inner = "`"$($d[1])`" $($d[2])" }
  $d1f = Join-Path $d[0] "d1-args.txt"
  if ($d[1] -eq "cmd" -and (Test-Path $d1f)) { $inner += " " + (Get-Content $d1f -Raw).Trim() }
  $cl = "cmd.exe /c cd /d `"$($d[0])`" && $inner > `"$o`" 2> `"$e`""
  $res = Invoke-CimMethod -ClassName Win32_Process -MethodName Create -Arguments @{ CommandLine = $cl; CurrentDirectory = $d[0] }
  Set-Content "$R\pids\$n.pid" $res.ProcessId
  for ($i = 0; $i -lt $d[4]; $i++) { Start-Sleep 1; if (Listening $d[3]) { break } }
  if (Listening $d[3]) { Write-Output "started $n on :$($d[3]) (free RAM before: $free MB)" } else { Write-Output "FAILED to listen $n :$($d[3]) - see $e" }
}
$names = if ($Part -eq "all") { @($parts.Keys) } else { @($Part) }
if ($Action -eq "stop" -and $Part -eq "all") { [array]::Reverse($names) }
foreach ($n in $names) {
  switch ($Action) {
    "start" { Start-Part $n }
    "stop" { Stop-Part $n }
    "status" { Write-Output ("{0,-11} :{1}  {2}" -f $n, $parts[$n][3], $(if (Listening $parts[$n][3]) { "UP" } else { "down" })) }
  }
}
