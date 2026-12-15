#!/usr/bin/env python3
"""Run the supplied NEXUS web app with Python 3.12, pip and Flutter."""
from __future__ import annotations

import argparse
import hashlib
import json
import os
from pathlib import Path
import secrets
import shutil
import signal
import socket
import subprocess
import sys
import time
try:
    import tomllib
except ImportError:
    sys.exit('Python 3.12 is required. Windows: py -3.12 START_NEXUS.py. Mac: use START_MAC.command.')
from urllib.error import URLError
from urllib.request import urlopen
import venv
import webbrowser


def app_root(base: Path) -> Path:
    for folder in (base / 'project_reference', base):
        if (folder / 'pyproject.toml').is_file() and (folder / 'apps/flutter_app/pubspec.yaml').is_file():
            return folder
    raise RuntimeError('Keep START_NEXUS.py in the extracted starter folder, beside project_reference.')


def check_port(port: int) -> None:
    with socket.socket() as listener:
        if os.name != 'nt':
            listener.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
        try:
            listener.bind(('127.0.0.1', port))
        except OSError as error:
            raise RuntimeError(f'Port {port} is already in use. Close your previous NEXUS terminal and try again. No existing server was stopped.') from error


def platform_command(command: list[str], *, windows: bool | None = None) -> list[str] | str:
    """Windows batch files need cmd.exe; never execute Flutter's Unix script."""
    if windows is None:
        windows = os.name == 'nt'
    if windows and command[0].lower().endswith(('.bat', '.cmd')):
        interpreter = str(Path(os.environ.get('SystemRoot', r'C:\Windows')) / 'System32' / 'cmd.exe')
        # cmd /s strips the outer pair, leaving the batch path quoted even
        # when the SDK folder contains spaces or an ampersand.
        arguments = subprocess.list2cmdline(command[1:])
        return f'{subprocess.list2cmdline([interpreter])} /d /s /c ""{command[0]}" {arguments}"'
    return command


def find_flutter() -> str:
    candidates = [shutil.which('flutter.bat' if os.name == 'nt' else 'flutter')]
    if os.name != 'nt':
        candidates += [str(Path.home() / 'flutter/bin/flutter')]
    for candidate in candidates:
        if not candidate or not Path(candidate).is_file():
            continue
        try:
            result = subprocess.run(platform_command([candidate, '--version', '--machine']), capture_output=True, text=True)
        except OSError as error:
            if getattr(error, 'winerror', None) == 193:
                raise RuntimeError('Windows could not run this Flutter SDK. Install the Windows Flutter 3.32.8 ZIP from the official archive (not the Mac/Linux SDK), extract it to C:\\src\\flutter, and reopen START_WINDOWS.bat. Keep your project and database.') from error
            raise
        if result.returncode == 0:
            try:
                version = json.loads(result.stdout)['frameworkVersion']
                if version == '3.32.8':
                    return candidate
            except (KeyError, ValueError):
                pass
    raise RuntimeError('Flutter 3.32.8 was not found. Install that version, add its bin folder to PATH, then reopen the terminal. Run flutter --version to check. On Windows use C:\\src\\flutter; do not use an old SDK.')


def prepare_environment(folder: Path) -> Path:
    python = folder / ('Scripts/python.exe' if os.name == 'nt' else 'bin/python')
    if folder.exists():
        healthy = False
        if python.exists():
            try:
                result = subprocess.run([str(python), '-c', 'import sys,encodings,pip; assert sys.version_info[:2] == (3,12)'], capture_output=True)
                healthy = result.returncode == 0
            except OSError:
                pass
        if not healthy:
            backup = folder.with_name('.venv-backup-' + str(time.time_ns()))
            folder.rename(backup)
            print('Preserved incomplete environment as ' + backup.name, flush=True)
    if not python.exists():
        try:
            venv.EnvBuilder(with_pip=True, symlinks=os.name != 'nt').create(folder)
        except subprocess.CalledProcessError as error:
            detail = (error.output or b'')
            if isinstance(detail, bytes):
                detail = detail.decode(errors='replace')
            raise RuntimeError('Python environment creation failed. Use START_MAC.command on Mac, or repair Python 3.12 from python.org on Windows. Close and reopen the terminal. ' + detail[-1800:]) from error
    return python


def initialize_config(root: Path) -> None:
    path = root / '.env'
    if path.exists():
        return
    template = (root / '.env.example').read_text()
    template = template.replace('NEXUS_SECRET_KEY=\n', f'NEXUS_SECRET_KEY={secrets.token_urlsafe(48)}\n')
    descriptor = os.open(path, os.O_WRONLY | os.O_CREAT | os.O_EXCL, 0o600)
    with os.fdopen(descriptor, 'w') as stream:
        stream.write(template)


def run(command: list[str], cwd: Path, env: dict[str, str]) -> None:
    subprocess.run(platform_command(command), cwd=cwd, env=env, check=True)


def wait_ready(process: subprocess.Popen, url: str) -> None:
    deadline = time.monotonic() + 30
    while time.monotonic() < deadline:
        if process.poll() is not None:
            raise RuntimeError('The local server stopped. Read the error above, fix it, and run the same start command again.')
        try:
            with urlopen(url, timeout=1) as response:
                if response.status == 200:
                    return
        except (OSError, URLError):
            time.sleep(0.2)
    raise RuntimeError('The server did not become ready. Check the error above and try the same start command again.')


def stop(processes: list[subprocess.Popen]) -> None:
    for process in reversed(processes):
        if process.poll() is None:
            process.terminate()
            try:
                process.wait(timeout=5)
            except subprocess.TimeoutExpired:
                process.kill()
                process.wait()


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--api-port', type=int, default=18080)
    parser.add_argument('--web-port', type=int, default=15188)
    parser.add_argument('--no-browser', action='store_true')
    parser.add_argument('--check', action='store_true', help='Check tools and ports without installing or starting the app')
    args = parser.parse_args()
    if sys.version_info[:2] != (3, 12):
        raise RuntimeError('Use Python 3.12: python3.12 START_NEXUS.py (macOS/Linux) or py -3.12 START_NEXUS.py (Windows).')
    if not all(1 <= p <= 65535 for p in [args.api_port, args.web_port]) or args.api_port == args.web_port:
        parser.error('Choose two different ports from 1 to 65535.')
    root = app_root(Path(__file__).resolve().parent)
    flutter = find_flutter()
    check_port(args.api_port)
    check_port(args.web_port)
    if args.check:
        print('CHECK OK: Python 3.12, Flutter 3.32.8, project files and ports are ready.')
        return
    env = os.environ.copy()
    origin = f'http://localhost:{args.web_port}'
    env['NEXUS_ALLOWED_ORIGINS'] = json.dumps([origin, f'http://127.0.0.1:{args.web_port}'])
    # The beginner path is local only and cannot dispatch paid inference.
    env['NEXUS_CLOUD_ENABLED'] = 'false'
    print('\n1/5 Preparing the Python environment…', flush=True)
    folder = root / '.venv'
    python = prepare_environment(folder)
    dependencies = tomllib.loads((root / 'pyproject.toml').read_text())['project']['dependencies']
    stamp = hashlib.sha256(json.dumps(dependencies, sort_keys=True).encode()).hexdigest()
    marker = folder / '.nexus-student-dependencies'
    print('2/5 Installing the required packages (first run only)…', flush=True)
    if not marker.exists() or marker.read_text() != stamp:
        run([str(python), '-m', 'pip', 'install', '--disable-pip-version-check', *dependencies], root, env)
        marker.write_text(stamp)
    initialize_config(root)
    print('3/5 Preparing the local database…', flush=True)
    run([str(python), '-m', 'alembic', 'upgrade', 'head'], root, env)
    print('4/5 Building the Flutter app. The first build can take a few minutes…', flush=True)
    app = root / 'apps/flutter_app'
    run([flutter, 'pub', 'get'], app, env)
    run([flutter, 'build', 'web', '--release', '--pwa-strategy=none', f'--dart-define=API_URL=http://localhost:{args.api_port}/api/v1'], app, env)
    check_port(args.api_port)
    check_port(args.web_port)
    processes: list[subprocess.Popen] = []
    try:
        print('5/5 Starting NEXUS…', flush=True)
        processes.append(subprocess.Popen([str(python), '-m', 'uvicorn', 'services.api.main:app', '--host', '127.0.0.1', '--port', str(args.api_port), '--no-access-log'], cwd=root, env=env))
        wait_ready(processes[0], f'http://localhost:{args.api_port}/health')
        processes.append(subprocess.Popen([str(python), '-m', 'http.server', str(args.web_port), '--bind', '127.0.0.1', '--directory', str(app / 'build/web')], cwd=root, env=env))
        wait_ready(processes[1], origin)
        print(f'\nREADY: {origin}\nChoose Explore a demo workspace.\nKeep this terminal open. Press Ctrl+C to stop. Your saved work stays.\n', flush=True)
        if not args.no_browser:
            webbrowser.open(origin)
        while all(p.poll() is None for p in processes):
            time.sleep(0.3)
        raise RuntimeError('A server stopped; the other server has been stopped too. Fix the error above and run the same start command.')
    finally:
        stop(processes)


if __name__ == '__main__':
    def interrupted(_signal, _frame):
        raise KeyboardInterrupt
    signal.signal(signal.SIGTERM, interrupted)
    try:
        main()
    except KeyboardInterrupt:
        print('\nStopped. Your work is saved. Run the same start command next time.')
    except (RuntimeError, OSError, subprocess.CalledProcessError) as error:
        print(f'\nCould not start: {error}', file=sys.stderr)
        sys.exit(1)
