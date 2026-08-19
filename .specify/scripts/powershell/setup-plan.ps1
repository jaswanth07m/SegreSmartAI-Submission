param(
  [Parameter(Mandatory = $true)]
  [string]$FeatureDir
)

$ErrorActionPreference = "Stop"
New-Item -ItemType Directory -Path $FeatureDir -Force | Out-Null
Copy-Item ".specify/templates/plan-template.md" (Join-Path $FeatureDir "plan.md") -Force
Copy-Item ".specify/templates/tasks-template.md" (Join-Path $FeatureDir "tasks.md") -Force
Write-Output "Plan files created in $FeatureDir"
