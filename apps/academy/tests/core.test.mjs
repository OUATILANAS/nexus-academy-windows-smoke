import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { freshProgress, normalizeProgress, canComplete, finishLesson, reconcile, parseRoute, escapeHtml, safeMaterial, studentReferenceCode } from '../src/core.mjs';
const course = JSON.parse(readFileSync(new URL('../dist/course.json',import.meta.url)));
function ready(lesson,state) {
  for (const c of lesson.checkpoints) state.checkpoints[c.id] = true;
  lesson.challenge.tasks.forEach((_,i) => state.tasks[`${lesson.id}:${i}`] = true);
  state.answers[lesson.id] = {choice:lesson.challenge.answer,checked:true};
  return state;
}
test('every guide chapter has a substantive challenge, files, quiz and PDF anchor', () => {
  assert.equal(course.lessons.length,40);
  assert.equal(course.lessons.reduce((n,l) => n+l.checkpoints.length,0),201);
  for (const l of course.lessons) {
    assert.ok(l.files.length); assert.equal(l.challenge.tasks.length,3);
    assert.equal(l.challenge.options.length,3); assert.ok(l.challenge.explanation);
    assert.ok(l.challenge.answer >=0 && l.challenge.answer <3);
    assert.ok(l.pdfPage > 1 && l.pdfPage <=162);
  }
});
test('all lessons and files are unlocked independently of state', () => {
  const state = freshProgress(course);
  for(const lesson of course.lessons) assert.equal(parseRoute(`#/lesson/${lesson.id}`,course).id,lesson.id);
  assert.equal(Object.keys(state.completed).length,0);
  assert.equal(parseRoute('#/files',course).page,'files');
});
test('a quiz alone or checkpoints alone cannot complete a lesson', () => {
  const l=course.lessons[0],s=freshProgress(course);
  assert.throws(() => finishLesson(l,s));
  s.answers[l.id]={choice:l.challenge.answer,checked:true};
  assert.equal(canComplete(l,s),false);
  ready(l,s); assert.equal(canComplete(l,s),true);
  delete s.tasks[`${l.id}:0`]; assert.equal(canComplete(l,s),false);
});
test('wrong or unchecked answer cannot complete a lesson', () => {
  const l=course.lessons[1],s=ready(l,freshProgress(course));
  s.answers[l.id].choice=(l.challenge.answer+1)%3; assert.equal(canComplete(l,s),false);
  s.answers[l.id]={choice:l.challenge.answer,checked:false}; assert.equal(canComplete(l,s),false);
});
test('valid completion survives export/import with notes', () => {
  const l=course.lessons[0]; let s=ready(l,freshProgress(course));
  s.notes[1]='Local build output <script> is just text';
  s=finishLesson(l,s,'2026-11-26T12:00:00Z');
  const restored=normalizeProgress(JSON.parse(JSON.stringify(s)),course);
  assert.equal(restored.completed[1],s.completed[1]); assert.equal(restored.notes[1],s.notes[1]);
});
test('unchecking a requirement reopens a completed lesson', () => {
  const l=course.lessons[0];const s=finishLesson(l,ready(l,freshProgress(course)));
  delete s.checkpoints[l.checkpoints[0].id];reconcile(l,s);assert.equal(s.completed[1],undefined);
});
test('import rejects mismatched course and malformed schema', () => {
  assert.throws(() => normalizeProgress({},course));
  assert.throws(() => normalizeProgress({...freshProgress(course),courseVersion:'different'},course));
});
test('unearned completion, unknown keys and invalid answers are removed on import', () => {
  const s=freshProgress(course);s.completed[1]='2026-11-26';s.completed[999]='2026-11-26';
  s.checkpoints['fake']=true;s.answers[1]={choice:99,checked:true};s.notes[999]='foreign';
  const restored=normalizeProgress(s,course);
  assert.deepEqual(restored.completed,{});assert.equal(restored.checkpoints.fake,undefined);
  assert.equal(restored.answers[1],undefined);assert.equal(restored.notes[999],undefined);
});
test('all 40 chapters can be completed independently with valid requirements', () => {
  let s=freshProgress(course);
  for(const l of course.lessons) s=finishLesson(l,ready(l,s));
  assert.equal(Object.keys(normalizeProgress(s,course).completed).length,40);
});
test('routes reject invalid and out-of-range lessons', () => {
  for(const hash of ['#/lesson/0','#/lesson/900','#/lesson/x','#/unknown'])assert.equal(parseRoute(hash,course).id,1);
});
test('untrusted notes/code are escaped and unsafe asset paths are rejected', () => {
  assert.equal(escapeHtml('<script>"&'), '&lt;script&gt;&quot;&amp;');
  for(const path of ['../.env','/etc/passwd','https://evil.test/x','a\\b','a\u0000b'])assert.throws(() => safeMaterial(path));
  assert.equal(safeMaterial('project_reference/.env.example'),'materials/project_reference/.env.example');
});

test('every lesson has an actionable result comparison without changing completion requirements', () => {
  for (const l of course.lessons) {
    assert.ok(l.outcome.title);
    assert.ok(l.outcome.scope);
    assert.equal(l.outcome.checks.length,3);
    assert.ok(l.outcome.mistakes.length>=2);
    assert.ok(l.outcome.images.length || l.outcome.output);
    assert.equal(canComplete(l,ready(l,freshProgress(course))),true);
  }
});
test('result screenshots resolve to verified assets and retain honest capture labels', () => {
  const known = new Map(course.milestoneAssets.map(a=>[a.url,a]));
  let count=0;
  for (const l of course.lessons) for (const p of l.outcome.images) {
    count++;
    assert.ok(known.has(p.url));
    assert.equal(known.get(p.url).sha256,p.sha256);
    assert.ok(['Actual app screenshot','Isolated lesson widget'].includes(p.kind));
    assert.ok(p.caption && p.provenance);
  }
  assert.equal(count,39);
});

test('home and section links are additive while historical lesson routes remain stable', () => {
  for(const hash of ['', '#', '#/']) assert.deepEqual(parseRoute(hash,course),{page:'home'});
  for(const section of ['files','steps','expected','verify','instructions','code','challenge']) {
    assert.deepEqual(parseRoute(`#/lesson/2?s=${section}`,course),{page:'lesson',id:2,section});
    assert.deepEqual(parseRoute(`#/lesson/2/${section}`,course),{page:'lesson',id:2,section});
  }
  for(const l of course.lessons) assert.deepEqual(parseRoute(`#/lesson/${l.id}`,course),{page:'lesson',id:l.id});
});

test('Windows project Python commands retain every path separator and copyable byte', () => {
 const b={language:'bash',code:'python -m alembic upgrade head\npython -m alembic check'};
 assert.equal(studentReferenceCode(b,'windows'),String.raw`.\.venv\Scripts\python.exe -m alembic upgrade head`+'\n'+String.raw`.\.venv\Scripts\python.exe -m alembic check`);
 assert.equal(studentReferenceCode(b,'mac'),'.venv/bin/python -m alembic upgrade head\n.venv/bin/python -m alembic check');
 assert.equal(studentReferenceCode({language:'python',code:'python = "source"'},'windows'),'python = "source"');
});
