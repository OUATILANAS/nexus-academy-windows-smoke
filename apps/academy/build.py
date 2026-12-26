"""Build a static course from the user's immutable final illustrated materials."""
from pathlib import Path, PurePosixPath
from zipfile import ZipFile, ZIP_DEFLATED
import hashlib
import json
import re
import shutil
import tomllib
from project_packs import build_project

APP = Path(__file__).resolve().parent
ROOT = APP.parents[1]
DIST = APP / 'dist'
SOURCE = ROOT / 'output/pdf/NEXUS_AI_Illustrated_Guide_Source.zip'
PDF = ROOT / 'output/pdf/NEXUS_AI_Step_by_Step_Illustrated.pdf'

def digest(data): return hashlib.sha256(data).hexdigest()

def student_commands(text, dependencies):
    """Adapt displayed teaching commands without changing immutable source assets."""
    text=re.sub(r'\buv run python\b','python',text)
    text=re.sub(r'\buv run (alembic|pytest|ruff|uvicorn)\b',r'python -m \1',text)
    install='python -m pip install '+ ' '.join('"'+d+'"' for d in dependencies)
    text=re.sub(r'\buv sync(?: --frozen)?',lambda _:install,text)
    text=text.replace('uv --version','python --version')
    text=text.replace('astral-sh/setup-uv@v6','actions/setup-python@v5\n      with:\n        python-version: "3.12"')
    text=text.replace('uv selects the Python version required by pyproject.toml.','Use Python 3.12 in the virtual environment created by the student launcher.')
    return text

def run():
    DIST.mkdir(exist_ok=True)
    for name in ['index.html','styles.css','app.js','core.mjs','i18n.mjs']:
        shutil.copy2(APP/'src'/name, DIST/name)
    if (APP/'vercel.json').exists(): shutil.copy2(APP/'vercel.json',DIST/'vercel.json')
    shutil.copytree(APP/'src/locales',DIST/'locales',dirs_exist_ok=True)
    (DIST/'assets').mkdir(exist_ok=True)
    shutil.copy2(APP/'src/favicon.svg',DIST/'assets/favicon.svg')
    for p in (ROOT/'apps/flutter_app/assets/fonts').glob('Manrope-*.ttf'):
        shutil.copy2(p,DIST/'assets'/p.name)
    shutil.copy2(ROOT/'apps/flutter_app/assets/fonts/OFL-Manrope.txt',DIST/'assets/OFL-Manrope.txt')
    shutil.copytree(APP/'assets/fonts',DIST/'assets/fonts',dirs_exist_ok=True)
    (DIST/'downloads').mkdir(exist_ok=True)
    shutil.copy2(SOURCE,DIST/'downloads'/SOURCE.name)
    shutil.copy2(PDF,DIST/'downloads'/PDF.name)
    with ZipFile(SOURCE) as archive:
        assert archive.testzip() is None
        files = {p.filename:archive.read(p) for p in archive.infolist() if not p.is_dir()}
    for name in files:
        path=PurePosixPath(name)
        assert not path.is_absolute() and '..' not in path.parts
        assert path.name != '.env' and not name.endswith(('.db','.pyc'))
    manifest=json.loads(files['SHA256_MANIFEST.json'])
    for name,sha in manifest.items(): assert digest(files[name])==sha,(name,'hash mismatch')
    raw=files['NEXUS_AI_STEP_BY_STEP_CODE_ILLUSTRATED.md'].decode()
    project=tomllib.loads(files['project_reference/pyproject.toml'].decode())
    dependencies=project['project']['dependencies']+project['dependency-groups']['dev']
    figures=json.loads(files['illustrated_assets/figures_manifest.json'])
    # Public hash paths avoid host filtering of nested dot-directories and filenames.
    # Original paths and bytes are preserved in the catalog and downloadable ZIPs.
    def asset_url(name):
        ext=Path(name).suffix.lower().lstrip('.')
        if not re.fullmatch(r'[a-z0-9]{1,12}',ext): ext='txt'
        return f'files/{digest(files[name])}.{ext}'
    if (DIST/'materials').exists(): shutil.rmtree(DIST/'materials')
    (DIST/'files').mkdir(exist_ok=True)
    for name,data in files.items():
        (DIST/asset_url(name)).write_bytes(data)
    parts=re.split(r'^# (\d{2}) \| (.+)\n',raw,flags=re.M)
    page_starts=[5,8,12,15,19,23,26,30,33,37,42,46,51,55,59,62,65,68,71,75,78,82,85,88,91,94,97,101,105,108,111,114,117,120,124,128,135,140,158,160]
    groups=[('Start building',1,8),('The living interface',9,13),('AI and knowledge',14,21),('Agents and automation',22,29),('Advanced experiences',30,34),('Verification and reference',35,40)]
    lab_ids={11,12,13,16,17,20,21,22,23,24,25,26,27,28,29,30,32,33}
    pref='project_reference/'
    fl='project_reference/apps/flutter_app/'
    # Exact file mappings are defined per chapter; shared dependencies are in the full source pack.
    mappings={
      1:['README.md','CORRECTED_VERIFICATION.md','SHA256_MANIFEST.json'],
      2:[pref+'.env.example',pref+'pyproject.toml',pref+'uv.lock',pref+'scripts/dev.sh',pref+'scripts/web.sh',fl+'web/index.html',fl+'pubspec.yaml'],
      3:[pref+'services/api/models.py',pref+'services/api/database.py',pref+'alembic.ini',pref+'infrastructure/database/env.py',pref+'infrastructure/database/versions/afbf4e04e4db_initial_workspace_foundation.py'],
      4:[pref+'services/api/security.py',pref+'services/api/config.py',pref+'services/api/schemas.py',pref+'services/api/tests/test_api.py'],
      5:[pref+'services/api/repository.py',pref+'services/api/main.py',pref+'services/api/schemas.py'],
      6:[fl+'lib/main.dart',fl+'lib/core/providers.dart',fl+'lib/core/models.dart',fl+'pubspec.yaml'],
      7:[fl+'lib/app/theme.dart',fl+'lib/app/shell.dart','code_examples/flutter/lib/motion_widgets.dart'],
      8:[fl+'lib/app/app.dart',fl+'lib/features/onboarding/startup_intro.dart',fl+'lib/app/shell.dart'],
      9:['code_examples/flutter/lib/motion_widgets.dart',fl+'lib/shared/motion/motion_system.dart',fl+'lib/shared/motion/action_feedback.dart'],
      10:['code_examples/flutter/lib/particle_core.dart',fl+'lib/shared/motion/living_core.dart',fl+'lib/shared/motion/motion_system.dart'],
      11:['code_examples/flutter/lib/project_transition.dart','code_examples/flutter/test/lessons_test.dart'],
      12:['code_examples/flutter/lib/saved_task.dart',fl+'lib/core/providers.dart',fl+'lib/features/productivity/projects_page.dart'],
      13:['code_examples/flutter/lib/focus_layout.dart','code_examples/flutter/test/lessons_test.dart'],
      14:[pref+'services/api/main.py',fl+'lib/core/api.dart',fl+'lib/features/assistant/assistant_page.dart',fl+'test/stream_test.dart'],
      15:[pref+'services/ai_engine/providers.py',pref+'services/api/tests/test_providers.py',pref+'.env.example'],
      16:['code_examples/python/budgets.py','code_examples/python/test_lessons.py'],
      17:['code_examples/python/memory.py',fl+'lib/features/knowledge/entries_page.dart'],
      18:[pref+'services/api/main.py',pref+'services/api/schemas.py',fl+'lib/features/knowledge/entries_page.dart'],
      19:['code_examples/flutter/lib/event_views.dart',fl+'lib/features/knowledge/knowledge_graph.dart'],
      20:['code_examples/python/documents.py','code_examples/python/test_lessons.py'],
      21:['code_examples/python/rag.py','code_examples/python/documents.py','code_examples/rag_schema.sql'],
      22:['code_examples/python/experience.py',fl+'lib/features/productivity/tasks_page.dart',fl+'lib/features/productivity/projects_page.dart'],
      23:['code_examples/python/approvals.py',pref+'services/ai_engine/policy.py'],
      24:['code_examples/python/agents.py','code_examples/python/test_lessons.py'],
      25:['code_examples/flutter/lib/event_views.dart','code_examples/python/agents.py'],
      26:['code_examples/python/workflows.py','code_examples/python/test_lessons.py'],
      27:['code_examples/flutter/lib/workflow_canvas.dart','code_examples/flutter/test/lessons_test.dart'],
      28:['code_examples/python/integrations.py','code_examples/python/oauth_token.py','code_examples/python/test_oauth_token.py'],
      29:[pref+'services/ai_engine/policy.py','code_examples/python/approvals.py'],
      30:['code_examples/python/experience.py','code_examples/flutter/lib/event_views.dart'],
      31:['code_examples/python/experience.py',pref+'services/api/main.py',fl+'lib/app/shell.dart'],
      32:['code_examples/python/experience.py',fl+'lib/shared/motion/components.dart'],
      33:['code_examples/python/offline.py','code_examples/python/test_lessons.py'],
      34:[pref+'services/api/main.py',pref+'services/api/schemas.py',fl+'lib/features/settings/settings_page.dart'],
      35:['code_examples/python/test_lessons.py','code_examples/python/test_oauth_token.py'],
      36:['code_examples/flutter/test/lessons_test.dart',fl+'test/motion_test.dart',fl+'test/workspace_motion_test.dart'],
      37:[pref+'docker-compose.yml',pref+'.github/workflows/ci.yml',pref+'infrastructure/docker/api.Dockerfile',pref+'docs/DEPLOYMENT.md'],
      38:[pref+'docs/ROADMAP.md',pref+'docs/PROGRESS.md',pref+'docs/ARCHITECTURE.md'],
      39:['README.md','CORRECTED_VERIFICATION.md','code_examples/README.md'],
      40:['CORRECTED_VERIFICATION.md',pref+'docs/DEPLOYMENT.md',fl+'web/index.html'],
    }
    challenge_data=json.loads((APP/'challenges.json').read_text())
    simple_data=json.loads((APP/'simple_steps.json').read_text())
    milestone_data=json.loads((APP/'milestones.json').read_text())
    capture_provenance=json.loads((APP/'assets/milestones/provenance.json').read_text())
    captured={x['file']:x for x in capture_provenance['captures']}
    milestone_assets={}
    for milestone in milestone_data.values():
        for picture in milestone['images']:
            if picture['source']=='bundle':
                picture['url']=asset_url(picture['path'])
                picture['sha256']=digest(files[picture['path']])
                picture['provenance']='Unedited actual app or isolated Flutter widget capture supplied in the original illustrated guide. Its original provenance remains in the guide figure manifest.'
            else:
                data=(APP/'assets/milestones'/picture['path']).read_bytes()
                record=captured[picture['path']]
                assert digest(data)==record['sha256']
                picture['url']=f"files/{digest(data)}.png"
                picture['sha256']=digest(data)
                picture['provenance']=record['provenance']
                (DIST/picture['url']).write_bytes(data)
            milestone_assets[picture['url']]={'url':picture['url'],'sha256':picture['sha256'],'filename':Path(picture['path']).name,'kind':picture['kind'],'provenance':picture['provenance']}

    starter_name='NEXUS_Student_Starter.zip'
    with ZipFile(DIST/'downloads'/starter_name,'w',ZIP_DEFLATED) as starter:
        for name,data in files.items():
            if name.endswith('.md'):
                adapted=student_commands(data.decode(),dependencies)
                data=adapted.encode()
            starter.writestr(name,data)
        for name in ['START_NEXUS.py','READ_ME_FIRST.md','START_WINDOWS.bat','START_MAC.command']:starter.write(APP/'student'/name,name)
    starter_info={'url':'downloads/'+starter_name,'bytes':(DIST/'downloads'/starter_name).stat().st_size,'sha256':digest((DIST/'downloads'/starter_name).read_bytes())}
    # Existing students can update only the launcher, preserving their project/data.
    with ZipFile(DIST/'downloads/NEXUS_Windows_Startup_Fix.zip','w',ZIP_DEFLATED) as repair:
        for name in ['START_NEXUS.py','WINDOWS_FIX_FR.md']:
            repair.write(APP/'student'/name,name)
    lessons=[]
    for i in range(1,len(parts),3):
        number=int(parts[i]);title=parts[i+1];body=student_commands(parts[i+2].strip(),dependencies)
        if number==3:
            old='python -m alembic revision --autogenerate -m "describe actual change"\npython -m alembic upgrade head\npython -m alembic check'
            new='''# First: apply the existing migrations. No model edit is required.
python -m alembic upgrade head
python -m alembic check

# Optional: ONLY after changing models, create and review a new migration.
# Never run this just to start the app.
# python -m alembic revision --autogenerate -m "describe actual change"
# python -m alembic upgrade head
# python -m alembic check'''
            assert old in body
            body=body.replace(old,new)
        stepfig=[f for f in figures if f['kind']=='numbered-step' and f['id'].startswith(f'{number:02}.')]
        checkpoints=[{'id':f['id'],'text':f['instruction'],'expected':f['expected'],'image':asset_url(f['image']),'provenance':f['provenance']} for f in stepfig]
        blocks=[]
        current=''
        for line in body.splitlines():
            if line.startswith('## '):current=line[3:]
        for match in re.finditer(r'^```([^\n]*)\n([\s\S]*?)^```',body,re.M):
            prefix=body[:match.start()]
            headings=re.findall(r'^## (.+)$',prefix,re.M)
            blocks.append({'language':match.group(1).strip(),'code':match.group(2).rstrip(),'title':headings[-1] if headings else 'Code'})
        selected=mappings[number]
        assert all(name in files for name in selected),(number,selected)
        pack=f'lesson-{number:02}-files.zip'
        with ZipFile(DIST/'downloads'/pack,'w',ZIP_DEFLATED) as z:
            for name in selected:z.writestr(name,files[name])
            z.writestr('LESSON_README.md',f'# Lesson {number:02}: {title}\n\nUse the complete illustrated source pack for initial setup. This pack contains exact reference files for this lesson, not a standalone app. Paths retain their extracted-bundle layout. Compare/edit deliberately; do not overwrite your .env or database.\n\n'+body+'\n')
            z.writestr('LESSON_SHA256.json',json.dumps({name:digest(files[name]) for name in selected},indent=2))
        chapterfig=[f for f in figures if f.get('kind')!='numbered-step' and f.get('id','').startswith(f'{number:02}')]
        image_matches=re.findall(r'!\[([^\]]*)\]\(([^)]+)\)',body)
        result=next(({'caption':caption,'src':asset_url(path)} for caption,path in image_matches if '/captures/' in path or '/lessons/' in path),None)
        if not result:
            result=next(({'caption':caption,'src':asset_url(path)} for caption,path in image_matches if 'Chapter ' in caption),None)
        group=next(g[0] for g in groups if g[1]<=number<=g[2])
        lessons.append({'id':number,'title':title,'group':group,'kind':'Extension lab' if number in lab_ids else ('Reference' if number in {38,39,40} else 'Web foundation'),
            'simpleSteps':simple_data[str(number)],'markdown':body,'checkpoints':checkpoints,'blocks':blocks,'files':selected,'pack':'downloads/'+pack,'pdfPage':page_starts[number-1],'result':result,'challenge':challenge_data[str(number)],'outcome':milestone_data[str(number)]})
    for lesson in lessons:
        lesson['project']=build_project(ROOT,APP,DIST,files,lesson)
    assert len(lessons)==40
    assert sum(len(l['checkpoints']) for l in lessons)==201
    catalog=[]
    for name,data in sorted(files.items()):
        ext=Path(name).suffix.lower()
        catalog.append({'path':name,'url':asset_url(name),'bytes':len(data),'sha256':digest(data),'text':ext in {'.py','.dart','.md','.yaml','.yml','.json','.toml','.ini','.sql','.lock','.sh','.html','.txt','.mako','.dockerfile','.example'} or name.endswith('Dockerfile')})
    data={'starter':starter_info,'title':'NEXUS Academy','version':digest(PDF.read_bytes())[:16],'pdf':{'url':'downloads/'+PDF.name,'pages':162,'sha256':digest(PDF.read_bytes())},'source':{'url':'downloads/'+SOURCE.name,'sha256':digest(SOURCE.read_bytes()),'bytes':SOURCE.stat().st_size},'groups':[g[0] for g in groups],'lessons':lessons,'files':catalog,'milestoneAssets':list(milestone_assets.values())}
    (DIST/'course.json').write_text(json.dumps(data,ensure_ascii=False))
    (DIST/'asset-manifest.json').write_text(json.dumps({'source_pdf_sha256':data['pdf']['sha256'],'source_zip_sha256':data['source']['sha256'],'figures':asset_url('illustrated_assets/figures_manifest.json'),'fonts':'assets/OFL-Manrope.txt','milestone_captures':capture_provenance},indent=2))
    print(f'Built {len(lessons)} lessons, 201 checkpoints, {len(catalog)} files, 40 lesson packs.')

if __name__=='__main__':run()
