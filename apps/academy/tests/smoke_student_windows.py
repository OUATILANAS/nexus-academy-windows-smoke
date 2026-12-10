"""Run the downloaded Windows shortcut on a real Windows CI runner."""
from pathlib import Path
from zipfile import ZipFile
import json,os,subprocess,tempfile,time
from urllib.request import urlopen,Request
assert os.name=='nt','This smoke test requires a real Windows runner.'
root=Path(__file__).resolve().parents[1]
with tempfile.TemporaryDirectory(prefix='NEXUS student ') as temp:
 folder=Path(temp)
 with ZipFile(root/'dist/downloads/NEXUS_Student_Starter.zip') as z:z.extractall(folder)
 log=folder/'smoke.log'
 with log.open('w') as stream:
  process=subprocess.Popen(['cmd.exe','/d','/c',str(folder/'START_WINDOWS.bat'),'--no-browser'],cwd=folder,stdin=subprocess.PIPE,stdout=stream,stderr=subprocess.STDOUT)
  try:
   deadline=time.monotonic()+900
   while time.monotonic()<deadline:
    text=log.read_text(errors='replace')
    if 'READY: http://localhost:15188' in text:break
    if 'Could not start:' in text or process.poll() is not None:raise RuntimeError(text[-6000:])
    time.sleep(2)
   else:raise TimeoutError(log.read_text(errors='replace')[-6000:])
   for url in ['http://localhost:15188','http://localhost:18080/health']:
    with urlopen(url,timeout=10) as r:assert r.status==200
   def call(path,data=None,token=None):
    headers={'Content-Type':'application/json'}
    if token:headers['Authorization']='Bearer '+token
    with urlopen(Request('http://localhost:18080'+path,data=json.dumps(data).encode() if data is not None else None,headers=headers),timeout=15) as r:return json.loads(r.read())
   auth=call('/api/v1/auth/demo',{});token=auth['access_token'];wid=call('/api/v1/workspaces',token=token)[0]['id']
   task=call(f'/api/v1/workspaces/{wid}/tasks',{'title':'Windows CI save check'},token)
   data=call(f'/api/v1/workspaces/{wid}/snapshot',token=token);assert any(t['id']==task['id'] for t in data['tasks'])
   print('Windows shortcut READY; web/API and database create/reload passed.')
  finally:
   subprocess.run(['taskkill','/PID',str(process.pid),'/T','/F'],capture_output=True)
   process.wait(timeout=30)
