<#
.SYNOPSIS
  Install skills from this repository into an AI coding tool's skills folder.
  Cai skill tu repo nay vao thu muc skills cua cong cu AI.

.EXAMPLE
  ./scripts/install.ps1 -Tool claude
  ./scripts/install.ps1 -Tool codex -Scope project -ProjectDir C:\code\my-app
  ./scripts/install.ps1 -Tool all -Skill project-standards
  ./scripts/install.ps1 -List
#>
[CmdletBinding()]
param(
  [ValidateSet('claude', 'codex', 'antigravity', 'gemini', 'cursor', 'agents', 'all')]
  [string]$Tool = 'claude',

  [ValidateSet('user', 'project')]
  [string]$Scope = 'user',

  [string[]]$Skill = @(),

  [string]$ProjectDir = (Get-Location).Path,

  [switch]$List
)

$ErrorActionPreference = 'Stop'
$RepoRoot = Split-Path -Parent $PSScriptRoot
$SkillsRoot = Join-Path $RepoRoot 'skills'
$HomeDir = [Environment]::GetFolderPath('UserProfile')

# Skill folders per tool. Keep in sync with install.sh and docs/TOOLS.md.
$UserTargets = @{
  claude      = Join-Path $HomeDir '.claude\skills'
  codex       = Join-Path $HomeDir '.agents\skills'
  agents      = Join-Path $HomeDir '.agents\skills'
  antigravity = Join-Path $HomeDir '.gemini\config\skills'
  gemini      = Join-Path $HomeDir '.gemini\skills'
  cursor      = Join-Path $HomeDir '.cursor\skills'
}
$ProjectTargets = @{
  claude      = '.claude\skills'
  codex       = '.agents\skills'
  agents      = '.agents\skills'
  antigravity = '.agents\skills'
  gemini      = '.gemini\skills'
  cursor      = '.cursor\skills'
}

$Available = Get-ChildItem -Path $SkillsRoot -Directory |
  Where-Object { Test-Path (Join-Path $_.FullName 'SKILL.md') } |
  Select-Object -ExpandProperty Name

if ($List) {
  Write-Host 'Available skills / Skill co san:'
  $Available | ForEach-Object { Write-Host "  - $_" }
  exit 0
}

if ($Skill.Count -eq 0) { $Skill = $Available }
foreach ($name in $Skill) {
  if ($Available -notcontains $name) {
    throw "Unknown skill '$name'. Run with -List to see available skills."
  }
}

$tools = if ($Tool -eq 'all') { @('claude', 'codex', 'antigravity', 'gemini', 'cursor') } else { @($Tool) }

$dirs = foreach ($t in $tools) {
  if ($Scope -eq 'user') { $UserTargets[$t] } else { Join-Path $ProjectDir $ProjectTargets[$t] }
}
$dirs = $dirs | Select-Object -Unique

foreach ($dir in $dirs) {
  New-Item -ItemType Directory -Force -Path $dir | Out-Null
  foreach ($name in $Skill) {
    $src = Join-Path $SkillsRoot $name
    $dst = Join-Path $dir $name
    if (Test-Path $dst) { Remove-Item -Recurse -Force -LiteralPath $dst }
    Copy-Item -Recurse -LiteralPath $src -Destination $dst
    Write-Host "Installed / Da cai: $name -> $dst"
  }
}

Write-Host ''
Write-Host 'Done. Restart your AI tool to load the skills.'
Write-Host 'Xong. Khoi dong lai cong cu AI de nap skill.'
Write-Host 'Update later / Cap nhat sau: git pull, then run this script again.'
