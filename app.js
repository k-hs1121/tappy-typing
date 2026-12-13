const $=s=>document.querySelector(s);
const paths={
 keyboard:'M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2ZM6 9h.2m3.8 0h.2m3.8 0h.2m3.8 0h.2M6 12h.2m3.8 0h.2m3.8 0h.2m3.8 0h.2M9 15h6',
 save:'M6 21V5a2 2 0 012-2h8a2 2 0 012 2v16l-6-4z',
 chart:'M4 20V11m7 9V4m7 16V8',
 settings:'M10 3l.5-1h3L15 5l2 .8 2.9-.4 1.6 3-1.9 2.4v2.4l1.9 2.4-1.6 3-2.9-.4-2 .8-1.5 3h-3L9 19l-2-.8-2.9.4-1.6-3 1.9-2.4v-2.4L2.5 8.4l1.6-3 2.9.4L9 5zM15.4 12a3.4 3.4 0 1 1-6.8 0 3.4 3.4 0 1 1 6.8 0',
 book:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
 down:'M6 9l6 6 6-6',left:'M15 6l-6 6 6 6',right:'M9 6l6 6-6 6',
 audio:'M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8M19 5q7 7 0 14',
 mute:'M3 9h4l5-4v14l-5-4H3zM16 10l5 5m-5 0 5-5',
 eye:'M2 12Q12-3 22 12 12 27 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
 blind:'M3 3l18 18M6 6.8Q4 8 2 12q6 9 14 6M10 5q7-2 12 7l-3 4M10 10a3 3 0 0 0 4 4',
 layers:'M2 8l10-5 10 5-10 5zM2 12l10 5 10-5M2 16l10 5 10-5',
 close:'M6 6l12 12M6 18 18 6',check:'M5 12l4 4L19 6',
 back:'M8 5h12q2 0 2 2v10q0 2-2 2H8l-6-7zM11 10l5 5m0-5-5 5',
 enter:'M21 5v10H4m5-5-5 5 5 5',reset:'M4 10a8 8 0 1 1 1 7M4 4v6h6',
 shift:'M12 3L2 14h6v7h8v-7h6z',bulb:'M9 18h6m-5 3h4M9 15c0-3-4-3-3-8 1-7 11-7 12 0 1 5-3 5-3 8z'
};
const icon=k=>'<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[k]+'"/></svg>';
document.querySelectorAll('[data-i]').forEach(e=>e.outerHTML=icon(e.dataset.i));
const modal=$('dialog'),ime=$('#ime'),keys=new Map(),voice=new Audio();
paths.globe='M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-10 10 0 20 10-10 0-20';
const state={id:0,mode:0,ui:'ko',lang:'en',word:false,saves:[],records:[],sound:true,rate:1,showKeys:true,auto:true};
try{
 Object.assign(state,JSON.parse(localStorage.tappy2||localStorage.tappy1||'{}'));
 state.saves=state.saves.map(s=>typeof s==='number'?'en:0:'+s:s);
 state.records=state.records.map(r=>({...r,key:r.key||'en:0:'+r.id}));
}catch{}
function store(){try{localStorage.tappy2=JSON.stringify(state)}catch{}}
let target,pos,wrong,mistakes,shown,done,expanded,helped,ctx,review=null,reviewTitle="",composing=false,serial=0;
const current=()=>lessons[state.id], data=()=>itemData(current(),state.word);
function itemData(r,w){
 if(w===2)return {en:r.extra,ko:r.word+' · '+r.meaning};
 return w?r.terms:r
}
const recordings=JSON.parse(document.getElementById('recordings')?.textContent||'{}');
if(![.85,1,1.1].includes(state.rate))state.rate=1;
const keyOf=id=>[state.lang,+state.word,id].join(':');
const groupIds=g=>lessons.map((_,i)=>i).filter(i=>lessons[i].group===g);
function sequence(){
 if(review)return review;
 const c=current();
 if(c.chapter!=null)return libraryIds[c.chapter];
 const ids=groupIds(c.group);
 return isBook(c.group)?ids.filter(id=>lessons[id].chapter==null):ids
}
const day=()=>new Date().toLocaleDateString('sv-SE');
const put=(sel,ico,label)=>$(sel).innerHTML=(ico?icon(ico):'')+t(label);
const title=(sel,label)=>$(sel).title=t(label);
const groupName=g=>isBook(g)?'Unit '+(g-100):g<3?t('topic'+g):levels[g-3]+' · '+t('l'+(g-3));
function sound(){
 $('#sound').innerHTML=icon(state.sound?'audio':'mute');
 $('#sound').title=t('typing')+' · '+t(state.sound?'on':'off')
}
function tap(freq){
 if(!state.sound||!window.AudioContext)return;
 ctx??=new AudioContext();
 const osc=ctx.createOscillator(),amp=ctx.createGain();
 osc.connect(amp).connect(ctx.destination);
 osc.frequency.value=freq<200?390:720;osc.type='sine';
 amp.gain.setValueAtTime(.023,ctx.currentTime);
 amp.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+.045);
 osc.start();osc.stop(ctx.currentTime+.1)
}
function stop(){
 serial++;voice.pause();window.speechSynthesis?.cancel();$('#listen').classList.remove('playing');
}
function listen(){
 stop();const ticket=serial;
 const playing=v=>{if(ticket===serial)$('#listen').classList.toggle('playing',v)};
 const fail=()=>{playing(false);if(ticket===serial&&!done)$('#status').textContent=t('noaudio')};
 const deviceAvailable=state.deviceVoice&&window.speechSynthesis?.getVoices().some(v=>v.localService&&v.name===state.voices?.en);
 if(state.lang==='en'&&Object.hasOwn(recordings,target)&&!deviceAvailable){
  const src='data:audio/mpeg;base64,'+recordings[target];
  if(voice.getAttribute('src')!==src)voice.src=src;
  voice.preservesPitch=true;voice.volume=.95;
  voice.currentTime=0;voice.playbackRate=state.rate;voice.onended=()=>playing(false);
  voice.play().then(()=>playing(true)).catch(fail);return
 }
 if(!window.speechSynthesis)return fail();
 const list=speechSynthesis.getVoices();
 const code={en:'en-US',ko:'ko-KR',zh:'zh-CN',ja:'ja-JP'}[state.lang];
 const available=list.filter(v=>v.localService&&v.lang.replace('_','-').startsWith(state.lang));
 const v=available.find(v=>v.name===state.voices?.[state.lang])||available.find(v=>/samantha|jenny|aria|zira|yuna|kyoko/i.test(v.name))||available.find(v=>v.lang.replace('_','-')===code)||available[0];
 if(!v){
  if(!list.length&&!state.waited){state.waited=true;setTimeout(()=>{delete state.waited;if(ticket===serial)listen()},500);return}
  return fail()
 }
 let u=new SpeechSynthesisUtterance(target);u.lang=code;u.voice=v;u.rate=state.rate;
 u.onstart=()=>playing(true);u.onend=()=>playing(false);u.onerror=fail;speechSynthesis.speak(u)
}
window.speechSynthesis?.getVoices();
function bookmark(){
 const saved=state.saves.includes(keyOf(state.id));
 $('#bookmark').classList.toggle('marked',saved);
 title('#bookmark',saved?'unsave':'save')
}
function controls(){
 const g=current().group,lv=g>2;
 document.documentElement.lang=state.ui;document.title='Tappy · '+t('practice');
 put('#practice','keyboard','practice');put('#saved','save','saved');put('#historyBtn','chart','history');
 put('#classic','book','classic');put('#level','chart','level');put('#books','layers','books');
 $('#books').classList.toggle('selected',isBook(g));
 $('#books').classList.toggle('fresh',unseen().length>0);
 $('#level').classList.toggle('selected',lv&&!isBook(g));$('#classic').classList.toggle('selected',!lv);
 $('#language').innerHTML=icon('globe')+names[langs.indexOf(state.ui)]+' → '+names[langs.indexOf(state.lang)]+icon('down');
 title('#language','language');title('#setting','settings');title('#closeBtn','close');
 $('#topic span').textContent=review?(reviewTitle||t('saved')):groupName(g);
 const chapter=library[current().chapter];
 $('#chapter').hidden=!chapter||!!review;
 if(chapter)$('#chapter').textContent=chapter.code+' · '+chapter.name;
 $('#kind').hidden=!lv||!!review;
 $('#kind').innerHTML=(state.word===2?'응용 문장':t(state.word?'word':'sent'))+icon('down');
 $('#mode').innerHTML=icon(['keyboard','audio','bulb'][state.mode])+t('m'+state.mode)+icon('down');
 put('#listen','audio','listen');title('#listen','listen');title('#prev','back');title('#next','next');
 $('#sentence').setAttribute('aria-label',t('type'));$('#keys').setAttribute('aria-label',t('keyboard'));
 $('footer').innerHTML='<span><kbd>Enter</kbd>'+t('next')+'</span><span><kbd>Alt</kbd> + <kbd>S</kbd>'+t('listen')+'</span><span><kbd>Esc</kbd>'+t('again')+'</span>';
 sound();bookmark()
}
function details(){
 const c=current(),l=state.lang,u=state.ui;
 let html='';
 if(isBook(c.group)){html=bookDetails(c)}else if(!state.word&&u==='ko'&&l==='en'&&c.parts){
 html='<div class="pieces">'+c.parts.map(([w,r,m])=>'<div><small class="s'+(/주어/.test(r)?1:/동사/.test(r)?2:r==='목적어'?3:0)+'">'+r+'</small><b>'+w+'</b><span class="ipa">/'+pronunciation(w)+'/</span>'+m+'</div>').join('')+'</div><p>'+c.note+'</p>';
 }else{
 const pair=state.word?c:c.terms;
 html='<div class="gloss"><small>'+t(state.word?'example':'vocab')+'</small><b lang="'+l+'">'+pair[l]+'</b><span>'+pair[u]+'</span></div>'
 }
 $('#analysis').innerHTML=html+'<button id="again">'+icon('reset')+t('again')+'</button>';
 if($('#tryExtra'))$('#tryExtra').onclick=()=>selectBook(state.id,2);
 if($('#swapPractice'))$('#swapPractice').onclick=()=>selectBook(state.id,state.word!==true);
 $('#again').onclick=()=>load()
}
function load(id=state.id,play=false){
 stop();state.id=id;if(isBook(current().group)){state.lang='en';state.ui='ko'}store();
 if(state.word===2&&!current().extra)state.word=false;
 target=data()[state.lang];pos=mistakes=0;wrong='';shown=!state.mode;expanded=done=helped=composing=false;
 const list=sequence(),index=list.indexOf(id);
 $('#count').innerHTML='<b>'+(index+1)+'</b> / '+list.length;
 $('#meter').innerHTML=list.length>12?'':list.map((_,i)=>'<i class="'+(i<=index?'on':'')+'" style="max-width:'+220/list.length+'px"></i>').join('');
 $('#meter').hidden=list.length>12;
 $('#prev').disabled=index===0;
 $('.prompt img').src=mascot(current().art);
 $('#ko').lang=state.ui;
 $('.prompt').classList.toggle('long',data()[state.ui].length>26);
 const sentence=$('#sentence');sentence.lang=state.lang;
 sentence.className=target.length>80?'long':target.length>34?'medium':target.length>21?'short':'';
 ime.hidden=state.lang==='en';ime.lang=state.lang;ime.placeholder=t('type')+' · '+names[langs.indexOf(state.lang)];ime.value='';
 ime.setAttribute('aria-label',ime.placeholder);
 controls();details();keyboard();draw();
 if(state.mode===1&&play)listen()
}
function draw(){
 $('#ko').textContent=state.mode===1&&!done&&!shown&&!expanded?t('prompt'):data()[state.ui];
 const sentence=$('#sentence');sentence.replaceChildren();
 const spaced=['en','ko'].includes(state.lang);
 let j=0;
 const chunks=spaced?target.split(' '):target.match(/.[、。！？，：；」』）]*/gu);
 for(const word of chunks){
 const el=document.createElement('span');let end=j+word.length;
 el.className='word '+(pos>end||done||(!spaced&&pos===end)?'complete':pos>=j?'current':'');
 for(const ch of word){
 const c=document.createElement('span');
 c.className='char '+(j<pos?'correct':j===pos?'caret'+(wrong?' bad':''):'');
 c.textContent=j<pos||shown||done||expanded?ch:'\u00a0';
 if(c.textContent==='\u00a0')c.style.width=state.lang==='en'?'.54em':'1em';
 el.append(c);j++
 }
 if(spaced){
 if(pos===end&&!done){const c=document.createElement('span');c.className='char caret'+(wrong?' bad':'');el.append(c)}
 j++
 }
 sentence.append(el)
 }
 $('#eye').innerHTML=icon(shown?'eye':'blind');title('#eye',shown?'cover':'show');
 $('#eye').disabled=done||expanded;
 $('#analysis').hidden=!expanded;
 put('#analyze','layers',expanded?'hide':isBook(current().group)?(state.word?'example':'detail'):state.word?'example':current().parts&&state.lang==='en'&&state.ui==='ko'?'detail':'vocab');
 $('#next').classList.toggle('ready',done);
 $('#status').className=done?'good':'';
 $('#status').textContent=done?t('success'):wrong?t(target[pos]===' '?'space':'wrong'):'';
 keys.forEach((btn,key)=>btn.classList.toggle('highlight',key===(done?'Enter':shown||expanded?target[pos].toLowerCase():'')))
}
function fold(c){return c.normalize('NFKC').toLowerCase().replace(/[’‘]/g,"'").replace(/[“”]/g,'"').replace(/。/g,'.').replace(/、/g,',')}
function input(k){
 if(k==='Enter'){if(done)move(1);else $('#status').textContent=t('finish');return}
 if(k==='Escape'){load();return}
 if(done)return;
 if(k==='Backspace'){if(!wrong)pos=Math.max(0,pos-1);wrong='';draw();return}
 for(const ch of k.normalize('NFC')){
 const btn=keys.get(ch.toLowerCase());
 if(btn){btn.classList.add('press');setTimeout(()=>btn.classList.remove('press'),100)}
 if(fold(ch)!==fold(target[pos])){wrong=ch;mistakes++;tap(155);break}
 pos++;wrong='';tap(520);
 if(pos===target.length){
  done=expanded=true;
  state.records.push({key:keyOf(state.id),day:day(),mistakes,mode:state.mode,helped});store();
  if(state.auto)listen();break
 }
 }
 draw()
}
function move(delta){
 const list=sequence(),index=list.indexOf(state.id)+delta;
 if(index<0)return;
 if(index<list.length){load(list[index],true);return}
 const n=list.filter(id=>state.records.some(r=>r.key===keyOf(id))).length;
 const next=libraryIds[current().chapter+1];
 const onward=next&&!review?[[ '다음 챕터',library[current().chapter+1].name,()=>selectBook(next[0],state.word)]]:[];
 openMenu(t('result'),[...onward,[t('start'),'',()=>load(list[0],true)],isBook(current().group)?[t('books'),'',bookMenu]:[t(current().group<3?'choose':'select'),'',()=>choose(current().group>=3)]],t('completed')+' <b>'+n+' / '+list.length+'</b>')
}
function openMenu(label,items,desc=''){
 $('h2').textContent=label;stop();
 const body=$('#content');body.innerHTML=desc?'<p>'+desc+'</p>':'';
 items.forEach(([name,sub,fn,active])=>{
 let b=document.createElement('button');b.className=active?'selected':'';
 b.innerHTML='<span>'+escapeText(name)+(sub?'<small>'+escapeText(sub)+'</small>':'')+'</span>'+icon(active?'check':'right');
 b.onclick=()=>{modal.close();fn()};body.append(b)
 });
 modal.showModal()
}
function choose(lv){
 const groups=lv?[3,4,5,6,7,8]:[0,1,2];
 openMenu(t(lv?'select':'choose'),groups.map(g=>{
 const ids=groupIds(g),c=lessons[ids[0]];
 return [groupName(g),lv?c.terms[state.lang]+' · '+c.terms[state.ui]:c[state.lang],()=>{
 review=null;if(!lv||state.word===2)state.word=false;load(ids[0],true)
 },!review&&current().group===g]
 }),lv?t('guide'):'')
}
$('#classic').onclick=()=>choose(false);$('#level').onclick=()=>choose(true);
$('#books').onclick=$('#chapter').onclick=bookMenu;
$('#topic').onclick=()=>isBook(current().group)?bookMenu():choose(current().group>=3);
$('#kind').onclick=()=>openMenu(groupName(current().group),(current().extra?[false,true,2]:[false,true]).map(w=>[w===2?'응용 문장':t(w?'word':'sent'),itemData(current(),w)[state.lang],()=>{state.word=w;load(state.id,true)},w===state.word]));
$('#language').onclick=()=>{
 openMenu(t('language'),[]);
 const option=l=>'<option value="'+l+'">'+names[langs.indexOf(l)]+'</option>';
 $('#content').innerHTML='<div class="langForm"><label>'+t('from')+'<select id="from">'+langs.map(option).join('')+'</select></label><button id="swap" title="'+t('mix')+'">⇅</button><label>'+t('to')+'<select id="to">'+langs.map(option).join('')+'</select></label><button id="apply">'+t('apply')+'</button></div>';
 const a=$('#from'),b=$('#to');a.value=state.ui;b.value=state.lang;
 let lastA=a.value,lastB=b.value;
 a.onchange=()=>{if(a.value===b.value)b.value=lastA;lastA=a.value;lastB=b.value};
 b.onchange=()=>{if(a.value===b.value)a.value=lastB;lastA=a.value;lastB=b.value};
 $('#swap').onclick=()=>{[a.value,b.value]=[b.value,a.value];lastA=a.value;lastB=b.value};
 $('#apply').onclick=()=>{modal.close();state.ui=a.value;state.lang=b.value;review=null;const leave=isBook(current().group)&&(state.ui!=='ko'||state.lang!=='en');if(leave)state.word=false;load(leave?0:state.id,true)}
};
$('#mode').onclick=()=>openMenu(t('mode'),[0,1,2].map(i=>[t('m'+i),t('d'+i),()=>{state.mode=i;load(state.id,true)},i===state.mode]),t('hint'));
function listItem(key,r){
 const [lang,w,id]=key.split(':'),d=itemData(lessons[id],Number(w));
 const ui=isBook(lessons[id].group)?'ko':lang===state.ui?(lang==='en'?'ko':'en'):state.ui;
 return [d[lang],r?r.day+' · '+t('m'+r.mode)+' · '+t('errors')+' '+r.mistakes:d[ui],()=>{
 state.ui=ui;state.lang=lang;state.word=w==='2'?2:w==='1';reviewTitle='';
 review=r?null:state.saves.filter(s=>s.startsWith(lang+':'+w+':')).map(s=>+s.split(':')[2]);
 load(+id,true)
 }]
}
$('#saved').onclick=()=>openMenu(t('saved'),state.saves.map(k=>listItem(k)),state.saves.length?'':t('empty'));
$('#historyBtn').onclick=()=>{
 const recent=new Map();for(const r of [...state.records].reverse())if(!recent.has(r.key))recent.set(r.key,r);
 openMenu(t('history'),[...recent].map(([k,r])=>listItem(k,r)),t('today')+' · '+t('completed')+' <b>'+state.records.filter(r=>r.day===day()).length+'</b>')
};
function settings(){
 const label=['낭독 목소리','Reading voice','朗读声音','読み上げ音声'][langs.indexOf(state.ui)];
 const builtin=['기본 여성 음성 · 미국 영어','Default · US English','默认 · 美式英语','標準 · アメリカ英語'][langs.indexOf(state.ui)];
 const voices=(window.speechSynthesis?.getVoices()||[]).filter(v=>v.localService&&v.lang.startsWith(state.lang));
 const system=['기기 음성','Device voice','设备语音','端末の音声'][langs.indexOf(state.ui)];
 function change(v){
  state.voices??={};state.voices[state.lang]=v?.name||'';
  state.deviceVoice=!!state.voices.en;store();listen()
 }
 const currentVoice=state.lang==='en'&&!state.deviceVoice&&Object.hasOwn(recordings,target)?builtin:state.voices?.[state.lang]||system;
 openMenu(t('settings'),[[label,currentVoice,()=>openMenu(label,[
  ...(state.lang==='en'&&Object.hasOwn(recordings,target)?[[builtin,'',()=>change(null),!state.deviceVoice]]:[]),
  ...voices.map(v=>[v.name,v.lang,()=>change(v),v.name===state.voices?.[state.lang]])
 ],voices.length||state.lang==='en'&&Object.hasOwn(recordings,target)?'':t('noaudio'))],
 [t('rate'),state.rate+'×',()=>{state.rate=state.rate===1?.85:state.rate===.85?1.1:1;store();settings()}],
 ...[['sound','typing'],['auto','auto'],['showKeys','keyboard']].map(([key,name])=>[t(name),t(state[key]?'on':'off'),()=>{state[key]=!state[key];sound();keyboard();store();settings()},state[key]])],t('hint'))
}
$('#setting').onclick=settings;
$('#practice').onclick=()=>{if(review){review=null;load()}(ime.hidden?$('#sentence'):ime).focus()};
$('#bookmark').onclick=()=>{const k=keyOf(state.id);state.saves=state.saves.includes(k)?state.saves.filter(i=>i!==k):[...state.saves,k];store();bookmark()};
$('#sound').onclick=()=>{state.sound=!state.sound;sound();store();tap(700)};
$('#eye').onclick=()=>{shown=!shown;if(shown)helped=true;draw()};
$('#listen').onclick=listen;
$('#analyze').onclick=()=>{expanded=!expanded;if(!done)helped=true;draw()};
$('#prev').onclick=()=>move(-1);$('#next').onclick=()=>move(1);
$('#closeBtn').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal){let r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}};
function keyboard(){
 const box=$('#keys'),en=state.lang==='en';
 box.replaceChildren();keys.clear();box.hidden=!state.showKeys&&(!en||innerWidth>760);
 box.classList.toggle('palette',!en);
 const labels={Backspace:icon('back'),Enter:'Enter '+icon('enter'),Escape:icon('reset'),' ':'Space',Shift:icon('shift')};
 let rows;
 if(en){
 rows=[[...'qwertyuiop','Backspace'],[..."asdfghjkl'"],['Shift',...'zxcvbnm,.?!'],['Escape',' ','Enter']];
 const extra=[...new Set([...target.toLowerCase()].filter(ch=>!rows.flat().includes(ch)))];
 if(extra.length)rows.splice(3,0,extra)
 }else{
 const chars=[...new Set(target.replaceAll(' ',''))].sort((a,b)=>a.localeCompare(b,state.lang));
 rows=[chars,['Escape',...(target.includes(' ')?[' ']:[]),'Backspace','Enter']]
 }
 for(const row of rows){
 let div=document.createElement('div');div.className='keyrow';
 row.forEach(key=>{
 let b=document.createElement('button');
 if(labels[key])b.innerHTML=labels[key];else b.textContent=key.toUpperCase();
 b.setAttribute('aria-label',key===' '?'Space':key);
 if(labels[key])b.className='special'+(key===' '?' space':'');
 b.tabIndex=-1;
 b.onclick=()=>{
  if(key==='Shift'){
    tap(500);const upper=b.classList.toggle('lowercase');
    keys.forEach((button,k)=>{if(/^[a-z]$/.test(k))button.textContent=upper?k:k.toUpperCase()});return
  }
  input(key)
 };
 div.append(b);keys.set(key,b)
 });box.append(div)
 }
}
$('#sentence').onclick=()=>{if(!ime.hidden)ime.focus()};
ime.addEventListener('compositionstart',()=>{composing=true});
ime.addEventListener('compositionend',()=>{composing=false;queueMicrotask(commitIME)});
function commitIME(){
 if(!composing&&ime.value){let s=ime.value;ime.value='';input(s)}
}
ime.oninput=e=>{if(!e.isComposing)commitIME()};
ime.onbeforeinput=e=>{if(!composing&&e.inputType==='deleteContentBackward'&&!ime.value){e.preventDefault();input('Backspace')}};
document.addEventListener('keydown',e=>{
 if(!target)return;
 if(modal.open||e.metaKey||e.ctrlKey||e.isComposing||composing)return;
 if(e.altKey){if(e.code==='KeyS'){e.preventDefault();listen()}return}
 if(['Enter',' '].includes(e.key)&&e.target.matches('button:focus-visible')&&e.target.tabIndex!==-1)return;
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move(e.key==='ArrowLeft'?-1:1);return}
 if(['Escape','Backspace','Enter'].includes(e.key)){
 e.preventDefault();if(!e.repeat||e.key==='Backspace')input(e.key);return
 }
 if(!ime.hidden){if(e.key.length===1||e.key==='Process')ime.focus();return}
 if(e.key.length===1){e.preventDefault();if(!e.repeat)input(e.key)}
});
document.addEventListener('click',e=>{if(e.detail&&e.target.closest('button')&&!modal.open)document.activeElement.blur()});
matchMedia('(min-width:761px)').onchange=()=>{keyboard();draw()};

function showBookRoute(){
 if(location.hash!=='#books'||!target)return;
 history.replaceState(null,'',location.pathname+location.search);
 if(!modal.open)bookMenu()
}
window.addEventListener('hashchange',showBookRoute);
async function startApp(){
 if(!builtInBook){
  document.body.inert=true;
  try{
   const data=await bookStorage();
   if(data){
    library.push(...data.chapters);
    for(const [key,clip] of Object.entries(data.clips))recordings[key]=clip;
    linkedBook=true
   }
  }catch{
   if(state.embeddedCount>0){
    document.body.inert=false;
    $('#status').textContent='개인 교재를 읽을 수 없습니다. 저장소 접근을 허용한 뒤 새로고침해 주세요.';
    return
   }
  }finally{document.body.inert=false}
 }
const firstVisit=!state.libraryVersion;
restoreBooks();
const version=new URLSearchParams(location.search).get('version')||document.body.dataset.start;
if(version){state.id=version==='level'?62:0;state.word=false;state.mode=0}
else if(firstVisit&&library.length&&state.id<bookStart){state.word=true;state.mode=0;state.id=bookStart}

 load();
 showBookRoute()
}
startApp();
