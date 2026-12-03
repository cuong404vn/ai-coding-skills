#!/usr/bin/env bash
# Install skills from this repository into an AI coding tool's skills folder.
# Cai skill tu repo nay vao thu muc skills cua cong cu AI.
#
# Usage:
#   ./scripts/install.sh [--tool claude|codex|antigravity|gemini|cursor|agents|all]
#                        [--scope user|project] [--project-dir DIR]
#                        [--skill NAME]... [--list]
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SKILLS_ROOT="$REPO_ROOT/skills"

tool="claude"
scope="user"
project_dir="$(pwd)"
skills=()
list=0

while [[ $# -gt 0 ]]; do
  case "$1" in
    --tool) tool="$2"; shift 2 ;;
    --scope) scope="$2"; shift 2 ;;
    --project-dir) project_dir="$2"; shift 2 ;;
    --skill) skills+=("$2"); shift 2 ;;
    --list) list=1; shift ;;
    -h|--help) sed -n '2,9p' "$0"; exit 0 ;;
    *) echo "Unknown option: $1" >&2; exit 1 ;;
  esac
done

# Skill folders per tool. Keep in sync with install.ps1 and docs/TOOLS.md.
user_target() {
  case "$1" in
    claude) echo "$HOME/.claude/skills" ;;
    codex|agents) echo "$HOME/.agents/skills" ;;
    antigravity) echo "$HOME/.gemini/config/skills" ;;
    gemini) echo "$HOME/.gemini/skills" ;;
    cursor) echo "$HOME/.cursor/skills" ;;
    *) echo "Unknown tool: $1" >&2; exit 1 ;;
  esac
}
project_target() {
  case "$1" in
    claude) echo "$project_dir/.claude/skills" ;;
    codex|agents|antigravity) echo "$project_dir/.agents/skills" ;;
    gemini) echo "$project_dir/.gemini/skills" ;;
    cursor) echo "$project_dir/.cursor/skills" ;;
    *) echo "Unknown tool: $1" >&2; exit 1 ;;
  esac
}

available=()
for d in "$SKILLS_ROOT"/*/; do
  [[ -f "$d/SKILL.md" ]] && available+=("$(basename "$d")")
done

if [[ $list -eq 1 ]]; then
  echo "Available skills / Skill co san:"
  printf '  - %s\n' "${available[@]}"
  exit 0
fi

[[ ${#skills[@]} -eq 0 ]] && skills=("${available[@]}")
for s in "${skills[@]}"; do
  if [[ ! " ${available[*]} " =~ " $s " ]]; then
    echo "Unknown skill '$s'. Run with --list to see available skills." >&2
    exit 1
  fi
done

case "$scope" in user|project) ;; *) echo "Scope must be user or project" >&2; exit 1 ;; esac

if [[ "$tool" == "all" ]]; then
  tools=(claude codex antigravity gemini cursor)
else
  tools=("$tool")
fi

declare -A seen=()
for t in "${tools[@]}"; do
  if [[ "$scope" == "user" ]]; then dir="$(user_target "$t")"; else dir="$(project_target "$t")"; fi
  [[ -n "${seen[$dir]:-}" ]] && continue
  seen[$dir]=1
  mkdir -p "$dir"
  for s in "${skills[@]}"; do
    rm -rf "${dir:?}/$s"
    cp -R "$SKILLS_ROOT/$s" "$dir/$s"
    echo "Installed / Da cai: $s -> $dir/$s"
  done
done

echo
echo "Done. Restart your AI tool to load the skills."
echo "Xong. Khoi dong lai cong cu AI de nap skill."
echo "Update later / Cap nhat sau: git pull, then run this script again."
