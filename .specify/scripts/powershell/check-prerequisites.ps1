param(
  [string]$FeatureDir = ""
)

$ErrorActionPreference = "Stop"

if (-not (Test-Path ".specify/memory/constitution.md")) {
  throw "Missing .specify/memory/constitution.md"
}

if (-not (Test-Path ".specify/templates/spec-template.md")) {
  throw "Missing .specify/templates/spec-template.md"
}

if ($FeatureDir -and -not (Test-Path $FeatureDir)) {
  throw "Missing feature directory: $FeatureDir"
}

Write-Output "Spec-Kit prerequisites satisfied."
