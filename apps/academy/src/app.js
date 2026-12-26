import { languages, validLanguage, createTranslator } from './i18n.mjs';
import { freshProgress, normalizeProgress, canComplete, finishLesson, reconcile, parseRoute,
  escapeHtml as e, safeMaterial as validateMaterial, formatBytes, studentReferenceCode } from './core.mjs';

const icons = {
 home:'<path d="m3 10 9-7 9 7v10H3Z"/><path d="M9 20v-7h6v7"/>',
 search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',
 moon:'<path d="M20 14a8 8 0 0 1-10-10 8 8 0 1 0 10 10Z"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1"/>',
 menu:'<path d="M4 6h16M4 12h16M4 18h16"/>', close:'<path d="m6 6 12 12M6 18 18 6"/>',
 check:'<path d="m5 12 4 4 10-10"/>', box:'<rect x="4" y="4" width="16" height="16" rx="3"/>',
 download:'<path d="M12 3v12m-4-4 4 4 4-4M4 16v5h16v-5"/>',
 book:'<path d="M12 5v16M3 4c3-1 6-1 9 1 3-2 6-2 9-1v15c-3-1-6-1-9 1-3-2-6-2-9-1Z"/>',
 folder:'<path d="M3 7V4h7l2 3h9v13H3Z"/>',file:'<path d="M5 3h9l5 5v13H5Z"/><path d="M14 3v6h5M8 13h8M8 17h6"/>',
 chevron:'<path d="m9 6 6 6-6 6"/>',left:'<path d="m15 6-6 6 6 6"/>',
 target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><path d="M12 10v4m-2-2h4"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v1"/>',
 copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V4H4v12h4"/>',
 code:'<path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-14-2 16"/>',
};
const icon = name => `<svg class="nexus-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.file}</svg>`;
const $ = s => document.querySelector(s);
let course, state, route, fileFilter = 'all', fileQuery = '', lastFocus,
  toastTimer, storageAvailable = true;
const storageKey = 'nexus-academy-progress-v1';
const expandedGroups = new Set();
let language='en', catalogs={},translateText=text=>String(text);
try { language=validLanguage(localStorage.getItem('nexus-academy-language')); } catch {}
function languageSelector() {
  return `<label class="language-control"><span class="sr-only">Language</span><select data-language aria-label="Language">${Object.entries(languages).map(([id,l])=>`<option value="${id}" lang="${id}" ${language===id?'selected':''}>${l.name}</option>`).join('')}</select></label>`;
}
function localizedSteps(lesson) { return language==='en'?lesson.simpleSteps:catalogs[language].lessons[lesson.id-1][1]; }
function referenceNote() { return language==='en'?'':`<div class="translation-note"><strong>${e(translateText('Original technical reference (English)'))}</strong><p>${e(translateText('The detailed guide, checkpoint wording, exercises and screenshots retain the original English. Beginner steps, quiz questions and the website interface are translated. Commands and filenames stay unchanged.'))}</p></div>`; }
const staticEnglish=new Map();
function applyLanguage() {
  for(const [node,text] of staticEnglish){if(node.isConnected){if(node.nodeType===Node.TEXT_NODE)node.nodeValue=text;}}
  document.querySelectorAll('[data-i18n-attribute]').forEach(el=>{for(const [key,value] of Object.entries(JSON.parse(el.dataset.i18nAttribute)))el.setAttribute(key,value);});
  document.documentElement.lang=language;document.documentElement.dir=languages[language].dir;
  translateText=createTranslator(language,catalogs[language],course);
  document.querySelectorAll('[data-language]').forEach(el=>el.value=language);
}
function translateUI(root=document.body) {
  if(language==='en')return;
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const nodes=[];
  while(walker.nextNode())nodes.push(walker.currentNode);
  for(const node of nodes){if(!node.parentElement||node.parentElement.closest('script,style,pre,code,textarea,select,[data-original],.file-path,.file-breadcrumb,.tree-file,.file-name,.file-preview-meta'))continue;const translated=translateText(node.nodeValue);if(translated!==node.nodeValue)node.nodeValue=translated;}
  const elements=root.nodeType===Node.ELEMENT_NODE?[root,...root.querySelectorAll('*')]:[];
  for(const el of elements){if(el.closest('[data-original],pre,code,option'))continue;for(const attr of ['aria-label','placeholder','title','alt'])if(el.hasAttribute(attr)){const text=el.getAttribute(attr),translated=translateText(text);if(text!==translated)el.setAttribute(attr,translated);}}
}
let translating=false;
const translationObserver=new MutationObserver(records=>{
  if(translating||language==='en')return;translating=true;
  for(const record of records){if(record.type==='childList')for(const node of record.addedNodes){if(node.nodeType===Node.ELEMENT_NODE)translateUI(node);else if(node.nodeType===Node.TEXT_NODE&&node.parentElement)translateUI(node.parentElement);}else if(record.type==='characterData'&&record.target.parentElement)translateUI(record.target.parentElement);else if(record.type==='attributes')translateUI(record.target);}
  translating=false;
});

let theme = 'light';
try { theme = localStorage.getItem('nexus-academy-theme') || 'light'; } catch {}
function applyTheme() {
  document.documentElement.dataset.theme = theme;
  $('#theme-button').innerHTML = icon(theme === 'light' ? 'moon' : 'sun');
  $('#theme-button').setAttribute('aria-label', translateText(`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`));
}
applyTheme();
$('#menu-button').innerHTML = icon('menu');
$('.search-icon').innerHTML = icon('search');
$('.search-trigger kbd').textContent=/Mac|iPhone|iPad/.test(navigator.userAgentData?.platform||navigator.platform)?'⌘ K':'Ctrl K';
document.querySelectorAll('.close-dialog').forEach(b => b.innerHTML = icon('close'));
$('#theme-button').addEventListener('click', () => { theme = theme === 'light' ? 'dark' : 'light'; applyTheme(); try { localStorage.setItem('nexus-academy-theme', theme); } catch {} });
function toast(message) {
  message=translateText(message);
  clearTimeout(toastTimer); const t = $('#toast'); t.textContent = message; t.hidden = false;
  toastTimer = setTimeout(() => t.hidden = true, 3500);
}
function save() {
  try { localStorage.setItem(storageKey, JSON.stringify(state)); storageAvailable = true; }
  catch { storageAvailable = false; $('#storage-warning').hidden = false; $('#storage-warning').textContent = 'Browser storage is unavailable. Your progress stays in this tab only; export it before leaving.'; }
}
const phoneLayout = window.matchMedia('(max-width:1023px)');
phoneLayout.addEventListener('change', () => openDrawer(false));
function openDrawer(open) {
  document.body.classList.toggle('drawer-open', open);
  $('#menu-button').setAttribute('aria-expanded', String(open));
  $('#menu-button').setAttribute('aria-label', translateText(open ? 'Close curriculum' : 'Open curriculum'));
  $('#drawer-scrim').hidden = !open;
  $('#sidebar').inert = phoneLayout.matches && !open;
  $('#main').inert = phoneLayout.matches && open;
  $('.top-actions').inert = phoneLayout.matches && open;
  if (open) $('#sidebar a').focus();
}
$('#menu-button').onclick = () => openDrawer(!document.body.classList.contains('drawer-open'));
$('#drawer-scrim').onclick = () => { openDrawer(false); $('#menu-button').focus(); };
function safeMaterial(path) {
  validateMaterial(path);
  const file = course.files.find(f => f.path === path);
  if (!file || !/^files\/[a-f0-9]{64}\.[a-z0-9]+$/.test(file.url)) throw new Error('Unknown course asset');
  return file.url;
}
function fileFor(path) { return course.files.find(f => f.path === path); }
function currentLesson() { return course.lessons.find(l => l.id === route.id); }
function progressCount(lesson) { return lesson.checkpoints.filter(c => state.checkpoints[c.id]).length; }
function completedCount() { return Object.keys(state.completed).length; }
function kindTag(l) {
  const kind = l.kind === 'Extension lab' ? 'lab' : l.kind === 'Reference' ? 'ref' : 'core';
  return `<span class="lesson-tag ${kind}" title="${kind==='lab'?'Extension lab: optional, needs extra services':kind==='ref'?'Reference material':'Core path: runnable web foundation'}">${kind.toUpperCase()}</span>`;
}
function statusIcon(l) {
  const done=!!state.completed[l.id], started=progressCount(l)>0;
  return `<svg class="status-icon ${done?'done':''}" width="16" height="16" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7" fill="${done?'currentColor':'none'}" stroke="currentColor" stroke-width="1.5"/>${done?'<path d="m6 10 3 3 5-6" fill="none" stroke="var(--surface)" stroke-width="1.5"/>':started?'<path d="M10 3a7 7 0 0 1 0 14Z" fill="currentColor"/>':''}</svg><span class="sr-only">${done?'Completed':started?'In progress':'Not started'}</span>`;
}
function progressRing(count,total=40,size=20) {
  return `<svg class="progress-ring" width="${size}" height="${size}" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="16" fill="none" stroke="var(--line-strong)" stroke-width="4"/><circle cx="20" cy="20" r="16" fill="none" stroke="var(--done)" stroke-width="4" stroke-dasharray="${count/total*100.53} 100.53" transform="rotate(-90 20 20)"/></svg>`;
}
const moduleOutcomes = ['Run, secure and navigate the local web app.', 'Build procedural motion that follows real events.', 'Explore inference, memory and grounded document answers.', 'Learn bounded agents, approvals and workflow execution.', 'Extend voice, search, analytics and offline behavior.', 'Test, troubleshoot and plan the next working feature.'];
function renderSidebar() {
  const sc = $('#sidebar').scrollTop, id=route.page==='lesson'?route.id:null;
  $('#header-progress').innerHTML=`${progressRing(completedCount())}<span dir="ltr">${completedCount()} / 40</span>`;
  $('#sidebar-content').innerHTML=`<div class="sidebar-top"><a class="sidebar-link ${route.page==='home'?'active':''}" href="#/" aria-label="Academy home">${icon('home')}<span>Academy home</span></a><a class="sidebar-link ${route.page==='curriculum'?'active':''}" href="#/curriculum" aria-label="Course overview">${icon('book')}<span>Course overview</span></a><a class="sidebar-link ${route.page==='files'?'active':''}" href="#/files" aria-label="Files & resources">${icon('folder')}<span>Files & resources</span></a></div>
  ${course.groups.map((group,i)=>{const ls=course.lessons.filter(l=>l.group===group),open=expandedGroups.has(group)||ls.some(l=>l.id===id);return `<section class="curriculum-group"><button class="module-toggle" data-group="${i}" aria-expanded="${open}" aria-controls="module-${i}"><span class="module-number">${String(i+1).padStart(2,'0')}</span><span class="module-name">${e(group)}</span><span class="module-count">${ls.filter(l=>state.completed[l.id]).length}/${ls.length}</span>${icon('chevron')}</button><div id="module-${i}" ${open?'':'hidden'}>${ls.map(l=>`<a class="lesson-link ${l.id===id?'active':''}" ${l.id===id?'aria-current="page"':''} href="#/lesson/${l.id}">${statusIcon(l)}<span class="lesson-number">${String(l.id).padStart(2,'0')}</span><span class="lesson-link-title">${e(l.title)}</span>${l.kind==='Web foundation'?'':kindTag(l)}</a>`).join('')}</div></section>`}).join('')}
  <div class="sidebar-footer">${languageSelector()}<p>All lessons and files are unlocked.</p><button class="button-ghost" data-action="export">${icon('download')}<span>Export progress</span></button><button class="button-ghost" data-action="import">Import progress</button><button class="button-ghost drawer-theme" data-action="theme">${icon(theme==='light'?'moon':'sun')}Switch theme</button></div>`;
  $('#sidebar').scrollTop=sc;
}

function inline(text) {
  return e(text).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(https:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener">$1</a>');
}
document.addEventListener('error', event => {
  if (!(event.target instanceof HTMLImageElement)) return;
  const image = event.target;
  if (image.closest('figure')?.querySelector('.image-recovery')) return;
  const note = document.createElement('p'); note.className = 'image-recovery';
  const label = document.createElement('span'); label.textContent = 'This image could not load. ';
  const retry = document.createElement('button'); retry.className = 'inline-link'; retry.textContent = 'Retry image';
  retry.onclick = () => { const url = new URL(image.src); url.searchParams.set('retry', Date.now()); image.src = url.href; note.remove(); };
  note.append(label, retry); image.closest('figure')?.append(note);
}, true);
function highlightCode(code) {
  const pattern=/("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`[^`]*`)|(#.*|\/\/[^\n]*)|\b(import|from|as|class|def|async|await|return|if|else|elif|for|while|try|except|throw|const|let|final|void|new|true|false|null|None|True|False|export|function|extends|with|yield|in|raise|assert)\b|\b(\d+(?:\.\d+)?)\b/g;
  let html='',offset=0;
  for(const match of code.matchAll(pattern)){html+=e(code.slice(offset,match.index));html+=`<span class="${match[1]?'token-string':match[2]?'token-comment':match[3]?'token-keyword':'token-number'}">${e(match[0])}</span>`;offset=match.index+match[0].length;}
  return html+e(code.slice(offset));
}
function codeBlock(code, language, label) {
  return `<div class="code-block"><div class="code-toolbar"><span>${e(label || language || 'Code')}</span><button data-copy="${e(encodeURIComponent(code))}" aria-label="Copy ${e(label || language || 'code')}">${icon('copy')}Copy</button></div><pre><code class="language-${e(language || 'text')}">${highlightCode(code)}</code></pre></div>`;
}
function markdown(text, lesson) {
  const lines = text.split('\n'); let html = '', paragraph = [], i = 0;
  const flush = () => { if (paragraph.length) { html += `<p>${inline(paragraph.join(' '))}</p>`; paragraph = []; } };
  while (i < lines.length) {
    const line = lines[i].trim();
    if (line.startsWith('```')) {
      flush(); const language = line.slice(3); const block = []; i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) block.push(lines[i++]);
      html += codeBlock(block.join('\n'), language, language === 'bash' ? 'Terminal · check the working directory above' : language || 'Code'); i++; continue;
    }
    const image = /^!\[([^\]]*)\]\(([^)]+)\)$/.exec(line);
    if (image) {
      flush(); const src = safeMaterial(image[2]); const step = /^Step (\d+\.\d+)/.exec(image[1]);
      if (step) html += `<figure class="checkpoint-figure"><button class="image-button" data-image="${e(src)}" data-caption="${e(image[1])}" aria-label="Enlarge checkpoint ${e(step[1])}" style="background:transparent;padding:0;width:100%"><img src="${e(src)}" loading="eager" alt="${e(image[1])}" width="1440" height="380"></button><figcaption>${e(image[1])}</figcaption><button class="step-mark" data-check="${e(step[1])}" aria-pressed="${!!state.checkpoints[step[1]]}">${icon(state.checkpoints[step[1]] ? 'check' : 'box')}<span>${state.checkpoints[step[1]] ? 'Checkpoint checked' : 'I verified this on my machine'}</span></button></figure>`;
      else html += `<figure class="result-figure"><button data-image="${e(src)}" data-caption="${e(image[1])}" aria-label="Enlarge ${e(image[1])}"><img src="${e(src)}" loading="eager" alt="${e(image[1])}"></button><figcaption>${e(image[1])}</figcaption></figure>`;
      i++; continue;
    }
    if (/^#{2,3} /.test(line)) { flush(); const level = line.startsWith('###') ? 3 : 2; html += `<h${level}>${inline(line.replace(/^#+ /,''))}</h${level}>`; i++; continue; }
    const numbered = /^(\d+)\. (.+)/.exec(line);
    if (numbered) { flush(); html += `<ol start="${numbered[1]}"><li>${inline(numbered[2])}</li></ol>`; i++; continue; }
    if (line.startsWith('- ')) { flush(); const items = []; while (i < lines.length && lines[i].trim().startsWith('- ')) items.push(`<li>${inline(lines[i++].trim().slice(2))}</li>`); html += `<ul>${items.join('')}</ul>`; continue; }
    if (!line) flush(); else paragraph.push(line); i++;
  }
  flush(); return html;
}
function lessonSubtitle(l) {
  if(language!=='en')return catalogs[language].lessons[l.id-1][2];
  const m = /## (?:Goal and file placement|Requirements and target)\n([^\n]+)/.exec(l.markdown);
  if (l.id === 1) return 'Start with the matching source files. Build the exact local web foundation, then explore each subsystem at your own pace.';
  if (l.id === 2) return 'One folder. One start command. Then check that your task and demo response are saved.';
  return m ? m[1].split('. ')[0] + '.' : l.challenge.deliverable;
}
function scopeNote(l) {
  return l.kind === 'Extension lab' ? `<div class="scope-note">${icon('info')}<div><strong>Extension lab.</strong> The supplied lesson code teaches this behavior. It does not install a completed production service into NEXUS AI. Follow the integration limits below.</div></div>` : '';
}
let sectionObserver, completionObserver, filePreviewSequence=0, selectedFile=null, curriculumFilter='all';
const sectionNames=[['files','1 Files'],['steps','2 Steps'],['expected','3 Expected result'],['verify','4 Verify']];
const aliases={instructions:'steps',expected:'expected',result:'expected',code:'files',challenge:'verify',files:'files',steps:'steps',verify:'verify'};
function sectionNav(className='section-chips') {
  return `<nav class="${className}" aria-label="Lesson sections">${sectionNames.map(([id,label])=>`<a href="#/lesson/${route.id}?s=${id}" data-section="${id}">${label}</a>`).join('')}</nav>`;
}
let studentSystem=/Win/.test(navigator.platform)?'windows':'mac';
function setupGuide(lesson) {
  if(lesson.id===1)return `<div class="start-check"><h3>You are ready for lesson 2 when…</h3><p>You can see START_NEXUS.py and project_reference in the same extracted folder.</p><a class="button-secondary" href="#/lesson/2">Next: start the app</a></div>`;
  return `<details class="setup-help"><summary>Something went wrong?</summary><ul><li>Python not found: install Python 3.12 and reopen the terminal.</li><li>Flutter not found: finish installing Flutter and reopen the terminal.</li><li>File not found: open the folder containing START_NEXUS.py, not project_reference.</li><li>Port in use: press Ctrl+C in the terminal from your previous NEXUS launch. Leave unrelated servers alone.</li><li>PowerShell scripts disabled: use START_WINDOWS.bat or py -3.12 START_NEXUS.py. No policy change is needed.</li><li>The page remains after stopping: check http://localhost:18080/health. A cached interface does not mean the server is running.</li><li>Wrong Flutter version: install 3.32.8 and correct PATH before retrying.</li><li>Other error: read the last error, fix the named problem and run the same start command again.</li></ul></details>`;
}
function studentStepExtra(lesson,index){
 if(lesson.id!==2)return '';
 if(index===0)return `<p><a href="https://www.python.org/downloads/release/python-31212/" target="_blank" rel="noopener">Install Python 3.12</a> · <a href="https://docs.flutter.dev/install" target="_blank" rel="noopener">Install Flutter</a> (<a href="https://docs.flutter.dev/install/archive" target="_blank" rel="noopener">Flutter 3.32.8 archive</a>)</p><p class="meta">On Windows, select Add python.exe to PATH during installation. Then close and reopen your terminal.</p>`;
 if(index===2)return `<label class="system-label">Your computer<select id="student-system" data-system><option value="windows" ${studentSystem==='windows'?'selected':''}>Windows</option><option value="mac" ${studentSystem==='mac'?'selected':''}>macOS / Linux</option></select></label><div id="student-command">${starterCommand()}</div>`;
 return '';
}
function referenceCode(block){return studentReferenceCode(block,studentSystem);}
function starterCommand(){return `<p>${studentSystem==='windows'?'Windows: extract the whole ZIP to C:\\NEXUS, then double-click START_WINDOWS.bat. No PowerShell activation is needed.':'Mac: double-click START_MAC.command in the extracted folder.'}</p><p>Or run this command in that folder:</p>`+codeBlock(studentSystem==='windows'?'py -3.12 START_NEXUS.py':'python3.12 START_NEXUS.py',studentSystem==='windows'?'powershell':'bash','Start NEXUS — one command');}
function renderLesson() {
  const l=currentLesson();state.lastLesson=l.id;save();
  $('#main').innerHTML=`<div class="workspace lesson-workspace route-enter"><nav class="breadcrumb" aria-label="Breadcrumb"><a href="#/curriculum">Course</a><span>/</span><span>${e(l.group)}</span><span>/ Lesson ${String(l.id).padStart(2,'0')}</span><a class="pdf-link" href="${course.pdf.url}#page=${l.pdfPage}" target="_blank" rel="noopener">PDF p.${l.pdfPage} ↗</a></nav>
  <header class="lesson-heading"><div class="lesson-meta">${kindTag(l)}<span>Lesson ${String(l.id).padStart(2,'0')} of 40 · ${l.checkpoints.length} checkpoints</span><span id="completed-badge" class="lesson-tag done" ${state.completed[l.id]?'':'hidden'}>Completed</span></div><h1>${e(l.title)}</h1><p class="lede">${e(lessonSubtitle(l))}</p></header>
  <div class="goal-card"><h2>Goal</h2><p>${e(language==='en'?l.challenge.deliverable:catalogs[language].lessons[l.id-1][2])}</p><div class="course-progress"><span id="goal-fill"></span></div><span id="goal-count" class="meta"></span></div>
  ${sectionNav()}<div class="beginner-route"><strong>Start here: lessons 1 and 2</strong><p>Get the app running first. Then study one core lesson at a time. Extension labs are optional.</p></div>${referenceNote()}
  <section id="section-files" class="lesson-section"><h2><span class="section-number">1</span>Get the files</h2><a id="lesson-download" class="button-primary" href="${l.project?l.project.url:l.id<=2?(course.starter||course.source).url:l.pack}" download>${icon('download')}${l.project?'Download complete project folder (ZIP)':l.id<=2?'Download student starter':'Download lesson files ('+l.files.length+')'}</a>${l.project?`<p class="meta">Complete app and lesson guides. Extract the ZIP, then open START_WINDOWS.bat on Windows or START_MAC.command on Mac. Run one copy at a time.</p><a id="reference-download" class="button-secondary" href="${l.pack}" download>Download reference files only</a>`:''}<p class="meta">${l.project?'Each lesson project is an independent copy of the same verified app. Your data stays in the folder you run.':l.id<=2?'Already downloaded it in lesson 1? Keep that same folder. No need to download it again.':'Lesson files are selected references. Start with the student starter for a runnable app.'}</p><details class="reference-files"><summary>Reference files for this lesson (optional)</summary><div class="lesson-files">${l.files.map(path=>fileRow(fileFor(path))).join('')}</div></details></section>
  <section id="section-steps" class="lesson-section"><h2><span class="section-number">2</span>Steps</h2>${scopeNote(l)}<button class="button-ghost" data-action="glossary">New to these words?</button>
  <ol class="simple-steps">${localizedSteps(l).map((text,i)=>`<li><span class="step-index">${String(i+1).padStart(2,'0')}</span><div><p>${e(text.replace('using the button below','using the source link above').replace(/Open Code & files\./g,'Use the command blocks below.'))}</p>${studentStepExtra(l,i)}</div></li>`).join('')}</ol>
  ${l.id<=2?setupGuide(l):l.blocks.length?`<details class="advanced-code"><summary>Code reference — open when you need it</summary><h3>Code and commands</h3><p>Run the student starter once before using advanced Python commands. Open a terminal in project_reference. The command blocks below use the project Python directly; no PowerShell activation is required.</p>${l.blocks.map((b,i)=>`<div id="snippet-${i}"><h3 data-original lang="en" dir="ltr">${e(b.title)}</h3>${codeBlock(referenceCode(b),b.language,b.title)}</div>`).join('')}</details>`:''}
  <h3>Guide checkpoints</h3><p>Check each result after you verify it locally. Expand Why? for the original instruction and reference image.</p><div class="guide-checkpoints">${l.checkpoints.map(c=>`<div class="checkpoint-card"><label class="check-row"><input type="checkbox" data-check-input="${e(c.id)}" ${state.checkpoints[c.id]?'checked':''}><span><span class="meta">${e(c.id)}</span><strong data-original lang="en" dir="ltr">${e(c.expected)}</strong></span></label><details><summary>Why? / original instruction</summary><p data-original lang="en" dir="ltr">${e(c.text)}</p><button class="image-button" data-image="${c.image}" data-caption="${e(c.provenance)}" aria-label="Enlarge checkpoint ${e(c.id)}"><img src="${c.image}" loading="lazy" alt="Reference for ${e(c.expected)}"></button></details></div>`).join('')}</div>
  <details class="full-guide"><summary>Original technical guide (advanced reference)</summary><div class="reading" data-original lang="en" dir="ltr">${markdown(l.markdown.replace(/^!\[Step [^\n]+\n?/gm,''),l)}</div></details></section>
  <section id="section-expected" class="lesson-section"><h2><span class="section-number">3</span>Expected result</h2>${renderOutcome(l,false)}</section>
  <section id="section-verify" class="lesson-section"><h2><span class="section-number">4</span>Verify your work</h2><div id="verify-body"></div></section>${pagination(l)}</div><div class="lesson-toc">${sectionNav('gutter-nav')}</div><div id="completion-bar" class="completion-bar"></div>`;
  renderChallenge();renderAside();
  sectionObserver?.disconnect();completionObserver?.disconnect();
  sectionObserver=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){const id=entry.target.id.replace('section-','');document.querySelectorAll('[data-section]').forEach(a=>{a.classList.toggle('active',a.dataset.section===id);if(a.dataset.section===id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}}, {rootMargin:'-80px 0px -65% 0px'});
  document.querySelectorAll('.lesson-section').forEach(el=>sectionObserver.observe(el));
  completionObserver=new IntersectionObserver(entries=>{const visible=entries[0].isIntersecting;$('#completion-bar')?.classList.toggle('revealed',visible);const primaryFiles=!visible&&innerWidth>=768;$('#lesson-download')?.classList.toggle('button-primary',primaryFiles);$('#lesson-download')?.classList.toggle('button-secondary',!primaryFiles);},{threshold:0});completionObserver.observe($('#section-verify'));
}
function scrollSection(section) {
  const id=aliases[section]||'steps';$('#section-'+id)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});
}
function renderPane() { scrollSection('steps'); }

function renderOutcome(lesson, compact) {
  const result = lesson.outcome;
  if (!result) return '';
  return `<section class="expected-result ${compact ? 'after-lesson-result' : ''}" aria-labelledby="outcome-title"><h3 id="outcome-title">${e(result.title)}</h3><p class="outcome-scope" data-original lang="en" dir="ltr">${e(result.scope)}</p>
    ${result.images.length ? `<div class="outcome-gallery">${result.images.map(picture => `<figure class="outcome-figure"><div class="outcome-image-heading"><h3 data-original lang="en" dir="ltr">${e(picture.label)}</h3><span class="capture-kind">${e(picture.kind)}</span></div><button class="outcome-image-button" data-image="${e(picture.url)}" data-caption="${e(picture.caption + ' ' + picture.provenance)}" aria-label="Enlarge result: ${e(picture.label)}"><img src="${e(picture.url)}" alt="${e(picture.label)}" loading="eager"></button><figcaption data-original lang="en" dir="ltr">${e(picture.caption)}</figcaption><a class="outcome-download" href="${e(picture.url)}" download="${e(picture.path.split('/').pop())}">Download this reference image</a></figure>`).join('')}</div>` : ''}
    ${result.output ? `<h3>Expected output or behavior</h3>${codeBlock(result.output.text,result.output.language,'Expected result · compare with your own run')}<p class="outcome-caption" data-original lang="en" dir="ltr">${e(result.output.caption)}</p>` : ''}
    <div class="outcome-checks"><h3>What should work now</h3><ul>${result.checks.map(check=>`<li data-original lang="en" dir="ltr">${e(check)}</li>`).join('')}</ul></div>
    <details class="outcome-mistakes"><summary>Common mistakes to check</summary><ul>${result.mistakes.map(m=>`<li data-original lang="en" dir="ltr">${e(m)}</li>`).join('')}</ul></details></section>`;
}
function pagination(l) {
  const prev = course.lessons[l.id-2], next = course.lessons[l.id];
  return `<nav class="lesson-pagination" aria-label="Adjacent lessons">${prev ? `<a href="#/lesson/${prev.id}">${icon('left')}<span><small>Previous lesson</small>${e(prev.title)}</span></a>` : '<span></span>'}${next ? `<a href="#/lesson/${next.id}"><span><small>Next lesson</small>${e(next.title)}</span>${icon('chevron')}</a>` : '<a href="#/curriculum">Review your build course</a>'}</nav>`;
}
function renderAside() {
  const l=currentLesson(),done=!!state.completed[l.id],count=progressCount(l),checks=l.challenge.tasks.filter((_,i)=>state.tasks[`${l.id}:${i}`]).length,quiz=state.answers[l.id]?.checked&&state.answers[l.id]?.choice===l.challenge.answer;
  const missing=[count<l.checkpoints.length?`${l.checkpoints.length-count} checkpoints`:null,checks<3?`${3-checks} challenge checks`:null,!quiz?'correct quiz answer':null].filter(Boolean);
  $('#goal-fill').style.width=`${count/l.checkpoints.length*100}%`;$('#goal-count').textContent=`${count} of ${l.checkpoints.length} checkpoints`;
  $('#completed-badge').hidden=!done;
  $('#completion-bar').innerHTML=`<div><strong>${done?'Completed':`${count}/${l.checkpoints.length} checkpoints · ${checks}/3 checks · Quiz ${quiz?'passed':'pending'}`}</strong><p id="completion-reason" aria-live="polite">${done?'You can return to any lesson.':missing.length?'To finish: '+missing.join(', ')+'.':'All checks ready. You can mark this lesson complete.'}</p><small>Self-check · progress saved in this browser.</small></div><div>${done?`<a class="button-primary" href="${l.id<40?'#/lesson/'+(l.id+1):'#/curriculum'}">${l.id<40?'Next: Lesson '+String(l.id+1).padStart(2,'0'):'Review course'}${icon('chevron')}</a><button class="button-ghost" data-action="reopen">Reopen</button>`:`<button class="button-primary" data-action="complete" aria-describedby="completion-reason" ${missing.length?'disabled':''}>Mark lesson complete</button>`}</div>`;
}

function renderChallenge() {
  const l = currentLesson(), answer = state.answers[l.id];
  $('#verify-body').innerHTML = `<h3 data-original lang="en" dir="ltr">${e(l.challenge.title)}</h3><p class="challenge-intro" data-original lang="en" dir="ltr">${e(l.challenge.deliverable)}</p><div>${l.challenge.tasks.map((text,i) => `<div class="challenge-task"><label class="check-row"><input type="checkbox" data-task="${l.id}:${i}" ${state.tasks[`${l.id}:${i}`] ? 'checked' : ''}><span data-original lang="en" dir="ltr">${e(text)}</span></label></div>`).join('')}</div>
    <form class="quiz" id="quiz-form"><fieldset><legend>${e(l.challenge.question)}</legend>${l.challenge.options.map((option,i) => `<label class="quiz-option"><input type="radio" name="quiz-answer" value="${i}" ${answer?.choice === i ? 'checked' : ''} required><span>${e(option)}</span></label>`).join('')}</fieldset><div class="quiz-actions"><button class="button-secondary" type="submit">Check my answer</button><span class="notes-caption">Retry as often as you need.</span></div><div id="quiz-feedback" aria-live="polite"></div></form><details class="hint"><summary>Need a hint?</summary><p data-original lang="en" dir="ltr">${e(l.challenge.hint)}</p></details>
    <label class="notes-label" for="lesson-notes">Your build notes</label><textarea class="notes-input" id="lesson-notes" maxlength="8000" placeholder="Record your local result, command output or a question to revisit."></textarea><p class="notes-caption">Saved in this browser · included in progress exports.</p>`;
  $('#lesson-notes').value = state.notes[l.id] || '';
  updateQuizFeedback();
}
function updateQuizFeedback() {
  const target = $('#quiz-feedback'); if (!target) return;
  const l = currentLesson(), answer = state.answers[l.id];
  if (!answer?.checked) { target.innerHTML = ''; return; }
  const correct = answer.choice === l.challenge.answer;
  target.innerHTML = `<div class="quiz-result ${correct ? '' : 'incorrect'}"><strong>${correct ? 'That’s right.' : 'Not quite. Try again.'}</strong> <span data-original lang="en" dir="ltr">${e(l.challenge.explanation)}</span></div>`;
}
function fileRow(file) {
  if (!file) return '';
  const name = file.path.split('/').pop();
  return `<div class="file-row"><div class="file-name"><strong>${e(name)}</strong>${file.path!==name?`<span class="file-path">${e(file.path.slice(0,-name.length))}</span>`:''}</div><span class="file-size">${formatBytes(file.bytes)}</span><div class="file-actions">${file.text ? `<button data-preview="${e(file.path)}">View code</button>` : file.path.endsWith('.png') ? `<button data-image="${e(file.url)}" data-caption="${e(file.path)}">Preview</button>` : ''}<a href="${e(safeMaterial(file.path))}" download="${e(name)}">Download</a></div></div>`;
}
function renderFiles() {
  selectedFile=null;
  $('#main').innerHTML=`<div class="workspace files-workspace route-enter"><h1>Files & resources</h1><p><a href="${course.source.url}" download>Original illustrated source archive (advanced reference)</a></p><div class="download-strip"><div><h2>The complete source pack</h2><p>Start with the runnable web foundation, lesson examples and illustrations.</p></div><a class="button-primary" href="${(course.starter||course.source).url}" download>${icon('download')}Download source · ${formatBytes((course.starter||course.source).bytes)}</a></div>
  <div class="files-toolbar"><label class="sr-only" for="file-search">Search files and folders</label><input class="search-field" id="file-search" type="search" placeholder="Search files and folders…"><div class="segmented-control">${[['all','All'],['source','Source code'],['images','Illustrations']].map(([id,label])=>`<button class="filter-chip" data-file-filter="${id}" aria-pressed="${fileFilter===id}">${label}</button>`).join('')}</div></div><p class="meta" id="file-count" aria-live="polite"></p>
  <div class="file-browser"><div id="file-results" class="folder-tree" aria-label="Supplied source folders"></div><section id="file-detail" class="file-detail" aria-label="File preview"><div class="empty-state">Choose a file to inspect its source, preview or download.</div></section></div>
  <details class="resource-list"><summary>Milestone screenshots (${course.milestoneAssets.length})</summary>${course.milestoneAssets.map(a=>`<div class="file-row"><div class="file-name"><strong>${e(a.filename)}</strong><span class="meta">${e(a.kind)}</span></div><button class="button-ghost" data-image="${a.url}" data-caption="${e(a.provenance)}">Preview</button><a href="${a.url}" download="${e(a.filename)}">Download</a></div>`).join('')}</details>
  <details class="resource-list"><summary>All 40 lesson packs</summary>${course.lessons.map(l=>`<div class="file-row"><a href="#/lesson/${l.id}">${String(l.id).padStart(2,'0')} · ${e(l.title)}</a><a href="${l.pack}" download>Download pack</a></div>`).join('')}</details><p><a href="${course.pdf.url}" download>Download the illustrated guide (PDF)</a></p></div>`;
  $('#file-search').value=fileQuery;renderFileResults();
}
function renderFileResults() {
  const filtered=course.files.filter(f=>(!fileQuery||f.path.toLowerCase().includes(fileQuery.toLowerCase()))&&(fileFilter==='all'||(fileFilter==='images'?/\.(png|jpe?g|svg)$/.test(f.path):f.text)));
  $('#file-count').textContent=`${filtered.length} of ${course.files.length} supplied files`;
  const tree={dirs:new Map(),files:[]};
  for(const f of filtered){const parts=f.path.split('/');let node=tree;for(const part of parts.slice(0,-1)){if(!node.dirs.has(part))node.dirs.set(part,{dirs:new Map(),files:[]});node=node.dirs.get(part);}node.files.push(f);}
  const count=node=>node.files.length+[...node.dirs.values()].reduce((n,c)=>n+count(c),0);
  const html=(node,depth=0)=>[...node.dirs].map(([name,child])=>`<details class="folder" ${fileQuery||depth===0?'open':''}><summary>${icon('folder')}<span>${e(name)}/</span><span class="meta">${count(child)}</span></summary><div>${html(child,depth+1)}</div></details>`).join('')+node.files.map(f=>`<button class="tree-file ${selectedFile===f.path?'active':''}" data-tree-file="${e(f.path)}" title="${e(f.path)}">${icon('file')}<span>${e(f.path.split('/').pop())}</span></button>`).join('');
  $('#file-results').innerHTML=filtered.length?html(tree):'<p class="empty-state">No matching files. Try a folder, filename or extension.</p>';
}
async function selectFile(path) {
 const file=fileFor(path);if(!file)return;selectedFile=path;const seq=++filePreviewSequence;
 document.querySelectorAll('[data-tree-file]').forEach(b=>b.classList.toggle('active',b.dataset.treeFile===path));
 $('.file-browser').classList.add('preview-open');
 const used=course.lessons.filter(l=>l.files.includes(path));
 $('#file-detail').innerHTML=`<button class="button-ghost file-back" data-action="file-back">${icon('left')}Back to files</button><h2 class="file-breadcrumb">${e(path)}</h2><p class="meta">${formatBytes(file.bytes)}</p><p class="meta">Used in: ${used.length?used.map(l=>`<a href="#/lesson/${l.id}">Lesson ${String(l.id).padStart(2,'0')}</a>`).join(', '):'complete source/reference bundle'}</p><div id="selected-file-content">Loading file…</div><a class="button-secondary" href="${file.url}" download="${e(path.split('/').pop())}">${icon('download')}Download exact file</a>`;
 if(phoneLayout.matches)$('#file-detail').scrollIntoView({block:'start'});
 try{
  if(file.text){const response=await fetch(file.url);if(!response.ok)throw new Error();const content=await response.text();if(seq!==filePreviewSequence)return;$('#selected-file-content').innerHTML=codeBlock(content.slice(0,180000),path.split('.').pop(),content.length>180000?'Preview limited to 180,000 characters':'Complete supplied file');}
  else if(/\.png$/i.test(path))$('#selected-file-content').innerHTML=`<button class="image-button" data-image="${file.url}" data-caption="${e(path)}"><img src="${file.url}" alt="${e(path.split('/').pop())}"></button>`;
  else $('#selected-file-content').innerHTML='<p>Binary file. Download it to open with the appropriate application.</p>';
 }catch{if(seq===filePreviewSequence)$('#selected-file-content').innerHTML=`<p>Could not load this file. Check your connection, then <button class="button-ghost" data-tree-file="${e(path)}">Retry</button>.</p>`;}
}

function moduleCards() {
 return course.groups.map((group,i)=>{const ls=course.lessons.filter(l=>l.group===group),done=ls.filter(l=>state.completed[l.id]).length;return `<a class="module-card" href="#/lesson/${ls[0].id}"><span class="meta">MODULE ${String(i+1).padStart(2,'0')} · ${ls.length} lessons</span><h3>${e(group)}</h3><p>${moduleOutcomes[i]}</p><div class="course-progress"><span style="width:${done/ls.length*100}%"></span></div><span class="meta">${done}/${ls.length} complete · ${ls.filter(l=>l.kind==='Web foundation').length} core · ${ls.filter(l=>l.kind==='Extension lab').length} lab${ls.some(l=>l.kind==='Reference')?' · reference':''}</span></a>`}).join('');
}
function renderHome() {
 const hasProgress=Object.keys(state.checkpoints).length>0||Object.keys(state.notes).length>0||completedCount()>0;
 $('#main').innerHTML=`<div class="workspace home-workspace route-enter">${hasProgress?`<div class="continue-banner">${progressRing(completedCount())}<span>Your notebook is ready.</span><a href="#/lesson/${state.lastLesson}">Continue lesson ${String(state.lastLesson).padStart(2,'0')} →</a></div>`:''}
 <section class="home-hero"><div><p class="course-facts meta">40 lessons · 201 checkpoints · Free</p><h1>Build your own AI workspace — and prove it works.</h1><p class="lede">A step-by-step build course: real Flutter + FastAPI source, exact commands, and a self-check at every step.</p><a class="button-primary" href="#/lesson/${hasProgress?state.lastLesson:1}">${hasProgress?'Continue: Lesson '+String(state.lastLesson).padStart(2,'0'):'Start lesson 1'}${icon('chevron')}</a><p><a href="${(course.starter||course.source).url}" download>Download source (${formatBytes((course.starter||course.source).bytes)})</a></p><a class="meta" href="${course.pdf.url}" target="_blank" rel="noopener">Read the illustrated guide (PDF)</a></div><figure class="browser-frame"><div class="browser-chrome"><span></span><span></span><span></span><span class="meta">NEXUS AI · local demo</span></div><button data-image="${safeMaterial('illustrated_assets/captures/workspace-final.png')}" data-caption="Actual supplied NEXUS AI local demonstration workspace, with sample data and real local persistence."><img src="${safeMaterial('illustrated_assets/captures/workspace-final.png')}" alt="The NEXUS AI workspace you will reconstruct"></button><figcaption>Actual local demo · the working web foundation</figcaption></figure></section>
 <section class="home-section"><h2>How it works</h2><div class="how-grid">${[['Get the exact files','Download the matching source and keep the illustrated guide beside you.'],['Build it locally','Run the commands in order. Follow short steps with complete source references.'],['Verify with checkpoints','Compare real results, test your understanding and record what you learned.']].map(([title,text],i)=>`<div><span class="step-index">0${i+1}</span><h3>${title}</h3><p>${text}</p></div>`).join('')}</div></section>
 <section class="home-section"><h2>What you’ll build</h2><div class="module-grid">${moduleCards()}</div></section>
 <section class="home-section path-explainer"><div>${kindTag({kind:'Web foundation'})}<h3>The working foundation</h3><p>Core lessons reconstruct the supplied Flutter web and FastAPI app with local persistence and demo inference.</p></div><div>${kindTag({kind:'Extension lab'})}<h3>Go further, deliberately</h3><p>Optional labs teach advanced services. Their examples need the named storage, permissions and integration work before becoming app features.</p></div></section>
 <div class="notice warn"><p>Progress is self-reported and saved in this browser. Nothing on your computer is inspected.</p><button class="button-ghost" data-action="export">Export progress</button></div><footer class="course-footer"><a href="#/curriculum">Course overview</a><a href="#/files">All files</a><a href="${course.pdf.url}">Illustrated PDF</a><button class="button-ghost" data-action="theme">Switch theme</button></footer></div>`;
}
function renderCurriculum() {
 $('#main').innerHTML=`<div class="workspace course-overview route-enter"><div class="overview-heading"><div><h1>The build course</h1><p class="lede">40 lessons from empty folder to a verified, running NEXUS workspace. Core lessons build the app. Extension labs are optional deep-dives.</p></div>${progressRing(completedCount(),40,56)}</div><p class="meta">${completedCount()}/40 lessons · ${course.lessons.reduce((n,l)=>n+progressCount(l),0)}/201 checkpoints</p><a class="button-primary" href="#/lesson/${state.lastLesson}">Continue lesson ${String(state.lastLesson).padStart(2,'0')}${icon('chevron')}</a>
 <div class="curriculum-filters" aria-label="Filter lessons">${[['all','All'],['core','Core path'],['lab','Extension labs'],['ref','Reference'],['new','Not started'],['done','Done']].map(([id,label])=>`<button class="filter-chip" data-course-filter="${id}" aria-pressed="${id===curriculumFilter}">${label}</button>`).join('')}</div><div id="curriculum-timeline"></div><footer class="course-footer"><span class="meta">Keep a copy of your browser-local progress.</span><button class="button-ghost" data-action="export">Export progress</button></footer></div>`;renderTimeline();
}
function renderTimeline() {
 let total=0;
 $('#curriculum-timeline').innerHTML=course.groups.map((group,i)=>{const all=course.lessons.filter(l=>l.group===group),ls=all.filter(l=>curriculumFilter==='all'||curriculumFilter==='core'&&l.kind==='Web foundation'||curriculumFilter==='lab'&&l.kind==='Extension lab'||curriculumFilter==='ref'&&l.kind==='Reference'||curriculumFilter==='done'&&state.completed[l.id]||curriculumFilter==='new'&&!state.completed[l.id]&&!progressCount(l));total+=ls.length;if(!ls.length)return '';return `<section class="module-timeline"><div class="module-header"><span class="meta">${String(i+1).padStart(2,'0')}</span><div><h2>${e(group)}</h2><p>${moduleOutcomes[i]}</p></div><span class="meta">${all.filter(l=>state.completed[l.id]).length}/${all.length}</span></div><div class="course-progress"><span style="width:${all.filter(l=>state.completed[l.id]).length/all.length*100}%"></span></div>${ls.map(l=>`<a class="curriculum-row" href="#/lesson/${l.id}">${statusIcon(l)}<span class="row-number">${String(l.id).padStart(2,'0')}</span><span class="row-title"><strong>${e(l.title)}</strong><small>${l.checkpoints.length} checkpoints · ${l.files.length} files</small></span>${kindTag(l)}${icon('chevron')}</a>`).join('')}</section>`}).join('');
 if(!total)$('#curriculum-timeline').innerHTML='<p class="empty-state">No lessons match this filter yet. Choose All to see the complete course.</p>';
}
function render() {
 sectionObserver?.disconnect();completionObserver?.disconnect();route=parseRoute(location.hash,course);renderSidebar();
 if(route.page==='lesson')renderLesson();else if(route.page==='files')renderFiles();else if(route.page==='home')renderHome();else renderCurriculum();
 openDrawer(false);document.title=`${route.page==='lesson'?currentLesson().title:route.page==='files'?'Files & resources':route.page==='home'?'Build your own AI workspace':'The build course'} · NEXUS Academy`;
 translateUI(document.body);document.title=translateText(route.page==='lesson'?currentLesson().title:route.page==='files'?'Files & resources':route.page==='home'?'Build your own AI workspace':'The build course')+' · NEXUS Academy';
 if(route.section)requestAnimationFrame(()=>scrollSection(route.section));
}

async function previewFile(path) {
  const file = fileFor(path); if (!file) return;
  const dialog = $('#file-dialog'); $('#file-title').textContent = path;
  $('#file-preview').innerHTML = '<p>Loading the supplied source…</p>'; lastFocus = document.activeElement; dialog.showModal();
  try {
    if (!file.text) { $('#file-preview').innerHTML = `<p>This binary asset is available as an exact download.</p><a class="button-primary" href="${safeMaterial(path)}" download>Download file</a>`; return; }
    const response = await fetch(safeMaterial(path)); if (!response.ok) throw new Error();
    const text = await response.text();
    $('#file-preview').innerHTML = `<p class="file-preview-meta">${formatBytes(file.bytes)} · SHA-256 ${e(file.sha256)}</p>${codeBlock(text.slice(0,180000),path.split('.').pop(),'Complete supplied file' + (text.length > 180000 ? ' · preview limited to 180,000 characters' : ''))}<div class="file-preview-actions"><a class="button-primary" href="${safeMaterial(path)}" download="${e(path.split('/').pop())}">${icon('download')}Download exact file</a></div>`;
  } catch { $('#file-preview').innerHTML = '<p>Could not load this file. Check your connection and open the preview again, or use the complete source download.</p>'; }
}
function showImage(src, caption) {
  if (!course.files.some(f => f.url === src && /\.png$/i.test(f.path)) && !course.milestoneAssets?.some(f => f.url === src)) return;
  lastFocus = document.activeElement;
  $('#image-preview').innerHTML = `<img src="${e(src)}" alt="${e(caption)}"><p>${e(caption)}</p>`;
  $('#image-dialog').showModal();
}
function downloadJson(value, filename) {
  const url = URL.createObjectURL(new Blob([JSON.stringify(value,null,2)],{type:'application/json'}));
  const a = document.createElement('a'); a.href = url; a.download = filename; a.click(); setTimeout(() => URL.revokeObjectURL(url),1000);
}
function updateProgressUI() {
  const focusKey = document.activeElement?.dataset.checkInput;
  const l = currentLesson(); reconcile(l,state); save(); renderSidebar(); renderAside();
  document.querySelectorAll('[data-check-input]').forEach(input=>input.checked=!!state.checkpoints[input.dataset.checkInput]);
  if (focusKey) document.querySelector(`[data-check-input="${CSS.escape(focusKey)}"]`)?.focus({preventScroll:true});
  document.querySelectorAll('[data-check]').forEach(b => {
    const checked = !!state.checkpoints[b.dataset.check]; b.setAttribute('aria-pressed',String(checked));
    b.innerHTML = `${icon(checked ? 'check' : 'box')}<span>${checked ? 'Checkpoint checked' : 'I verified this on my machine'}</span>`;
  });
}
document.addEventListener('click', async event => {
  const target = event.target.closest('button,a'); if (!target) return;
  if (target.matches('[data-tab]')) { scrollSection(target.dataset.tab); return; }
  if(target.matches('[data-section]')){event.preventDefault();history.replaceState(null,'',target.getAttribute('href'));scrollSection(target.dataset.section);return;}
  if(target.matches('[data-group]')){const group=course.groups[Number(target.dataset.group)],open=target.getAttribute('aria-expanded')!=='true';target.setAttribute('aria-expanded',String(open));$('#'+target.getAttribute('aria-controls')).hidden=!open;if(open)expandedGroups.add(group);else expandedGroups.delete(group);}
  if(target.matches('[data-action="theme"]'))$('#theme-button').click();
  if(target.matches('[data-action="glossary"]')){lastFocus=target;$('#glossary-dialog').showModal();}
  if(target.matches('[data-course-filter]')){curriculumFilter=target.dataset.courseFilter;document.querySelectorAll('[data-course-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===target)));renderTimeline();}
  if (target.matches('[data-copy]')) {
    try { await navigator.clipboard.writeText(decodeURIComponent(target.dataset.copy)); target.innerHTML=icon('check')+'Copied';setTimeout(()=>{if(target.isConnected)target.innerHTML=icon('copy')+'Copy';},1500); }
    catch { toast('Clipboard access is unavailable. Select and copy the code directly.'); }
  }
  if(target.matches('[data-tree-file]'))selectFile(target.dataset.treeFile);
  if(target.matches('[data-action="file-back"]')){$('.file-browser').classList.remove('preview-open');document.querySelector('[data-tree-file].active')?.focus();}
  if (target.matches('[data-preview]')) previewFile(target.dataset.preview);
  if (target.matches('[data-image]')) showImage(target.dataset.image,target.dataset.caption);
  if (target.matches('[data-check]')) { const key = target.dataset.check; state.checkpoints[key] = !state.checkpoints[key]; updateProgressUI(); }
  if (target.matches('[data-file-filter]')) { fileFilter = target.dataset.fileFilter; document.querySelectorAll('[data-file-filter]').forEach(b => b.setAttribute('aria-pressed',String(b === target))); renderFileResults(); }
  if (target.matches('.close-dialog')) target.closest('dialog').close();
  if (target.matches('[data-action="export"]')) { downloadJson(state,'nexus-academy-progress.json'); toast('Progress exported, including your build notes.'); }
  if (target.matches('[data-action="import"]')) $('#progress-import').click();
  if (target.matches('[data-action="complete"]')) {
    try { state = finishLesson(currentLesson(),state); save(); renderSidebar(); renderAside(); toast('Lesson complete. Your next step is ready whenever you are.'); }
    catch (error) { toast(error.message); }
  }
  if (target.matches('[data-action="reopen"]')) { delete state.completed[route.id]; save(); renderSidebar(); renderAside(); toast('Lesson reopened. Your checkpoints and notes are preserved.'); }
});
document.addEventListener('change', event => {
  const input = event.target;
  if(input.matches('[data-system]')){studentSystem=input.value==='windows'?'windows':'mac';$('#student-command').innerHTML=starterCommand();translateUI($('#student-command'));return;}
  if(input.matches('[data-language]')){
    const scroll=window.scrollY,selected=selectedFile;
    language=validLanguage(input.value);try{localStorage.setItem('nexus-academy-language',language);}catch{}
    // The notes input autosaves on input; rerendering never edits the progress schema.
    translationObserver.disconnect();applyLanguage();render();applyTheme();
    if(route.page==='files'&&selected)selectFile(selected);
    requestAnimationFrame(()=>{scrollTo({top:scroll,behavior:'instant'});document.querySelector('.top-actions [data-language]')?.focus({preventScroll:true});});
    translationObserver.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['aria-label','title','placeholder','alt']});
    return;
  }
  if (input.matches('[data-check-input]')) { state.checkpoints[input.dataset.checkInput] = input.checked; updateProgressUI(); }
  if (input.matches('[data-task]')) { state.tasks[input.dataset.task] = input.checked; updateProgressUI(); }
  if (input.name === 'quiz-answer') { state.answers[route.id] = {choice:Number(input.value),checked:false}; updateProgressUI(); updateQuizFeedback(); }
});
document.addEventListener('input', event => {
  if (event.target.id === 'file-search') { fileQuery = event.target.value; renderFileResults(); }
  if (event.target.id === 'lesson-notes') { state.notes[route.id] = event.target.value; save(); }
});
document.addEventListener('submit', event => {
  if (event.target.id !== 'quiz-form') return;
  event.preventDefault(); const form = new FormData(event.target); const value = form.get('quiz-answer');
  if (value === null) return;
  state.answers[route.id] = {choice:Number(value),checked:true}; updateProgressUI(); updateQuizFeedback();
});
$('#progress-import').addEventListener('change', async event => {
  const file = event.target.files[0]; if (!file) return;
  try {
    if (file.size > 1000000) throw new Error('This progress file is too large. Choose a course progress JSON under 1 MB.');
    const imported = normalizeProgress(JSON.parse(await file.text()),course);
    // Merge existing notes/checks to avoid losing progress when importing another device.
    const merged = {...state, checkpoints:{...state.checkpoints,...imported.checkpoints},tasks:{...state.tasks,...imported.tasks},answers:{...state.answers,...imported.answers},notes:{...state.notes,...imported.notes},completed:{...state.completed,...imported.completed}};
    state = normalizeProgress(merged,course); save(); render(); toast('Progress imported and merged with this browser.');
  } catch (error) { toast(error instanceof SyntaxError ? 'This is not valid progress JSON. Choose your exported course file.' : error.message); }
  event.target.value = '';
});
let recentSearches=[];
try{recentSearches=JSON.parse(localStorage.getItem('nexus-academy-recent-searches')||'[]').filter(x=>typeof x==='string').slice(0,5);}catch{}
function rememberSearch(){const value=$('#global-search').value.trim();if(!value)return;recentSearches=[value,...recentSearches.filter(x=>x!==value)].slice(0,5);try{localStorage.setItem('nexus-academy-recent-searches',JSON.stringify(recentSearches));}catch{}}
function renderSearch() {
 const q=$('#global-search').value.toLowerCase().trim();
 if(!q){$('#search-results').innerHTML=`${recentSearches.length?'<h3>Recent searches</h3>'+recentSearches.map(x=>`<button class="search-result" data-recent="${e(x)}">${icon('search')}${e(x)}</button>`).join(''):''}<p class="empty-state">Try “migrations”, “port 18080”, or “main.dart”.</p>`;return;}
 const terms=q.replace(/^port\s+/,'').split(/\s+/),matches=text=>terms.every(term=>text.toLowerCase().includes(term));
 const lessons=course.lessons.filter(l=>matches(`${l.id} ${l.title} ${translateText(l.title)} ${l.group} ${translateText(l.group)} ${l.challenge.deliverable}`)).slice(0,8);
 const files=course.files.filter(f=>matches(f.path)).slice(0,8);
 const snippets=course.lessons.flatMap(l=>l.blocks.map((b,i)=>({l,b,i}))).filter(({b})=>matches(`${b.title} ${b.code}`)).slice(0,8);
 $('#search-results').innerHTML=`${lessons.length?'<h3>Lessons</h3>'+lessons.map(l=>`<a class="search-result" href="#/lesson/${l.id}" data-search-result><strong>${String(l.id).padStart(2,'0')} · ${e(l.title)}</strong><small>${e(l.group)}</small></a>`).join(''):''}${files.length?'<h3>Files</h3>'+files.map(f=>`<button class="search-result" data-search-file="${e(f.path)}"><strong>${e(f.path.split('/').pop())}</strong><small>${e(f.path)}</small></button>`).join(''):''}${snippets.length?'<h3>Commands / snippets</h3>'+snippets.map(({l,b,i})=>`<a class="search-result" href="#/lesson/${l.id}?s=steps" data-search-result data-snippet="${i}"><strong>${e(b.title)}</strong><small>Lesson ${l.id} · ${e(b.language)}</small></a>`).join(''):''}`||'<p class="empty-state">No matching lessons, files or commands. Try a shorter search.</p>';
}

function openSearch() { lastFocus = document.activeElement; $('#search-dialog').showModal(); $('#global-search').value = ''; renderSearch(); $('#global-search').focus(); }
$('#search-button').onclick = openSearch;
$('#global-search').oninput = renderSearch;
$('#search-results').onclick = event => {
  const recent=event.target.closest('[data-recent]');if(recent){$('#global-search').value=recent.dataset.recent;renderSearch();$('#global-search').focus();}
  const link = event.target.closest('[data-search-result]'); if (link) {rememberSearch();$('#search-dialog').close();}
  const file = event.target.closest('[data-search-file]'); if (file) {rememberSearch();$('#search-dialog').close();previewFile(file.dataset.searchFile);}
};
document.addEventListener('keydown', event => {
  if (event.key === 'Tab' && document.body.classList.contains('drawer-open')) {
    const nodes = [$('#menu-button'), ...$('#sidebar').querySelectorAll('a,button,summary,select')].filter(el => el.getClientRects().length);
    const first = nodes[0], last = nodes[nodes.length-1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); if (!course) return; $('#search-dialog').open ? $('#search-dialog').close() : openSearch(); }
  if (event.key === 'Escape' && document.body.classList.contains('drawer-open')) { openDrawer(false); $('#menu-button').focus(); }
  if(event.target.id==='global-search'&&event.key==='Enter'){event.preventDefault();$('#search-results .search-result')?.click();}
  if (event.target.id === 'global-search' && event.key === 'ArrowDown') { event.preventDefault(); $('#search-results .search-result')?.focus(); }
  if (event.target.matches('.search-result') && ['ArrowDown','ArrowUp'].includes(event.key)) {
    event.preventDefault(); const results = [...document.querySelectorAll('.search-result')]; const index = results.indexOf(event.target); results[(index + (event.key === 'ArrowDown' ? 1 : results.length-1)) % results.length]?.focus();
  }
});
document.querySelectorAll('dialog').forEach(d => {
  d.addEventListener('close', () => { if (lastFocus?.isConnected) lastFocus.focus(); });
  d.addEventListener('click', event => { if (event.target === d) { const r = d.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) d.close(); } });
});
window.addEventListener('hashchange', () => { if (!course) return; const next=parseRoute(location.hash,course);if(next.page==='lesson'&&route?.page==='lesson'&&next.id===route.id&&next.section){route=next;scrollSection(next.section);return;}render();if(!route.section)window.scrollTo(0,0);$('#main').focus({preventScroll:true}); });
window.addEventListener('storage', event => {
  if (event.key !== storageKey || !event.newValue || !course) return;
  try { state = normalizeProgress(JSON.parse(event.newValue),course); renderSidebar(); if (route.page === 'lesson') { renderAside(); renderChallenge(); } } catch {}
});
async function start() {
  try {
    const responses=await Promise.all(['course.json','locales/fr.json','locales/ar.json'].map(path=>fetch(path)));
    if(responses.some(r=>!r.ok))throw new Error('course or language data unavailable');
    const [data,fr,ar]=await Promise.all(responses.map(r=>r.json()));course=data;catalogs={fr,ar};
    const staticWalker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);while(staticWalker.nextNode()){const n=staticWalker.currentNode;if(!n.parentElement.closest('script,style'))staticEnglish.set(n,n.nodeValue);}
    document.querySelectorAll('[aria-label],[placeholder],[title],[alt]').forEach(el=>{const attrs={};for(const key of ['aria-label','placeholder','title','alt'])if(el.hasAttribute(key))attrs[key]=el.getAttribute(key);el.dataset.i18nAttribute=JSON.stringify(attrs);});
    applyLanguage();$('#header-language').innerHTML=languageSelector();
    translationObserver.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['aria-label','title','placeholder','alt']});
    state = freshProgress(course);
    try { const data = localStorage.getItem(storageKey); if (data) state = normalizeProgress(JSON.parse(data),course); }
    catch { toast('Saved progress could not be loaded. Exported backups can be imported from the sidebar.'); }
    if (!location.hash) history.replaceState(null,'','#/');
    render();
  } catch { $('#main').innerHTML = '<div class="workspace"><h1>The course could not load.</h1><p>Check your connection and reload. The course needs to be served over HTTP; opening index.html directly cannot load its lesson data.</p><button class="button-primary" onclick="location.reload()">Try again</button></div>'; }
}
start();

window.addEventListener('resize',()=>{if(route?.page==='lesson'){const primary=innerWidth>=768&&!$('#completion-bar').classList.contains('revealed');$('#lesson-download').classList.toggle('button-primary',primary);$('#lesson-download').classList.toggle('button-secondary',!primary);}});
let printDetails=[];
window.addEventListener('beforeprint',()=>{printDetails=[...document.querySelectorAll('main details:not([open])')];printDetails.forEach(d=>d.open=true);});
window.addEventListener('afterprint',()=>{printDetails.forEach(d=>d.open=false);printDetails=[];});
