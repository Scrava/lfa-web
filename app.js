/* LFA V3 — sin dependencias. Datos 2026 desde Sleeper; históricos documentados o en revisión. */
'use strict';
const D=window.LFA_DATA;
const ACTIVE_SEASON=Number(D.league.current_season||2026);
window.LFA_ACTIVE_SEASON=ACTIVE_SEASON;
const $=id=>document.getElementById(id);
const esc=v=>String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const normal=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
const fmt=n=>typeof n==='number'&&Number.isFinite(n)?n.toLocaleString('es-AR',{minimumFractionDigits:2,maximumFractionDigits:2}):'—';
const dt=ms=>ms?new Date(ms).toLocaleString('es-AR',{dateStyle:'short',timeStyle:'short'}):'—';
const franchise=id=>D.franchises.find(f=>f.id===id);
const teamName=id=>franchise(id)?.name||id||'Sin identificar';
const logo=id=>franchise(id)?.logo||'';
const logoImg=(id,cls='')=>logo(id)?`<img class="${cls}" src="${esc(logo(id))}" alt="Escudo ${esc(teamName(id))}" loading="lazy">`:'';
const table=(head,rows)=>`<table><thead><tr>${head.map(h=>`<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map(cell=>`<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const LIVE_ID=String(D.league.sleeper_league_id);
const computedWeek=(league,nfl)=>window.LFA_WEEK_CORE.resolveWeek({
 season:ACTIVE_SEASON,status:league?.status,
 seasonType:nfl?.season_type,nflWeek:nfl?.week
});
const API_ROOT='https://api.sleeper.app/v1/';
let live={ready:false,league:null,users:[],rosters:[],nfl:null,currentWeek:1,selectedWeek:1,bracket:[],draft:null,picks:[],matchups:{},transactions:{},players:{},news:[],syncedAt:null,snapshot:false,mappings:{}};
try{live.mappings=JSON.parse(localStorage.getItem('lfa_roster_map_'+ACTIVE_SEASON)||'{}')||{}}catch{live.mappings={}}
function roster(id){return live.rosters.find(r=>String(r.roster_id)===String(id))}
function user(r){return live.users.find(u=>String(u.user_id)===String(r?.owner_id))||{}}
function sleeperName(r){const u=user(r);return String(r?.metadata?.team_name||u.metadata?.team_name||u.display_name||`Roster #${r?.roster_id||'?'}`)}
function assigned(r){if(!r)return null;const manual=live.mappings[String(r.roster_id)];if(manual&&franchise(manual))return franchise(manual);
 // La cuenta Sleeper del GM se mantiene aunque cambie su nombre o número de roster.
 if(ACTIVE_SEASON>=2027&&r.owner_id){
  const linked=D.franchises.filter(f=>f.sleeper_user_id&&String(f.sleeper_user_id)===String(r.owner_id));
  if(linked.length===1)return linked[0];
 }
 const u=user(r),names=[r.metadata?.team_name,u.metadata?.team_name,u.display_name,u.username].filter(Boolean).map(normal);
 const matches=D.franchises.filter(f=>[f.name,f.manager,...(f.aliases||[]),...(f.manager_aliases||[])].map(normal).some(alias=>names.includes(alias)));
 return matches.length===1?matches[0]:null;
}
function rname(id){const r=roster(id);return assigned(r)?.name||sleeperName(r)}
function rchip(id){const r=roster(id),f=assigned(r);return `<span class="cellteam">${f?logoImg(f.id):''}<span>${esc(f?.name||sleeperName(r))}</span></span>`}
function points(s,side='fpts'){return Number(s?.[side]||0)+Number(s?.[`${side}_decimal`]||0)/100}
const record=r=>({wins:Number(r?.settings?.wins||0),losses:Number(r?.settings?.losses||0),ties:Number(r?.settings?.ties||0),pf:points(r?.settings,'fpts'),pa:points(r?.settings,'fpts_against')});
function sortedRosters(){return live.rosters.slice().sort((a,b)=>{let x=record(a),y=record(b);return y.wins-x.wins||x.losses-y.losses||y.pf-x.pf})}
function api(path,timeout=15000){const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),timeout);return fetch(API_ROOT+path,{signal:ctrl.signal,cache:'no-store',headers:{Accept:'application/json'}}).then(r=>{if(!r.ok)throw Error(`Sleeper HTTP ${r.status}`);return r.json()}).finally(()=>clearTimeout(timer))}
async function jsonLocal(path){const r=await fetch(path,{cache:'no-store'});if(!r.ok)throw Error('Sin snapshot');return r.json()}
function setStatus(ok,message,snapshot=false){$('apiDot').classList.toggle('ok',ok);$('apiText').textContent=message;
 $('sourceStatus').textContent=ok?message:'Sin conexión verificada';$('liveNotice').textContent=ok?`${live.league?.name||'LFA'} · ${snapshot?'Última actualización guardada':'En vivo'} · ${live.syncedAt?dt(new Date(live.syncedAt).getTime()):'—'}`:'Datos en vivo no disponibles temporalmente.';
 $('syncInfo').textContent=ok?`${ACTIVE_SEASON} · ${snapshot?'Snapshot':'Sleeper en vivo'} · ${live.syncedAt?dt(new Date(live.syncedAt).getTime()):'consultando'}`:'Sleeper: sin conexión';
}
function nav(page){if(!document.querySelector(`.view[data-view="${page}"]`))return;
 document.querySelectorAll('.view').forEach(v=>v.classList.toggle('active',v.dataset.view===page));
 document.querySelectorAll('.navbutton').forEach(v=>v.classList.toggle('active',v.dataset.page===page));
 const label=document.querySelector(`.navbutton[data-page="${page}"]`)?.textContent||page;$('breadcrumb').textContent=label.toUpperCase();
 if(page==='records')renderHistoricalRecords();
 window.scrollTo({top:0,behavior:'instant'});
}
document.querySelectorAll('[data-page],[data-go]').forEach(b=>b.addEventListener('click',()=>nav(b.dataset.page||b.dataset.go)));
$('refresh').addEventListener('click',()=>connect(true));
// Cuadro confirmado el 22/12. Permite abrir las fichas incluso con el respaldo de la semana 15.
// El cambio de semana local puede anticiparse a la resolución de Sleeper.
function titleBracket(){
 const raw=live.bracket||[];
 if(ACTIVE_SEASON!==2026)return raw;
 const settings=live.league?.settings||{}, start=Number(settings.playoff_week_start||16);
 function verify(g,week){
  const pending={...g,w:null,l:null};
  if(!(live.currentWeek>week && Number(settings.last_scored_leg)>=week)||
     (live.snapshot&&!(live.snapshotWeek>week))||!g.w||!g.l||Number(g.w)===Number(g.l))return pending;
  const ids=[Number(g.t1),Number(g.t2)];
  if(!ids.includes(Number(g.w))||!ids.includes(Number(g.l)))return pending;
  const rows=live.matchups[week]||[];
  const [win,loss]=[g.w,g.l].map(id=>rows.find(x=>Number(x.roster_id)===Number(id)));
  if(!win||!loss||win.matchup_id==null||win.matchup_id!==loss.matchup_id||
     rows.filter(x=>x.matchup_id===win.matchup_id).length!==2||
     !Number.isFinite(win.points)||!Number.isFinite(loss.points)||win.points<=loss.points)return pending;
  return g;
 }
 const semis=[1,2].map(m=>raw.filter(g=>Number(g.r)===1&&Number(g.m)===m&&g.p==null))
  .filter(list=>list.length===1).map(([g])=>verify(g,start));
 if(semis.length!==2||new Set(semis.flatMap(g=>[Number(g.t1),Number(g.t2)]).filter(Boolean)).size!==4)return [];
 const finals=raw.filter(g=>Number(g.p)===1), final=finals[0];
 if(finals.length!==1||!semis.every(g=>g.w&&[Number(final.t1),Number(final.t2)].includes(Number(g.w))))return semis;
 return [...semis,verify(final,start+1)];
}
function titleGameConfirmed(week,a,b){
 if(ACTIVE_SEASON!==2026)return true;
 const start=Number(live.league?.settings?.playoff_week_start||16);
 return week<start||titleBracket().some(g=>g.w&&g.l&&week===start+Number(Number(g.p)===1)&&
  [Number(a),Number(b)].includes(Number(g.w))&&[Number(a),Number(b)].includes(Number(g.l)));
}
function postseason(){
 const start=Number(live.league?.settings?.playoff_week_start||16);
 const bracket=titleBracket(),final=bracket.find(g=>Number(g.p)===1);
 const id=rid=>rid==null?null:assigned(roster(rid))?.id;
 const expected=Number(live.league?.settings?.playoff_teams||4);
 const all=[...new Set(bracket.flatMap(g=>[id(g.t1),id(g.t2)]).filter(Boolean))];
 const confirmed=live.currentWeek>=start&&(!live.snapshot||live.snapshotWeek>=start)&&all.length===expected;
 const fallback=ACTIVE_SEASON===2026?[['tiburoncin','scravengers'],['boom-or-bust','fantasy-evils']]:[];
 const semis=confirmed?bracket.filter(g=>Number(g.r)===Number(final?.r||2)-1&&g.p==null).map(g=>[id(g.t1),id(g.t2)]).filter(pair=>pair.every(Boolean)):fallback;
 const participants=confirmed?all:fallback.flat();
 const finalists=confirmed&&final?[id(final.t1),id(final.t2)].filter(f=>participants.includes(f)):[];
 const winner=id(final?.w),loser=id(final?.l);
 const decided=winner&&loser&&winner!==loser&&finalists.includes(winner)&&finalists.includes(loser);
 return {start,semis,participants,finalists,winner:decided?winner:null,loser:decided?loser:null};
}
function franchiseHonors(id){
 const playoffs=new Set(),wins=new Set(),seconds=new Set(),appearances=new Set();
 function add(y,won,second,finalist,qualified){
  if(won)wins.add(y);
  if(second)seconds.add(y);
  if(won||second||finalist)appearances.add(y);
  if(won||second||finalist||qualified)playoffs.add(y);
 }
 for(const s of D.seasons.filter(s=>s.official)){
  add(Number(s.year),s.champion_franchise_id===id,s.runner_up_franchise_id===id,
   s.finalist_franchise_ids?.includes(id),s.playoff_franchise_ids?.includes(id)||s.semifinalist_franchise_ids?.includes(id));
 }
 const po=postseason();
 if(!D.seasons.some(s=>s.official&&Number(s.year)===ACTIVE_SEASON&&s.champion_franchise_id))
  add(ACTIVE_SEASON,po.winner===id,po.loser===id,po.finalists.includes(id),po.participants.includes(id));
 return {playoffs:[...playoffs],wins:[...wins],seconds:[...seconds],finals:[...appearances]};
}
function titles(id){return franchiseHonors(id).wins.length}
function finals(id){return franchiseHonors(id).finals.length}
function championRow(s){return `<div class="champ-row"><span class="year">${s.year}</span>${logoImg(s.champion_franchise_id)}<div><strong>${esc(s.champion_name)}</strong><small>vs ${esc(s.runner_up_name)} · ${esc(s.editorial)}</small></div><span class="score">${fmt(s.final_score.champion)} – ${fmt(s.final_score.runner_up)}</span></div>`}
function storyHtml(s,liveStory=false){let over=liveStory?`${esc(s.category||'NOTICIA')} · ${ACTIVE_SEASON}`:`${s.year} · ${s.type==='folklore'?'FOLKLORE':'CRÓNICA HISTÓRICA'}`;return `<article class="storycard"><div class="overline">${over}</div><h3>${esc(s.title)}</h3><p>${esc(s.description||s.body||'')}</p><div class="fact">${esc(s.fact||s.source||'')}</div>${liveStory?`<div class="date">${esc(s.updated_at?dt(new Date(s.updated_at).getTime()):'Fuente: Sleeper')}</div>`:''}</article>`}
function renderHistoricalRecords(){
 const el=$('verifiedRecords'),engine=window.LFA_HISTORICAL_RECORDS;
 if(!el||!engine?.render||!live.ready)return;
 try{
  const id=rid=>assigned(roster(rid))?.id;
  const raw=completedGames().filter(g=>!live.snapshot||!live.snapshotWeek||g.week<live.snapshotWeek);
  const games=raw.map(g=>({year:ACTIVE_SEASON,week:g.week,a:id(g.a),b:id(g.b),pa:g.pa,pb:g.pb,type:g.type})).filter(g=>g.a&&g.b);
  const end=Number(live.league?.settings?.playoff_week_start||15)-1;
  const reg=games.filter(g=>g.type==='regular');
  const closed=live.currentWeek>end&&live.rosters.length>0&&live.rosters.every(r=>{const f=id(r.roster_id);return f&&new Set(reg.filter(g=>g.a===f||g.b===f).map(g=>g.week)).size===end});
  const state={totals:window.LFA_RIVALRIES?.totals()};
  if(closed){
   const ranks=sortedRosters();state.last_id=id(ranks.at(-1)?.roster_id);
   const bracket=titleBracket(),finals=bracket.filter(g=>Number(g.p)===1),final=finals.length===1?finals[0]:null;
   const participants=[...new Set(bracket.flatMap(g=>[g.t1,g.t2]).filter(x=>x!=null).map(id).filter(Boolean))];
   const expected=Number(live.league?.settings?.playoff_teams||4);
   // No contar una clasificación mientras los cruces del cuadro todavía no estén confirmados.
   if(participants.length===expected)state.playoff_ids=participants;
   if(final){
    state.finalists=[final.t1,final.t2].filter(x=>x!=null).map(id).filter(Boolean);
    state.semifinalists=bracket.filter(g=>Number(g.r)===Number(final.r)-1&&g.w!=null&&g.l!=null).map(g=>id(g.l)).filter(Boolean);
    const c=id(final.w),r=id(final.l),match=raw.filter(g=>g.type==='playoffs'&&[g.a,g.b].includes(Number(final.w))&&[g.a,g.b].includes(Number(final.l))).at(-1);
    if(c&&r&&match){const winner=match.a===Number(final.w)?match.pa:match.pb,loser=match.a===Number(final.l)?match.pa:match.pb;if(winner>loser)state.final={champion_franchise_id:c,runner_up_franchise_id:r,champion_name:teamName(c),runner_up_name:teamName(r),final_score:{champion:winner,runner_up:loser}}}
   }
  }
  if(games.length<Number(el.dataset.closedGames||0))return;
  const section=$('activeStreaks');
  if(section&&engine.currentStreaks){
   // Usar el mismo corte para todas las franquicias si falta algún marcador.
   const complete=reg.filter(g=>{
    const week=reg.filter(m=>m.week===g.week);
    return new Set(week.flatMap(m=>[m.a,m.b])).size===live.rosters.length;
   });
   const streaks=engine.currentStreaks(D,complete,ACTIVE_SEASON,closed,state);
   const holders=items=>items.map(h=>`<p>${esc(h.team)}</p><small>${esc(h.span)}</small>`).join('');
   section.querySelector('.streak-grid').innerHTML=streaks.map(s=>
    `<article><h3>${esc(s.title)}</h3>
     <div class="streak-pair">
      <div><span>Vigente</span><strong>${s.count}</strong>
       ${holders(s.details||[{team:s.teams.join(' / '),span:s.span}])}</div>
      <div class="streak-peak"><span>Máximo histórico</span><strong>${s.record.count}</strong>
       ${holders(s.record.holders)}</div>
     </div></article>`
   ).join('');
   const last=complete.at(-1);
   section.querySelector('.streak-cutoff').textContent=last
    ? 'Fase regular · Semana '+last.week+' de '+ACTIVE_SEASON
    : 'Fase regular · Hasta '+(ACTIVE_SEASON-1);
   section.hidden=!streaks.length;
  }
  el.innerHTML=engine.render(D,games,ACTIVE_SEASON,closed,state);el.dataset.closedGames=String(games.length);
 }catch(e){console.warn('[LFA] Récords históricos: se conserva la versión publicada.',e)}
}
function renderHistory(){renderHonors();
 renderHistoricalRecords();
 renderFranchiseGrid();
 showFranchise('all-bros');
 $('historicalStories').innerHTML=D.editorial.map(s=>storyHtml(s,false)).join('');
 $('h2hTable').innerHTML=table(['Franquicia A','Franquicia B','RS A–B','PO A–B'],D.legacy_h2h_review.map(h=>[`<span class="cellteam">${logoImg(h.franchise_a_id)}${esc(teamName(h.franchise_a_id))}</span>`,`<span class="cellteam">${logoImg(h.franchise_b_id)}${esc(teamName(h.franchise_b_id))}</span>`,`${h.regular_wins_a}–${h.regular_wins_b}`,`${h.playoff_wins_a}–${h.playoff_wins_b}`]));
 const options=D.franchises.map(f=>`<option value="${f.id}">${esc(f.name)}</option>`).join('');$('h2hA').innerHTML=options;$('h2hB').innerHTML=options;$('h2hA').value='all-bros';$('h2hB').value='scravengers';
 $('h2hA').addEventListener('change',renderComparison);$('h2hB').addEventListener('change',renderComparison);renderComparison();
}
function renderHonors(){
 const seasons=D.seasons.filter(s=>s.official),po=postseason();
 if(po.winner&&!seasons.some(s=>s.year===ACTIVE_SEASON)){
  const game=completedGames().find(g=>g.week===po.start+1&&g.type==='playoffs');
  const first=game&&assigned(roster(game.a))?.id===po.winner;
  seasons.push({year:ACTIVE_SEASON,champion_franchise_id:po.winner,champion_name:teamName(po.winner),runner_up_name:teamName(po.loser),
   final_score:game?{champion:first?game.pa:game.pb,runner_up:first?game.pb:game.pa}:null});
 }
 const ranking=D.franchises.slice().sort((a,b)=>titles(b.id)-titles(a.id)||a.name.localeCompare(b.name));
 $('championsList').innerHTML='<div class="tablewrap archive-tables">'+table(['Año','Campeón','Subcampeón','Final'],seasons.slice().reverse().map(s=>[s.year,`<span class="cellteam">${s.champion_franchise_id?logoImg(s.champion_franchise_id):''}<strong>${esc(s.champion_name||'—')}</strong></span>`,esc(s.runner_up_name||'—'),s.final_score?`${fmt(s.final_score.champion)} – ${fmt(s.final_score.runner_up)}`:'—']))+'</div>';
 $('titleChart').innerHTML=ranking.map(f=>`<div class="rank-row"><span class="inline-logo">${logoImg(f.id)} <b>${esc(f.name)}</b></span><div class="meter"><i style="width:${titles(f.id)/Math.max(1,titles(ranking[0].id))*100}%"></i></div><em>${titles(f.id)}</em></div>`).join('');
 $('champRank').innerHTML=ranking.map((f,i)=>`<div class="rank-row"><span class="inline-logo"><span class="muted">${i+1}.</span>${logoImg(f.id)}<b>${esc(f.name)}</b></span><em>${titles(f.id)} título${titles(f.id)===1?'':'s'}</em></div>`).join('');
 $('legacyRanks').innerHTML=D.legacy_rankings_review.slice().sort((a,b)=>b.legacy_score-a.legacy_score).map((v,i)=>`<div class="rank-row"><span>${i+1}. <b>${esc(v.manager_source)}</b></span><em>${fmt(v.legacy_score)}</em></div>`).join('');
 $('standings2025').innerHTML=table(['#','Equipo','G','P','PF','PA','Dif.'],D.standings_2025.map(s=>[s.rank,`<span class="cellteam">${logoImg(s.franchise_id)}${esc(teamName(s.franchise_id))}</span>`,s.wins,s.losses,fmt(s.pf),fmt(s.pa),(s.difference>=0?'+':'')+fmt(s.difference)]));
}
function renderFranchiseGrid(){
 $('franchiseGrid').innerHTML=D.franchises.map(f=>`<button type="button" class="teamcard" data-franchise="${esc(f.id)}">${logoImg(f.id)}<b>${esc(f.name)}</b><span>${esc(f.manager)} · ${titles(f.id)} título${titles(f.id)!==1?'s':''}</span>${franchiseHonors(f.id).playoffs.includes(ACTIVE_SEASON)?`<span class="chip">Playoffs ${ACTIVE_SEASON}</span>`:""}</button>`).join('');
 document.querySelectorAll('[data-franchise]').forEach(b=>b.addEventListener('click',()=>showFranchise(b.dataset.franchise)));
}
function showFranchise(id){document.querySelectorAll('[data-franchise]').forEach(b=>b.classList.toggle('selected',b.dataset.franchise===id));const f=franchise(id);if(!f)return;
 const won=D.seasons.filter(s=>s.official&&s.champion_franchise_id===id).map(s=>s.year),runners=D.seasons.filter(s=>s.official&&s.runner_up_franchise_id===id).map(s=>s.year),s=D.standings_2025.find(x=>x.franchise_id===id);
 const liveR=live.rosters.find(r=>assigned(r)?.id===id);const ls=liveR?record(liveR):null;
 $('franchiseDetail').innerHTML=`<div class="detail-head">${logoImg(id)}<div><div class="eyetop">FRANQUICIA HISTÓRICA</div><h2>${esc(f.name)}</h2><p>Manager: <b>${esc(f.manager)}</b> · ${f.debut_year?'Desde '+f.debut_year:'Mismo dueño desde el inicio profesional'}</p><div class="detail-metrics"><div><b>${titles(id)}</b><span>anillos oficiales</span></div><div><b>${finals(id)}</b><span>finales</span></div><div><b>${ls?`${ls.wins}–${ls.losses}`:'—'}</b><span>Temporada actual</span></div></div></div></div><hr><div class="grid two"><div><h3>Archivo de la franquicia</h3><p>Campeonatos: ${won.length?won.join(', '):'ninguno hasta 2025'}</p><p>Subcampeonatos: ${runners.length?runners.join(', '):'ninguno documentado'}</p></div><div><h3>Temporada 2025</h3><p>${s?`Puesto ${s.rank} · ${s.wins}–${s.losses} · ${fmt(s.pf)} PF · ${fmt(s.pa)} PA`:'Datos pendientes'}</p><p class="muted small">${f.debut_year?'Franquicia incorporada desde '+f.debut_year+'. Logo provisorio hasta recibir su escudo.':'Los escudos de los 8 equipos son los proporcionados por la liga.'}</p></div></div>`;
}
function selectedH2H(){const a=$('h2hA').value,b=$('h2hB').value;return D.legacy_h2h_review.find(h=>[h.franchise_a_id,h.franchise_b_id].includes(a)&&[h.franchise_a_id,h.franchise_b_id].includes(b));}
function completedGames(){const games=[];const current=live.currentWeek;for(const [wk,rows] of Object.entries(live.matchups)){const week=Number(wk);if(week>=current||!Array.isArray(rows))continue;
 if(live.snapshot&&live.snapshotWeek&&week>=live.snapshotWeek)continue;
 for(const pair of matchupPairs(week)){if(pair.length!==2||pair.some(x=>x.points==null))continue;
  const [a,b]=pair;if(!Number.isFinite(Number(a.points))||!Number.isFinite(Number(b.points)))continue;
  if(!titleGameConfirmed(week,a.roster_id,b.roster_id))continue;
  games.push({week,a:Number(a.roster_id),b:Number(b.roster_id),pa:Number(a.points),pb:Number(b.points),type:week<Number(live.league?.settings?.playoff_week_start||15)?'regular':'playoffs'});
 }}return games.sort((x,y)=>x.week-y.week)}
function renderComparison(){const a=$('h2hA').value,b=$('h2hB').value;if(a===b){$('h2hResult').innerHTML='<div class="note">Elegí dos franquicias distintas.</div>';return;}
 const h=selectedH2H(),back=h&&h.franchise_a_id!==a,wa=h?(back?h.regular_wins_b:h.regular_wins_a):null,wb=h?(back?h.regular_wins_a:h.regular_wins_b):null;
 const ra=live.rosters.find(r=>assigned(r)?.id===a)?.roster_id,rb=live.rosters.find(r=>assigned(r)?.id===b)?.roster_id;
 const games=completedGames().filter(g=>[g.a,g.b].includes(Number(ra))&&[g.a,g.b].includes(Number(rb))&&ra!=null&&rb!=null);
 let aa=0,bb=0,ties=0;for(const g of games){const ax=g.a===Number(ra)?g.pa:g.pb,bx=g.a===Number(ra)?g.pb:g.pa;if(ax>bx)aa++;else if(ax<bx)bb++;else ties++}
 $('h2hResult').innerHTML=`<div class="grid two"><div class="stat"><span>Archivo anterior · sin fecha de corte</span><strong>${wa==null?'—':`${wa}–${wb}`}</strong><p>${esc(teamName(a))} / ${esc(teamName(b))} · fase regular</p></div><div class="stat"><span>Temporada actual · partidos cerrados</span><strong>${aa}–${bb}${ties?` · ${ties} empate(s)`:''}</strong><p>${games.length} partido(s) · Sleeper · no se suman al legado</p></div></div>`;
}
function render2026H2H(){const games=completedGames().filter(g=>g.type==='regular');const rows=[];
 for(let i=0;i<D.franchises.length;i++)for(let j=i+1;j<D.franchises.length;j++){
 const fa=D.franchises[i],fb=D.franchises[j],ra=live.rosters.find(r=>assigned(r)?.id===fa.id)?.roster_id,rb=live.rosters.find(r=>assigned(r)?.id===fb.id)?.roster_id;
 if(ra==null||rb==null)continue;const gg=games.filter(g=>[g.a,g.b].includes(Number(ra))&&[g.a,g.b].includes(Number(rb)));
 if(!gg.length)continue;const wa=gg.filter(g=>(g.a===Number(ra)?g.pa:g.pb)>(g.a===Number(ra)?g.pb:g.pa)).length;const wb=gg.filter(g=>(g.a===Number(rb)?g.pa:g.pb)>(g.a===Number(rb)?g.pb:g.pa)).length;
 rows.push([`<span class="cellteam">${logoImg(fa.id)}${esc(fa.name)}</span>`,`<span class="cellteam">${logoImg(fb.id)}${esc(fb.name)}</span>`,`${wa}–${wb}`,gg.map(g=>`S${g.week}`).join(', ')]);
 }$('h2h2026').innerHTML=rows.length?`<div class="tablewrap">${table(['A','B','Balance','Fechas'],rows)}</div>`:'<div class="empty">Aún no hay enfrentamientos completos verificables o quedan equipos sin vincular a sus rosters.</div>';
 renderComparison();
}
function playerName(id){const p=live.players[String(id)];return p?.name||p?.full_name||[p?.first_name,p?.last_name].filter(Boolean).join(' ')||`Jugador #${id}`}
function posBadge(pos){const p=String(pos||'—').toUpperCase();return `<span class="lfa-pos" data-position="${esc(p)}">${esc(p)}</span>`}
function playerStatus(id){const p=live.players[String(id)];return p?.injury_status||p?.status||''}
function typeName(type){return ({waiver:'Waiver',free_agent:'Agente libre',trade:'Trade'})[type]||type||'Movimiento'}
function txDetail(t){const sides=new Map();const add=(rid,kind,item)=>{if(!sides.has(String(rid)))sides.set(String(rid),{adds:[],drops:[],picks:[],budget:[]});sides.get(String(rid))[kind].push(item)};
 Object.entries(t.adds||{}).forEach(([pid,rid])=>add(rid,'adds',playerName(pid)));
 Object.entries(t.drops||{}).forEach(([pid,rid])=>add(rid,'drops',playerName(pid)));
 for(const p of t.draft_picks||[]){if(p.owner_id!=null)add(p.owner_id,'picks',`Recibe elección R${p.round} (${p.season})`);if(p.previous_owner_id!=null)add(p.previous_owner_id,'picks',`Entrega elección R${p.round} (${p.season})`)}
 for(const b of t.waiver_budget||[]){if(b.receiver!=null)add(b.receiver,'budget',`Recibe $${b.amount} FAAB`);if(b.sender!=null)add(b.sender,'budget',`Entrega $${b.amount} FAAB`)}
 for(const rid of t.roster_ids||[]){if(!sides.has(String(rid)))add(rid,'picks','Operación registrada')}
 const rows=[...sides].map(([rid,data])=>`<div class="market-side"><b>${rchip(rid)}</b>${data.adds.map(n=>`<p class="add">+ ${esc(n)}</p>`).join('')}${data.drops.map(n=>`<p class="drop">− ${esc(n)}</p>`).join('')}${data.picks.map(n=>`<p>⇄ ${esc(n)}</p>`).join('')}${data.budget.map(n=>`<p>${esc(n)}</p>`).join('')}</div>`).join('');
 return `<div class="market-entry"><div class="market-title"><span>${esc(typeName(t.type))}</span><span class="chip">${esc(dt(t.created||t.status_updated))}</span></div><div class="market-detail">${rows||'<span class="muted small">No hay desglose de jugadores disponible en esta operación.</span>'}</div>${t.settings?.waiver_bid!=null?`<small>Oferta waiver: ${esc(t.settings.waiver_bid)} FAAB</small>`:''}</div>`;
}
function transactionsList(){return Object.values(live.transactions).flat().filter(t=>t.status==='complete').filter(t=>t.type==='trade'||t.type==='waiver'||t.type==='free_agent').sort((a,b)=>(b.status_updated||b.created||0)-(a.status_updated||a.created||0))}
function renderTransactions(){const week=Number($('transactionWeek').value),type=$('transactionFilter').value,items=(live.transactions[week]||[]).filter(t=>t.status==='complete'&&(type==='all'||t.type===type)).sort((a,b)=>(b.status_updated||b.created||0)-(a.status_updated||a.created||0));
 $('transactionData').innerHTML=items.length?items.map(txDetail).join(''):`<div class="empty">No hay operaciones completadas de este tipo en la semana ${week}.</div>`;
 const recent=transactionsList().slice(0,3);$('homeMoves').innerHTML=recent.length?recent.map(txDetail).join(''):'<div class="empty">Todavía no hay movimientos confirmados para mostrar.</div>';
}
function renderDraft(){if(!live.draft){$('draftData').innerHTML='<div class="empty">Aún no se recibió el draft de la temporada desde Sleeper.</div>';return;}
 const picks=live.picks.slice().sort((a,b)=>a.pick_no-b.pick_no);const slots=Math.max(live.rosters.length||8,...picks.map(p=>Number(p.draft_slot)||0)),rounds=Math.max(0,...picks.map(p=>Number(p.round)||0),Number(live.draft.settings?.rounds||0));
 $('draftTotal').textContent=`${picks.length} picks · ${rounds} rondas`;
 const select=$('draftRound');const previous=select.value;select.innerHTML='<option value="all">Todas las rondas</option>'+Array.from({length:rounds},(_,i)=>`<option value="${i+1}">Ronda ${i+1}</option>`).join('');if(previous&&[...select.options].some(o=>o.value===previous))select.value=previous;
 const filter=select.value;const byKey=new Map(picks.map(p=>[`${p.round}-${p.draft_slot}`,p]));
 const headers=Array.from({length:slots},(_,i)=>{const slot=i+1,rosterId=live.draft?.slot_to_roster_id?.[String(slot)];return rosterId!=null?rchip(rosterId):`Pick ${slot}`});
 const rows=[];for(let round=1;round<=rounds;round++){
  if(filter!=='all'&&Number(filter)!==round)continue;
  rows.push(`<tr><td>R${round}</td>${Array.from({length:slots},(_,i)=>{
    const pick=byKey.get(`${round}-${i+1}`);if(!pick)return `<td><div class="pick unpicked">Sin elección registrada</div></td>`;
    const name=[pick.metadata?.first_name,pick.metadata?.last_name].filter(Boolean).join(' ')||playerName(pick.player_id),pos=pick.metadata?.position||live.players[String(pick.player_id)]?.position||'—',who=roster(pick.roster_id)?rname(pick.roster_id):(user({owner_id:pick.picked_by}).display_name||'Sin dueño');
    return `<td><div class="pick" data-pos="${esc(pos)}"><span class="picknum">#${esc(pick.pick_no)} · ${esc(pick.metadata?.team||'NFL')}</span><span class="player">${esc(name)}</span><span class="pos">${esc(pos)}</span><span class="owner">${esc(who)}</span></div></td>`;
  }).join('')}</tr>`);
 }
 $('draftData').innerHTML=`<p class="muted small">Estado: ${esc(live.draft.status||'—')} · Formato: ${esc(live.draft.type||'—')}. Deslizá el tablero de izquierda a derecha para recorrer los ocho equipos.</p><div class="board-scroll"><table class="draftboard"><thead><tr><th>RONDA</th>${headers.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></div>`;
}
function matchupPairs(w){
 const {start,semis,finalists}=postseason();
 if(ACTIVE_SEASON===2026&&w>=start){
  const pairs=Number(w)===start?semis:Number(w)===start+1&&finalists.length===2?[finalists]:[];
  return pairs.map((pair,i)=>pair.map(fid=>{
   const rid=live.rosters.find(r=>assigned(r)?.id===fid)?.roster_id;
   if(rid==null)return null;
   const row=(live.matchups[w]||[]).find(r=>Number(r.roster_id)===Number(rid));
   return {...(row||{roster_id:rid,points:null,players:[],starters:[]}),matchup_id:i+1};
  })).filter(pair=>pair.every(Boolean));
 }
 const groups={};for(const r of live.matchups[w]||[]){if(r.matchup_id==null)continue;(groups[r.matchup_id]??=[]).push(r)}return Object.values(groups).filter(p=>p.length===2)}
function renderMatchups(){const w=live.selectedWeek,pairs=matchupPairs(w);const out=pairs.map(pair=>{const [a,b]=pair;const current=w===live.currentWeek;const score=x=>x.points==null?'—':fmt(Number(x.points));return `<div class="matchbox"><div class="muted small">SEMANA ${w} · ${current?'MARCADOR EN CURSO / PROVISIONAL':w<live.currentWeek?'RESULTADO':'FUTURA'}</div><div class="matchline">${rchip(a.roster_id)}<b>${score(a)}</b></div><div class="divider"></div><div class="matchline">${rchip(b.roster_id)}<b>${score(b)}</b></div></div>`}).join('');
 $('matchupsLive').innerHTML=out||'<div class="empty">Sleeper no devolvió enfrentamientos completos para esta semana.</div>';
 $('homeWeekLabel').textContent=`SEMANA ${live.currentWeek}`;
 const homePairs=matchupPairs(live.currentWeek);$('homeGames').innerHTML=homePairs.length?homePairs.map(pair=>{const [a,b]=pair;return `<div class="matchbox"><div class="matchline">${rchip(a.roster_id)}<b>${a.points==null?'—':fmt(Number(a.points))}</b></div><div class="divider"></div><div class="matchline">${rchip(b.roster_id)}<b>${b.points==null?'—':fmt(Number(b.points))}</b></div></div>`}).join(''):'<div class="empty">Sin enfrentamientos publicados para la fecha actual.</div>';
}
function renderBracket(){if(!live.bracket?.length){$('playoffView').textContent='Sleeper todavía no publicó el cuadro de playoffs.';return}const rows=live.bracket.map(g=>[g.r,g.m,g.t1!=null?esc(rname(g.t1)):'Por definir',g.t2!=null?esc(rname(g.t2)):'Por definir',g.w!=null?esc(rname(g.w)):'Pendiente']);$('playoffView').innerHTML=`<div class="tablewrap">${table(['Ronda','Partido','A','B','Ganador'],rows)}</div>`}
function renderStandings(){const sorted=sortedRosters();$('homeLive').innerHTML=sorted.length?sorted.map((r,i)=>{const s=record(r);return `<div class="rank-row"><span class="inline-logo"><span class="muted">${i+1}.</span>${rchip(r.roster_id)}</span><em>${s.wins}–${s.losses}</em></div>`}).join(''):'<div class="empty">Sin tabla cargada</div>';
 $('standingsLive').innerHTML=table(['#','Franquicia','G','P','E','PF','PA'],sorted.map((r,i)=>{let s=record(r);return [i+1,rchip(r.roster_id),s.wins,s.losses,s.ties,fmt(s.pf),fmt(s.pa)]}));
 $('liveStats').innerHTML=[['Liga',live.league.name||'LFA'],['Franquicias',live.rosters.length],['Semana NFL',live.currentWeek],['Estado',live.league.status||'—']].map(([l,v])=>`<div class="stat"><span>${esc(l)}</span><strong>${esc(v)}</strong></div>`).join('');
}
function renderCurrentRecords(){renderHistoricalRecords();const games=completedGames();const weekScores=games.flatMap(g=>[{id:g.a,points:g.pa,week:g.week},{id:g.b,points:g.pb,week:g.week}]);
 if(!games.length){$('currentRecords').innerHTML='<div class="empty">Se calculan al cerrar los primeros partidos de la temporada y al vincular los rosters.</div>';$('ranking2026').innerHTML='<div class="empty">Sin semanas cerradas.</div>';render2026H2H();return;}
 const max=weekScores.slice().sort((a,b)=>b.points-a.points)[0],min=weekScores.slice().sort((a,b)=>a.points-b.points)[0],largest=games.slice().sort((a,b)=>Math.abs(b.pa-b.pb)-Math.abs(a.pa-a.pb))[0],closest=games.slice().sort((a,b)=>Math.abs(a.pa-a.pb)-Math.abs(b.pa-b.pb))[0];
 const cards=[['Mayor puntaje semanal',fmt(max.points),`${rname(max.id)} · semana ${max.week}`],['Menor puntaje semanal',fmt(min.points),`${rname(min.id)} · semana ${min.week}`],['Paliza más amplia',fmt(Math.abs(largest.pa-largest.pb)),`${rname(largest.a)} vs ${rname(largest.b)} · semana ${largest.week}`],['Partido más cerrado',fmt(Math.abs(closest.pa-closest.pb)),`Semana ${closest.week}: ${rname(closest.a)} / ${rname(closest.b)}`]];
 $('currentRecords').innerHTML=`<div class="grid four">${cards.map(([a,b,c])=>`<div class="recordcard"><label>${esc(a)}</label><b>${esc(b)}</b><p>${esc(c)}</p></div>`).join('')}</div><p class="muted small">Semanas finalizadas: 1–${Math.max(0,live.currentWeek-1)}.</p>`;
 $('recordsCutoff').textContent=`${games.length} encuentros verificados`;
 const regular=games.filter(g=>g.type==='regular'),stats=new Map();for(const g of regular){for(const [rid,score,other] of [[g.a,g.pa,g.pb],[g.b,g.pb,g.pa]]){const id=assigned(roster(rid))?.id||`roster-${rid}`;if(!stats.has(id))stats.set(id,{id,pf:0,games:0,wins:0,loses:0});const s=stats.get(id);s.pf+=score;s.games++;s.wins+=score>other?1:0;s.loses+=score<other?1:0}}
 const rank=[...stats.values()].map(s=>({...s,score:(10*s.wins+Math.floor(s.pf/250))/Math.max(1,s.games)})).sort((a,b)=>b.score-a.score);
 $('ranking2026').innerHTML=rank.length?table(['Pos.','Equipo','G-P','Puntos '+ACTIVE_SEASON,'Índice parcial'],rank.map((s,i)=>[i+1,esc(teamName(s.id)),`${s.wins}–${s.loses}`,fmt(s.pf),fmt(s.score)])):'<div class="empty">Sin partidos de temporada regular cerrados.</div>';
 render2026H2H();
}
function generatedStories(){const now=live.syncedAt||new Date().toISOString();const recent=transactionsList();const stories=[];
 const push=(category,title,description,fact,priority=3)=>stories.push({category,title,description,fact,updated_at:now,priority});
 if(!live.ready)return stories;
 const standing=sortedRosters();if(standing.length){const best=standing[0],last=standing[standing.length-1],a=record(best),b=record(last);
 push('PANORAMA','El campeonato tiene líder, y también tiene sótano',`${rname(best.roster_id)} encabeza la tabla con ${a.wins}–${a.losses}. ${rname(last.roster_id)} cierra con ${b.wins}–${b.losses}. La calculadora no concede puntos de consuelo.`,`Standings Sleeper ${ACTIVE_SEASON} · corte ${dt(new Date(now).getTime())}`,2);
 }
 const games=completedGames(),latest=games.filter(g=>g.week===Math.max(0,live.currentWeek-1));if(latest.length){const blow=latest.slice().sort((a,b)=>Math.abs(b.pa-b.pb)-Math.abs(a.pa-a.pb))[0];if(blow){const winner=blow.pa>=blow.pb?blow.a:blow.b,loser=blow.pa>=blow.pb?blow.b:blow.a;
 push('FOLKLORE','El parte policial de la última fecha',`${rname(winner)} le ganó a ${rname(loser)} por ${fmt(Math.abs(blow.pa-blow.pb))} puntos. Si alguien necesita hablar del calendario, la redacción abre los lunes.`,`Resultado Sleeper · semana ${blow.week}`,1)}}
 if(recent.length){for(const t of recent.slice(0,2)){const ids=Object.keys(t.adds||{}),players=ids.map(playerName).slice(0,2);const rids=t.roster_ids||[];
 push('MERCADO',`${typeName(t.type)} en la LFA: se mueve el tablero`,`${rids.map(rname).join(' y ')||'Una franquicia'} protagonizó una operación${players.length?` con ${players.join(' y ')}`:''}. En Mercado está el detalle completo de altas y bajas.`,`Transacción Sleeper ${String(t.transaction_id||'').slice(-8)} · ${dt(t.status_updated||t.created)}`,1)}}
 const injured=[];for(const r of live.rosters){for(const pid of r.starters||[]){const p=live.players[String(pid)];if(p&&['Out','Doubtful','Questionable','Injured Reserve','IR','Suspended'].includes(String(p.injury_status||'')))injured.push({pid,team:rname(r.roster_id),p});}}
 if(injured.length){const v=injured[0];push('PLANTELES',`Situación a vigilar: ${playerName(v.pid)}`,`${v.team} tiene a ${playerName(v.pid)} con etiqueta “${v.p.injury_status}” en Sleeper. Es un estado de la plataforma, no una confirmación médica independiente.`,`Estado Sleeper consultado ${dt(new Date(now).getTime())}`,2)}
 return stories.sort((a,b)=>a.priority-b.priority);
}
function renderNews(){const seen=new Set(),merged=[...generatedStories(),...(live.news||[])].filter(s=>{const key=normal(s.title)+normal(s.fact);if(seen.has(key))return false;seen.add(key);return true;}).sort((a,b)=>String(b.updated_at||'').localeCompare(String(a.updated_at||'')));
 $('newsGrid').innerHTML=merged.length?merged.map(s=>storyHtml(s,true)).join(''):'<div class="empty">Todavía no hay novedades verificadas de la temporada. El diario no publica rumores como hechos.</div>';
 $('homeNews').innerHTML=merged.length?merged.slice(0,3).map(s=>storyHtml(s,true)).join(''):'<div class="empty">Las notas de la temporada aparecen cuando Sleeper aporta información contrastable.</div>';
 $('newsStatus').textContent=live.ready?`Boletín ${ACTIVE_SEASON} · ${live.snapshot?'snapshot programado':'datos de Sleeper al abrir la web'} · Última consulta ${live.syncedAt?dt(new Date(live.syncedAt).getTime()):'—'}. Las noticias cambian cuando hay novedades; no se inventan hechos por cumplir un horario.`:'No hay conexión de datos de la temporada para alimentar el diario. Los hechos anteriores están en “Hechos históricos”.';
}
function renderMapping(){if(!live.ready)return;const opts='<option value="">Automático / sin asignar</option>'+D.franchises.map(f=>`<option value="${f.id}">${esc(f.name)} · ${esc(f.manager)}</option>`).join('');
 $('mappingArea').innerHTML='<p class="muted small">Solo si Sleeper usa apodos distintos: vinculá cada roster a su franquicia. Este ajuste se guarda localmente en este navegador.</p>'+live.rosters.map(r=>`<div class="mapping-row"><div>Roster #${r.roster_id}<br><small class="muted">${esc(sleeperName(r))}</small></div><select class="select" data-roster-map="${r.roster_id}">${opts}</select></div>`).join('');
 document.querySelectorAll('[data-roster-map]').forEach(sel=>{const r=roster(sel.dataset.rosterMap);sel.value=live.mappings[sel.dataset.rosterMap]||'';sel.title=assigned(r)?`Identificado: ${assigned(r).name}`:'Sin asociación inequívoca';sel.addEventListener('change',()=>{if(sel.value)live.mappings[sel.dataset.rosterMap]=sel.value;else delete live.mappings[sel.dataset.rosterMap];localStorage.setItem('lfa_roster_map_'+ACTIVE_SEASON,JSON.stringify(live.mappings));renderAll();})});
}
function renderAll(){renderStandings();renderMatchups();renderTransactions();renderDraft();renderBracket();renderCurrentRecords();renderNews();for(const f of D.franchises){/* no-op */}const selected=document.querySelector('.teamcard.selected')?.dataset.franchise||'all-bros';renderHonors();renderFranchiseGrid();showFranchise(selected)}
function populateWeeks(){for(let w=1;w<=18;w++){const option=`<option value="${w}">${w}</option>`;$('weekSelect').insertAdjacentHTML('beforeend',option);$('transactionWeek').insertAdjacentHTML('beforeend',option)}
 $('weekSelect').addEventListener('change',async()=>{live.selectedWeek=Number($('weekSelect').value);if(!live.matchups[live.selectedWeek]&&live.ready)try{live.matchups[live.selectedWeek]=await api(`league/${LIVE_ID}/matchups/${live.selectedWeek}`)}catch{}renderMatchups()});
 $('transactionWeek').addEventListener('change',async()=>{const w=Number($('transactionWeek').value);if(!live.transactions[w]&&live.ready)try{live.transactions[w]=await api(`league/${LIVE_ID}/transactions/${w}`)}catch{}renderTransactions()});
 $('transactionFilter').addEventListener('change',renderTransactions);$('draftRound').addEventListener('change',renderDraft);
}
async function fetchPlayers(){
 // Si existe la copia diaria publicada, todos los visitantes usan la misma copia
 // y evitamos descargar el catálogo gigante desde Sleeper por cada usuario.
 try{const published=await jsonLocal('data/player_catalog.json');
  if(published?.players&&published.generated_at&&Date.now()-new Date(published.generated_at).getTime()<6*3600e3){
   live.players={...live.players,...published.players};renderTransactions();renderNews();renderDraft();return;
  }
 }catch{}
 try{const cached=JSON.parse(localStorage.getItem('lfa_players_compact_v3')||'null');if(cached&&cached.at&&Date.now()-cached.at<6*3600e3){live.players={...live.players,...cached.data};renderTransactions();renderNews();renderDraft();return;}}catch{}
 // Solo primera prueba/despliegue sin sincronizador: una descarga por navegador cada 24 horas.
 try{const all=await api('players/nfl',45000),mini={};for(const [id,p] of Object.entries(all||{})){mini[id]={name:p.full_name||`${p.first_name||''} ${p.last_name||''}`.trim(),position:p.position,injury_status:p.injury_status,team:p.team}}live.players={...live.players,...mini};
 try{localStorage.setItem('lfa_players_compact_v3',JSON.stringify({at:Date.now(),data:mini}))}catch{}
 renderTransactions();renderNews();renderDraft();
 }catch(e){console.warn('[LFA] El catálogo de jugadores no estuvo disponible',e.message)}
}

/* Prioridad: Sleeper en vivo; ante fallo, JSON publicado; si no se puede leer,
   respaldo incrustado que viene del mismo último corte validado en GitHub. */
function snapshotIsValid(snap){
 return !!(snap&&String(snap.league_id)===String(LIVE_ID)&&String(snap.league?.league_id)===String(LIVE_ID)
 &&String(snap.league?.season)===String(ACTIVE_SEASON)
 &&Array.isArray(snap.rosters)&&snap.rosters.length===Number(D.league.current_teams||8)
 &&Array.isArray(snap.users)&&snap.users.length>=snap.rosters.length);
}
function useSnapshot(snap){
 if(!snapshotIsValid(snap))return false;
 live={...live,ready:true,snapshot:true,snapshotWeek:Number(snap.week||snap.nfl?.week),syncedAt:snap.generated_at,league:snap.league,
 users:snap.users||[],rosters:snap.rosters||[],nfl:snap.nfl||null,
 currentWeek:computedWeek(snap.league,snap.nfl),
 matchups:snap.matchups||{},transactions:snap.transactions||{},bracket:snap.bracket||[],
 draft:snap.draft||null,picks:snap.picks||[],
 players:{...live.players,...(snap.players||{})},news:live.news||[]};
 live.selectedWeek=live.currentWeek;
 $('weekSelect').value=String(live.currentWeek);
 // El filtro de mercado sigue en "todas" si el usuario lo había elegido.
 if($('transactionWeek').value!=='all')$('transactionWeek').value=String(live.currentWeek);
 setStatus(true,'Datos guardados de Sleeper',true);
 renderLiveSafely();
 return true;
}
function renderLiveSafely(){
 renderHistoricalRecords();
 try{renderMapping()}catch(e){console.warn('[LFA] Ajuste de equipos:',e)}
 try{renderAll();return}catch(e){console.error('[LFA] Error de presentación, recuperando módulos:',e)}
 // Una sección secundaria nunca debe impedir que se vean las posiciones y partidos.
 for(const [label,fn] of [['posiciones',renderStandings],['partidos',renderMatchups],
 ['mercado',renderTransactions],['draft',renderDraft],['playoffs',renderBracket],
 ['récords',renderCurrentRecords],['noticias',renderNews]]){
  try{fn()}catch(e){console.warn('[LFA] No se pudo dibujar '+label,e)}
 }
}
async function fallbackSnapshot(){
 const previous=live.ready;
 let snap=null;
 try{snap=await jsonLocal('data/live_snapshot.json')}catch(e){console.warn('[LFA] JSON no disponible:',e)}
 if(!snapshotIsValid(snap))snap=window.LFA_INITIAL_SNAPSHOT||null;
 if(snapshotIsValid(snap)){
  try{live.news=await jsonLocal('data/auto_news.json')}catch{live.news=live.news||[]}
  useSnapshot(snap);
  return;
 }
 if(previous){
  setStatus(true,'Últimos datos disponibles',!!live.snapshot);
  renderLiveSafely();
  return;
 }
 live.ready=false;
 setStatus(false,'Sin datos de Sleeper');
 for(const key of ['homeLive','homeGames','homeMoves','standingsLive','matchupsLive','transactionData',
 'draftData','currentRecords','ranking2026','h2h2026']){
  const node=$(key);if(node)node.innerHTML='<div class="empty">No hay datos disponibles para mostrar.</div>';
 }
 try{renderNews()}catch{}
}
async function connect(force=false){
 $('refresh').disabled=true;
 if(!live.ready)setStatus(false,'Conectando con Sleeper…');
 try{
  const [league,users,rosters,nfl]=await Promise.all([
   api('league/'+LIVE_ID),api('league/'+LIVE_ID+'/users'),
   api('league/'+LIVE_ID+'/rosters'),api('state/nfl')
  ]);
  if(!league?.league_id||String(league.season)!==String(ACTIVE_SEASON)||!Array.isArray(users)||!Array.isArray(rosters))
   throw Error('Sleeper no confirmó la temporada '+ACTIVE_SEASON);
  const week=computedWeek(league,nfl);
  const old=live;
  const wasViewingCurrent=!old.ready||Number(old.selectedWeek)===Number(old.currentWeek);
  live={...old,ready:true,league,users,rosters,nfl,currentWeek:week,
   snapshot:false,syncedAt:new Date().toISOString(),
   matchups:{...old.matchups},transactions:{...old.transactions},news:[],bracket:old.bracket||[]};
  live.selectedWeek=Number($('weekSelect').value)||week;
  // No reiniciar la selección de semana que hizo el usuario.
  if(!old.ready||force||(wasViewingCurrent&&week!==old.currentWeek)){
   live.selectedWeek=week;$('weekSelect').value=String(week);
   if($('transactionWeek').value!=='all')$('transactionWeek').value=String(week);
  }
  setStatus(true,'Sleeper en vivo');
  renderStandings();
  const weeks=Array.from({length:week},(_,i)=>i+1);
  await Promise.allSettled(weeks.map(async w=>{
   try{const x=await api('league/'+LIVE_ID+'/matchups/'+w);if(Array.isArray(x))live.matchups[w]=x}
   catch(e){console.warn('[LFA] Partido semana '+w,e)}
   try{const x=await api('league/'+LIVE_ID+'/transactions/'+w);if(Array.isArray(x))live.transactions[w]=x}
   catch(e){console.warn('[LFA] Mercado semana '+w,e)}
  }));
  const [drafts,bracket]=await Promise.allSettled([api('league/'+LIVE_ID+'/drafts'),api('league/'+LIVE_ID+'/winners_bracket')]);
  if(bracket.status==='fulfilled'&&Array.isArray(bracket.value))live.bracket=bracket.value;
  if(drafts.status==='fulfilled'){
   const dd=drafts.value||[];
   live.draft=dd.find(x=>String(x.draft_id)===String(league.draft_id))||dd.find(x=>String(x.season)===String(ACTIVE_SEASON))||live.draft;
   if(live.draft)try{
    live.picks=await api('draft/'+live.draft.draft_id+'/picks');
    for(const p of live.picks)if(p.player_id&&p.metadata?.first_name)
     live.players[String(p.player_id)]={...live.players[String(p.player_id)],name:(p.metadata.first_name+' '+(p.metadata.last_name||'')).trim(),position:p.metadata.position};
   }catch(e){console.warn('[LFA] Picks:',e)}
  }
  renderLiveSafely();
  fetchPlayers();
 }catch(e){
  console.warn('[LFA] Consulta en vivo no disponible; usando respaldo:',e);
  await fallbackSnapshot();
 }finally{$('refresh').disabled=false}
}

renderHistory();populateWeeks();
// Publicamos inmediatamente la última captura válida sin depender de la red.
if(snapshotIsValid(window.LFA_INITIAL_SNAPSHOT))useSnapshot(window.LFA_INITIAL_SNAPSHOT);
connect();
// Reconsulta silenciosa mientras la página permanezca abierta. Los snapshots persistentes se publican por GitHub Actions.
setInterval(()=>{if(!document.hidden)connect()},30*60*1000);
