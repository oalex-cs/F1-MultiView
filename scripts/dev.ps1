$ErrorActionPreference = "Stop"

$bundledNode = Join-Path $env:USERPROFILE ".cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe"
$nodeCommand = Get-Command node -ErrorAction SilentlyContinue

if ($nodeCommand) {
  $node = $nodeCommand.Source
} elseif (Test-Path $bundledNode) {
  $node = $bundledNode
} else {
  Write-Error "Node.js was not found. Install Node.js or run this project inside Codex."
  exit 1
}

$projectRoot = Split-Path -Parent $PSScriptRoot
Push-Location $projectRoot
try {
  & $node (Join-Path $PSScriptRoot "serve.mjs")
} finally {
  Pop-Location
}
