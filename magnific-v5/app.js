const $ = s => document.querySelector(s);
const D = DAYS;
const T = [[700,150,7],[700,500,5],[443,685,2],[943,716,3],[700,900,6],[348,1060,4],[1038,1085,1],[692,1310,0],[306,1430,11],[1066,1440,8],[430,1790,10],[957,1795,9]];
const PUNK_T = [[700,150,7],[700,505,5],[446,700,2],[948,730,3],[700,925,6],[338,1082,4],[1048,1095,1],[700,1340,0],[293,1448,11],[1068,1450,8],[410,1790,10],[944,1805,9]];
const AREA = ['a','c','e','h','b','g','j','k','f','d','i','l'];
const params = new URLSearchParams(location.search);
const demo = params.get('demo') === '1';
const qa = demo && params.get('qa') === '1';
const key = 'advent-magnific-2026-v5' + (qa ? '-qa' : demo ? '-demo' : '');
const name = i => D[i].day + ' ' + D[i].month;
function dayAt(now = new Date()) {
  // Recreate local midnights in case the device timezone has changed.
  return D.findLastIndex(d => {
    const [y,m,day] = d.date.split('-').map(Number);
    return now >= new Date(y,m-1,day);
  });
}
function readOpened(){
  if(qa)return new Set();
  try {
    const value = JSON.parse(localStorage.getItem(key) || '[]');
    return new Set(Array.isArray(value) ? value.filter(i=>Number.isInteger(i)&&i>=0&&i<D.length) : []);
  } catch { return new Set(); }
}
let opened = readOpened(), today = dayAt(), demoDay = demo ? (params.get('day')==='1'?1:0) : today, sound = true, ac, cur = -1, returnFocus, revealTimer;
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
  if(!qa)try {localStorage.setItem(key,JSON.stringify([...opened]));} catch {}
}
function art(el,d){
  el.style.backgroundImage='url('+d.image+')';
  el.style.setProperty('--x',d.punkImage?'50%':d.punkPosition[0]+'%');
  el.style.setProperty('--y',d.punkImage?'50%':d.punkPosition[1]+'%');
  el.style.setProperty('--punk-sheet','url('+(d.punkImage||PUNK_SHEET)+')');
  el.style.setProperty('--punk-size',d.punkImage?'cover':'400% 300%');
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
  art($('#mart'),d);
  stopIntro();
  $('#intro-replay').hidden=!d.introVideo;
  resetTeam(i);
  renderHoliday(d);
  $('#mdate').textContent=name(i);$('#mtitle').textContent=d.title;$('#mwish').textContent=d.wish;$('#midea').textContent=d.idea;$('#seal').textContent=d.day;
  const seen=opened.has(i);
  const showVideo=!!d.introVideo&&!introSeen();
  win.classList.remove('go');
  inside.inert=!seen;
  modal.hidden=false;modal.scrollTop=0;
  $('header').inert=true;$('main').inert=true;document.body.classList.add('modal-open');
  $('.x').focus();
  if(!seen && sound && !showVideo) {try {ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume().catch(()=>{});}catch{}}
  const reveal=()=>{
    if(modal.hidden || cur!==i) return;
    if(i>(demo?demoDay:dayAt())) {close();refresh();return;}
    win.classList.add('go');inside.inert=false;
    window.adventTrack?.('day_open', {date:d.date, theme:document.body.classList.contains('punk')?'punk':'pap', first_open:!seen});
    if(!showVideo){save(i);render();if(!seen)ding(i);}
  };
  if(showVideo){reveal();startIntro(d);}
  else if(seen||reduced.matches) reveal(); else revealTimer=setTimeout(reveal,550);
}
function close(){
  if(modal.hidden)return;
  clearTimeout(revealTimer);stopIntro();clearTeam();clearHoliday();modal.hidden=true;cur=-1;inside.inert=false;
  $('header').inert=false;$('main').inert=false;document.body.classList.remove('modal-open');
  if(returnFocus?.isConnected) returnFocus.focus({preventScroll:true});
}
const toys=[],doors=[];
T.forEach(([x,y,i,star])=>{
  const b=document.createElement('button');b.type='button';b.style.left=x/1400*100+'%';b.style.top=y/2100*100+'%';
  b.innerHTML=(star?'<svg class="star" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 4 61 36 96 37 68 58 78 92 50 72 22 92 32 58 4 37 39 36Z"/></svg>':'')+'<span class="tag" aria-hidden="true">'+D[i].day+'</span>';
  b.onclick=()=>pick(i,b);toys[i]=b;
});
// Keep visual placement but use chronological DOM order for keyboard navigation.
toys.forEach(b=>$('#photo').append(b));
D.forEach((d,i)=>{
  const b=document.createElement('button');b.type='button';b.style.gridArea=AREA[i];b.innerHTML='<div class="behind art" aria-hidden="true"><span></span></div><div class="flap" aria-hidden="true"></div>';
  art(b.querySelector('.behind'),d);b.querySelector('.behind span').textContent=d.title;b.querySelector('.flap').textContent=d.day;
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
  renderBulbs();
  $('#count').textContent='Гирлянда горит: '+n+' из 12';
  $('#dl').textContent=today<0?'до 31 декабря':name(today);
  $('#today').disabled=today<0;
  $('#today').textContent=today<0?'До первой вспышки':(opened.has(today)?'Перечитать ':'Открыть ')+name(today)+(opened.has(today)?'':' ✦');
  $('#countdown').hidden=today>=0;
}
function renderBulbs(){
  const wire=$('#garland-wire'), bulbs=$('#bulbs'), length=wire.getTotalLength();
  bulbs.replaceChildren();
  D.forEach((_,i)=>{
    const at=length*(.035+.93*i/(D.length-1)), pt=wire.getPointAtLength(at);
    const b=document.createElement('i');b.className=opened.has(i)&&i<=today?'lit':'';
    b.style.left=(pt.x/360*100)+'%';b.style.top=(pt.y/40*100)+'%';bulbs.append(b);
  });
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
// Optional holiday recommendations and an uploaded bonus clip, shared by both themes.
const guide=$('#holiday-guide'), guideContent=$('#guide-content'), bonus=$('#bonus-clip'), bonusVideo=$('#bonus-video');
function clearHoliday(){
  guide.hidden=true;guide.open=false;guideContent.replaceChildren();
  bonus.hidden=true;bonusVideo.pause();if(bonusVideo.hasAttribute('src')){bonusVideo.removeAttribute('src');bonusVideo.load();}
}
function renderHoliday(d){
  clearHoliday();
  if(d.guide){
    const t=d.guide;
    $('#guide-title').textContent=t.title;
    const p=document.createElement('p');p.textContent=t.text;guideContent.append(p);
    if(t.items?.length){const ul=document.createElement('ul');for(const item of t.items){const li=document.createElement('li');li.textContent=item;ul.append(li);}guideContent.append(ul);}
    if(t.note){const note=document.createElement('p');note.textContent=t.note;guideContent.append(note);}
    guide.hidden=false;
  }
  if(d.bonusVideo){$('#bonus-title').textContent=d.bonusVideo.title;bonusVideo.src=d.bonusVideo.src;bonusVideo.muted=!sound;bonus.hidden=false;}
}

// 1 January's intro is shown before the card, once per real/demo progress.
const introVideo=$('#intro-video'), introSlot=$('#intro-slot'), dayContent=$('#day-content');
let introActive=false,introDone=false;
function introSeen(){if(qa)return introDone;try{return localStorage.getItem(key+'-intro-jan01')==='1'}catch{return introDone}}
function stopIntro(){
  introActive=false;introVideo.pause();introVideo.removeAttribute('src');introVideo.load();
  introSlot.hidden=true;dayContent.hidden=false;win.classList.remove('video-mode');modal.setAttribute('aria-labelledby','mtitle');
}
function startIntro(d){
  if(!d.introVideo)return;
  introActive=true;dayContent.hidden=true;introSlot.hidden=false;win.classList.add('video-mode');modal.setAttribute('aria-labelledby','intro-title');
  introVideo.src=d.introVideo;introVideo.muted=!sound;
  // The actual video has native controls if autoplay is blocked by the browser.
  introVideo.play().catch(()=>{});
  $('#intro-skip').focus();
}
function finishIntro(){
  if(!introActive)return;
  introDone=true;if(!qa)try{localStorage.setItem(key+'-intro-jan01','1')}catch{}
  stopIntro();save(cur);render();modal.scrollTop=0;$('#intro-replay').focus({preventScroll:true});
}
$('#intro-skip').onclick=finishIntro;
$('#intro-replay').onclick=()=>{if(cur>=0)startIntro(D[cur])};
// Record actual playback, not merely displaying a video player.
for(const [video,clip] of [[introVideo,'jan01-intro'],[bonusVideo,'jan11-office']]){
  let started=false;
  video.addEventListener('loadstart',()=>{started=false;});
  video.addEventListener('playing',()=>{
    if(started||cur<0||modal.hidden)return;
    started=true;
    window.adventTrack?.('video_start',{clip,date:D[cur].date,theme:document.body.classList.contains('punk')?'punk':'pap'});
  });
  video.addEventListener('ended',()=>{
    if(cur<0||modal.hidden)return;
    window.adventTrack?.('video_complete',{clip,date:D[cur].date,theme:document.body.classList.contains('punk')?'punk':'pap'});
  });
}
introVideo.addEventListener('ended',finishIntro);
introVideo.addEventListener('error',()=>{if(introActive){finishIntro();toast('Видео не загрузилось. Можно продолжить к карточке.')}});
// Reuse the original calendar's already-published anonymous team contributions.
const teamDetails=$('#team-details'), teamContent=$('#team-content'), teamNext=$('#team-next');
let activeTeam=-1, teamIndex=0;
const teamKey=key+'-team';
let rotations={};
try{const v=JSON.parse(localStorage.getItem(teamKey)||'{}');if(v&&typeof v==='object'&&!Array.isArray(v))rotations=v;}catch{}
function clearTeam(){
  teamDetails.open=false;teamContent.replaceChildren();teamDetails.hidden=true;activeTeam=-1;
}
function resetTeam(i){
  clearTeam();
  if(typeof teamSchedule==='undefined'||!teamSchedule[i]?.length)return;
  activeTeam=i;teamDetails.hidden=false;
  const count=teamSchedule[i].length,previous=rotations[i];
  teamIndex=Number.isInteger(previous)?(previous+1)%count:Math.floor(Math.random()*count);
  teamNext.hidden=count<2;
}
function addTeamLink(label,url){
  const a=document.createElement('a');a.href=url;a.textContent=label;a.target='_blank';a.rel='noopener noreferrer';teamContent.append(a);
}
function renderTeam(){
  teamContent.replaceChildren();
  if(activeTeam<0||!teamDetails.open)return;
  const contribution=team[teamSchedule[activeTeam][teamIndex]];
  if(!contribution)return;
  rotations[activeTeam]=teamIndex;if(!qa)try{localStorage.setItem(teamKey,JSON.stringify(rotations));}catch{}
  if(contribution.images?.length){
    for(const file of contribution.images){const img=document.createElement('img');img.src='../img/team/'+file;img.alt='Мем команды';img.loading='lazy';teamContent.append(img);}
  }else if(contribution.embed){
    const iframe=document.createElement('iframe');iframe.src=contribution.embed;iframe.className=contribution.embedKind||'';iframe.title='Мем команды · '+contribution.platform;iframe.loading='lazy';iframe.setAttribute('allow','encrypted-media; fullscreen; picture-in-picture');iframe.allowFullscreen=true;iframe.referrerPolicy='strict-origin-when-cross-origin';teamContent.append(iframe);
    if(contribution.link)addTeamLink('Открыть в '+contribution.platform,contribution.link);
  }else if(contribution.quote){
    const quote=document.createElement('p');quote.textContent=contribution.quote;teamContent.append(quote);
  }else if(contribution.link)addTeamLink('Открыть мем · '+contribution.platform,contribution.link);
  const rec=document.createElement('p');rec.textContent=contribution.recommendation;teamContent.append(rec);
  for(const resource of contribution.resources||[])addTeamLink(resource.label,resource.url);
}
teamDetails.addEventListener('toggle',()=>{if(teamDetails.open)renderTeam();else teamContent.replaceChildren();});
teamNext.onclick=()=>{if(activeTeam<0)return;teamIndex=(teamIndex+1)%teamSchedule[activeTeam].length;renderTeam();};

// Theme choice at entry; themes never reset the shared progress.
const entry=$('#entry');
function setupThemes(){
  const buttons=[...document.querySelectorAll('#themes button')];
  const wanted=params.get('theme');
  const themeKey='advent-magnific-2026-v5-theme';
  const isTheme=id=>THEMES.some(t=>t.id===id);
  let stored=null;
  if(!qa)try{for(const candidate of [themeKey,'advent-magnific-2026-v5-demo-theme']){const value=localStorage.getItem(candidate);if(isTheme(value)){stored=value;break;}}}catch{}
  const selected=stored||(isTheme(wanted)?wanted:THEMES[0].id);
  function apply(id,persist){
    document.body.classList.toggle('punk',id==='punk');
    for(const [x,y,i] of (id==='punk'?PUNK_T:T)){toys[i].style.left=x/1400*100+'%';toys[i].style.top=y/2100*100+'%'}
    buttons.forEach(b=>{const on=b.dataset.theme===id;b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on));});
    if(persist){
      window.adventTrack?.('theme_selected',{theme:id});
      if(!qa)try{localStorage.setItem(themeKey,id);}catch{}
    }
  }
  function enter(id){
    apply(id,true);entry.hidden=true;$('header').inert=false;$('main').inert=false;document.body.classList.remove('choosing');
    $('#today').focus({preventScroll:true});
    if(today===1&&!introSeen())pick(1,$('#today'));
  }
  buttons.forEach(b=>b.onclick=()=>apply(b.dataset.theme,true));
  document.querySelectorAll('[data-entry-theme]').forEach(b=>b.onclick=()=>enter(b.dataset.entryTheme));
  apply(selected,false);
  if(!qa&&!stored&&!isTheme(wanted)){
    entry.hidden=false;$('header').inert=true;$('main').inert=true;document.body.classList.add('choosing');
    entry.querySelector('[data-entry-theme="'+selected+'"]').focus({preventScroll:true});
  }else if(!qa){
    window.adventTrack?.(stored?'theme_restored':'theme_selected',{theme:selected});
    if(today===1&&!introSeen())pick(1,$('#today'));
  }
}
for(const previewToggle of document.querySelectorAll('.preview-access')){
  previewToggle.setAttribute('aria-label',demo?'Не подглядывать — выйти из предпросмотра':'Подсмотреть календарь');
  previewToggle.title=previewToggle.getAttribute('aria-label');
  previewToggle.innerHTML=demo?'<span aria-hidden="true">×</span> Не подглядывать':'<span aria-hidden="true">✦</span> Подсмотреть';
  previewToggle.onclick=()=>{const next=new URL(location.href);next.search='';if(!demo)next.searchParams.set('demo','1');if(previewToggle.id!=='preview-toggle'){next.searchParams.set('theme',document.body.classList.contains('punk')?'punk':'pap');next.searchParams.set('view',$('#box').hidden?'tree':'box');}location.assign(next.href);};
}
$('.demo').hidden=!demo;
$('#day').value=demoDay;
$('#today').onclick=()=>pick(today,toys[today]);
$('#day').oninput=e=>{if(!demo)return;demoDay=+e.target.value;refresh();};
$('#done').onclick=()=>{if(cur<0)return;save(cur);render();close();toast([...opened].filter(i=>i<=today).length===12?'Все 12 вспышек собраны!':'Лампочка зажглась ✦');};
$('.x').onclick=close;modal.onclick=e=>{if(e.target===modal)close()};
addEventListener('keydown',e=>{
  if(!entry.hidden&&e.key==='Tab'){const els=[...entry.querySelectorAll('button')];if(e.shiftKey&&document.activeElement===els[0]){e.preventDefault();els.at(-1).focus()}else if(!e.shiftKey&&document.activeElement===els.at(-1)){e.preventDefault();els[0].focus()}return;}
  if(modal.hidden)return;
  if(e.key==='Escape'){e.preventDefault();close();return;}
  if(e.key==='Tab'){
    const controls=[...modal.querySelectorAll('button:not([disabled]),a[href],summary,video[controls]')].filter(el=>!el.closest('[inert],[hidden]')&&(el.tagName==='SUMMARY'||!el.closest('details:not([open])')));
    const first=controls[0],last=controls.at(-1);
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
  }
});
$('#snd').onclick=e=>{sound=!sound;e.currentTarget.classList.toggle('off',!sound);e.currentTarget.setAttribute('aria-pressed',String(sound));};
document.querySelectorAll('header nav button').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('header nav button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',String(x===b));});
  $('#tree').hidden=b.dataset.view!=='tree';$('#box').hidden=b.dataset.view!=='box';
});
addEventListener('storage',e=>{if(e.key===key||e.key===null){opened=readOpened();render();}});
addEventListener('focus',refresh);addEventListener('pageshow',refresh);document.addEventListener('visibilitychange',refresh);
if(params.get('view')==='box')document.querySelector('header nav button[data-view="box"]').click();
render();refresh();setupThemes();setInterval(refresh,1000);
const c=$('#snow'),g=c.getContext('2d'),F=Array.from({length:70},()=>[Math.random(),Math.random(),Math.random()*1.8+.4]);
function size(){c.width=innerWidth;c.height=innerHeight}size();addEventListener('resize',size);
let snowFrame;
function snow(t){
  if(reduced.matches||!g)return;
  g.clearRect(0,0,c.width,c.height);const pk=document.body.classList.contains('punk');F.forEach((p,i)=>{p[1]=(p[1]+p[2]*.0005)%1;const x=p[0]*c.width+Math.sin((t||0)/1500+p[2]*9)*12,y=p[1]*c.height;g.fillStyle=pk?['#ff2e93','#c8ff1a','#f1ece0'][i%3]:'#fff9';if(pk){g.save();g.translate(x,y);g.rotate((t||0)/700+i);g.fillRect(-p[2]*2,-p[2],p[2]*4,p[2]*2);g.restore()}else{g.beginPath();g.arc(x,y,p[2],0,7);g.fill()}});snowFrame=requestAnimationFrame(snow);
}
if(!reduced.matches) snow(0);
reduced.addEventListener('change',()=>{cancelAnimationFrame(snowFrame);g?.clearRect(0,0,c.width,c.height);if(!reduced.matches)snow(0);});


