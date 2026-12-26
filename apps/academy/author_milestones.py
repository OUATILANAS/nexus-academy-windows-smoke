"""Author truthful result expectations; screenshots always carry source provenance."""
import json
from pathlib import Path
APP=Path(__file__).resolve().parent
course=json.loads((APP/'dist/course.json').read_text())

def app_image(name,label,caption):
    return {'source':'academy','path':name+'.png','label':label,'caption':caption,'kind':'Actual app screenshot'}
def widget(name,label,caption):
    return {'source':'bundle','path':'illustrated_assets/lessons/'+name+'.png','label':label,'caption':caption,'kind':'Isolated lesson widget'}
def original(name,label,caption):
    return {'source':'bundle','path':'illustrated_assets/captures/'+name,'label':label,'caption':caption,'kind':'Actual app screenshot'}

# Expected outputs are illustrative contracts/selected fields unless noted otherwise;
# never present invented terminal output as a recorded student run.
outputs={
1:('text','project_reference/\n  pyproject.toml\n  apps/flutter_app/web/index.html\ncode_examples/\nillustrated_assets/','Expected extracted layout. You do not need to create a new Flutter scaffold when using this matching source pack.'),
3:('text','No new upgrade operations detected.','Expected Alembic check line after upgrading an isolated database. This line was observed during the new screenshot session.'),
4:('text','Authenticated request: 200\nExpired or revoked session: 401\nReplayed refresh token: rejected; token family revoked','Expected authentication outcomes. Token values must not appear in screenshots or logs.'),
5:('json','{"status":"done","version":2}','Selected fields from a successful status update, assuming the task started at version 1. A stale write should return HTTP 409.'),
6:('text','Create task → authorized POST → reload workspace\nDashboard and project board show the same saved task','Expected shared-state behavior, not terminal output.'),
9:('text','Pending Future: Saving (no Saved label)\nSuccessful Future: Saved\nRejected Future: Not saved. Try again.','Expected labels in the isolated save-button lesson. Production saves still require the real repository.'),
15:('text','Demo: simulated, no API key required\nCloud: disabled by default\nCatalog: configuration metadata, never provider keys','Expected catalog and provider-selection behavior. A catalog entry is not a successful connectivity check.'),
16:('text','Starting allowance: 100\nReserve 60 → available 40\nSettle actual 20 → available 80\nRepeat same settlement → available remains 80','Expected integer micro-unit accounting for the provided budget fixture; no paid provider call is made.'),
17:('text','Active owned memory: included\nDisabled / expired / foreign memory: excluded\nSensitive memory without consent: excluded\nStale version edit: conflict','Expected policy-test outcomes. The current app screenshot shows explicit memory CRUD only; automatic extraction/retrieval is still an extension.'),
20:('text','UTF-8 TXT → chunks with immutable version and offsets\nsource[chunk.start:chunk.end] == chunk.text\nBinary / invalid UTF-8 / invalid overlap → rejected','Expected chunking invariants. The supplied parser does not implement PDF, DOCX, XLSX or OCR.'),
21:('text','Retrieve: only authorized workspace chunks\nEmbedding shape mismatch: rejected\nUnknown citation ID: rejected\nInsufficient supporting evidence: do not invent an answer','Expected retrieval/citation checks. This is not a complete document-chat service or a claim that production vectors are indexed.'),
22:('python','elapsed_seconds(start, start + timedelta(minutes=25)) == 1500','Expected result for timezone-aware timestamps. A focus layout alone does not implement calendar, habits or durable focus history.'),
23:('text','Exact approved payload + scope + tool + expiry → allowed once\nChanged payload / foreign workspace / expired / reused → denied','Expected approval gate outcomes. The teaching dataclass must become an atomic durable record before production tool execution.'),
24:('text','Allowed read-only tool → tool_result → succeeded\nUnknown tool → PermissionError\nRepeated actions beyond limit → step budget exhausted\nCancellation before dispatch → cancelled','Expected bounded-loop behavior in the deterministic agent example, not evidence of a durable agent service.'),
25:('text','1 · queued\n2 · running\n3 · succeeded','Illustrative event shape. The pictured widget renders supplied fixtures; no multi-agent service is running.'),
26:('python',"outputs['b'] == 4\nevents[-1]['state'] == 'succeeded'",'Expected values in the provided two-node DAG test. Cycles, missing dependencies and unknown handlers must fail validation.'),
28:('text','Correct unused state + code + unexpired request → accepted once\nWrong state / reused / expired request → rejected\nToken endpoint outside configured host → denied','Expected mocked OAuth test behavior. No real external account is connected by this lesson.'),
29:('text','Allowed server + tool + scope → dispatch through policy\nUnapproved capability or hostile tool instructions → denied','Expected adapter-policy boundary. The Protocol is an interface, not a connected MCP integration.'),
30:('python','rms([1.0, -1.0]) == 1.0\nrms([]) == 0.0','Expected pure RMS results. The display must stay Microphone off when recording=false, regardless of supplied amplitude.'),
31:('json','{"action":"task.create","title":"Read","requires_preview":true}','Expected proposal from parse_command("create task: Read"). It is not yet a saved task; the real command palette currently supports search/navigation.'),
32:('json','{"2026-01-01":1}','Expected UTC aggregate in the supplied completion-event fixture after duplicate/foreign events are excluded. The app does not yet provide historical analytics charts.'),
33:('text','Apply key k, base version 0 → version 1\nReplay identical key/payload → version 1\nSame key, changed payload → rejected\nNew key with stale base version → conflict','Expected in-memory sync-store fixture. Real offline storage, outbox, tombstones and cursor recovery remain to implement.'),
34:('text','Export: complete owned collections, format_version 1\nDeletion: explicit confirmation + password where required\nForeign workspace export: denied','Expected privacy behavior. Use only a disposable demo account for destructive tests; backup retention is separate.'),
35:('text','Ran 34 tests\nOK','Expected Python lesson suite summary for the supplied source. Timing and formatting may differ; mocked HTTP does not verify live external connectivity.'),
36:('text','10 Flutter lesson tests: All tests passed!\n40 application widget tests: All tests passed!','Expected suite totals for the supplied baseline. Run the two packages separately. Native-device and performance verification are separate.'),
37:('text','build/web/index.html\nbuild/web/main.dart.js\nGET /health → {"status":"ok","version":"0.1.0","demo_enabled":true}','Expected local web artifacts and selected actual development health response. This does not prove Docker, native signing or production security.'),
38:('text','Existing / partial screens: backed by real records and controls\nBUILD NEXT screens: not completed services','Expected classification when auditing the 30-screen map. A route or reference layout alone does not complete a feature.'),
39:('text','Hash of supplied file == SHA256_MANIFEST.json entry\nRestore only the chosen source file in a disposable copy\nRerun the relevant checks','Expected recovery procedure. Do not overwrite your private .env or database to restore application code.'),
40:('text','Demo login → workspace loaded\nCreate task → reload → record remains\nComplete task → reload → Completed filter stays checked\nDemo response completes → reload → saved transcript remains','Expected final reconstruction walkthrough. Sample names, dates and task counts can differ; match structure and behavior.'),
}
images={
2:[app_image('auth','Launch result: sign-in','The real app after a fresh launch, before entering the demo workspace.'),app_image('dashboard','After entering the demo','The actual persisted demo workspace. Compare navigation, task queue and contextual panel; counts and dates may differ.')],
4:[app_image('auth','The real sign-in screen','Blank fields and deliberate demo entry; never publish credentials as a checkpoint screenshot.')],
5:[app_image('tasks-open','Before completing a task','Actual app, Open filter: the launch checklist task has not been completed.'),app_image('tasks-completed','After the confirmed save','Actual app, Completed filter: the task is checked and struck through after a successful server write.')],
6:[app_image('dashboard','Shared workspace result','The dashboard reads the same server-backed tasks/projects used by the other views.')],
7:[app_image('dashboard','Desktop layout','Three-panel actual app, with navigation, reading/work area and context.'),app_image('mobile','Phone layout','The same isolated demo on a 390px viewport; navigation and content reflow instead of simply shrinking the desktop.')],
8:[app_image('notes','A retained workspace tab','Actual Knowledge view reached through the shared shell. Verify your own draft and scroll retention separately.')],
9:[widget('save-pending','While the save is pending','Actual isolated Flutter lesson capture with an unresolved Future; Saved is absent.'),widget('save-confirmed','After the lesson save resolves','Actual lesson widget after a successful injected Future. It does not prove a production database write.')],
10:[widget('static-core','Minimal sphere lesson','Actual Flutter lesson renderer in a still capture; rotation must be checked in your running app.'),original('core-space-helix-fixed.png','The production core reference','Actual existing Core space with a Double Helix appearance. A visual style does not enable voice or agent capabilities.')],
11:[widget('project-card','Before opening the lesson project','Actual local lesson fixture card, not a repository-backed production project.'),widget('project-detail','After the shared-element transition','Actual isolated detail route. Production promotion still needs real IDs, authorization, errors and deep links.')],
12:[widget('task-before','Before the lesson save','Actual isolated task widget in its initial position.'),widget('task-saved','After successful confirmation','Actual isolated fixture after its Future resolves, with Saved - completed.'),widget('task-failed','If saving fails','Actual rejected-save fixture. The card remains in progress and the error stays visible.')],
13:[widget('focus-before','Before focus','Actual lesson widget with a draft and visible context.'),widget('focus-after','After entering focus','Actual lesson widget with the same draft and a collapsed context panel. This is a layout lesson, not saved focus history.')],
14:[app_image('assistant-saved','After the response finishes','Actual app with a completed, persisted deterministic Demo response. Demo is explicitly simulated; no external AI account is connected.')],
15:[app_image('assistant-saved','Provider selection in the real app','Demo is selected and labeled simulated. This frame is not evidence that an external model is reachable.')],
17:[app_image('memory','Existing Memory Center reference','Actual explicit-memory editor in the baseline. The new policy code does not automatically implement extraction, expiry UI or semantic retrieval.')],
18:[app_image('notes','Your Markdown workspace','Actual app notes stored in the isolated demo.'),original('note-expanded.png','Expanded-note reference','Actual previously recorded app note expansion. This is a separate demo record, not a before/after comparison with the first screenshot.')],
19:[original('constellation-final.png','Actual membership graph','Existing graph edges represent workspace membership, not verified semantic similarity.'),widget('relationship-fixture','Explicit relationship lesson','Actual Flutter widget with supplied fixture nodes and edges; no semantic inference is claimed.')],
25:[widget('timeline-fixture','Timeline rendering','Actual lesson widget rendering provided fixture events, not a running agent service.')],
27:[widget('workflow-before','Before moving a node','Actual isolated editor fixture. It does not execute scheduled workflows.'),widget('workflow-after','After dragging the node','Actual Flutter lesson after a timed pointer drag; the connection follows the new node position.')],
30:[widget('microphone-off','When the microphone is off','Actual lesson capture with recording=false. It does not record or transcribe audio.')],
31:[app_image('search','The real command palette','Actual authorized workspace search for launch. Natural-language action execution is still an extension.')],
34:[app_image('privacy','Privacy controls in the real app','Actual settings after scrolling to export/audit controls. Account deletion and retention need their documented confirmations and limits.')],
36:[widget('save-pending','Pending-save regression state','Actual lesson fixture; use tests to verify that Saved is absent.'),widget('task-failed','Failed-save regression state','Actual lesson fixture showing the unchanged task and error.')],
37:[app_image('dashboard','A successful local web build','The actual web foundation you should be able to open. This photo does not certify a production deployment.')],
40:[app_image('dashboard','Your final workspace','The real baseline dashboard; exact names, dates and totals depend on your records.'),app_image('tasks-completed','Task persistence result','The real Completed filter with a checked server-backed task.'),app_image('assistant-saved','Conversation persistence result','A completed deterministic Demo conversation stored by the real app.')],
}
common={
1:['Do not mix the older source-context ZIP with this corrected web pack.','Run commands in project_reference, not in the sibling code_examples folder.'],
2:['A changed compiled API_URL requires a new Flutter web build.','The frontend browser origin must exactly match the API allowlist, including port.'],
4:['An account selected in the UI does not replace server session validation.','Do not put refresh secrets in URLs, notes or browser screenshots.'],
5:['Do not move a failed or stale write into Done.','Always pass the expected server version and check workspace ownership.'],
7:['Do not hide essential actions just to make a phone screenshot fit.','Check enlarged text as well as one fixed screen width.'],
9:['Do not wait for animation before starting the save.','Do not display a success check until the real Future succeeds.'],
10:['A still image cannot verify rotation or frame rate.','Stop ticks offscreen, in inactive routes, in the background and under reduced motion.'],
11:['A Hero animation is not a backend project-detail implementation.','Use unique tags and preserve the back stack.'],
12:['A visually moved card is not proof the server saved it.','On conflict/failure keep the old state and offer recovery.'],
13:['Do not recreate the editor when panels collapse.','A layout toggle is not a durable focus timer.'],
14:['A disconnected stream must not be treated as a completed answer.','Do not label deterministic Demo output as live model reasoning.'],
18:['Do not truncate stored Markdown when collapsing a preview.','A numeric concurrency version is not a full note-history archive.'],
19:['Do not invent graph edges to make a screenshot look interesting.','Label fixture relationships and membership edges accurately.'],
28:['A mocked exchange or saved form is not a Connected account.','Reject wrong/expired/reused state and unapproved destinations.'],
30:['Do not animate Listening from random samples in the real app.','Ask for microphone permission only at a direct user recording action.'],
34:['Do not use a capped dashboard snapshot as the complete export.','Live database deletion does not establish backup/provider deletion.'],
37:['Do not use a source screenshot as evidence that hosted CI or containers ran.','Never delete Docker volumes just to restart a development service.'],
40:['Matching the screenshot does not replace persistence and permission checks.','Future service layouts must stay labeled until their implementation works.'],
}
results={}
for l in course['lessons']:
    n=l['id'];gallery=images.get(n,[])
    if gallery:
        all_widgets=all(x['kind']=='Isolated lesson widget' for x in gallery)
        title='Your lesson app should look like this' if all_widgets else 'Your app should look like this'
        scope='These are actual isolated Flutter lesson widgets. They are not completed production services.' if all_widgets else 'These are real app captures with labeled demo records. Compare the layout and behavior; your names, dates, counts and theme can differ.'
    else:
        title='Expected result after this lesson'
        scope='This step validates code, configuration or a backend contract. It may not visibly change the app; use the output and checks below.'
    expected=outputs.get(n)
    results[str(n)]={'title':title,'scope':scope,'images':gallery,'checks':l['challenge']['tasks'],
        'mistakes':common.get(n,[l['challenge']['hint'],'Use the complete source file with its imports, not an excerpt pasted as a duplicate implementation.']),
        'output':{'language':expected[0],'text':expected[1],'caption':expected[2]} if expected else None,
        'compareNote':'An image is a reference, not automatic grading. Verify your own local result before checking a course checkpoint.'}
assert len(results)==40
(APP/'milestones.json').write_text(json.dumps(results,indent=2)+'\n')
print('Authored',len(results),'expected-result sections with',sum(len(x['images']) for x in results.values()),'screenshot placements.')
