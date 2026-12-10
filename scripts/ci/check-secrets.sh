#!/usr/bin/env bash
# Fails if tracked files contain live credentials or an env file is committed.
set -u
status=0
patterns='-----BEGIN [A-Z ]*PRIVATE KEY-----|rzp_live_[A-Za-z0-9]+|sk_live_[A-Za-z0-9]+|AKIA[0-9A-Z]{16}|gh[pousr]_[A-Za-z0-9]{36,}|re_[A-Za-z0-9]{24,}|AIza[0-9A-Za-z_-]{35}|postgres(ql)?://[^:@/ ]+:[^@/ ]{6,}@[a-z0-9.-]+\.(railway|neon|supabase|render|amazonaws)'
hits=$(git grep -nIE -e "$patterns" -- . ':!package-lock.json' ':!scripts/ci/check-secrets.sh' ':!.env.example' || true)
if [ -n "$hits" ]; then echo "Possible secrets committed:"; echo "$hits" | cut -c1-160; status=1; fi
envfiles=$(git ls-files | grep -E '(^|/)\.env($|\.)' | grep -v '\.example$' || true)
if [ -n "$envfiles" ]; then echo "Env files must not be committed:"; echo "$envfiles"; status=1; fi
[ $status -eq 0 ] && echo "No secrets found in tracked files."
exit $status
