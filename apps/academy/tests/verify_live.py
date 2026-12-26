"""Verify actual public hosting, immutable files, images and lesson downloads."""
import concurrent.futures
import hashlib
import json
import sys
import urllib.request
from pathlib import Path

base=sys.argv[1].rstrip('/')
report_path=Path(sys.argv[2]) if len(sys.argv)>2 else None

def get(path):
    request=urllib.request.Request(base+'/'+path,headers={'User-Agent':'NEXUS-Academy-Verification/1.0'})
    with urllib.request.urlopen(request,timeout=45) as response:
        return response.status,response.headers.get('Content-Type',''),response.read()

status,kind,raw=get('course.json')
assert status==200 and 'json' in kind
course=json.loads(raw)
expected={f['url']:{'sha256':f['sha256'],'image':f['path'].endswith('.png')} for f in course['files']}
for asset in course.get('milestoneAssets',[]):
    expected[asset['url']]={'sha256':asset['sha256'],'image':True}
for key in ['pdf','source'] + (['starter'] if 'starter' in course else []):
    item=course[key];expected[item['url']]={'sha256':item['sha256'],'image':False}
for lesson in course['lessons']:
    expected[lesson['pack']]={'image':False,'zip':True}
    if lesson.get('project'):
        item=lesson['project'];expected[item['url']]={'sha256':item['sha256'],'project_folder':item['folder']}

def check(item):
    path,meta=item
    status,kind,data=get(path)
    assert status==200,(path,status)
    if 'sha256' in meta:
        assert hashlib.sha256(data).hexdigest()==meta['sha256'],(path,'bytes changed')
    if meta.get('image'):
        assert kind.startswith('image/png'),(path,kind)
        assert data.startswith(b'\x89PNG\r\n\x1a\n'),(path,'not PNG')
    if meta.get('zip'):
        import io,zipfile
        with zipfile.ZipFile(io.BytesIO(data)) as archive:
            assert archive.testzip() is None
            assert 'LESSON_README.md' in archive.namelist()
    if meta.get('project_folder'):
        import io,zipfile
        with zipfile.ZipFile(io.BytesIO(data)) as archive:
            assert archive.testzip() is None
            for name in ['START_WINDOWS.bat','START_MAC.command','START_NEXUS.py','project_reference/services/api/main.py']:
                assert meta['project_folder']+'/'+name in archive.namelist()
    return path

with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:
    results=list(pool.map(check,expected.items()))
report={'base':base,'public':True,'source_file_entries':len(course['files']),
        'source_png_entries':sum(f['path'].endswith('.png') for f in course['files']),
        'milestone_image_entries':len(course.get('milestoneAssets',[])),
        'lesson_packs':len(course['lessons']),'distinct_verified_urls':len(results),
        'hash_checks':'all supplied source files + original PDF/source ZIP',
        'failures':[]}
if report_path:
    report_path.parent.mkdir(parents=True,exist_ok=True)
    report_path.write_text(json.dumps(report,indent=2)+'\n')
print(json.dumps(report,indent=2))
