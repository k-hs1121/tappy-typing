// Personal English textbook. Source HTML is read as inert template content.
dict.books=['내 교재','My book','我的教材','マイ教材'];
dict.importBook=['단어장 가져오기','Import vocabulary','导入词汇表','単語帳を読み込む'];
dict.emptyBook=['한국어 뜻과 영어 단어, 예문을 Unit별로 연습해요.','Practice English words and sentences with Korean definitions.','按单元练习带韩文释义的英语词汇和例句。','韓国語の意味を見て英単語と例文を練習します。'];
const bookStart=lessons.length;
const personal=()=>lessons.slice(bookStart);
const isBook=g=>g>=100;
const escapeText=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
function appendRows(rows){
 for(const row of rows){
  lessons.push({...row,art:['book','note','bulb','heart','leaf','clock'][(lessons.length-bookStart)%6],
   group:100+row.unit,terms:{en:row.word,ko:row.meaning},en:row.sentence,
   ko:row.translation||'핵심 단어 · '+row.meaning})
 }
}
const library=JSON.parse(document.getElementById('library')?.textContent||'[]');
const libraryIds=[];
function restoreBooks(){
 // Reserve a fixed block for built-in rows. Keep legacy imports and bookmarks together.
 for(const chapter of library){
  const ids=chapter.rows.map((_,i)=>lessons.length+i);
  libraryIds.push(ids);
  appendRows(chapter.rows.map(r=>({...r,unit:chapter.unit,chapter:libraryIds.length-1,release:chapter.release})))
 }
 const embeddedCount=lessons.length-bookStart;
 const prior=state.embeddedCount??(state.libraryVersion?604:0);
 const shift=embeddedCount-prior;
 let saved=[];
 try{saved=JSON.parse(localStorage.tappyBook1||'[]')}catch{}
 appendRows(saved);
 if(shift>0){
  const migrate=id=>id>=bookStart+prior?+id+shift:id;
  const migrateKey=k=>k.replace(/\d+$/,n=>migrate(+n));
  state.saves=state.saves.map(migrateKey);
  state.records.forEach(r=>r.key=migrateKey(r.key));
  state.id=migrate(state.id);
  state.libraryVersion=1;
 }
 state.embeddedCount=embeddedCount;
 if(!lessons[state.id])state.id=0;
 const valid=k=>!!lessons[k.split(':')[2]];
 state.saves=state.saves.filter(valid);state.records=state.records.filter(r=>valid(r.key))
}
function selectBook(id,word){
 modal.close();reviewTitle='';review=null;state.lang='en';state.ui='ko';state.word=word;load(id,true)
}
function additions(){
 const batches=new Map();
 personal().forEach((r,i)=>{
  const id=bookStart+i;
  const key=r.added||String(r.release||'initial');
  if(!batches.has(key))batches.set(key,{key,ids:[],type:'import'});
  batches.get(key).ids.push(id)
 });
 const applied=new Map();
 personal().forEach((r,i)=>{
  if(!r.extra)return;
  const key='practice-'+(r.release||'v1');
  if(!applied.has(key))applied.set(key,{key,ids:[],type:'practice'});
  applied.get(key).ids.push(bookStart+i)
 });
 const history=Array.from(batches.values()).reverse();
 for(const batch of applied.values()){
  const released=batch.key.slice(9);
  const i=history.findIndex(b=>b.key===(released==='v1'?'initial':released));
  history.splice(i<0?history.length:i,0,batch)
 }
 return history
}
function unseen(){return additions().filter(b=>b.key!=='initial'&&!state.seen?.includes(b.key))}
function updates(){
 const rows=additions();
 const items=rows.map(batch=>{
  const {key,ids,type}=batch;
  const units=[...new Set(ids.map(id=>lessons[id].unit))].map(n=>'Unit '+n).join(' · ');
  const label=type==='practice'?'응용 문장':key==='initial'?'기본 교재':lessons[ids[0]].release?'새 교재':'가져온 단어';
  const date=['initial','practice-v1'].includes(key)?'2026.12.13':new Date(Number(key.replace('practice-',''))).toLocaleString('ko-KR');
  const badge=unseen().some(b=>b.key===key)?'NEW · ':'';
  return [badge+label+' '+ids.length+'개',date+' · '+units,()=>updateDetail(batch)]
 });
 openMenu('추가 내역',items,'항목을 열면 NEW 표시가 사라져요. 이전에 추가한 내용도 여기에서 다시 연습할 수 있어요.')
}
function updateDetail({ids,key,type}){
 state.seen=[...new Set([...(state.seen||[]),key])];store();controls();
 const choices=type==='practice'?[[2,'응용 문장']]:[[true,'단어·표현'],[false,'교재 예문']];
 const start=(id,w)=>{
  modal.close();review=ids;reviewTitle='추가 내역';state.ui='ko';state.lang='en';state.word=w;load(id,true)
 };
 const buttons=choices.map(([w,name])=>[name+' 모아 연습하기',ids.length+'개',()=>start(ids[0],w)]);
 openMenu('추가 내역',buttons);
 const list=document.createElement('div');list.className='newList';
 for(const id of ids){
  const r=lessons[id],b=document.createElement('button');
  b.innerHTML='<span>Unit '+r.unit+' · '+escapeText(r.word)+'<small>'+escapeText(type==='practice'?r.extra:r.en)+'</small></span>';
  b.onclick=()=>{modal.close();start(id,choices[0][0])};list.append(b)
 }
 $('#content').append(list);
 const back=document.createElement('button');back.textContent='← 추가 내역으로';back.onclick=()=>{modal.close();updates()};$('#content').append(back)
}

// Only parse the two JSON payloads. Never render or run the user's HTML.
const builtInBook=library.length>0;
const bookDatabase='tappy-local-library-v1';
let linkedBook=false;
function extractPersonalBook(text){
 function payload(id){
  const header=new RegExp('<script\\s+(?=[^>]*\\bid="'+id+'")(?=[^>]*\\btype="application/json")[^>]*>','i').exec(text);
  if(!header)throw Error('missing data');
  const start=header.index+header[0].length;
  const end=text.indexOf('<\/script>',start);
  if(end<start)throw Error('incomplete data');
  return JSON.parse(text.slice(start,end));
 }
 const chapters=payload('library'),audio=payload('recordings');
 const str=s=>typeof s==='string'&&s.length>0;
 const isChunk=a=>Array.isArray(a)&&a.length===5&&a.slice(0,4).every(str)&&Array.isArray(a[4])&&a[4].every(str);
 const isEntry=r=>[r.word,r.reading,r.part,r.meaning,r.sentence,r.extra].every(str)&&
  Array.isArray(r.analysis)&&r.analysis.every(isChunk);
 if(!Array.isArray(chapters)||!chapters.length||!chapters.every(c=>Number.isInteger(c.unit)&&c.unit>0&&
   str(c.name)&&str(c.title)&&str(c.code)&&Array.isArray(c.rows)&&c.rows.length&&c.rows.every(isEntry)))throw Error('invalid chapters');
 const clips=Object.create(null);
 for(const chapter of chapters)for(const r of chapter.rows){
  for(const s of [r.word,r.sentence,r.extra]){
   if(!str(audio[s])||!/^[a-zA-Z0-9+/]+=*$/.test(audio[s]))throw Error('missing audio');
   clips[s]=audio[s]
  }
 }
 return {chapters,clips}
}
async function bookStorage(data){
 const db=await new Promise((resolve,reject)=>{
  const req=indexedDB.open(bookDatabase,1);
  req.onupgradeneeded=()=>req.result.createObjectStore('library');
  req.onerror=()=>reject(req.error);
  req.onsuccess=()=>resolve(req.result)
 });
 try{
  return await new Promise((resolve,reject)=>{
   const tx=db.transaction('library',data?'readwrite':'readonly');
   const store=tx.objectStore('library');
   const req=data?store.put(data,'personal'):store.get('personal');
   tx.oncomplete=()=>resolve(req.result);
   tx.onabort=()=>reject(tx.error)
  })
 }finally{db.close()}
}
async function connectBook(file,message){
 if(!file)return;
 if(file.size>90*1024*1024){message.textContent='90MB 이하의 Tappy 개인용 파일을 선택해 주세요.';return}
 message.textContent='교재와 음성을 확인하고 있어요…';
 let data;
 try{data=extractPersonalBook(await file.text())}catch{
  message.textContent='교재와 음성이 포함된 개인용 Tappy.html을 선택해 주세요. 일반 단어장은 아래의 단어장 가져오기를 이용하세요.';return
 }
 if(linkedBook){
  const prior=library.flatMap(c=>c.rows),next=data.chapters.flatMap(c=>c.rows);
  if(!prior.every((r,i)=>next[i]?.word===r.word&&next[i]?.sentence===r.sentence)){
   message.textContent='기존 교재의 단어나 순서가 달라 연결을 유지했어요. 단어장 가져오기로 새 항목을 추가해 주세요.';return
  }
 }
 try{
  await bookStorage(data);
  location.reload()
 }catch{
  message.textContent='이 브라우저에 교재를 저장하지 못했어요. 저장 공간과 브라우저 설정을 확인하거나 Tappy.html을 직접 열어 주세요.'
 }
}
function connectionUI(){
 if(builtInBook)return;
 const panel=$('#libraryPanel');
 const empty=!personal().length;
 const area=document.createElement('div');
 area.className='bookLink'+(empty?' empty':'');
 area.innerHTML='<input id="bookLinkFile" hidden type="file" accept=".html,.htm,text/html"><button id="bookLinkButton"></button><small role="status" id="bookLinkInfo"></small>';
 const button=area.querySelector('button'),message=area.querySelector('small'),file=area.querySelector('input');
 button.innerHTML=icon('book')+(linkedBook?'개인 교재 연결됨 · 파일 업데이트':'개인 교재 연결');
 message.textContent=linkedBook?'이 브라우저에 저장됨': '개인용 Tappy.html을 한 번 선택하세요. 교재와 음성은 이 브라우저에만 저장됩니다.';
 button.onclick=()=>file.click();
 file.onchange=()=>connectBook(file.files[0],message);
 if(empty){
  panel.querySelectorAll('.bookChoice,#lookup,#chapters').forEach(el=>el.hidden=true);
  panel.prepend(area)
 }else panel.insertBefore(area,$('#importMore'))
}

function bookMenu(){
 const c=current();
 openMenu(t('books'),[]);
 let word=isBook(c.group)?state.word:true;
 const groups=[...new Set(personal().map(c=>c.unit))].sort((a,b)=>a-b);
 let unit=c.unit||groups[0]||1;
 $('#content').innerHTML=`<div id="libraryPanel">
 <div class="bookChoice"><button id="byWord">단어·표현</button><button id="bySentence">교재 예문</button><button id="byExtra" ${library.length?'':'hidden'}>응용 문장</button></div>
 <button id="updates" ${groups.length?'':'hidden'}>추가 내역 ${unseen().length?' · NEW '+unseen().length:''}  ›</button>
 <input type="search" id="lookup" placeholder="단어, 뜻, 예문 검색" aria-label="교재 검색">
 <div id="units" class="bookChoice"></div><div id="chapters"></div>
 <button id="importMore">${t('importBook')} ＋</button></div>`;
 const make=(label,detail,action,active=false)=>{
  const b=document.createElement('button');b.classList.toggle('selected',active);
  b.innerHTML='<span>'+escapeText(label)+(detail?'<small>'+escapeText(detail)+'</small>':'')+'</span>';
  b.onclick=action;return b
 };
 const completed=new Set(state.records.map(r=>r.key));
 function refresh(){
  const q=$('#lookup').value.trim().toLowerCase().replace(/[’‘]/g,"'");
  $('#byWord').classList.toggle('selected',word===true);
  $('#byExtra').classList.toggle('selected',word===2);
  $('#bySentence').classList.toggle('selected',!word);
  const units=$('#units'),body=$('#chapters');
  body.replaceChildren();units.replaceChildren();units.hidden=!!q;
  const start=(id)=>selectBook(id,word);
  if(word===2&&!groupIds(100+unit).some(i=>lessons[i].extra))unit=library[0].unit;
  if(q){
   for(let id=bookStart;id<lessons.length;id++){
    const r=lessons[id];
    if(word===2&&!r.extra)continue;
    if(![r.word,r.meaning,word===2?r.extra:r.en].some(v=>v.toLowerCase().includes(q)))continue;
    body.append(make('Unit '+r.unit+' · '+r.word,r.meaning+' · '+(word===2?r.extra:r.en),()=>start(id)))
   }
   if(!body.childElementCount)body.textContent='검색 결과가 없어요.';
   return
  }
  for(const u of groups){
   const count=groupIds(100+u).filter(i=>word!==2||lessons[i].extra).length;
   if(!count)continue;
   units.append(make('Unit '+u+' · '+count,'',()=>{unit=u;refresh()},u===unit))
  }
  function section(ids,name,subtitle){
   const label=id=>'en:'+Number(word)+':'+id;
   const count=ids.filter(id=>completed.has(label(id))).length;
   const first=ids.find(id=>!completed.has(label(id)))??ids[0];
   const button=make(name,subtitle,()=>start(first),ids.includes(state.id));
   const badge=document.createElement('b');badge.textContent=count+' / '+ids.length;
   button.append(badge);body.append(button)
  }
  library.forEach((ch,i)=>{
   if(ch.unit===unit)section(libraryIds[i],ch.code+'  '+ch.name,ch.title)
  });
  const extra=groupIds(unit+100).filter(id=>lessons[id].chapter==null);
  if(extra.length&&word!==2)section(extra,'추가한 단어',extra.slice(0,3).map(id=>lessons[id].word).join(' · '));
  if(!groups.length)body.textContent=t('emptyBook')
 }
 $('#updates').onclick=()=>{modal.close();updates()};
 $('#byExtra').onclick=()=>{word=2;refresh()};
 $('#byWord').onclick=()=>{word=true;refresh()};
 $('#bySentence').onclick=()=>{word=false;refresh()};
 $('#lookup').oninput=refresh;
 $('#importMore').onclick=()=>{modal.close();importBook()};
 refresh();connectionUI()
}
function bookDetails(c){
 const pronunciation=[c.part,c.reading].filter(Boolean).join(' · ');
 const grammar=(state.word===2?[]:c.analysis||[]).map(([role,desc,text,label,adj])=>{
  let parts='',offset=0;
  for(const word of adj){
   const i=text.indexOf(word,offset);if(i<0)continue;
   parts+=escapeText(text.slice(offset,i))+'<u>'+escapeText(word)+'</u>';offset=i+word.length;
  }
  parts+=escapeText(text.slice(offset));
  const color=({S:1,V:2,O:3,OI:3,C:4})[role]||0;
  return '<div title="'+escapeText(desc).replaceAll('"','&quot;')+'"><small class="s'+color+'">'+escapeText(label)+' · '+escapeText(({M:'수식어',V:'동사',F:'보충 표현',D:'연결 표현'})[role]||desc)+'</small><b>'+parts+'</b></div>'
 }).join('');
 return '<div class="gloss"><small>'+escapeText(pronunciation)+'</small><b>'+escapeText(c.word)+' · '+escapeText(c.meaning)+'</b><span lang="en">'+escapeText(state.word===2?c.extra:c.en)+'</span>'+escapeText(c.translation||'')+'</div>'+
 (grammar?'<div class="pieces grammar">'+grammar+'</div>':'')+
 (c.extra&&state.word!==2?'<div class="extraExample"><b>응용 문장</b><span>'+escapeText(c.extra)+'</span><button id="tryExtra">응용 문장 연습하기 →</button></div>':'')+
 '<button id="swapPractice">'+(state.word===true?'이 예문 타이핑':'이 단어 타이핑')+'</button>'
}
const unitOf=s=>Number(String(s).match(/(?:unit|유닛|단원)[\s_#.-]*0*(\d{1,3})\b/i)?.[1]);
const tidy=s=>String(s||'').replace(/\s+/g,' ').trim();
const headers={
 unit:/^(unit|단원|유닛)$/i,word:/단어|어휘|^word|^english|vocab/i,
 reading:/발음|읽기|pronunciation/i,meaning:/단어뜻|뜻|의미|mean|definition/i,
 part:/품사|part of speech|^pos$/i,translation:/문장뜻|해석|번역|translation/i,
 sentence:/예문|문장|예시|example|sentence/i
};
function parseBook(source,fallback){
 let unit=fallback,columns=null,skip=0;
 const rows=[];
 function row(values,isHeader=false){
  const cells=values.map(tidy);
  if(!cells.join('').length)return;
  if(cells.length===1&&unitOf(cells[0])){unit=unitOf(cells[0]);columns=null;return}
  const fields={};
  for(const [k,pattern] of Object.entries(headers)){
   const i=cells.findIndex(v=>pattern.test(v)&&(!['meaning','sentence'].includes(k)||!headers.translation.test(v)));
   if(i>=0)fields[k]=i
  }
  if(fields.word!=null&&fields.sentence!=null&&fields.meaning!=null){columns=fields;return}
  if(isHeader||cells.every(s=>/^[-: ]*$/.test(s)))return;
  if(!columns&&/^\d+[.)]?$/.test(cells[0]))cells.shift();
  if(!columns&&unitOf(cells[0]))unit=unitOf(cells.shift());
  const map=columns||(cells.length===3?{word:0,meaning:1,sentence:2}:{word:0,reading:1,meaning:2,part:3,sentence:4,translation:5});
  const val=k=>cells[map[k]]||'';
  const number=unitOf(val('unit'))||Number(val('unit'))||unit;
  const word=val('word').replace(/^\d+[.)]\s*/,''),meaning=val('meaning');
  let sentence=val('sentence'),translation=val('translation');
  const split=sentence.match(/^(.+?[.!?])\s*([가-힣].*)$/);
  if(split){sentence=split[1];translation=translation||split[2]}
  sentence=sentence.replace(/\s+([,!?]|\.(?!\.))/g,'$1');
  if(!/^[a-z]/i.test(word)||!meaning||!/[a-z]/i.test(sentence)||!Number.isInteger(number)||number<1||number>999||/[가-힣]/.test(sentence)||word.length>120||sentence.length>600||/[\uD800-\uDFFF]/.test(word+sentence)){skip++;return}
  rows.push({unit:number,word,reading:val('reading'),meaning,part:val('part'),sentence,translation})
 }
 if(/<table\b/i.test(source)){
  const template=document.createElement('template');template.innerHTML=source;
  const root=template.content;
  root.querySelectorAll('style,script,button,svg,[hidden].label,.grammar-label,.gram-label,.tag-label,rt').forEach(n=>n.remove());
  root.querySelectorAll('br').forEach(n=>n.replaceWith(' '));
  for(const el of root.querySelectorAll('h1,h2,h3,h4,h5,h6,table')){
   if(el.tagName!=='TABLE'){unit=unitOf(el.textContent)||unit;continue}
   columns=null;
   const parent=el.closest('[data-unit],[id*="unit" i]');
   const code=parent?.dataset.unit||'';
   unit=unitOf(el.caption?.textContent)||unitOf(code)||Number(code)||unitOf(parent?.id)||unit;
   for(const tr of el.rows){
    const values=Array.from(tr.cells,cell=>{
     if(cell.matches('.example[data-original]'))return cell.dataset.original;
     const copy=cell.cloneNode(true);
     copy.querySelectorAll('.idx,.analysis-example').forEach(n=>n.remove());
     copy.querySelectorAll('.label,small,sup,.tag').forEach(n=>{if(/^(주어|동사|목적어|보어|형용사|부사|전치사|대명사|명사|관사|S|V|O|C)$/i.test(tidy(n.textContent)))n.remove()});
     return copy.textContent
    });
    row(values,!!tr.closest('thead'))
   }
  }
 }else{
  for(const line of source.split(/\r?\n/)){
   if(!line.trim())continue;
   row(line.includes('\t')?line.split('\t'):line.trim().replace(/^\||\|$/g,'').split('|'))
  }
 }
 const key=r=>JSON.stringify([r.unit,r.word.toLowerCase(),r.sentence]);
 const known=new Set(personal().map(key));let duplicates=0;
 const fresh=rows.filter(r=>{const k=key(r);if(known.has(k)){duplicates++;return false}known.add(k);return true});
 return {fresh,duplicates,skip}
}
function importBook(){
 openMenu(t('importBook'),[]);
 const host=$('#content');
 host.innerHTML=`<div class="importer">
 <label class="fileLabel">HTML 단어장 또는 텍스트 파일 선택<input type="file" accept=".html,.htm,.txt,.tsv" id="bookFile"></label>
 <label>또는 표를 붙여 넣으세요<textarea rows="5" id="paste" placeholder="Unit 1&#10;영어 단어 | 한글 발음 | 뜻 | 품사 | 짧은 문장"></textarea></label>
 <label>단원 표시가 없을 때 사용할 Unit <input id="unitNumber" type="number" min="1" max="999" value="1"></label>
 <small>영어 단어 · 한글 발음 · 뜻 · 품사 · 짧은 문장 순서로 입력하세요. 탭 또는 | 로 구분하고, 문장 해석은 맨 끝에 추가할 수 있어요.</small>
 <p id="feedback" role="status">이 브라우저에만 저장돼요. 가져오기 전에 아래에서 인식 결과를 확인하세요.</p>
 <div id="preview"></div><button id="addRows" disabled>교재에 추가</button></div>`;
 const paste=$('#paste'),file=$('#bookFile'),unit=$('#unitNumber'),add=$('#addRows'),preview=$('#preview'),feedback=$('#feedback');
 let pending=[];
 function refresh(){
  const {fresh,duplicates,skip}=parseBook(paste.value,Number(unit.value));
  pending=fresh;
  add.disabled=!fresh.length;
  add.textContent=fresh.length?fresh.length+'개 추가하고 연습하기':'교재에 추가';
  feedback.textContent='추가 가능 '+fresh.length+'개 · 중복 '+duplicates+'개 · 인식 제외 '+skip+'행';
  preview.replaceChildren();
  for(const r of fresh){
   const div=document.createElement('div');
   div.innerHTML='<b>Unit '+r.unit+' · '+escapeText(r.word)+'</b> '+escapeText([r.reading,r.meaning,r.part].filter(Boolean).join(' · '))+'<br>'+escapeText(r.sentence)+(r.translation?'<br>'+escapeText(r.translation):'');
   preview.append(div)
  }
 }
 file.onchange=async()=>{
  const f=file.files[0];if(!f)return;
  if(!builtInBook&&/\.html?$/i.test(f.name)&&f.size>4000000){
   await connectBook(f,feedback);return
  }
  if(f.size>4000000){feedback.textContent='4MB 이하의 표를 사용해 주세요.';return}
  paste.value=await f.text();refresh()
 };
 unit.oninput=paste.oninput=refresh;
 add.onclick=()=>{
  if(!pending.length)return;
  const first=lessons.length;
  const added=String(Date.now());appendRows(pending.map(r=>({...r,added})));
  try{
   const saved=personal().filter(r=>r.chapter==null).map(({unit,word,reading,meaning,part,sentence,translation,added})=>({unit,word,reading,meaning,part,sentence,translation,added}));
   localStorage.tappyBook1=JSON.stringify(saved)
  }catch{alert('브라우저 저장 공간을 사용할 수 없어 이번에 연 화면에서만 연습할 수 있어요.')}
  modal.close();state.ui='ko';state.lang='en';state.mode=0;state.word=true;review=null;load(first)
 }
}
