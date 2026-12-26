from pathlib import Path
import hashlib
import json
import re
import zipfile
import unittest

ROOT=Path(__file__).resolve().parents[1]
DIST=ROOT/'dist'
DATA=json.loads((DIST/'course.json').read_text())

class BuildTests(unittest.TestCase):
    def test_displayed_commands_use_standard_python(self):
        for lesson in DATA['lessons']:
            self.assertNotRegex(lesson['markdown'],r'\buv\s+(run|sync|pip|venv|add|--version)\b')
            for block in lesson['blocks']:
                self.assertNotRegex(block['code'],r'\buv\s+(run|sync|pip|venv|add|--version)\b')
        migrations=DATA['lessons'][2]['blocks'][-1]['code']
        self.assertIn('python -m alembic upgrade head',migrations)
        self.assertIn('python -m alembic check',migrations)
        runnable=[line for line in migrations.splitlines() if line and not line.startswith('#')]
        self.assertEqual(runnable,['python -m alembic upgrade head','python -m alembic check'])
    def test_all_lessons_have_clean_complete_projects(self):
        projects=[l for l in DATA['lessons'] if l.get('project')]
        self.assertEqual([l['id'] for l in projects],list(range(1,41)))
        for lesson in projects:
            project=lesson['project'];p=DIST/project['url'];prefix=project['folder']+'/'
            self.assertEqual(hashlib.sha256(p.read_bytes()).hexdigest(),project['sha256'])
            with zipfile.ZipFile(p) as z:
                self.assertIsNone(z.testzip())
                for required in ['START_NEXUS.py','START_WINDOWS.bat','START_MAC.command','READ_ME_FIRST.md','project_reference/pyproject.toml','project_reference/apps/flutter_app/web/index.html','project_reference/services/api/main.py']:
                    self.assertIn(prefix+required,z.namelist())
                for name in ['START_NEXUS.py','START_WINDOWS.bat','START_MAC.command']:
                    self.assertEqual(z.read(prefix+name),(ROOT/'student'/name).read_bytes())
                hashes=json.loads(z.read(prefix+'SOURCE_FILES_SHA256.json'))
                for name,sha in hashes.items():self.assertEqual(hashlib.sha256(z.read(prefix+name)).hexdigest(),sha)
                for name in z.namelist():
                    self.assertTrue(name.startswith(prefix))
                    self.assertFalse(any(part in {'.venv','build','.dart_tool','__pycache__','.env'} for part in Path(name).parts),name)
                    self.assertNotIn(Path(name).suffix,{'.db','.pyc'})
                for source in DATA['files']:
                    name=source['path']
                    if name.startswith('project_reference/') and (name.endswith(('.dart','.py','pubspec.yaml','pubspec.lock','.env.example','alembic.ini'))):
                        self.assertIn(prefix+name,z.namelist())
                        self.assertEqual(hashlib.sha256(z.read(prefix+name)).hexdigest(),source['sha256'])
                self.assertEqual(len([n for n in z.namelist() if n.endswith('.pdf')]),3)
                self.assertEqual(z.read(prefix+'Reference_Files/'+Path(lesson['pack']).name),(DIST/lesson['pack']).read_bytes())
                if lesson['kind']=='Extension lab':self.assertIn('OPTIONAL EXTENSION LAB',z.read(prefix+'LESSON.md').decode())
                self.assertTrue((z.getinfo(prefix+'START_MAC.command').external_attr>>16)&0o111)

    def test_original_artifact_integrity(self):
        for key in ['source','pdf']:
            item=DATA[key]
            self.assertEqual(hashlib.sha256((DIST/item['url']).read_bytes()).hexdigest(),item['sha256'])
    def test_complete_original_catalog_and_hashes(self):
        self.assertEqual(len(DATA['files']),381)
        for file in DATA['files']:
            p=DIST/file['url'];self.assertTrue(p.is_file(),p)
            self.assertEqual(hashlib.sha256(p.read_bytes()).hexdigest(),file['sha256'])
            self.assertNotEqual(p.name,'.env')
            self.assertNotIn(p.suffix,{'.db','.pyc'})
    def test_every_lesson_pack_is_valid_and_exact(self):
        for lesson in DATA['lessons']:
            with zipfile.ZipFile(DIST/lesson['pack']) as archive:
                self.assertIsNone(archive.testzip())
                expected=json.loads(archive.read('LESSON_SHA256.json'))
                self.assertEqual(set(expected),set(lesson['files']))
                for name,digest in expected.items():
                    self.assertEqual(hashlib.sha256(archive.read(name)).hexdigest(),digest)
                    self.assertEqual(archive.read(name),(DIST/next(f['url'] for f in DATA['files'] if f['path']==name)).read_bytes())
    def test_all_inline_illustrations_are_available(self):
        for lesson in DATA['lessons']:
            for path in re.findall(r'!\[[^\]]*\]\(([^)]+)\)',lesson['markdown']):
                self.assertTrue((DIST/next(f['url'] for f in DATA['files'] if f['path']==path)).is_file(),path)
            self.assertTrue(any(f['path']=='NEXUS_AI_STEP_BY_STEP_CODE_ILLUSTRATED.md' for f in DATA['files']))
    def test_public_asset_paths_do_not_use_hidden_directories(self):
        for file in DATA['files']:
            self.assertRegex(file['url'],r'^files/[a-f0-9]{64}\.[a-z0-9]+$')
    def test_every_png_is_decodable(self):
        import struct
        import zlib
        for file in DATA['files']+[{**a,'path':a['filename']} for a in DATA.get('milestoneAssets',[])]:
            if not file['path'].endswith('.png'): continue
            data=(DIST/file['url']).read_bytes()
            self.assertEqual(data[:8],b'\x89PNG\r\n\x1a\n')
            offset=8; compressed=bytearray(); ended=False
            while offset < len(data):
                length=struct.unpack('>I',data[offset:offset+4])[0]
                kind=data[offset+4:offset+8]
                payload=data[offset+8:offset+8+length]
                crc=struct.unpack('>I',data[offset+8+length:offset+12+length])[0]
                self.assertEqual(zlib.crc32(kind+payload)&0xffffffff,crc)
                if kind==b'IDAT': compressed.extend(payload)
                if kind==b'IEND': ended=True; break
                offset+=12+length
            self.assertTrue(ended)
            self.assertTrue(zlib.decompress(compressed))
    def test_milestone_images_preserve_source_and_provenance(self):
        manifest=json.loads((ROOT/'assets/milestones/provenance.json').read_text())
        self.assertEqual(manifest['source_archive_sha256'],DATA['source']['sha256'])
        for asset in DATA['milestoneAssets']:
            self.assertEqual(hashlib.sha256((DIST/asset['url']).read_bytes()).hexdigest(),asset['sha256'])
            self.assertTrue(asset['provenance'])
        for capture in manifest['captures']:
            self.assertEqual(hashlib.sha256((ROOT/'assets/milestones'/capture['file']).read_bytes()).hexdigest(),capture['sha256'])
    def test_source_packs_do_not_claim_standalone_slices(self):
        for l in DATA['lessons']:
            with zipfile.ZipFile(DIST/l['pack']) as z:
                self.assertIn('not a standalone app',z.read('LESSON_README.md').decode())

if __name__=='__main__':unittest.main(verbosity=2)
