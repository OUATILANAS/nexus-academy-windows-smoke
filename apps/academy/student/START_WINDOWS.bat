@echo off
setlocal
set PYTHONUTF8=1
cd /d "%~dp0"
where py >nul 2>&1
if errorlevel 1 goto missing
py -3.12 -c "import sys; assert sys.version_info[:2] == (3,12)" >nul 2>&1
if errorlevel 1 goto missing
py -3.12 START_NEXUS.py %*
pause
exit /b
:missing
echo Python 3.12 was not found. Install it from python.org, enable the Python launcher and Add python.exe to PATH, then reopen this file.
pause
exit /b 1
