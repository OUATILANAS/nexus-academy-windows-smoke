import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createTranslator,languages,validLanguage} from '../src/i18n.mjs';
const course=JSON.parse(readFileSync(new URL('../dist/course.json',import.meta.url)));
for(const language of ['fr','ar']){
 const catalog=JSON.parse(readFileSync(new URL(`../src/locales/${language}.json`,import.meta.url)));
 test(`${language}: every lesson has translated beginner instructions and quiz with unchanged option order`,()=>{
  assert.equal(catalog.lessons.length,40);assert.equal(catalog.quizzes.length,40);
  course.lessons.forEach((l,i)=>{assert.ok(catalog.lessons[i][0]);assert.equal(catalog.lessons[i][1].length,l.simpleSteps.length);assert.ok(catalog.lessons[i][1].every(x=>typeof x==='string'&&x.length>20));assert.ok(catalog.quizzes[i].question);assert.equal(catalog.quizzes[i].options.length,l.challenge.options.length);assert.ok(catalog.quizzes[i].options[l.challenge.answer]);});
 });
 test(`${language}: translate authored UI and course titles while retaining paths and command bytes`,()=>{
  const t=createTranslator(language,catalog,course);
  assert.notEqual(t('Get the files'),'Get the files');assert.notEqual(t(course.lessons[20].title),course.lessons[20].title);
  assert.equal(t('project_reference/services/api/main.py'),'project_reference/services/api/main.py');
  assert.equal(t('flutter build web --release'),'flutter build web --release');
  assert.notEqual(t('Lesson 02 of 40 · 5 checkpoints'),'Lesson 02 of 40 · 5 checkpoints');
  assert.notEqual(t('Download lesson files (7)'),'Download lesson files (7)');
  assert.equal(t('<script>alert(1)</script>'),'<script>alert(1)</script>');
 });
}
test('language selection validates untrusted input and sets only Arabic to RTL',()=>{
 assert.equal(validLanguage('xx'),'en');assert.equal(validLanguage('__proto__'),'en');assert.equal(languages.ar.dir,'rtl');assert.equal(languages.fr.dir,'ltr');assert.equal(createTranslator('en')('Any text'),'Any text');
});
