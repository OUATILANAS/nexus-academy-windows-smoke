#!/bin/zsh
cd -- "${0:A:h}"
if [[ -x "$HOME/flutter/bin/flutter" ]]; then
  export PATH="$HOME/flutter/bin:$PATH"
fi
PYTHON_START=""
for candidate in /opt/homebrew/bin/python3.12 /usr/local/bin/python3.12; do
  if [[ -x "$candidate" ]] && "$candidate" -c 'import sys,venv,ensurepip,encodings; assert sys.version_info[:2] == (3,12)' >/dev/null 2>&1; then
    PYTHON_START="$candidate"
    break
  fi
done
if [[ -z "$PYTHON_START" ]]; then
  PYTHON_START="$(command -v python3.12)"
fi
if [[ -n "$PYTHON_START" ]]; then
  "$PYTHON_START" START_NEXUS.py "$@"
else
  print 'Install Python 3.12 from python.org, then reopen this file.'
fi
read "?Press Enter to close."
