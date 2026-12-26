export function freshProgress(course) {
  return { schema: 1, courseVersion: course.version, lastLesson: 1,
    checkpoints: {}, tasks: {}, answers: {}, completed: {}, notes: {} };
}
export function canComplete(lesson, state) {
  return lesson.checkpoints.every(c => state.checkpoints[c.id] === true) &&
    lesson.challenge.tasks.every((_, i) => state.tasks[`${lesson.id}:${i}`] === true) &&
    state.answers[lesson.id]?.choice === lesson.challenge.answer &&
    state.answers[lesson.id]?.checked === true;
}
export function normalizeProgress(input, course) {
  if (!input || input.schema !== 1 || input.courseVersion !== course.version)
    throw new Error('This progress file belongs to a different course version. Export your current progress before switching versions.');
  const state = freshProgress(course);
  if (course.lessons.some(l => l.id === input.lastLesson)) state.lastLesson = input.lastLesson;
  for (const lesson of course.lessons) {
    for (const c of lesson.checkpoints)
      if (input.checkpoints?.[c.id] === true) state.checkpoints[c.id] = true;
    for (let i = 0; i < lesson.challenge.tasks.length; i++)
      if (input.tasks?.[`${lesson.id}:${i}`] === true) state.tasks[`${lesson.id}:${i}`] = true;
    const answer = input.answers?.[lesson.id];
    if (answer && Number.isInteger(answer.choice) && answer.choice >= 0 && answer.choice < lesson.challenge.options.length)
      state.answers[lesson.id] = { choice: answer.choice, checked: answer.checked === true };
    if (typeof input.notes?.[lesson.id] === 'string') state.notes[lesson.id] = input.notes[lesson.id].slice(0, 8000);
    if (canComplete(lesson, state) && typeof input.completed?.[lesson.id] === 'string' &&
      Number.isFinite(Date.parse(input.completed[lesson.id]))) state.completed[lesson.id] = input.completed[lesson.id];
  }
  return state;
}
export function finishLesson(lesson, state, timestamp = new Date().toISOString()) {
  if (!canComplete(lesson, state)) throw new Error('Finish the checkpoints, challenge and knowledge check first.');
  return { ...state, completed: { ...state.completed, [lesson.id]: timestamp } };
}
export function reconcile(lesson, state) {
  if (!canComplete(lesson, state)) delete state.completed[lesson.id];
}
export function parseRoute(hash, course) {
  if (!hash || hash === '#' || hash === '#/') return { page: 'home' };
  if (hash === '#/files') return { page: 'files' };
  if (hash === '#/curriculum') return { page: 'curriculum' };
  const match = /^#\/lesson\/(\d+)(?:\/([a-z]+)|\?(.+))?$/.exec(hash);
  const id = match ? Number(match[1]) : 1;
  const result = { page: 'lesson', id: course.lessons.some(l => l.id === id) ? id : 1 };
  const section = match?.[2] || new URLSearchParams(match?.[3] || '').get('s');
  if (section) result.section = section;
  return result;
}
export function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
}
export function safeMaterial(path) {
  if (typeof path !== 'string' || path.startsWith('/') || path.includes('..') || /[:\\\x00-\x1f]/.test(path))
    throw new Error('Invalid course asset path');
  return 'materials/' + path.split('/').map(encodeURIComponent).join('/');
}
export function formatBytes(bytes) {
  return bytes < 1024 ? `${bytes} B` : bytes < 1048576 ? `${(bytes / 1024).toFixed(1)} KB` : `${(bytes / 1048576).toFixed(1)} MB`;
}

export function studentReferenceCode(block, system) {
  if (block.language !== 'bash') return block.code;
  const python = system === 'windows' ? String.raw`.\.venv\Scripts\python.exe` : '.venv/bin/python';
  return block.code.replace(/^python\b/gm, () => python);
}
