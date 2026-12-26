# Start here — Windows and Mac

## 1. Install once
- Python **3.12**: https://www.python.org/downloads/release/python-31212/
- Flutter **3.32.8**: https://docs.flutter.dev/install/archive
- Git (required by Flutter): https://git-scm.com/downloads
- Flutter installation help: https://docs.flutter.dev/install

Windows: install Python with the Python launcher and **Add python.exe to PATH** enabled. Extract Flutter into **C:\src\flutter** and add **C:\src\flutter\bin** to your user PATH. Close and reopen Terminal after installation. Android Studio and Xcode are not needed for this web course.

## 2. Extract the whole student ZIP
Windows: right-click ZIP > Extract All. Choose a short local folder such as **C:\NEXUS**. Avoid the ZIP preview and OneDrive/network folders. You should see START_WINDOWS.bat, START_MAC.command, START_NEXUS.py and project_reference together. Do not move just one file.

## 3. Start — choose your computer
**Windows:** double-click **START_WINDOWS.bat** (it may appear as START_WINDOWS if extensions are hidden).

If you prefer Terminal, open it in that same extracted folder:
```powershell
py -3.12 START_NEXUS.py
```
**Mac:** double-click **START_MAC.command**. If macOS blocks the shortcut, open Terminal in the extracted folder:
```sh
python3.12 START_NEXUS.py
```
The Mac shortcut prefers a working Homebrew Python 3.12 and checks ~/flutter as well as PATH. It preserves a broken environment in a .venv-backup-* folder before recreating it. It never deletes your .env or database.

**Optional setup check**, before installing project packages:
```powershell
py -3.12 START_NEXUS.py --check
```
Mac equivalent: python3.12 START_NEXUS.py --check. Expected: CHECK OK.

## 4. Wait for READY
The first run needs internet and may take several minutes. It installs packages with pip, applies existing database migrations, builds Flutter and starts the web/API servers. Keep the terminal open.

Open **http://localhost:15188** and choose **Explore a demo workspace**. API health: http://localhost:18080/health.

Create a task, refresh and check it remains. Complete it and check Tasks > Completed. Demo AI responses are deterministic and labeled; no paid API key is needed.

## 5. Stop and restart
Press **Ctrl+C** in the startup terminal. Start the same shortcut next time. Run only one lesson copy at a time; each copy has a separate database. Switching copies can require a new sign-in. Saved data does not automatically move between copies.

## Common fixes
- **Python not found:** install Python 3.12 with the launcher, then reopen Terminal. Check `py -3.12 --version` on Windows.
- **Flutter wrong version/not found:** run `flutter --version`. It must show 3.32.8. Correct PATH, then reopen Terminal. Do not upgrade packages to fix an old Flutter SDK.
- **WinError 193 / not a valid Win32 application:** use the latest START_NEXUS.py from the Academy download. It explicitly selects flutter.bat and starts it through cmd.exe on Windows. Install the Windows Flutter 3.32.8 SDK ZIP, not a Mac/Linux SDK. Do not delete your project, .env or database to fix this error.
- **File not found:** open the extracted folder containing START_NEXUS.py, not project_reference and not the ZIP preview.
- **Port already in use:** press Ctrl+C in the previous NEXUS terminal. Do not stop unrelated programs. Optional alternate ports: append `--api-port 18081 --web-port 15189` to the startup command.
- **PowerShell says scripts are disabled:** use START_WINDOWS.bat or the `py -3.12` startup command. No PowerShell activation or execution-policy change is needed to launch.
- **No module named alembic:** start with the launcher first. Do not use the system Python for project tools. For advanced checks use project_reference\.venv\Scripts\python.exe on Windows or project_reference/.venv/bin/python on Mac.
- **Target database is not up to date:** apply existing migrations before generating a new one. Normal startup does this automatically. Do not create a migration just to start the app.
- **A page remains after stopping:** your browser may have cached the old interface. Seeing a page is not proof that the server is running. Check API health. Close the old tab and start again; a failed health request means the server is stopped.
- **Downloads fail:** check your connection and available disk space. Keep the error message; do not delete the database or disable security software as a routine fix.

Follow this file and the Academy beginner route for startup. Student Markdown commands use standard Python; the separate historical source archive remains available unchanged. No additional Python package manager is required. Windows startup was verified on a real GitHub-hosted Windows runner with Python 3.12 and Flutter 3.32.8: the actual batch shortcut built the app, started both servers and saved/reloaded a task. Test result: https://github.com/OUATILANAS/nexus-academy-windows-smoke/actions/runs/48625034319 . This verifies the local web setup, not every school network or native Windows desktop build.
