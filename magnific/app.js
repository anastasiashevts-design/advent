const $ = s => document.querySelector(s);
const D = DAYS;
const T = [[75,222,7,'star'],[213,215,4],[307,245,0],[411,185,9],[125,405,2],[249,415,11],[463,430,5],[119,560,8],[300,548,1],[193,685,10],[283,700,3],[418,705,6]];
const AREA = ['a','c','e','h','b','g','j','k','f','d','i','l'];
const demo = new URLSearchParams(location.search).get('demo') === '1';
const key = 'advent-magnific-2026-v1' + (demo ? '-demo' : '');
const name = i => D[i].day + ' ' + D[i].month;
function dayAt(now = new Date()) {
  // Recreate local midnights in case the device timezone has changed.
  return D.findLastIndex(d => {
    const [y,m,day] = d.date.split('-').map(Number);
    return now >= new Date(y,m-1,day);
  });
}
function readOpened(){
  try {
    const value = JSON.parse(localStorage.getItem(key) || '[]');
    return new Set(Array.isArray(value) ? value.filter(i=>Number.isInteger(i)&&i>=0&&i<D.length) : []);
  } catch { return new Set(); }
}
let opened = readOpened(), today = dayAt(), demoDay = today, sound = true, ac, cur = -1, returnFocus, revealTimer;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const modal = $('#modal'), win = $('.win'), inside = $('.inside');
const pad = n => String(n).padStart(2,'0');
function ding(n){
  if(!sound) return;
  try {
    ac = ac || new (window.AudioContext||window.webkitAudioContext)();
    if(ac.state==='suspended') ac.resume().catch(()=>{});
    [0,4,7].forEach((s,k)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+k*.09;o.frequency.value=880*Math.pow(2,(s+(n%5))/12);g.gain.setValueAtTime(.07,t);g.gain.exponentialRampToValueAtTime(.001,t+.9);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+1)});
  } catch {}
}
let tt;
function toast(m){
  const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2600);
}
function save(i){
  // Never unlock a future day, even if the device time changes while a modal is open.
  if(i<0 || i>(demo?demoDay:dayAt())) return;
  opened.add(i);
  try {localStorage.setItem(key,JSON.stringify([...opened]));} catch {}
}
function pick(i,el){
  refresh();
  if(i<0 || i>=D.length) return;
  if(i>today){
    el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake');
    toast('Ещё рано: '+name(i)+' · через '+(i-today)+' дн.');return;
  }
  clearTimeout(revealTimer);
  cur=i;const d=D[i];
  returnFocus=document.activeElement;
  $('#mart').src=d.image;
  $('#mdate').textContent=name(i);$('#mtitle').textContent=d.title;$('#mwish').textContent=d.wish;$('#midea').textContent=d.idea;$('#seal').textContent=d.day;
  const seen=opened.has(i);
  win.classList.remove('go');
  inside.inert=!seen;
  modal.hidden=false;
  $('header').inert=true;$('main').inert=true;document.body.classList.add('modal-open');
  $('.x').focus();
  if(!seen && sound) {try {ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume().catch(()=>{});}catch{}}
  const reveal=()=>{
    if(modal.hidden || cur!==i) return;
    if(i>(demo?demoDay:dayAt())) {close();refresh();return;}
    win.classList.add('go');inside.inert=false;
    save(i);render();if(!seen)ding(i);
  };
  if(seen||reduced.matches) reveal(); else revealTimer=setTimeout(reveal,550);
}
function close(){
  if(modal.hidden)return;
  clearTimeout(revealTimer);modal.hidden=true;cur=-1;inside.inert=false;
  $('header').inert=false;$('main').inert=false;document.body.classList.remove('modal-open');
  if(returnFocus?.isConnected) returnFocus.focus({preventScroll:true});
}
const toys=[],doors=[];
T.forEach(([x,y,i,star])=>{
  const b=document.createElement('button');b.type='button';b.style.left=x/533*100+'%';b.style.top=y/800*100+'%';
  b.innerHTML=(star?'<svg class="star" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 4 61 36 96 37 68 58 78 92 50 72 22 92 32 58 4 37 39 36Z"/></svg>':'')+'<span class="tag" aria-hidden="true">'+D[i].day+'</span>';
  b.onclick=()=>pick(i,b);toys[i]=b;
});
// Keep visual placement but use chronological DOM order for keyboard navigation.
toys.forEach(b=>$('#photo').append(b));
D.forEach((d,i)=>{
  const b=document.createElement('button');b.type='button';b.style.gridArea=AREA[i];b.innerHTML='<div class="behind" aria-hidden="true"><span>✦</span></div><div class="flap" aria-hidden="true"></div>';
  b.querySelector('.behind').append(document.createTextNode(d.title));b.querySelector('.flap').textContent=d.day;
  b.onclick=()=>pick(i,b);$('#grid').append(b);doors[i]=b;
});
function render(){
  D.forEach((d,i)=>{
    const s=opened.has(i)&&i<=today?'open':i===today?'now':i<today?'ready':'locked';
    const label=name(i)+' — '+({open:'открыто',now:'доступно сегодня',ready:'доступно',locked:'пока закрыто'}[s]);
    for(const [b,kind] of [[toys[i],'toy'],[doors[i],'door']]){
      b.className=kind+' '+s;b.setAttribute('aria-label',label);
      // Locked controls stay focusable to announce their dates and show the original feedback.
      b.setAttribute('aria-disabled',String(s==='locked'));
    }
  });
  const n=[...opened].filter(i=>i<=today).length;
  $('#bulbs').innerHTML=D.map((_,i)=>'<i class="'+(opened.has(i)&&i<=today?'lit':'')+'"></i>').join('');
  $('#count').textContent='Гирлянда горит: '+n+' из 12';
  $('#dl').textContent=today<0?'до 31 декабря':name(today);
  $('#today').disabled=today<0;
  $('#today').textContent=today<0?'До первой вспышки':(opened.has(today)?'Перечитать ':'Открыть ')+name(today)+(opened.has(today)?'':' ✦');
  $('#countdown').hidden=today>=0;
}
function countdown(){
  if(today>=0)return;
  if(demo){$('#countdown').textContent='Первая вспышка — 31 декабря';return;}
  const ms=Math.max(0,new Date(2026,11,31)-new Date());
  const s=Math.ceil(ms/1000);
  $('#countdown').textContent=Math.floor(s/86400)+' дн. '+pad(Math.floor(s/3600)%24)+':'+pad(Math.floor(s/60)%60)+':'+pad(s%60);
}
function refresh(){
  const next=demo?demoDay:dayAt();
  if(next!==today){today=next;if(cur>today)close();render();}
  countdown();
}
$('.demo').hidden=!demo;
$('#day').value=demoDay;
$('#today').onclick=()=>pick(today,toys[today]);
$('#day').oninput=e=>{if(!demo)return;demoDay=+e.target.value;refresh();};
$('#done').onclick=()=>{if(cur<0)return;save(cur);render();close();toast([...opened].filter(i=>i<=today).length===12?'Все 12 вспышек собраны!':'Лампочка зажглась ✦');};
$('.x').onclick=close;modal.onclick=e=>{if(e.target===modal)close()};
addEventListener('keydown',e=>{
  if(modal.hidden)return;
  if(e.key==='Escape'){e.preventDefault();close();return;}
  if(e.key==='Tab'){
    const controls=[...modal.querySelectorAll('button:not([disabled])')].filter(el=>!el.closest('[inert]'));
    const first=controls[0],last=controls.at(-1);
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
  }
});
$('#snd').onclick=e=>{sound=!sound;e.currentTarget.classList.toggle('off',!sound);e.currentTarget.setAttribute('aria-pressed',String(sound));};
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('nav button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',String(x===b));});
  $('#tree').hidden=b.dataset.view!=='tree';$('#box').hidden=b.dataset.view!=='box';
});
addEventListener('storage',e=>{if(e.key===key||e.key===null){opened=readOpened();render();}});
addEventListener('focus',refresh);addEventListener('pageshow',refresh);document.addEventListener('visibilitychange',refresh);
render();refresh();setInterval(refresh,1000);
const c=$('#snow'),g=c.getContext('2d'),F=Array.from({length:70},()=>[Math.random(),Math.random(),Math.random()*1.8+.4]);
function size(){c.width=innerWidth;c.height=innerHeight}size();addEventListener('resize',size);
let snowFrame;
function snow(t){
  if(reduced.matches||!g)return;
  g.clearRect(0,0,c.width,c.height);g.fillStyle='#fff9';F.forEach(p=>{p[1]=(p[1]+p[2]*.0005)%1;g.beginPath();g.arc(p[0]*c.width+Math.sin((t||0)/1500+p[2]*9)*12,p[1]*c.height,p[2],0,7);g.fill()});snowFrame=requestAnimationFrame(snow);
}
if(!reduced.matches) snow(0);
reduced.addEventListener('change',()=>{cancelAnimationFrame(snowFrame);g?.clearRect(0,0,c.width,c.height);if(!reduced.matches)snow(0);});
