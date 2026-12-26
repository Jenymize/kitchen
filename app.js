{
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const DAYS=['Понедельник','Вторник','Среда','Четверг','Пятница','Суббота','Воскресенье'],SLOT=['Завтрак','Основное блюдо','Перекус или десерт'],KIND=['b','m','d'];
// Вне Claude чата нет: прячем всё, что с ним связано, остаются настройки
const solo=!window.claude?.use;if(solo){document.body.classList.add('solo');$('navchat').textContent=$('chath').textContent='Настройки';$('seth').textContent='Моя цель'}
const today=()=>(new Date().getDay()+6)%7;

// ---------- Тарелки: каждый предмет рисуется вокруг (0,0) ----------
const SP={
nori:'<rect x="-15" y="-13" width="30" height="27" rx="4" fill="#0f2a20"/><rect x="-15" y="-15" width="30" height="26" rx="4" fill="#24513d"/><path d="M-9-10V6M-1-11V7M8-10V6" stroke="#3c7358" stroke-width="2.5"/>',
pome:'<path d="M0-9Q9-2 6 5Q0 10-6 5Q-9-2 0-9Z" fill="#a3122f"/><ellipse cx="-2" cy="-1" rx="2" ry="3" fill="#f58a9c"/>',
pers:'<circle r="18" fill="#d9600f"/><circle r="17" cy="-1.5" fill="#ff9433"/><path d="M0-12V9M-10-7L10 5M-10 5L10-7" stroke="#ffc885" stroke-width="3" stroke-linecap="round"/>',
burrata:'<circle r="26" cy="3" fill="#d8d0c2"/><circle r="26" fill="#fffef9"/><path d="M-14-4Q-4-16 8-10M-6 10Q6 14 14 4" stroke="#e6dece" stroke-width="4" fill="none" stroke-linecap="round"/>',
bagel:'<path fill-rule="evenodd" d="M0-42A42 42 0 1 0 .1-42ZM0-13A13 13 0 1 1-.1-13Z" fill="#c4863c"/><path d="M-26-20Q0-40 26-20" stroke="#ecc083" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-30 6Q-18 34 6 30T32 4" stroke="#ff8458" stroke-width="13" fill="none" stroke-linecap="round"/>',
mussel:'<path d="M-18 6Q-14-14 6-15Q20-12 18 4Q4 16-18 6Z" fill="#27304a"/><path d="M-11 4Q-7-8 6-9Q14-7 12 2Q2 9-11 4Z" fill="#f3a65a"/>',
asparagus:'<path d="M-24 0H14" stroke="#5f9a3c" stroke-width="8" stroke-linecap="round"/><path d="M10-7Q26-5 28 0Q26 5 10 7Z" fill="#3f7a34"/>',
wrap:'<path d="M-58 14A58 50 0 0 1 58 14Q30 26 0 26T-58 14Z" fill="#c98f45"/><path d="M-58 8A58 52 0 0 1 58 8Q30 20 0 20T-58 8Z" fill="#f3d597"/><g fill="#cf9a50"><circle cx="-24" cy="-8" r="5"/><circle cx="8" cy="-24" r="6"/><circle cx="28" cy="-2" r="4"/></g>',
orange:'<circle r="16" fill="#f08a1d"/><circle r="13" fill="#ffc46b"/><path d="M0-12V12M-11-6L11 6M-11 6L11-6" stroke="#fff0d2" stroke-width="2.5"/>',
pepper:'<path d="M-16-8Q0 10 16-8" fill="none" stroke="#a81c1c" stroke-width="11" stroke-linecap="round"/><path d="M-16-10Q0 8 16-10" fill="none" stroke="#e8432f" stroke-width="8" stroke-linecap="round"/>',
salmon:'<path d="M-46-14Q-30-30 0-27T46-10Q50 10 30 20T-30 22Q-52 10-46-14Z" fill="#c9502f"/><path d="M-46-18Q-30-34 0-31T46-14Q50 4 30 14T-30 16Q-52 6-46-18Z" fill="#ff8458"/><path d="M-28-26Q-16-4-27 15M-8-30Q6-6-5 16M13-28Q26-8 16 15" stroke="#ffc9ae" stroke-width="4" fill="none"/>',
salmoncube:'<rect x="-13" y="-10" width="26" height="23" rx="5" fill="#c9502f"/><rect x="-13" y="-13" width="26" height="21" rx="5" fill="#ff8458"/><path d="M-6-12Q0-3-5 7M5-12Q10-3 5 7" stroke="#ffc9ae" stroke-width="2.5" fill="none"/>',
egg:'<path d="M-30-6Q-26-30-2-27T30-8Q34 14 14 24T-22 20Q-36 10-30-6Z" fill="#fffdf6" stroke="#eadfca" stroke-width="2"/><circle r="12" fill="#f7a81b"/><ellipse cx="-4" cy="-5" rx="4" ry="3" fill="#ffdc85"/>',
halfegg:'<ellipse rx="17" ry="21" fill="#fffdf6" stroke="#e5d8c0" stroke-width="2"/><circle cy="2" r="10" fill="#f7a81b"/>',
omelette:'<path d="M-60 6Q-52-40 4-42T62 2Q40 36-4 36T-60 6Z" fill="#d99a1c"/><path d="M-60 0Q-52-46 4-48T62-4Q40 28-4 28T-60 0Z" fill="#ffcf4d"/><path d="M-40-8Q0-34 44-10" stroke="#e8a92c" stroke-width="4" fill="none"/>',
cherry:'<circle r="12" fill="#c5221f"/><circle r="12" cx="-1" cy="-2" fill="#ee3d2f"/><ellipse cx="-5" cy="-7" rx="4" ry="2.5" fill="#ffb1a1"/>',
olive:'<ellipse rx="10" ry="8" fill="#4c5a1d"/><ellipse cy="-1" rx="9" ry="6.5" fill="#76862f"/><circle cx="4" cy="-1" r="3" fill="#2c3410"/>',
leaf:'<path d="M0 24C-2 14-6 12-12 12C-18 10-14 2-8 3C-16-2-14-10-7-8C-12-18-4-24 1-23C8-22 11-15 7-8C14-10 16-2 9 3C15 3 18 10 12 12C6 12 3 14 0 24Z" fill="#3f8a34"/><path d="M0 20L2-16" stroke="#9bd077" stroke-width="2"/>',
shrimp:'<path d="M14-12A17 17 0 1 0 12 14" fill="none" stroke="#e0603f" stroke-width="13" stroke-linecap="round"/><path d="M13-13A17 17 0 1 0 11 12" fill="none" stroke="#ff9a78" stroke-width="9" stroke-linecap="round"/><path d="M-6-19L-3-11M-18-6L-10-3M-15 10L-9 5" stroke="#fff0e6" stroke-width="2.5"/><path d="M12 14L24 9L22 21Z" fill="#e0603f"/>',
potato:'<path d="M-17-8Q-6-18 10-13T18 6Q8 17-8 14T-17-8Z" fill="#c98f2b"/><path d="M-17-10Q-6-20 10-15T18 3Q8 13-8 10T-17-10Z" fill="#f8d873"/>',
broccoli:'<path d="M-4 0H5L7 20H-6Z" fill="#9cc45f"/><circle cx="-9" cy="-3" r="10" fill="#2f7a35"/><circle cx="9" cy="-3" r="10" fill="#2f7a35"/><circle cy="-11" r="12" fill="#469a45"/>',
carrot:'<circle r="11" fill="#d9640f"/><circle r="11" cy="-2" fill="#ff8c2e"/><circle r="4" cy="-2" fill="#ffb870"/>',
cucumber:'<circle r="15" fill="#3c8238"/><circle r="12" fill="#d9efb4"/><g fill="#a2c872"><circle cx="-4" cy="-3" r="2"/><circle cx="5" cy="-2" r="2"/><circle cy="5" r="2"/></g>',
avocado:'<path d="M-20 12Q-24-14 0-20T20 12Q8 4 0 4T-20 12Z" fill="#4d7a2c"/><path d="M-16 7Q-18-11 0-16T16 7Q8 0 0 0T-16 7Z" fill="#dbe87c"/>',
pea:'<ellipse rx="8" ry="6.5" fill="#74b13c"/><ellipse cx="-2" cy="-2" rx="3" ry="2" fill="#c0e487"/>',
chick:'<circle r="8" fill="#c78e3c"/><circle r="8" cx="-1" cy="-1.5" fill="#efc474"/>',
feta:'<path d="M-10-8L8-11L12 7L-8 11Z" fill="#d9d2c0"/><path d="M-10-10L8-13L12 4L-8 8Z" fill="#fffef8"/>',
tofu:'<rect x="-14" y="-10" width="28" height="24" rx="4" fill="#c78d3e"/><rect x="-14" y="-14" width="28" height="22" rx="4" fill="#fbe7b9"/><path d="M-8-9L7 3M-8 1L0-10" stroke="#dfb36a" stroke-width="2.5"/>',
mushroom:'<path d="M-6 0H6L8 16H-8Z" fill="#f4e6d3"/><path d="M-18 2Q-16-17 0-17T18 2Z" fill="#b98a62"/>',
berry:'<circle r="11" fill="#33386f"/><circle cx="-1" cy="-2" r="10" fill="#5b62ab"/><path d="M-5-4L0-7L5-4L3 1H-3Z" fill="#2b2f5e"/>',
nut:'<path d="M-12 0Q-10-13 0-8Q10-13 12 0Q10 12 0 8Q-10 12-12 0Z" fill="#b37a3f"/><path d="M0-8V8M-7-3Q-3 0-7 4M7-3Q3 0 7 4" stroke="#7a4c20" stroke-width="2" fill="none"/>',
kraut:'<path d="M-18 6Q-8-14 2 0T18-6M-16-4Q-4 12 6-2T16 8M-10 12Q0-8 12-12" fill="none" stroke="#e2cf72" stroke-width="4.5" stroke-linecap="round"/>',
crumb:'<path d="M-13-4Q-8-13 3-10T13 3Q6 12-5 9T-13-4Z" fill="#6f3520"/><path d="M-12-6Q-7-14 3-11T11 0Q5 7-4 5T-12-6Z" fill="#a55a37"/>',
tuna:'<path d="M-20-6Q-4-18 14-10T18 8Q2 16-14 11T-20-6Z" fill="#c98d78"/><path d="M-14-6L12-8M-15 1L14 0M-10 7L10 7" stroke="#f3cdbd" stroke-width="3"/>',
toast:'<path d="M-34-20Q-34-34-18-32H18Q34-34 34-20L30 32H-30Z" fill="#a8652b"/><path d="M-28-18Q-28-28-16-27H16Q28-28 28-18L25 26H-25Z" fill="#b8cf5a"/><path d="M-16-8Q0-20 15-7T10 14Q-6 18-14 9Z" fill="#dda590"/>',
beet:'<path d="M-11-9L9-12L13 8L-8 12Z" fill="#6b1036"/><path d="M-11-11L9-14L13 4L-8 8Z" fill="#a81f55"/>',
patty:'<ellipse cy="4" rx="27" ry="23" fill="#8f5221"/><ellipse rx="27" ry="22" fill="#d89145"/><path d="M-13-6L10-10M-15 4L15 2" stroke="#a96427" stroke-width="4" stroke-linecap="round"/>',
apple:'<circle r="40" cy="4" fill="#8f2a18"/><circle r="39" fill="#cf4b2c"/><circle r="17" fill="#f3d9a0"/><circle r="9" fill="#8a5627"/><path d="M-27-12Q-20-28-6-31" stroke="#f29a7c" stroke-width="5" fill="none" stroke-linecap="round"/>'};
const BIG=['bagel','burrata','wrap','salmon','omelette','toast','apple','patty','egg'];
function plate(r){
 const [base,list]=Array.isArray(r.a)?r.a:['','leaf4 cherry4 potato4'];
 const it=list.split(' ').flatMap(x=>{const m=x.match(/^([a-z]+)(\d+)$/);return m&&SP[m[1]]?Array(+m[2]).fill(m[1]):[]});
 const big=it.filter(x=>BIG.includes(x)),sm=it.filter(x=>!BIG.includes(x)),byKind={};sm.forEach(x=>(byKind[x]??=[]).push(x));
 const mix=[];while(Object.values(byKind).some(a=>a.length))for(const a of Object.values(byKind))if(a.length)mix.push(a.pop());
 let g='<ellipse cx="106" cy="112" rx="88" ry="86" fill="#5b1d1026"/><circle cx="100" cy="100" r="90" fill="#e6dbd2"/><circle cx="100" cy="98" r="89" fill="#fffdfa"/><circle cx="100" cy="99" r="68" fill="#f3ebe4"/><circle cx="100" cy="101" r="66" fill="#fffaf5"/>';
 if(base[0]==='#')g+=`<circle cx="100" cy="100" r="70" fill="${base}"/><path d="M48 76A58 58 0 0 1 98 42" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="5" stroke-linecap="round"/>`;
 if(base==='noodle')g+='<circle cx="100" cy="100" r="64" fill="#b99467"/><g fill="none" stroke="#dcbd92" stroke-width="5">'+[12,22,32,42,52].map((q,i)=>`<ellipse cx="${100+(i%2?6:-6)}" cy="${100+(i%3-1)*5}" rx="${q}" ry="${q*.82}" transform="rotate(${i*37} 100 100)"/>`).join('')+'</g>';
 if(base==='rice'){g+='<circle cx="100" cy="100" r="66" fill="#efe3cb"/>';for(let i=0;i<60;i++){const a=i*2.4,q=8*Math.sqrt(i);g+=`<ellipse cx="${(100+q*Math.cos(a)).toFixed(0)}" cy="${(100+q*Math.sin(a)).toFixed(0)}" rx="4.5" ry="2" fill="#fffdf5" transform="rotate(${i*47%180} ${(100+q*Math.cos(a)).toFixed(0)} ${(100+q*Math.sin(a)).toFixed(0)})"/>`}}
 const put=(k,x,y,a,s=1)=>`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a}) scale(${s})">${SP[k]}</g>`;
 const ring=big.length&&sm.length;
 mix.forEach((k,i)=>{const n=mix.length,a=ring?i/n*6.283+.4:i*2.4,q=ring?52:(n<2?0:52*Math.sqrt((i+.35)/n));g+=put(k,100+q*Math.cos(a),100+q*Math.sin(a),(i*53)%70-35,n>12?.92:1.08)});
 big.forEach((k,i)=>{const n=big.length,a=i/n*6.283-2.6,q=n<2?0:k===big[0]?27:22;g+=put(k,100+q*Math.cos(a),100+q*Math.sin(a),n<2?-14:i*28-14,n<2?1:n>2?.86:.95)});
 return `<svg viewBox="0 0 200 204" aria-hidden="true">${g}</svg>`}

// ---------- Состояние и хранение ----------
const S={settings:{goal:90,avoid:'',place:'',about:'',people:1,cook:2},plan:null,favs:{},own:{},chat:[],bought:{},food:{}};
let foodV=0;const byName={};ITEMS.forEach(x=>byName[x.n.toLowerCase()]=x.k);for(const k in P)byName[P[k][0].toLowerCase()]=k;
const mark=x=>S.food[x.k||byName[x.name.toLowerCase()]||x.name],no=r=>r.items.filter(x=>mark(x)?.s==='n');
let col=null,ready=false,mode='wait';const busy={},chain={};
const all=()=>[...R,...Object.values(S.own)],get=id=>all().find(r=>r.id===id);
const can=()=>{if(ready)return true;toast('Ещё загружаю сохранённое, секунду');return false};
// Без доступа к базе (гость по ссылке) всё хранится в браузере гостя
const LS='kitchen:',ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(LS+k);v===null?localStorage.removeItem(LS+k):localStorage.setItem(LS+k,v);return true}catch{return null}};
const lsDocs=()=>{const o={};try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith(LS+'doc:'))o[k.slice(LS.length+4)]=JSON.parse(localStorage.getItem(k))}}catch{}return o};
let owner=false;
function put(id,data){if(!col){if(mode==='dev'&&!ls('doc:'+id,data===null?null:JSON.stringify(data)))toast('Браузер не дал сохранить');return}
 busy[id]=(busy[id]||0)+1;
 chain[id]=(chain[id]||Promise.resolve()).then(()=>data===null?col?.doc(id).delete():col?.doc(id).set(data)).catch(()=>{if(!owner&&!ls('cloud')){ls('doc:'+id,data===null?null:JSON.stringify(data));col=null;mode='dev';note()}else toast('Не получилось сохранить. Проверь связь и повтори')}).finally(()=>busy[id]--)}
function validOwn(x){if(!x||typeof x.n!=='string'||!Array.isArray(x.items)||!Array.isArray(x.s))return null;
 const num=(v,m)=>Math.min(m,Math.max(0,Math.round(+v||0)));
 return{id:String(x.id),n:x.n.slice(0,120),m:['b','m','d'].includes(x.m)?x.m:'m',min:num(x.min,600),t:(Array.isArray(x.t)?x.t:[]).map(String),own:1,p:num(x.p,200),kcal:num(x.kcal,3000),f:num(x.f,100),a:Array.isArray(x.a)?x.a.map(String):null,s:x.s.map(String).slice(0,20),items:x.items.slice(0,40).map(i=>({name:String(i?.name||'').slice(0,80),g:num(i?.g,3000),cat:'Из моих рецептов'})).filter(i=>i.name)}}
function apply(id,v){
 if(id==='settings')Object.assign(S.settings,v);if(id==='plan'&&v.v===2&&Array.isArray(v.days)&&v.days.length===7)S.plan=v.days.map(x=>[0,1,2].map(i=>x?.s?.[i]||null));
 if(id==='favs')S.favs=v.ids||{};if(id==='food'&&Array.isArray(v.list)){for(const x of v.list)if(x&&typeof x.k==='string')S.food[x.own?x.k:byName[x.k.toLowerCase()]||x.k]={s:['l','e','n'].includes(x.s)?x.s:'',b:!!x.b,own:!!x.own};foodV++}
 if(id==='bought')S.bought=v.ids||{};if(id==='chat'&&Array.isArray(v.list)&&!ctl)S.chat=v.list}
function local(){if(ready)return;col=null;const d=lsDocs();for(const id in d){if(id.startsWith('own-')){const r=validOwn({...d[id],id});if(r)S.own[id]=r}else if(d[id])apply(id,d[id])}
 mode=ls('test','1')?'dev':'local';if(!S.plan)base=makeWeek(7);ready=true;foodV++;render()}
async function boot(){
 const cl=window.claude;if(!cl?.use)return local();
 // Кто уже сохранял в аккаунт, того в браузерное хранилище не переводим, иначе правки потеряются
 const wait=setTimeout(()=>{if(ready)return;if(ls('cloud')){mode='slow';note()}else local()},8000);
 try{const[db,user]=await Promise.all([cl.use('db'),cl.use('user')]);const id=user&&await user.id();owner=!!(user&&await user.isOwner?.());if(!db||!id)throw 0;
  if(!owner&&(ready||Object.keys(lsDocs()).length)){clearTimeout(wait);return local()}
  if(ready){ready=false;Object.assign(S,{plan:null,favs:{},own:{},chat:[],bought:{},food:{}});mode='wait';note()}
  col=db.collection('data/users/'+id);const c=col;
  c.onSnapshot(q=>{if(!col&&ready||q.metadata?.fromCache&&!ready)return;clearTimeout(wait);if(owner)ls('cloud','1');const own={};
   for(const d of q.docs){const v=structuredClone(d.data());if(d.id.startsWith('own-')){const r=validOwn({...v,id:d.id});if(r)own[d.id]=r;continue}
    if(!busy[d.id])apply(d.id,v)}
   for(const k in S.own)if(busy[k]&&!own[k])own[k]=S.own[k];
   for(const k in own)if(busy[k]&&!S.own[k])delete own[k];
   S.own=own;if(!ready&&!S.plan)base=makeWeek(7);ready=true;mode='ok';foodV++;render()},()=>{if(!ready&&!owner&&!ls('cloud')){clearTimeout(wait);local()}else{mode='slow';note()}});
 }catch{if(ls('cloud')){clearTimeout(wait);mode='slow';note()}else{clearTimeout(wait);local()}}}
const note=()=>$('save').textContent={wait:'Загружаю сохранённое.',ok:'План, любимое и чат сохраняются в твоём аккаунте.',slow:'Связь медленная, сохранённое ещё не загрузилось.',dev:'Отметки и план сохраняются в этом браузере, на другом устройстве их не будет.',local:'Сейчас изменения не сохраняются.'}[mode];
let tt;function toast(m,undo){const t=$('toast');t.textContent=m;if(undo){const b=document.createElement('button');b.textContent='Вернуть';b.onclick=()=>{undo();t.hidden=true};t.append(b)}t.hidden=false;clearTimeout(tt);tt=setTimeout(()=>t.hidden=true,6000)}

// ---------- План ----------
const has=(r,...k)=>r.items.some(x=>k.includes(x.k)),isFish=r=>r.t.includes('fish'),fat=r=>has(r,'salmon','smoked'),pulse=r=>has(r,'chick','beans','lentil','glentil','tofu','silken','edamame','tempeh','peas');
const rows=d=>d.map(get).filter(Boolean),tot=(d,k)=>rows(d).reduce((s,r)=>s+r[k],0);
function rng(a){return()=>{a=a*1664525+1013904223>>>0;return a/4294967296}}
// Основное блюдо готовится на cook() дней подряд: Пн–Вт, Ср–Чт, Пт–Сб, Вс
const cook=()=>S.settings.cook===1?1:2,first=d=>d-d%cook(),block=d=>DAYS.map((_,i)=>i).filter(i=>first(i)===first(d)),left=d=>first(d)!==d;
function makeWeek(seed){const rnd=rng(seed),sh=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
 const pool=all().filter(r=>!r.rare&&!no(r).length),pb=pool.filter(r=>r.m==='b'),pm=pool.filter(r=>r.m==='m'&&(r.min<=25||S.favs[r.id])),d=pool.filter(r=>r.m==='d'&&r.min<=10);let best,bs=-1e9;
 for(let k=0;k<600;k++){const b=sh(pb),m=sh(pm),cnt={};let last='';
  const w=DAYS.map((_,i)=>{const B=b[i%(b.length||1)],M=m[first(i)/cook()%(m.length||1)],q=(B?.p||0)+(M?.p||0);
   // Перекус добирает белок до цели, не чаще двух раз в неделю и не два дня подряд
   const free=sh(d.filter(r=>r.id!==last&&(cnt[r.id]||0)<2)),ok=free.filter(r=>q+r.p>=S.settings.goal),X=ok[0]||free.sort((x,y)=>y.p-x.p)[0]||d[i%(d.length||1)];if(X){cnt[X.id]=(cnt[X.id]||0)+1;last=X.id}return[B,M,X]});let s=0;const M=w.map(x=>x[1]).filter(Boolean);
  s-=Math.max(0,M.filter(r=>has(r,'tuna')).length+w.filter(x=>x[0]&&has(x[0],'tuna')).length-3)*40+Math.max(0,2-M.filter(fat).length)*50;if(!M.some(r=>r.t.includes('veg')))s-=60;for(const g of['shrimp','salmon','smoked','rice','pasta','soba','cous','buck'])s-=Math.max(0,M.filter(r=>has(r,g)).length-2)*30;
  w.forEach((z,i)=>{const x=z.filter(Boolean),p=x.reduce((q,r)=>q+r.p,0),f=x.reduce((q,r)=>q+r.f,0);s-=Math.max(0,S.settings.goal-p)*4+Math.max(0,25-f);
   s+=x.reduce((q,r)=>q+r.items.filter(y=>mark(y)?.s==='l').length*4,0);
   if(!left(i)&&z[1])s-=Math.max(0,z[1].min-20)*2;if(z[0])s-=Math.max(0,z[0].min-(i>4?25:12))*4;
   if(x.filter(fat).length>1)s-=12;for(const g of['tuna','shrimp','egg','edamame','avocado'])if(x.filter(r=>has(r,g)).length>1)s-=12});
  if(s>bs){bs=s;best=w}}
 return best.map(x=>[0,1,2].map(i=>x[i]?.id||null))}
let base=makeWeek(7),memo=null;
// Если в плане есть то, что отмечено «не ем», подставляем похожее по роли блюдо
function plan(){const src=S.plan||base;if(memo?.src===src&&memo.v===foodV)return memo.out;
 const out=src.map(x=>[...x]),bad=id=>{const r=get(id);return r&&no(r).length};
 out.forEach((x,d)=>x.forEach((id,s)=>{if(!bad(id))return;const used=new Set(out.flat());let c=all().filter(r=>r.m===KIND[s]&&!r.rare&&!no(r).length&&r.min<=(s===1?25:s?10:15));const f=c.filter(r=>!used.has(r.id));if(f.length)c=f;c.sort((a,b)=>b.p-a.p);const n=c[(d*3+s)%Math.min(4,c.length||1)]?.id||null;(s===1?block(d).filter(i=>out[i][1]===id):[d]).forEach(i=>out[i][s]=n)}));
 memo={src,v:foodV,out};return out}
function setPlan(p,msg){if(!can())return;const old=S.plan;S.plan=p;const save=()=>put('plan',S.plan?{v:2,days:S.plan.map(s=>({s}))}:null);save();render();toast(msg,()=>{S.plan=old;save();render()})}
const setSlot=(p,d,s,id)=>(s===1?block(d):[d]).forEach(i=>p[i][s]=id);
function swap(d,s){const p=plan().map(x=>[...x]),used=new Set(p.flat());let c=all().filter(r=>r.m===KIND[s]&&!r.rare&&!no(r).length&&r.id!==p[d][s]&&(s===1||r.min<=(s?10:d>4?25:15)));const fresh=c.filter(r=>!used.has(r.id));if(fresh.length)c=fresh;
 const other=p[d].filter((_,i)=>i!==s),need=S.settings.goal-tot(other,'p');const good=c.filter(r=>r.p>=need);if(good.length>2)c=good;if(s===1){const quick=c.filter(r=>r.min<=25||S.favs[r.id]);if(quick.length)c=quick}
 const r=c[Math.random()*c.length|0];if(!r)return toast('Других блюд из твоих продуктов пока нет'+(solo?'':', спроси чат'));setSlot(p,d,s,r.id);setPlan(p,SLOT[s]+': '+r.n)}

// ---------- Экраны ----------
const meta=r=>`<b>${r.p} г белка</b>, ${r.min} мин, ${r.kcal} ккал`;
const heart='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20C5 15 3 12 3 8.5A4.5 4.5 0 0 1 12 7A4.5 4.5 0 0 1 21 8.5C21 12 19 15 12 20Z"/></svg>';
const like=r=>`<button class="like" data-like="${esc(r.id)}" aria-pressed="${!!S.favs[r.id]}" aria-label="Любимое: ${esc(r.n)}">${heart}</button>`;
const pic=r=>`<button class="pic" data-open="${esc(r.id)}" aria-label="Открыть рецепт: ${esc(r.n)}">${plate(r)}</button>`;
function drawToday(){$('hello').hidden=!ready||Object.values(S.food).some(x=>x.s);const d=today(),x=plan()[d],p=tot(x,'p'),g=S.settings.goal;$('dayname').textContent=DAYS[d];
 $('sum').innerHTML=`<b>${p} г белка</b> по плану, цель ${esc(g)} г<div class="bar"><i style="width:${Math.min(100,p/g*100)}%"></i></div><p>${(t=>t?'У плиты и на кухне '+t+' мин':'Готовить не нужно')(x.reduce((q,id,s)=>q+(s===1&&left(d)?0:get(id)?.min||0),0))}</p>`;
 $('plates').innerHTML=[0,1,2].map(s=>{const r=get(x[s]);return r?`<article>${pic(r)}<p>${SLOT[s]}</p><h3>${esc(r.n)}</h3><p>${r.p} г белка, ${s===1&&left(d)?'уже готово со вчера':r.min+' мин'}${s===1&&!left(d)&&block(d).length>1?', готовь сразу на 2 дня':''}</p><div class="row acts"><button data-swap="${d}-${s}">Другое</button>${s===2?`<button data-drop="${d}">Убрать</button>`:''}</div></article>`:`<article><p>${SLOT[s]}</p><h3>Пока пусто</h3><button data-swap="${d}-${s}">Выбрать</button></article>`}).join('')}
function drawWeek(){const w=plan(),f=w.flat().map(get).filter(Boolean),avg=k=>Math.round(w.reduce((s,d)=>s+tot(d,k),0)/7),n=q=>f.filter(q).length;
 $('checks').innerHTML=[[avg('p')+' г','белка в среднем за день, цель '+S.settings.goal],[avg('f')+' г','клетчатки в среднем за день, ориентир 25'],[n(fat),'порции с лососем ради омега-3, ориентир от 2'],[n(pulse),'порций с бобовыми или тофу'],[n(r=>r.t.includes('veg')),'вегетарианских порций']].map(x=>`<div><b>${esc(x[0])}</b><small>${esc(x[1])}</small></div>`).join('');
 $('days').innerHTML=w.map((x,d)=>`<div class="day${d===today()?' now':''}"><h3>${DAYS[d]}<br><span class="meta"><b>${tot(x,'p')} г белка</b></span></h3>${x.map((id,s)=>{const r=get(id);if(!r)return`<div class="slot"><small style="grid-column:1/-1">${SLOT[s]}</small><div class="row"><button data-swap="${d}-${s}">Добавить</button></div></div>`;
 const lo=s===1&&left(d);return`<div class="slot${lo?' left':''}">${plate(r)}<div><small>${SLOT[s]}${lo?', готово со вчера':s===1&&block(d).length>1?', на 2 дня':''}</small><button class="nm" data-open="${esc(r.id)}">${esc(r.n)}</button></div>${lo?'':`<div class="row"><button data-swap="${d}-${s}">Другое</button>${s===2?`<button data-drop="${d}">Убрать</button>`:''}</div>`}</div>`}).join('')}</div>`).join('')}
const CH=[['b','Завтраки'],['m','Основные'],['d','Перекусы и десерты'],['fish','Рыба и креветки'],['veg','Вегетарианское'],['salad','Салаты'],['soup','Супы'],['fast','До 20 минут'],['prot','От 30 г белка'],['fav','Любимые'],['own','Мои']],on=new Set();
$('chips').innerHTML=CH.map(c=>`<button data-chip="${c[0]}" aria-pressed="false">${c[1]}</button>`).join('')+'<button id="addown">Добавить свой рецепт</button>';
$('has').innerHTML='<option value="">С любым продуктом</option>'+Object.entries(P).filter(([k])=>R.some(r=>has(r,k))).map(([k,p])=>`<option value="${k}">${p[0]}</option>`).join('');
let showNo=false;
function drawCards(){const q=$('q').value.trim().toLowerCase(),k=$('has').value,meals=['b','m','d'].filter(x=>on.has(x));
 const ok=r=>(!meals.length||meals.includes(r.m))&&['fish','veg','salad','soup'].every(t=>!on.has(t)||r.t.includes(t))&&(!on.has('fast')||r.min<=20)&&(!on.has('prot')||r.p>=30)&&(!on.has('fav')||S.favs[r.id])&&(!on.has('own')||r.own||owner&&r.t.includes('mine'))&&(!k||has(r,k))&&(!q||(r.n+' '+r.items.map(x=>x.name).join(' ')).toLowerCase().includes(q));
 const found=all().filter(ok),l=showNo?found:found.filter(r=>!no(r).length),h=all().filter(r=>no(r).length).length;$('hid').hidden=!h;$('hidn').textContent='Рецептов с тем, что ты не ешь: '+h;$('showno').textContent=showNo?'Скрыть их':'Показать их';$('cards').innerHTML=l.map(r=>`<article class="card">${pic(r)}<h3>${esc(r.n)}</h3><p class="meta">${meta(r)}${no(r).length?`<br>Не ешь: ${esc(no(r).map(x=>x.name.toLowerCase()).join(', '))}`:''}</p><div class="row"><button data-open="${esc(r.id)}">Рецепт</button>${like(r)}</div></article>`).join('')||'<p class="lead">Ничего не нашлось. '+(solo?'Сними часть фильтров.':'Сними часть фильтров или попроси рецепт в чате.')+'</p>'}
const amt=(x,n=1)=>{const g=x.g*n;if(x.u){const c=Math.round(g/x.u*2)/2;return(c||.5)+' шт.'}return(g>=1000?(g/1000).toFixed(1).replace('.',',')+' кг':(g>=20?Math.round(g/5)*5:Math.round(g))+' г')};
function shop(){const m={};for(const id of plan().flat()){const r=get(id);if(r)for(const x of r.items){const k=x.cat+'|'+x.name;(m[k]??={...x,g:0}).g+=x.g*S.settings.people}}return Object.values(m).map(x=>x.u?{...x,g:Math.ceil(x.g/x.u)*x.u}:x)}
function drawShop(){$('cook').value=cook();const l=shop(),c={};l.forEach(x=>(c[x.cat]??=[]).push(x));$('people').value=S.settings.people;
 $('list').innerHTML=Object.entries(c).map(([n,a])=>`<section><h3>${esc(n)}</h3>${a.map(x=>`<label><input type="checkbox" data-buy="${esc(x.name)}" ${S.bought[x.name]?'checked':''}>${esc(x.name)}<span>${amt(x)}</span></label>`).join('')}</section>`).join('')}
let por=1,cur=null;
function openR(id){cur=get(id);if(!cur)return;por=cur.m==='m'?cook():1;drawR();if(!$('dlg').open)$('dlg').showModal();$('dlg').scrollTop=0}
function drawR(){const r=cur;$('dlg').innerHTML=`<div class="det"><div><div class="pic">${plate(r)}</div><p class="meta" style="text-align:center">${meta(r)}<br>${r.f} г клетчатки на порцию${r.own?'<br>Цифры оценил чат':''}</p></div><div><h2 id="dt">${esc(r.n)}</h2><div class="step"><button data-por="-1" aria-label="Меньше порций">−</button><span>Порций: ${por}</span><button data-por="1" aria-label="Больше порций">+</button>${like(r)}</div><ul>${r.items.map(x=>`<li>${esc(x.name)}<span>${amt(x,por)}</span></li>`).join('')}</ul></div></div><h3>Как готовить</h3><ol>${r.s.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>${r.next?`<p class="next"><b>На второй день.</b> ${esc(r.next)}</p>`:''}
 <div class="place"><select id="pd" aria-label="День">${DAYS.map((d,i)=>`<option value="${i}" ${i===today()?'selected':''}>${d}</option>`).join('')}</select><select id="ps" aria-label="Приём пищи">${SLOT.map((s,i)=>`<option value="${i}" ${KIND[i]===r.m?'selected':''}>${s}</option>`).join('')}</select><button class="go" data-place="${esc(r.id)}">Поставить в план</button></div><div class="row" style="margin-top:12px"><button data-close>Закрыть</button><button data-vary="${esc(r.id)}">Чем разнообразить?</button>${r.own?`<button data-del="${esc(r.id)}">Удалить рецепт</button>`:''}</div>`}

// ---------- Чат ----------
let sample=null,ctl=null,photo=null;
const START=['Что приготовить за 20 минут сразу на два дня из того, что я обычно покупаю?','Придумай необычный салат, не только овощной','Хочу новый суп с рыбой','Вегетарианское основное блюдо, где от 30 г белка','Перекус или десерт с белком без готовки'];
$('quick').innerHTML=['Салат','Суп','Без рыбы и мяса','Перекус','Из того, что есть'].map((x,i)=>`<button data-ask="${[1,2,3,4,0][i]}">${x}</button>`).join('');
$('starters').innerHTML=START.map((x,i)=>`<button data-ask="${i}">${x}</button>`).join('');
const fmt=t=>esc(t).replace(/^#{1,4} *(.+)$/gm,'<b>$1</b>').replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/^[*-] /gm,'• ');
function drawChat(live){$('log').innerHTML=S.chat.map((m,i)=>`<div class="msg${m.role==='user'?' me':''}">${m.role==='user'?esc(m.content):fmt(m.content)}${m.role==='assistant'?`<br><button data-keep="${i}">Сохранить как рецепт</button>`:''}</div>`).join('')+(live!=null?`<div class="msg" id="live">${live}</div>`:'');$('starters').hidden=S.chat.length>0||!!ctl}
function rules(){const s=S.settings,x=plan()[today()].map(get).filter(Boolean);return`Ты помощник по домашней еде на личном сайте с рецептами. Отвечай по-русски, на «ты», тепло и коротко, без таблиц.
Человек хочет разнообразия: необычные салаты, супы, вегетарианские блюда, десерты, но с достаточным белком.${s.about?'\nО себе: '+s.about:''}
Любит: ${foods('l')}.
Ест: ${foods('e')}.
НЕ ест, никогда не предлагай: ${foods('n')}.
Регулярно покупает: ${foods('b')}.
Про остальные продукты неизвестно: можно предложить, но скажи об этом. Если блюдо отмечено как любимое, но дома не готовится (например, сырники), предлагай простой домашний вариант как пробу.
Режим: ест завтрак и одно основное блюдо в день, иногда перекус или десерт. Отдельные обед и ужин не предлагай. Готовить три блюда в день не готова, готовить хочет быстро: завтрак до 10–15 минут, основное до 20–25 минут, перекус почти без готовки. Основное блюдо готовит на ${cook()===2?'два дня: давай граммы на 2 порции и подскажи, как хранить и чем освежить вторую':'один день'}.
Цель по белку: ${s.goal} г в день. Не ест, аллергии: ${s.avoid||'не указано'}. Сейчас находится: ${s.place||'не указано'}.
Сегодня по плану: ${x.map(r=>r.n+' ('+r.p+' г белка)').join('; ')}.
Любимое: ${Object.keys(S.favs).map(get).filter(Boolean).map(r=>r.n).join('; ')||'не отмечено'}.
Уже есть на сайте: ${all().filter(r=>!no(r).length).map(r=>r.n).join('; ')}.
Если просят идею, дай 2–3 разных варианта по одной строке с примерным белком. Если просят рецепт, дай один: граммы, время, шаги и примерный белок. Опирайся на эти продукты и докупай не больше 2–3 новых. Строго учитывай то, что человек не ест. На фото назови только то, что действительно видно. Цифры белка и калорий называй приблизительными. Не ставь диагнозов и не назначай диет; при симптомах, болезни или беременности советуй врача.`}
const foods=s=>Object.keys(S.food).filter(k=>s==='b'?S.food[k].b:S.food[k].s===s).map(k=>ITEMS.find(x=>x.k===k)?.n||P[k]?.[0]||k).join(', ')||'не отмечено';
const ERR={not_granted:'Чат не получил разрешения. Обнови страницу и разреши доступ к Claude.',rate_limited:'Лимит запросов закончился. Попробуй позже.',session_expired:'Нужно заново войти в Claude.',image_rejected:'Это фото не подошло. Попробуй JPEG или PNG.',refused:'На это чат не ответил. Спроси иначе.'};
async function ask(text){text=text.trim();if((!text&&!photo)||ctl)return;location.hash='chat';if(!can())return;
 if(!sample){$('box').value=text;return toast('Чат сейчас недоступен. Открой страницу в claude.ai под своим аккаунтом')}
 const img=photo;S.chat.push({role:'user',content:(text||'Что можно приготовить из этого?')+(img?'\n(приложено фото)':'')});$('box').value='';setPhoto(null);
 ctl=new AbortController();const mine=ctl;busyUI();drawChat('Думаю…');$('live').scrollIntoView({block:'center'});let ans='';
 try{const turns=S.chat.slice(-14).map(({role,content})=>({role,content}));const o={cache:false,signal:mine.signal,onText:({text})=>{const l=$('live');if(l)l.innerHTML=fmt(text)}};if(img)o.images=[img];
  const r=await sample([{role:'user',content:rules()},...turns],o);ans=r.text+(r.truncated?'\n\nОтвет обрезан, попроси продолжить.':'')}
 catch(e){ans=e?.text||'';if(e?.code!=='cancelled')toast(ERR[e?.code]||'Ответ не пришёл. Попробуй ещё раз')}
 if(ans)S.chat.push({role:'assistant',content:ans});else{const u=S.chat.pop();if(u&&!$('box').value)$('box').value=text}
 S.chat=S.chat.slice(-40);ctl=null;busyUI();put('chat',{list:S.chat});drawChat()}
const busyUI=()=>{$('send').disabled=!!ctl;$('stop').hidden=!ctl};
function setPhoto(f){photo=f;$('file').value='';$('fname').textContent=f?'Фото добавлено':'Фото корзины'}
async function keep(i,b){if(!sample||!can())return;const m=S.chat[i];if(!m)return;b.disabled=true;b.textContent='Сохраняю…';
 try{const q=S.chat[i-1]?.content||'';const j=await sample.json(`Преврати переписку в один рецепт на 1 порцию. Если вариантов несколько, возьми первый и допиши его. Верни только JSON-объект:
{"n":"название","m":"b завтрак | m основное блюдо | d перекус или десерт","min":25,"t":["fish","veg","salad","soup"],"p":30,"kcal":450,"f":8,"items":[{"name":"Лосось","g":150}],"s":["шаг"],"a":["","salmon1 potato5"]}
t: только подходящие метки. p, kcal, f: белок, ккал и клетчатка на порцию, посчитай по граммам. a: рисунок тарелки; первый элемент "" или "noodle", "rice" или цвет супа вида "#f2c46d"; второй это 2–4 предмета с количеством, только из списка: ${Object.keys(SP).join(', ')}.

Вопрос: ${q}

Ответ: ${m.content}`,{cache:false});
  const id='own-'+Date.now().toString(36),r=validOwn({...j,id});if(!r||!r.items.length||!r.s.length)throw 0;if(r.a&&!(r.a.length===2&&/^(#[0-9a-f]{6}|noodle|rice)?$/i.test(r.a[0])))r.a=null;
  S.own[id]=r;put(id,r);render();openR(id);toast('Рецепт сохранён')}
 catch(e){toast(ERR[e?.code]||'Не получилось собрать рецепт. Попроси чат расписать одно блюдо');b.disabled=false;b.textContent='Сохранить как рецепт'}}

// ---------- Продукты ----------
const ST=[['l','Люблю'],['e','Ем'],['n','Не ем']];let fTimer=0;
const fbtn=(k)=>ST.map(([s,t])=>`<button data-fs="${s}" aria-pressed="${S.food[k]?.s===s}">${t}</button>`).join('')+`<button data-fs="b" aria-pressed="${!!S.food[k]?.b}">Покупаю</button>`;
function listFood(){const own=Object.keys(S.food).filter(k=>S.food[k].own).map(k=>({g:'Добавлено мной',n:k,k}));return[...ITEMS,...own]}
function countFood(){const l=listFood(),n=l.filter(x=>S.food[x.k]?.s).length;$('fcount').textContent=`Отмечено ${n} из ${l.length}`;$('fbar').style.width=n/l.length*100+'%'}
function drawFood(){const v=$('fview').value,q=$('fq').value.trim().toLowerCase(),g={};
 listFood().filter(x=>(!q||x.n.toLowerCase().includes(q))&&(!v||(v==='0'?!S.food[x.k]?.s:v==='b'?S.food[x.k]?.b:S.food[x.k]?.s===v))).forEach(x=>(g[x.g]??=[]).push(x));
 $('flist').innerHTML=Object.entries(g).map(([n,a])=>`<section><div class="fh"><h3>${esc(n)}</h3><button data-rest="${esc(n)}">Остальное не ем</button></div>${a.map(x=>`<div class="fr" data-k="${esc(x.k)}"><span>${esc(x.n)}</span><div role="group" aria-label="${esc(x.n)}">${fbtn(x.k)}</div></div>`).join('')}</section>`).join('')||'<p class="lead">Здесь пусто. Выбери другой фильтр.</p>';countFood()}
function saveFood(){clearTimeout(fTimer);if(!fTimer)return;fTimer=0;put('food',{list:Object.entries(S.food).map(([k,x])=>({k,s:x.s||'',b:!!x.b,own:!!x.own}))});busy.food--}
function touchFood(){foodV++;if(!fTimer)busy.food=(busy.food||0)+1;clearTimeout(fTimer);fTimer=setTimeout(()=>{saveFood();drawToday();drawWeek();drawCards();drawShop()},500);countFood()}
addEventListener('pagehide',saveFood);document.addEventListener('visibilitychange',()=>{if(document.hidden)saveFood()});
$('flist').onclick=e=>{const b=e.target.closest('button');if(!b||!can())return;
 if(b.dataset.rest){const ks=listFood().filter(x=>x.g===b.dataset.rest&&!S.food[x.k]?.s).map(x=>x.k),old=ks.map(k=>S.food[k]);ks.forEach(k=>S.food[k]={...S.food[k],s:'n'});touchFood();drawFood();return toast('Отмечено «не ем»: '+ks.length,()=>{ks.forEach((k,i)=>S.food[k]=old[i]||{s:'',b:false});touchFood();drawFood()})}
 const row=b.closest('.fr'),k=row.dataset.k,s=b.dataset.fs,c={s:'',b:false,...S.food[k]};if(s==='b')c.b=!c.b;else{c.s=c.s===s?'':s;if(c.s==='n')c.b=false}
 S.food[k]=c;row.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.fs==='b'?c.b:x.dataset.fs===c.s));touchFood()};
$('fview').onchange=$('fq').oninput=drawFood;
$('fadd').onsubmit=e=>{e.preventDefault();const n=$('fnew').value.trim().slice(0,60);if(!n||!can())return;const ex=listFood().find(x=>x.n.toLowerCase()===n.toLowerCase());if(ex)$('fq').value=ex.n;else{S.food[n]={s:'e',b:true,own:true};touchFood()}$('fnew').value='';$('fview').value='';drawFood();toast(ex?'Такой продукт уже есть в списке':'Добавлено в конец списка')};
$('showno').onclick=()=>{showNo=!showNo;drawCards()};

// ---------- Перенос между устройствами ----------
$('xcopy').onclick=()=>{if(!can())return;const t=JSON.stringify({kitchen:1,food:{list:Object.entries(S.food).map(([k,x])=>({k,s:x.s||'',b:!!x.b,own:!!x.own}))},settings:S.settings,favs:{ids:S.favs},plan:S.plan?{v:2,days:S.plan.map(s=>({s}))}:null,own:S.own});
 navigator.clipboard.writeText(t).then(()=>toast('Скопировано. Теперь вставь это на другом устройстве'),()=>{$('xbox').value=t;$('xbox').select();toast('Скопируй текст из поля вручную')})};
$('xload').onclick=()=>{if(!can())return;let d;try{d=JSON.parse($('xbox').value);if(d.kitchen!==1||!Array.isArray(d.food?.list))throw 0}catch{return toast('Это не похоже на скопированные данные. Скопируй их ещё раз целиком')}
 S.food={};for(const id of['food','settings','favs','plan'])if(d[id]){apply(id,d[id]);put(id,d[id])}
 for(const id in d.own||{}){const r=id.startsWith('own-')&&validOwn({...d.own[id],id});if(r){S.own[id]=r;put(id,r)}}
 $('xbox').value='';if(!S.plan)base=makeWeek(7);foodV++;render();toast('Готово, всё перенесено')};

// ---------- Общее ----------
const FIELDS=['goal','avoid','place','about'];
function render(){for(const k of FIELDS)if(document.activeElement!==$(k))$(k).value=S.settings[k];drawToday();drawWeek();drawCards();drawShop();drawFood();if(!ctl)drawChat();note()}
function route(){const v=['today','week','recipes','food','shop','chat'].find(x=>x===location.hash.slice(1))||'today';document.querySelectorAll('[data-v]').forEach(e=>e.hidden=e.dataset.v!==v);document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+v?(a.setAttribute('aria-current','page'),a.parentElement.scrollLeft=a.offsetLeft-120):a.removeAttribute('aria-current'));scrollTo(0,0)}
addEventListener('hashchange',route);
document.addEventListener('click',e=>{const b=e.target.closest('button');if(e.target===$('dlg'))return $('dlg').close();if(!b)return;const d=b.dataset;
 if(d.open)openR(d.open);if(d.swap)swap(...d.swap.split('-').map(Number));
 if(d.drop){const p=plan().map(x=>[...x]);p[d.drop][2]=null;setPlan(p,'Перекус убран')}
 if(d.like&&can()){S.favs={...S.favs};S.favs[d.like]?delete S.favs[d.like]:S.favs[d.like]=1;put('favs',{ids:S.favs});b.setAttribute('aria-pressed',!!S.favs[d.like]);drawCards()}
 if(d.chip){on.has(d.chip)?on.delete(d.chip):on.add(d.chip);b.setAttribute('aria-pressed',on.has(d.chip));drawCards()}
 if(d.por){por=Math.min(8,Math.max(1,por+ +d.por));drawR()}
 if(d.place&&no(get(d.place)).length)return toast('В этом блюде есть то, что ты не ешь');if(d.place){const p=plan().map(x=>[...x]);setSlot(p,+$('pd').value,+$('ps').value,d.place);$('dlg').close();setPlan(p,'Блюдо в плане')}
 if('close'in d)$('dlg').close();
 if(d.vary){$('dlg').close();ask('Как разнообразить блюдо «'+cur.n+'»? Предложи 3 разных варианта.')}
 if(d.del&&can()){const r=S.own[d.del];delete S.own[d.del];put(d.del,null);$('dlg').close();render();toast('Рецепт удалён',()=>{S.own[r.id]=r;put(r.id,r);render()})}
 if(d.ask)ask(START[d.ask]);if(d.keep)keep(+d.keep,b);
 if(b.id==='addown'){location.hash='chat';$('box').value='Запиши мой рецепт: ';setTimeout(()=>$('box').focus(),50)}});
$('remix').onclick=()=>setPlan(makeWeek(Math.random()*1e9|0),'Новая неделя готова');
$('q').oninput=$('has').onchange=drawCards;
$('cook').onchange=e=>{if(!can())return drawShop();S.settings.cook=+e.target.value;put('settings',S.settings);setPlan(makeWeek(Math.random()*1e9|0),cook()===2?'Основное блюдо теперь на два дня':'Основное блюдо теперь каждый день новое')};
$('people').onchange=e=>{if(!can())return drawShop();S.settings.people=+e.target.value;put('settings',S.settings);drawShop()};
$('list').onchange=e=>{const k=e.target.dataset.buy;if(!k)return;if(!can())return drawShop();S.bought={...S.bought};e.target.checked?S.bought[k]=1:delete S.bought[k];put('bought',{ids:S.bought})};
$('clear').onclick=()=>{if(!can())return;S.bought={};put('bought',{ids:{}});drawShop()};
$('copy').onclick=()=>navigator.clipboard.writeText(shop().filter(x=>!S.bought[x.name]).map(x=>x.name+', '+amt(x)).join('\n')).then(()=>toast('Список скопирован'),()=>toast('Браузер не дал скопировать'));
$('set').onsubmit=e=>e.preventDefault();
$('set').onchange=()=>{if(!can())return render();const g=Math.min(250,Math.max(30,+$('goal').value||90));Object.assign(S.settings,{goal:g,avoid:$('avoid').value.slice(0,300),place:$('place').value.slice(0,100),about:$('about').value.slice(0,600)});$('goal').value=g;put('settings',S.settings);drawToday();drawWeek();toast('Сохранено')};
$('form').onsubmit=e=>{e.preventDefault();ask($('box').value)};
$('box').onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&matchMedia('(hover:hover)').matches){e.preventDefault();ask($('box').value)}};
$('stop').onclick=()=>ctl?.abort();$('file').onchange=e=>setPhoto(e.target.files[0]||null);
$('wipe').onclick=()=>{if(!S.chat.length||ctl||!can())return;const old=S.chat;S.chat=[];put('chat',{list:[]});drawChat();toast('Чат очищен',()=>{S.chat=old;put('chat',{list:old});drawChat()})};
const hot=window.claude?.hot;hot?.snapshot?.(()=>({box:$('box').value,q:$('q').value}));const back=d=>{if(d?.box)$('box').value=d.box;if(d?.q){$('q').value=d.q;drawCards()}};
render();route();hot?.ready?hot.ready(back):back(hot?.data);boot();
window.claude?.use?.('sample').then(async s=>{sample=s;if(s){const l=await s.limits().catch(()=>null);$('photo').hidden=!l?.images}}).catch(()=>{});
}
