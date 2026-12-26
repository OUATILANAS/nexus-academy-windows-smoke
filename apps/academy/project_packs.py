"""Build clean, independent lesson projects from reviewed immutable source assets."""
from pathlib import Path,PurePosixPath
from zipfile import ZipFile,ZIP_DEFLATED,ZipInfo
import hashlib,json


def build_project(root, app, dist, files, lesson):
    n=lesson['id'];folder=f'Lesson_{n:02}';name=f'NEXUS_Lesson_{n:02}_Complete_Project.zip';path=dist/'downloads'/name
    entries={}
    for source,data in files.items():
        p=PurePosixPath(source)
        if not source.startswith(('project_reference/','code_examples/')) or p.suffix=='.md' or source.endswith('uv.lock'):continue
        if '/.github/' in source or '/infrastructure/docker/' in source or source.endswith(('docker-compose.yml','scripts/dev.sh')):continue
        assert not p.is_absolute() and '..' not in p.parts and p.name!='.env'
        assert not any(part in {'.venv','build','.dart_tool','__pycache__'} for part in p.parts)
        assert p.suffix not in {'.db','.pyc'}
        entries[source]=data
    source_hashes={p:hashlib.sha256(data).hexdigest() for p,data in entries.items()}
    entries['SHA256_MANIFEST.json']=files['SHA256_MANIFEST.json']
    for shortcut in ['START_NEXUS.py','START_WINDOWS.bat','START_MAC.command','READ_ME_FIRST.md']:
        entries[shortcut]=(app/'student'/shortcut).read_bytes()
    packs=root/'output/pdf/NEXUS_40_Lesson_Packs'
    guides=next(p for p in packs.iterdir() if p.is_dir() and p.name.startswith(f'{n:02}_'))
    for p in guides.rglob('*'):
        if p.is_file() and ((p.name.startswith(f'Lesson_{n:02}_Instructions') and p.suffix in {'.pdf','.md'}) or p.parent.name=='images'):
            entries['Instructions/'+str(p.relative_to(guides))]=p.read_bytes()
    entries['LESSON.md']=(f'# Lesson {n:02}: {lesson["title"]}\n\nThis folder contains the complete verified web baseline plus this lesson’s English, French and Arabic guides in Instructions. All 40 project downloads use the same full app; they are independent study copies, not 40 cumulative implementations.\n\n1. Install Python 3.12 and Flutter 3.32.8.\n2. Extract the WHOLE ZIP; open {folder}.\n3. Windows: double-click START_WINDOWS.bat. Mac: double-click START_MAC.command.\n4. Wait for READY and open http://localhost:15188.\n5. Choose Explore a demo workspace and follow this lesson’s guide.\n6. Keep the terminal open. Ctrl+C stops the servers.\n\nRead READ_ME_FIRST.md for installation and troubleshooting. Run only one lesson copy at a time. Each folder gets its own database at first launch; existing data is not copied or overwritten. Original images retain English labels with translated guide text.\n\n'+ '\n'.join(f'{i}. {step}' for i,step in enumerate(lesson['simpleSteps'],1))+'\n').encode()
    reference=dist/lesson['pack']
    entries['Reference_Files/'+reference.name]=reference.read_bytes()
    if lesson['kind']=='Extension lab':
        entries['LESSON.md'] += b'\nOPTIONAL EXTENSION LAB: teaching examples require their stated integration, persistence and service work. Their presence in this folder does not mean the feature is already implemented in the app.\n'
    entries['LISEZ_MOI.md']=(f'# Leçon {n:02}\n\nExtrayez tout le ZIP. Ouvrez {folder}. Windows : START_WINDOWS.bat. Mac : START_MAC.command. Attendez READY puis ouvrez http://localhost:15188. Suivez le PDF français dans Instructions. Python 3.12 et Flutter 3.32.8 sont requis. Lancez une seule copie à la fois ; chaque dossier garde sa propre base.\n\nTous les téléchargements contiennent la même base fonctionnelle. Les laboratoires facultatifs nécessitent encore leur intégration ; les documents de référence ne sont pas des fonctionnalités déjà terminées. Reference_Files contient les fichiers originaux spécifiques à la leçon ; pour démarrer, utilisez uniquement les lanceurs ci-dessus.\n').encode()
    entries['READ_ME_AR.md']=(f'# الدرس {n:02}\n\nفكّ ZIP كاملًا وافتح {folder}. في Windows افتح START_WINDOWS.bat وفي Mac افتح START_MAC.command. انتظر READY ثم افتح http://localhost:15188. اتبع PDF العربي داخل Instructions. تحتاج إلى Python 3.12 وFlutter 3.32.8. شغّل نسخة واحدة فقط؛ لكل مجلد قاعدة بيانات مستقلة.\n\nتحتوي الحزم كلها على أساس التطبيق العامل نفسه. تحتاج المختبرات الاختيارية إلى الدمج، ولا يعني وجود أمثلتها اكتمال ميزاتها. يحتوي Reference_Files على مراجع الدرس الأصلية؛ استخدم مشغّلات البدء المذكورة أعلاه للتشغيل.\n').encode()
    entries['SOURCE_FILES_SHA256.json']=(json.dumps(source_hashes,indent=2)+'\n').encode()
    with ZipFile(path,'w',ZIP_DEFLATED) as z:
        for entry,data in sorted(entries.items()):
            info=ZipInfo(f'{folder}/{entry}');info.compress_type=ZIP_DEFLATED;info.create_system=3
            info.external_attr=(0o100755 if entry=='START_MAC.command' else 0o100644)<<16
            z.writestr(info,data)
    return {'url':'downloads/'+name,'folder':folder,'bytes':path.stat().st_size,'sha256':hashlib.sha256(path.read_bytes()).hexdigest()}
