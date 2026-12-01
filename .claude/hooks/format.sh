#!/usr/bin/env bash
# PostToolUse hook: formats the file Claude just edited with oxfmt.
# Formatting is best effort: a file that doesn't parse yet, or a missing formatter, never fails the edit.

command -v jq >/dev/null || {
    echo "format hook: install jq" >&2
    exit 1
}

file=$(jq -r '.tool_input.file_path // empty')
root=${CLAUDE_PROJECT_DIR:-$PWD}

# Only touch existing files inside this repository (not memory files, not /tmp).
[[ -n "$file" && -f "$file" && "$file" == "$root"/* ]] || exit 0

case "$file" in
*.ts | *.tsx | *.js | *.mjs | *.json | *.md | *.css)
    oxfmt="$root/node_modules/.bin/oxfmt"
    [[ -x "$oxfmt" ]] && (cd "$root" && "$oxfmt" --write "$file" >/dev/null 2>&1)
    ;;
esac
exit 0
