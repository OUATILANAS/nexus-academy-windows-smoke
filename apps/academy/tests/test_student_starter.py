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
