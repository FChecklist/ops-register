# lists node/msedge processes with parent state (find orphans of dropped test runs). READ-ONLY.
Get-CimInstance Win32_Process | Where-Object { $_.Name -match 'msedge|node' } | ForEach-Object {
  $pp = Get-Process -Id $_.ParentProcessId -ErrorAction SilentlyContinue
  $cl = if ($_.CommandLine) { ($_.CommandLine -replace '\s+', ' ') } else { '' }
  '{0} {1} parent={2}({3}) mem={4}MB {5}' -f $_.ProcessId, $_.Name, $_.ParentProcessId, $(if ($pp) { $pp.ProcessName } else { 'DEAD' }), [int]($_.WorkingSetSize/1MB), $cl.Substring(0, [Math]::Min(120, $cl.Length))
}
