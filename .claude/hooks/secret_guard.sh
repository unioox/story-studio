#!/usr/bin/env bash
# PreToolUse(Bash) hook: blocks git commit / git push in the PUBLIC story-studio repo when the staged or unpushed changes
# contain an API key, a private key or the kit key file. Exit 2 = block (the message goes back to Claude).
input=$(cat)
cmd=$(printf '%s' "$input" | python3 -c 'import sys,json; print(json.load(sys.stdin).get("tool_input",{}).get("command",""))' 2>/dev/null)
case "$cmd" in *"git commit"*|*"git push"*) ;; *) exit 0 ;; esac
REPO="${CLAUDE_PROJECT_DIR:-/home/user/story-studio}"
cd "$REPO" 2>/dev/null || exit 0
diff=""
case "$cmd" in *"git commit"*) diff=$(git diff --cached -U0 2>/dev/null; git diff --cached --name-only 2>/dev/null) ;; esac
case "$cmd" in *"git push"*) diff="$diff$(git log -p --format= @{u}..HEAD 2>/dev/null; git diff --name-only @{u}..HEAD 2>/dev/null)" ;; esac
# also catch "git add -A && git commit" in one command: check the working tree changes that would be added
case "$cmd" in *"git add"*) diff="$diff$(git diff -U0 2>/dev/null; git ls-files --others --exclude-standard 2>/dev/null)" ;; esac
pat='BEGIN [A-Z ]*PRIVATE KEY|sk_[A-Za-z0-9]{24,}|sk-[A-Za-z0-9_-]{30,}|ghp_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,}|AKIA[0-9A-Z]{16}|AIza[0-9A-Za-z_-]{30,}|xi-api-key["'"'"': ]+[a-f0-9]{24,}|ELEVENLABS_API_KEY=[^ p"'"'"'$]{12,}'
names=$(git diff --cached --name-only 2>/dev/null; git ls-files --others --exclude-standard 2>/dev/null; git diff --name-only @{u}..HEAD 2>/dev/null)
hit=$( (printf '%s' "$diff" | grep -oE "$pat"; printf '%s\n' "$names" | grep -iE "kit_schluessel|\.env$|credentials\.json") | head -3)
if [ -n "$hit" ]; then
  echo "BLOCKIERT (secret_guard): Das öffentliche story-studio-Repo würde etwas Geheimes bekommen: $(echo "$hit" | sed -E 's/(.{8}).*/\1…/' | tr '\n' ' '). Entferne es aus den Änderungen und versuche es erneut." >&2
  exit 2
fi
exit 0
