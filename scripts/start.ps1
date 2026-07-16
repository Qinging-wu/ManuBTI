param(
  [ValidateRange(1, 65531)]
  [int]$PortStart = 8765
)

$ErrorActionPreference = 'Stop'
$skillDir = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$portEnd = $PortStart + 4
$port = $null

foreach ($candidate in $PortStart..$portEnd) {
  $listener = Get-NetTCPConnection -LocalPort $candidate -State Listen -ErrorAction SilentlyContinue
  if (-not $listener) {
    $port = $candidate
    break
  }
}

if ($null -eq $port) {
  [Console]::Error.WriteLine("[manubti] No free port in $PortStart..$portEnd")
  exit 1
}

[Console]::Error.WriteLine("[manubti] Using port $port, skill dir $skillDir")

$server = Start-Process `
  -FilePath $env:ComSpec `
  -ArgumentList '/d', '/c', "npx.cmd --yes http-server -p $port -c-1 ." `
  -WorkingDirectory $skillDir `
  -WindowStyle Hidden `
  -PassThru

$url = "http://localhost:$port/"
$ready = $false

for ($attempt = 1; $attempt -le 10; $attempt++) {
  Start-Sleep -Seconds 1
  try {
    $html = (Invoke-WebRequest -Uri $url -UseBasicParsing -TimeoutSec 5).Content
    if ($html -match 'bttiTitle') {
      $ready = $true
      break
    }
  }
  catch {
    # The server may still be starting, especially while npx initializes.
  }
}

if (-not $ready) {
  $owners = Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue |
    Select-Object -ExpandProperty OwningProcess -Unique
  foreach ($ownerPid in $owners) {
    Stop-Process -Id $ownerPid -Force -ErrorAction SilentlyContinue
  }
  if (-not $server.HasExited) {
    Stop-Process -Id $server.Id -Force -ErrorAction SilentlyContinue
  }
  [Console]::Error.WriteLine('[manubti] Server did not respond in time.')
  exit 1
}

Write-Output $url
Start-Process $url
exit 0
