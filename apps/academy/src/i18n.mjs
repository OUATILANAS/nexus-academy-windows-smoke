export const languages = Object.freeze({en:{name:'English',dir:'ltr'},fr:{name:'Français',dir:'ltr'},ar:{name:'العربية',dir:'rtl'}});
export function validLanguage(value) { return Object.hasOwn(languages,value) ? value : 'en'; }
export function createTranslator(language, catalog = {}, course = {lessons:[]}) {
  language=validLanguage(language);
  if(language==='en')return text=>String(text);
  const dictionary=new Map(Object.entries(catalog.ui||{}));
  course.lessons.forEach((lesson,i)=>{
    const translated=catalog.lessons?.[i];if(translated)dictionary.set(lesson.title,translated[0]);
    const quiz=catalog.quizzes?.[i];if(quiz){dictionary.set(lesson.challenge.question,quiz.question);lesson.challenge.options.forEach((option,n)=>dictionary.set(option,quiz.options[n]));}
  });
  // Short labels are matched only in numeric UI summaries. Never translate source code or paths.
  const tokens=['Continue: Lesson','Continue lesson','Download lesson files','Download source pack','Download source','Milestone screenshots','correct quiz answer','challenge checks','Quiz pending','Quiz passed','Next:','To finish:','checkpoints','lessons','Lesson','MODULE','complete','checks','files','core','lab','reference','supplied files','of','MB','KB','B'];
  const escaped=tokens.map(s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|');
  const pattern=new RegExp(escaped,'g');
  return value=>{
    const text=String(value),trimmed=text.trim();
    if(dictionary.has(trimmed))return text.replace(trimmed,dictionary.get(trimmed));
    if(!/\d/.test(trimmed)&&!trimmed.startsWith('To finish:'))return text;
    // Only summaries consisting of approved labels, numbers and punctuation may use fragment replacement.
    const remaining=trimmed.replace(pattern,'').replace(/[\d\s/():.,·→↗✓–—-]/g,'');
    if(remaining)return text;
    return text.replace(pattern,key=>dictionary.get(key)||key);
  };
}
