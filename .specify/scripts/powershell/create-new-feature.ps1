param(
  [Parameter(Mandatory = $true)]
  [string]$Name
)

$ErrorActionPreference = "Stop"
$slug = $Name.ToLowerInvariant() -replace '[^a-z0-9]+', '-' -replace '(^-|-$)', ''
$existing = Get-ChildItem -Path "specs" -Directory -ErrorAction SilentlyContinue |
  Where-Object { $_.Name -match '^\d{3}-' } |
  ForEach-Object { [int]$_.Name.Substring(0, 3) }

$next = 1
if ($existing) {
  $next = ($existing | Measure-Object -Maximum).Maximum + 1
}

$feature = "{0:D3}-{1}" -f $next, $slug
$featureDir = Join-Path "specs" $feature
New-Item -ItemType Directory -Path $featureDir -Force | Out-Null
Copy-Item ".specify/templates/spec-template.md" (Join-Path $featureDir "spec.md") -Force

Write-Output $featureDir
