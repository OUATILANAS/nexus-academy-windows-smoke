"""Checks for the additive, standard-Python student launcher."""
import importlib.util
from pathlib import Path
import socket
import tempfile
import unittest
from unittest.mock import patch
from zipfile import ZipFile
import hashlib

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location('student_launcher', ROOT / 'student/START_NEXUS.py')
launcher = importlib.util.module_from_spec(spec)
spec.loader.exec_module(launcher)


class StudentStarterTests(unittest.TestCase):
    def test_windows_batch_uses_cmd_and_quotes_sdk_path(self):
        command = launcher.platform_command([r'C:\School & Work\flutter\bin\flutter.bat', '--version', '--machine'], windows=True)
        self.assertIn('/d /s /c ""C:\\School & Work\\flutter\\bin\\flutter.bat" --version --machine"', command)

    def test_windows_native_executable_is_not_wrapped(self):
        command = [r'C:\NEXUS\.venv\Scripts\python.exe', '-m', 'pip', 'install', 'fastapi']
        self.assertEqual(launcher.platform_command(command, windows=True), command)

    def test_mac_flutter_script_runs_directly(self):
        command = ['/Users/student/flutter/bin/flutter', 'build', 'web']
        self.assertEqual(launcher.platform_command(command, windows=False), command)

    @unittest.skipUnless(launcher.os.name == 'nt', 'Real Windows batch execution')
    def test_windows_batch_runs_from_path_with_spaces_and_ampersand(self):
        with tempfile.TemporaryDirectory(prefix='NEXUS & student ') as temp:
            batch = Path(temp) / 'flutter.cmd'
            batch.write_text('@echo off\necho %1\n', encoding='utf-8')
            result = launcher.subprocess.run(launcher.platform_command([str(batch), 'batch-ok']), capture_output=True, text=True, check=True)
            self.assertEqual(result.stdout.strip(), 'batch-ok')

    @unittest.skipUnless(launcher.os.name == 'nt', 'Windows SDK selection')
    def test_windows_selects_batch_not_unix_flutter_script(self):
        from types import SimpleNamespace
        with patch.object(launcher.shutil, 'which', return_value=r'C:\src\flutter\bin\flutter.bat') as which, patch.object(launcher.Path, 'is_file', return_value=True), patch.object(launcher.subprocess, 'run', return_value=SimpleNamespace(returncode=0, stdout='{"frameworkVersion":"3.32.8"}')):
            self.assertTrue(launcher.find_flutter().endswith('flutter.bat'))
            which.assert_called_once_with('flutter.bat')

    def test_archive_preserves_every_original_source_byte(self):
        source = ROOT.parents[1] / 'output/pdf/NEXUS_AI_Illustrated_Guide_Source.zip'
        with ZipFile(source) as original, ZipFile(ROOT / 'dist/downloads/NEXUS_Student_Starter.zip') as starter:
            for item in original.infolist():
                if not item.is_dir() and not item.filename.endswith('.md'):
                    self.assertEqual(hashlib.sha256(original.read(item.filename)).digest(), hashlib.sha256(starter.read(item.filename)).digest())
            self.assertEqual(starter.read('START_NEXUS.py'), (ROOT / 'student/START_NEXUS.py').read_bytes())
            self.assertIn('READ_ME_FIRST.md', starter.namelist())
            for name in starter.namelist():
                if name.endswith('.md'):
                    self.assertNotRegex(starter.read(name).decode(),r'\buv\s+(run|sync|pip|venv|add|--version)\b')

    def test_archive_contains_platform_shortcuts(self):
        with ZipFile(ROOT / 'dist/downloads/NEXUS_Student_Starter.zip') as starter:
            for name in ['START_MAC.command','START_WINDOWS.bat']:
                self.assertEqual(starter.read(name),(ROOT/'student'/name).read_bytes())

    def test_old_flutter_is_rejected_before_install(self):
        from types import SimpleNamespace
        with patch.object(launcher.shutil,'which',return_value='/fake/flutter'), patch.object(launcher.Path,'is_file',return_value=True), patch.object(launcher.subprocess,'run',return_value=SimpleNamespace(returncode=0,stdout='{"frameworkVersion":"3.7.4"}')):
            with self.assertRaisesRegex(RuntimeError,'Flutter 3.32.8'):
                launcher.find_flutter()

    def test_broken_environment_is_preserved_and_recreated(self):
        with tempfile.TemporaryDirectory() as temp:
            folder=Path(temp)/'.venv';folder.mkdir();(folder/'sentinel.txt').write_text('preserve')
            python=launcher.prepare_environment(folder)
            backups=list(Path(temp).glob('.venv-backup-*'))
            self.assertEqual(len(backups),1)
            self.assertEqual((backups[0]/'sentinel.txt').read_text(),'preserve')
            result=launcher.subprocess.run([str(python),'-c','import pip,encodings'],capture_output=True)
            self.assertEqual(result.returncode,0)

    @unittest.skipIf(launcher.os.name=='nt','POSIX TIME_WAIT behavior')
    def test_recently_closed_connection_does_not_block_restart(self):
        with socket.socket() as server:
            server.setsockopt(socket.SOL_SOCKET,socket.SO_REUSEADDR,1)
            server.bind(('127.0.0.1',0));server.listen();port=server.getsockname()[1]
            with socket.create_connection(('127.0.0.1',port)) as client:
                connection,_=server.accept();connection.close();client.recv(1)
        launcher.check_port(port)

    def test_initialization_preserves_existing_config(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            (root / '.env.example').write_text('NEXUS_SECRET_KEY=\n')
            launcher.initialize_config(root)
            data = (root / '.env').read_text()
            self.assertGreater(len(data.strip().split('=', 1)[1]), 40)
            launcher.initialize_config(root)
            self.assertEqual((root / '.env').read_text(), data)
            (root / '.env').write_text('existing private settings')
            launcher.initialize_config(root)
            self.assertEqual((root / '.env').read_text(), 'existing private settings')

    def test_occupied_port_is_rejected_without_stopping_owner(self):
        with socket.socket() as listener:
            listener.bind(('127.0.0.1', 0))
            with self.assertRaisesRegex(RuntimeError, 'already in use'):
                launcher.check_port(listener.getsockname()[1])
            self.assertNotEqual(listener.fileno(), -1)

    def test_launch_failure_stops_before_starting_servers(self):
        with patch.object(launcher.sys, 'argv', ['START_NEXUS.py']), patch.object(launcher, 'app_root', return_value=ROOT), patch.object(launcher, 'find_flutter', side_effect=RuntimeError('Flutter was not found')):
            with self.assertRaisesRegex(RuntimeError, 'Flutter was not found'):
                launcher.main()


if __name__ == '__main__':
    unittest.main(verbosity=2)
