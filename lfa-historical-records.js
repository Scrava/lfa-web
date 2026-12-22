/* LFA: archivo de resultados regulares 2019–2025, historialFantasyV3.xlsx, hoja partidos regular. Los guiones Draft Night aportan marcadores puntuales. */
(function(){
'use strict';
const codes={E:'tiburoncin',J:'all-bros',L:'fantasy-gods',G:'boom-or-bust',S:'scravengers',N:'cougars',C:'fantasy-evils',K:'nakillers',A:'retired-a',P:'retired-p'};
const legacy=[[2019,1,"AE"],[2019,1,"SJ"],[2019,1,"LP"],[2019,1,"NG"],[2019,2,"ES"],[2019,2,"JL"],[2019,2,"NP"],[2019,2,"GA"],[2019,3,"EJ"],[2019,3,"LN"],[2019,3,"GS"],[2019,4,"GE"],[2019,4,"JN"],[2019,4,"LA"],[2019,5,"JG"],[2019,5,"NA"],[2019,5,"LS"],[2019,6,"EL"],[2019,6,"GP"],[2019,6,"AJ"],[2019,6,"SN"],[2019,7,"NE"],[2019,7,"AS"],[2019,7,"GL"],[2019,8,"EA"],[2019,8,"LP"],[2019,8,"SJ"],[2019,8,"GN"],[2019,9,"ES"],[2019,9,"LJ"],[2019,9,"GA"],[2019,10,"EJ"],[2019,10,"LN"],[2019,10,"AP"],[2019,10,"GS"],[2019,11,"EG"],[2019,11,"NJ"],[2019,11,"LA"],[2019,12,"EP"],[2019,12,"JG"],[2019,12,"AN"],[2019,12,"SL"],[2019,13,"EL"],[2019,13,"AJ"],[2019,13,"NS"],[2019,14,"EN"],[2019,14,"JP"],[2019,14,"SA"],[2019,14,"LG"],[2020,1,"EA"],[2020,1,"JS"],[2020,1,"LC"],[2020,1,"GN"],[2020,2,"ES"],[2020,2,"LJ"],[2020,2,"NC"],[2020,2,"GA"],[2020,3,"EJ"],[2020,3,"NL"],[2020,3,"GS"],[2020,3,"AC"],[2020,4,"EG"],[2020,4,"JN"],[2020,4,"AL"],[2020,4,"SC"],[2020,5,"EC"],[2020,5,"GJ"],[2020,5,"NA"],[2020,5,"LS"],[2020,6,"LE"],[2020,6,"AJ"],[2020,6,"CG"],[2020,6,"NS"],[2020,7,"EN"],[2020,7,"CJ"],[2020,7,"SA"],[2020,7,"GL"],[2020,8,"AE"],[2020,8,"JS"],[2020,8,"CL"],[2020,8,"GN"],[2020,9,"SE"],[2020,9,"JL"],[2020,9,"NC"],[2020,9,"GA"],[2020,10,"JE"],[2020,10,"LN"],[2020,10,"GS"],[2020,10,"AC"],[2020,11,"EG"],[2020,11,"JN"],[2020,11,"LA"],[2020,11,"SC"],[2020,12,"CE"],[2020,12,"GJ"],[2020,12,"NA"],[2020,12,"SL"],[2020,13,"LE"],[2020,13,"JA"],[2020,13,"CG"],[2020,13,"NS"],[2020,14,"EN"],[2020,14,"JC"],[2020,14,"AS"],[2020,14,"GL"],[2021,1,"EA"],[2021,1,"SJ"],[2021,1,"CL"],[2021,1,"NG"],[2021,2,"SE"],[2021,2,"JL"],[2021,2,"CN"],[2021,2,"AG"],[2021,3,"JE"],[2021,3,"LN"],[2021,3,"SG"],[2021,3,"AC"],[2021,4,"GE"],[2021,4,"JN"],[2021,4,"LA"],[2021,4,"CS"],[2021,5,"EC"],[2021,5,"JG"],[2021,5,"AN"],[2021,5,"LS"],[2021,6,"EL"],[2021,6,"JA"],[2021,6,"GC"],[2021,6,"SN"],[2021,7,"NE"],[2021,7,"JC"],[2021,7,"SA"],[2021,7,"LG"],[2021,8,"EA"],[2021,8,"JS"],[2021,8,"LC"],[2021,8,"NG"],[2021,9,"ES"],[2021,9,"JL"],[2021,9,"CN"],[2021,9,"AG"],[2021,10,"JE"],[2021,10,"NL"],[2021,10,"SG"],[2021,10,"CA"],[2021,11,"EG"],[2021,11,"NJ"],[2021,11,"LA"],[2021,11,"SC"],[2021,12,"CE"],[2021,12,"JG"],[2021,12,"AN"],[2021,12,"LS"],[2021,13,"EL"],[2021,13,"AJ"],[2021,13,"CG"],[2021,13,"SN"],[2021,14,"EN"],[2021,14,"JC"],[2021,14,"SA"],[2021,14,"LG"],[2021,15,"EA"],[2021,15,"JS"],[2021,15,"CL"],[2021,15,"NG"],[2022,1,"KE"],[2022,1,"JS"],[2022,1,"LC"],[2022,1,"NG"],[2022,2,"ES"],[2022,2,"LJ"],[2022,2,"CN"],[2022,2,"KG"],[2022,3,"JE"],[2022,3,"LN"],[2022,3,"SG"],[2022,3,"KC"],[2022,4,"EG"],[2022,4,"NJ"],[2022,4,"KL"],[2022,4,"SC"],[2022,5,"CE"],[2022,5,"JG"],[2022,5,"KN"],[2022,5,"SL"],[2022,6,"EL"],[2022,6,"JK"],[2022,6,"CG"],[2022,6,"NS"],[2022,7,"EN"],[2022,7,"JC"],[2022,7,"KS"],[2022,7,"GL"],[2022,8,"EK"],[2022,8,"JS"],[2022,8,"CL"],[2022,8,"NG"],[2022,9,"SE"],[2022,9,"JL"],[2022,9,"NC"],[2022,9,"GK"],[2022,10,"EJ"],[2022,10,"LC"],[2022,10,"SG"],[2022,10,"CK"],[2022,11,"EG"],[2022,11,"NJ"],[2022,11,"KL"],[2022,11,"SC"],[2022,12,"CE"],[2022,12,"JG"],[2022,12,"KN"],[2022,12,"SL"],[2022,13,"EL"],[2022,13,"JK"],[2022,13,"CG"],[2022,13,"NS"],[2022,14,"EN"],[2022,14,"JC"],[2022,14,"KS"],[2022,14,"GL"],[2022,15,"KE"],[2022,15,"SJ"],[2022,15,"CL"],[2022,15,"NG"],[2023,1,"EG"],[2023,1,"SJ"],[2023,1,"LN"],[2023,1,"KC"],[2023,2,"KE"],[2023,2,"NJ"],[2023,2,"CL"],[2023,2,"GS"],[2023,3,"NE"],[2023,3,"GL"],[2023,3,"JC"],[2023,3,"SK"],[2023,4,"EC"],[2023,4,"SN"],[2023,4,"GK"],[2023,4,"JL"],[2023,5,"SE"],[2023,5,"JG"],[2023,5,"KL"],[2023,5,"CN"],[2023,6,"EJ"],[2023,6,"SL"],[2023,6,"CG"],[2023,6,"NK"],[2023,7,"LE"],[2023,7,"CS"],[2023,7,"JK"],[2023,7,"GN"],[2023,8,"GE"],[2023,8,"LJ"],[2023,8,"SK"],[2023,8,"NC"],[2023,9,"ES"],[2023,9,"NJ"],[2023,9,"LK"],[2023,9,"GC"],[2023,10,"NE"],[2023,10,"LS"],[2023,10,"JC"],[2023,10,"KG"],[2023,11,"CE"],[2023,11,"JK"],[2023,11,"LN"],[2023,11,"SG"],[2023,12,"KE"],[2023,12,"CL"],[2023,12,"JS"],[2023,12,"NG"],[2023,13,"EJ"],[2023,13,"LG"],[2023,13,"KC"],[2023,13,"NS"],[2023,14,"EL"],[2023,14,"KN"],[2023,14,"JG"],[2023,14,"CS"],[2023,15,"CE"],[2023,15,"NG"],[2023,15,"KJ"],[2023,15,"SL"],[2024,1,"KE"],[2024,1,"NG"],[2024,1,"JS"],[2024,1,"CL"],[2024,2,"SE"],[2024,2,"GK"],[2024,2,"JL"],[2024,2,"CN"],[2024,3,"EJ"],[2024,3,"LN"],[2024,3,"GS"],[2024,3,"CK"],[2024,4,"GE"],[2024,4,"LK"],[2024,4,"JN"],[2024,4,"SC"],[2024,5,"EC"],[2024,5,"JG"],[2024,5,"NK"],[2024,5,"LS"],[2024,6,"LE"],[2024,6,"NS"],[2024,6,"JK"],[2024,6,"GC"],[2024,7,"EN"],[2024,7,"LG"],[2024,7,"SK"],[2024,7,"CJ"],[2024,8,"EK"],[2024,8,"NG"],[2024,8,"SJ"],[2024,8,"LC"],[2024,9,"SE"],[2024,9,"GK"],[2024,9,"JL"],[2024,9,"NC"],[2024,10,"JE"],[2024,10,"LN"],[2024,10,"SG"],[2024,10,"KC"],[2024,11,"EG"],[2024,11,"KL"],[2024,11,"NJ"],[2024,11,"CS"],[2024,12,"CE"],[2024,12,"GJ"],[2024,12,"KN"],[2024,12,"SL"],[2024,13,"CG"],[2024,13,"KJ"],[2024,13,"SN"],[2024,13,"EL"],[2024,14,"JC"],[2024,14,"KS"],[2024,14,"GL"],[2024,14,"NE"],[2024,15,"LC"],[2024,15,"JS"],[2024,15,"KE"],[2024,15,"GN"],[2025,1,"CJ"],[2025,1,"GE"],[2025,1,"LN"],[2025,1,"SK"],[2025,2,"NC"],[2025,2,"GS"],[2025,2,"LE"],[2025,2,"JK"],[2025,3,"KC"],[2025,3,"GL"],[2025,3,"NE"],[2025,3,"SJ"],[2025,4,"CE"],[2025,4,"SN"],[2025,4,"GK"],[2025,4,"JL"],[2025,5,"GC"],[2025,5,"JN"],[2025,5,"KE"],[2025,5,"LS"],[2025,6,"CS"],[2025,6,"GN"],[2025,6,"LK"],[2025,6,"JE"],[2025,7,"LC"],[2025,7,"KN"],[2025,7,"SE"],[2025,7,"JG"],[2025,8,"CJ"],[2025,8,"NS"],[2025,8,"KL"],[2025,8,"GE"],[2025,9,"CL"],[2025,9,"EK"],[2025,9,"JN"],[2025,9,"GS"],[2025,10,"NC"],[2025,10,"GK"],[2025,10,"SE"],[2025,10,"JL"],[2025,11,"CS"],[2025,11,"NK"],[2025,11,"GL"],[2025,11,"JE"],[2025,12,"KC"],[2025,12,"JS"],[2025,12,"GN"],[2025,12,"LE"],[2025,13,"EC"],[2025,13,"JG"],[2025,13,"NL"],[2025,13,"SK"],[2025,14,"GC"],[2025,14,"JK"],[2025,14,"EN"],[2025,14,"LS"],[2025,15,"LC"],[2025,15,"GN"],[2025,15,"EK"],[2025,15,"SJ"]];
const recordedScores=[{year:2025,week:6,a:'all-bros',b:'tiburoncin',pa:223.24,pb:97.52},{year:2025,week:null,a:'fantasy-evils',b:'fantasy-gods',pa:120,pb:119.76},{year:2025,week:null,a:'tiburoncin',b:'cougars',pa:135.86,pb:135.54},{year:2025,week:null,a:'fantasy-gods',b:'nakillers',pa:111.96,pb:111.52},{year:2025,week:null,a:'all-bros',b:'fantasy-gods',pa:156.4,pb:155.84}];
const fixedMinimum={year:2025,week:11,id:'nakillers',points:74};
const legacyEnds={2019:14,2020:14,2021:15,2022:15,2023:15,2024:15,2025:15};
function compute(data, currentGames=[],activeYear=2026,regularClosed=false,seasonState={},activeOnly=false){
 const ends={...legacyEnds};
 const names=Object.fromEntries(data.franchises.map(f=>[f.id,f.name]));const name=id=>names[id]||'Equipo histórico retirado';
 const activeIds=Object.keys(names),seasons=(data.seasons||[]).filter(s=>s.official).map(s=>({...s}));
 const hasArchive=seasons.some(s=>s.year===activeYear);
 if(!hasArchive&&regularClosed&&(seasonState.playoff_ids||[]).length){
  seasons.push({year:activeYear,official:true,playoff_franchise_ids:seasonState.playoff_ids,semifinalist_franchise_ids:seasonState.semifinalists||[],finalist_franchise_ids:seasonState.finalists||[],...(seasonState.final||{})});
 }
 const yearList=seasons.map(s=>s.year).sort((a,b)=>a-b);
 const debut={ 'fantasy-evils':2020,nakillers:2022,...Object.fromEntries(data.franchises.filter(f=>f.debut_year).map(f=>[f.id,Number(f.debut_year)])) };
 const games=legacy.map(([year,week,pair])=>({year,week,a:codes[pair[0]],b:codes[pair[1]],winner:codes[pair[0]],loser:codes[pair[1]]}));
 const archives=Object.entries(data.archived_seasons||{}).filter(([y])=>+y>=2026&&+y<activeYear).flatMap(([y,s])=>(s.games||[]).map(g=>({...g,year:+y})));
 // Las temporadas archivadas pueden contener IDs de franquicia o rosters; solo consumir vínculos inequívocos.
 const archivedScores=archives.filter(g=>names[g.franchise_a]&&names[g.franchise_b]&&Number.isFinite(Number(g.score_a))&&Number.isFinite(Number(g.score_b))).map(g=>({year:g.year,week:g.week,a:g.franchise_a,b:g.franchise_b,pa:Number(g.score_a),pb:Number(g.score_b),type:g.type}));
 const scoreGames=[...recordedScores,...archivedScores,...currentGames];
 const liveReg=[...archivedScores,...currentGames].filter(g=>g.type==='regular');
 for(const g of liveReg)games.push({...g,winner:g.pa>g.pb?g.a:g.pb>g.pa?g.b:null,loser:g.pa<g.pb?g.a:g.pb<g.pa?g.b:null});
 for(const g of [...archivedScores,...currentGames])if(g.type==='regular')ends[g.year]=Math.max(ends[g.year]||0,g.week);
 const scores=scoreGames.flatMap(g=>[{id:g.a,year:g.year,week:g.week,points:g.pa,opp:g.b},{id:g.b,year:g.year,week:g.week,points:g.pb,opp:g.a}]);scores.push(fixedMinimum);
 for(const s of seasons)if(s.final_score){scores.push({id:s.champion_franchise_id,year:s.year,points:s.final_score.champion,opp:s.runner_up_franchise_id},{id:s.runner_up_franchise_id,year:s.year,points:s.final_score.runner_up,opp:s.champion_franchise_id});}
 const cards=[];const num=x=>Number(x).toLocaleString('es-AR',{maximumFractionDigits:2,minimumFractionDigits:0});const desc=x=>name(x.id)+' · '+x.year+(x.week?' · Semana '+x.week:'');
 const add=(group,title,value,detail,note='')=>cards.push({group,title,value:String(value),detail,note});
 function best(group,title,arr,val,detail,mode=1,format=num,note=''){const ok=arr.filter(x=>Number.isFinite(val(x)));if(!ok.length){add(group,title,'—','Sin datos suficientes',note);return}const v=mode===1?Math.max(...ok.map(val)):Math.min(...ok.map(val));const tied=ok.filter(x=>Math.abs(val(x)-v)<1e-8);add(group,title,format(v,tied[0]),tied.map(detail).join(' / '),note);}
 const yearly=[];for(const id of activeIds){for(const year of [...new Set(games.map(g=>g.year))]){const gg=games.filter(g=>g.year===year&&(g.a===id||g.b===id));const counts=new Set(gg.map(g=>g.week));const expected=ends[year];if(gg.length!==expected||counts.size!==expected||year===activeYear&&!regularClosed)continue;const wins=gg.filter(g=>g.winner===id).length,losses=gg.filter(g=>g.loser===id).length;yearly.push({id,year,wins,losses,rate:wins/gg.length})}}
 const titleYears=id=>seasons.filter(s=>s.champion_franchise_id===id).map(s=>s.year);
 const playoffYears=id=>seasons.filter(s=>s.champion_franchise_id===id||s.runner_up_franchise_id===id||(s.playoff_franchise_ids||[]).includes(id)||(s.semifinalist_franchise_ids||[]).includes(id)||(s.finalist_franchise_ids||[]).includes(id)).map(s=>s.year);
 const finalYears=id=>seasons.filter(s=>s.champion_franchise_id===id||s.runner_up_franchise_id===id||(s.finalist_franchise_ids||[]).includes(id)).map(s=>s.year);
 const semiYears=id=>seasons.filter(s=>(s.semifinalist_franchise_ids||[]).includes(id)).map(s=>s.year);
 const runnerYears=id=>seasons.filter(s=>s.runner_up_franchise_id===id).map(s=>s.year);
 const sequences=(ys)=>{const result=[];let run=[];for(const y of [...new Set(ys)].sort((a,b)=>a-b)){if(run.length&&y!==run.at(-1)+1){result.push(run);run=[]}run.push(y)}if(run.length)result.push(run);return result.sort((a,b)=>b.length-a.length)};
 const seq=ys=>sequences(ys)[0]||[];
 const range=ys=>ys.length===1?String(ys[0]):ys.length?ys[0]+'–'+ys.at(-1):'—';
 const per=activeIds.map(id=>{const play=playoffYears(id), missed=yearList.filter(y=>y>=(debut[id]||2019)&&!play.includes(y));const losses=yearly.filter(x=>x.id===id&&x.losses>x.wins).map(x=>x.year);return {id,titles:titleYears(id),play,finals:finalYears(id),semis:semiYears(id),runners:runnerYears(id),missed,losses,playRun:seq(play),missRun:seq(missed),lossRun:seq(losses)}});
 const streaks=[];for(const id of activeIds){let run=null,prev=null;const own=games.filter(g=>g.a===id||g.b===id).sort((a,b)=>a.year-b.year||a.week-b.week);for(const g of own){const k=g.winner===id?'W':g.loser===id?'L':null;const continuous=prev&&(g.year===prev.year&&g.week===prev.week+1||g.year===prev.year+1&&prev.week===ends[prev.year]&&g.week===1);const duplicate=own.filter(x=>x.year===g.year&&x.week===g.week).length>1;if(!k||duplicate||!run||run.k!==k||!continuous){if(run)streaks.push(run);run=null}if(k&&!duplicate){if(!run)run={id,k,n:0,start:g,end:g};run.n++;run.end=g}prev=g}if(run)streaks.push(run)}
 if(activeOnly){
  const historical={};
  function maximum(key,runs){
   const count=Math.max(0,...runs.map(r=>r.n));
   const holders=runs.filter(r=>r.n===count&&count>0).map(r=>({team:name(r.id),span:r.span}));
   historical[key]={count,holders};
  }
  for(const [key,k] of [['wins','W'],['losses','L']]){
   maximum(key,streaks.filter(r=>r.k===k).map(r=>({
    id:r.id,n:r.n,span:r.start.year===r.end.year
     ? 'S'+r.start.week+'–'+r.end.week+' · '+r.end.year
     : 'S'+r.start.week+' '+r.start.year+' → S'+r.end.week+' '+r.end.year
   })));
  }
  for(const [key,years] of Object.entries({
   qualified:r=>r.play,missed:r=>r.missed,negative:r=>r.losses,
   positive:r=>yearly.filter(y=>y.id===r.id&&y.wins>y.losses).map(y=>y.year)
  })){
   maximum(key,per.flatMap(r=>sequences(years(r)).map(run=>({id:r.id,n:run.length,span:range(run)}))));
  }
  const playoffEnd=yearList.at(-1);
  const regularEnd=regularClosed?activeYear:activeYear-1;
  const latest=games.slice().sort((a,b)=>b.year-a.year||b.week-a.week)[0];
  const label=(year,week)=>'S'+week+' · '+year;
  const rows=activeIds.map(id=>{
   const played=new Set(playoffYears(id));
   const byYear=new Map(yearly.filter(x=>x.id===id).map(x=>[x.year,x]));
   const byWeek=new Map(games.filter(g=>g.a===id||g.b===id).map(g=>[g.year+'-'+g.week,g]));
   function seasonsInRow(end,test){
    let year=end;
    while(year>=(debut[id]||2019)&&test(year))year--;
    return {n:end-year,span:year+1===end?String(end):(year+1)+'–'+end};
   }
   function gamesInRow(field){
    let {year,week}=latest,n=0,start='';
    while(byWeek.get(year+'-'+week)?.[field]===id){
     n++;start=label(year,week);
     if(--week===0)week=ends[--year];
    }
    return {n,span:'Desde '+start};
   }
   return {id,wins:gamesInRow('winner'),losses:gamesInRow('loser'),
    qualified:seasonsInRow(playoffEnd,y=>yearList.includes(y)&&played.has(y)),
    missed:seasonsInRow(playoffEnd,y=>yearList.includes(y)&&!played.has(y)),
    positive:seasonsInRow(regularEnd,y=>byYear.get(y)?.wins>byYear.get(y)?.losses),
    negative:seasonsInRow(regularEnd,y=>byYear.get(y)?.wins<byYear.get(y)?.losses)};
  });
  function leaders(key,title,until){
   const count=Math.max(0,...rows.map(r=>r[key].n));
   if(!count)return;
   const tied=rows.filter(r=>r[key].n===count);
   cards.push({key,title,count,record:historical[key],teams:tied.map(r=>name(r.id)),span:tied[0][key].span,until});
  }
  leaders('wins','Victorias seguidas',label(latest.year,latest.week));
  leaders('losses','Derrotas seguidas',label(latest.year,latest.week));
  leaders('qualified','Temporadas en playoffs',playoffEnd);
  leaders('missed','Temporadas sin playoffs',playoffEnd);
  leaders('positive','Temporadas con récord ganador',regularEnd);
  leaders('negative','Temporadas con récord perdedor',regularEnd);

  // La fase regular, las semifinales y el campeonato se cierran por separado.
  function annual(key,title,end,years,eligible=()=>true,min=1){
   const runs=per.flatMap(r=>sequences(years(r).filter(y=>y<=end&&y>=(debut[r.id]||2019)))
    .map(run=>({id:r.id,n:run.length,span:range(run),last:run.at(-1)})));
   maximum(key,runs);
   const active=runs.filter(r=>r.last===end&&eligible(r.id));
   const count=Math.max(0,...active.map(r=>r.n));
   if(count<min)return;
   const tied=active.filter(r=>r.n===count);
   cards.push({key,title,count,record:historical[key],teams:tied.map(r=>name(r.id)),span:tied[0].span,until:end});
  }
  for(const [field,title] of [['wins','Temporadas con 10+ victorias'],['losses','Temporadas con 10+ derrotas']]){
   annual('ten-'+field,title,regularEnd,r=>yearly.filter(y=>y.id===r.id&&y[field]>=10).map(y=>y.year));
  }
  const decidedFinals=seasons.filter(s=>s.champion_franchise_id||s.finalist_franchise_ids?.length===2);
  const decidedTitles=seasons.filter(s=>s.champion_franchise_id);
  const finalEnd=Math.max(...decidedFinals.map(s=>s.year));
  const titleEnd=Math.max(...decidedTitles.map(s=>s.year));
  const stillPlaying=id=>playoffEnd<=finalEnd||playoffYears(id).includes(playoffEnd);
  annual('finals','Finales consecutivas',finalEnd,r=>r.finals,stillPlaying,2);
  annual('semis','Temporadas cayendo en semifinales',finalEnd,r=>r.semis,stillPlaying,2);
  annual('no-final','Temporadas sin jugar la final',finalEnd,r=>decidedFinals
   .filter(s=>s.runner_up_franchise_id||s.finalist_franchise_ids?.length===2)
   .map(s=>s.year).filter(y=>!r.finals.includes(y)));
  annual('titles','Campeonatos consecutivos',titleEnd,r=>r.titles,
   id=>stillPlaying(id)&&(finalEnd<=titleEnd||finalYears(id).includes(finalEnd)),2);
  annual('no-title','Temporadas sin título',titleEnd,r=>decidedTitles.map(s=>s.year).filter(y=>!r.titles.includes(y)));

  // Cada cruce directo es independiente de los partidos frente a otros rivales.
  const pairs=new Map(),series=[];
  for(const g of games.slice().sort((a,b)=>a.year-b.year||a.week-b.week)){
   if(!names[g.a]||!names[g.b])continue;
   const pair=[g.a,g.b].sort().join('/');
   if(!g.winner){pairs.delete(pair);continue}
   let run=pairs.get(pair);
   if(!run||run.id!==g.winner){
    run={id:g.winner,rival:g.loser,n:0,start:g};
    pairs.set(pair,run);series.push(run);
   }
   run.n++;run.end=g;
  }
  function headToHead(r){
   return {team:name(r.id)+' vs. '+name(r.rival),span:label(r.start.year,r.start.week)+' → '+label(r.end.year,r.end.week)};
  }
  const current=[...pairs.values()],count=Math.max(0,...current.map(r=>r.n));
  const peak=Math.max(0,...series.map(r=>r.n));
  if(count>=2)cards.push({key:'rival',title:'Victorias seguidas ante el mismo rival',count,
   details:current.filter(r=>r.n===count).map(headToHead),
   record:{count:peak,holders:series.filter(r=>r.n===peak).map(headToHead)}});
  return cards;
 }
 const teamYears=(x,ys)=>name(x.id)+' · '+(ys.length?ys.join(', '):'—');
 best('Palmarés y playoffs','Más campeonatos',per,x=>x.titles.length,x=>teamYears(x,x.titles));
 best('Palmarés y playoffs','Más finales disputadas',per,x=>x.finals.length,x=>teamYears(x,x.finals));
 best('Palmarés y playoffs','Más participaciones en playoffs',per,x=>x.play.length,x=>teamYears(x,x.play));
 best('Palmarés y playoffs','Más temporadas consecutivas en playoffs',per,x=>x.playRun.length,x=>name(x.id)+' · '+range(x.playRun));
 best('Palmarés y playoffs','Más semifinales perdidas',per,x=>x.semis.length,x=>teamYears(x,x.semis));
 best('Palmarés y playoffs','Más subcampeonatos',per,x=>x.runners.length,x=>teamYears(x,x.runners));
 best('Antirrécords','Más temporadas sin playoffs',per,x=>x.missed.length,x=>teamYears(x,x.missed));
 best('Antirrécords','Más temporadas seguidas sin playoffs',per,x=>x.missRun.length,x=>name(x.id)+' · '+range(x.missRun));
 best('Temporadas y rachas','Mejor récord histórico',yearly,x=>x.rate,x=>name(x.id)+' · '+x.year,1,(_,x)=>x.wins+'–'+x.losses,'Fase regular completa verificable.');
 best('Antirrécords','Peor récord histórico',yearly,x=>x.rate,x=>name(x.id)+' · '+x.year,-1,(_,x)=>x.wins+'–'+x.losses,'Fase regular completa verificable.');
 best('Antirrécords','Más temporadas consecutivas con récord perdedor',per,x=>x.lossRun.length,x=>name(x.id)+' · '+range(x.lossRun),1,num,'Temporadas completas verificables.');
 best('Antirrécords','Más temporadas con récord perdedor',per,x=>x.losses.length,x=>teamYears(x,x.losses),1,num,'Temporadas completas verificables.');
 const last=[{id:'tiburoncin',years:[2023,2024,2025]},{id:'boom-or-bust',years:[2021,2022]}]; 
 for(const y of yearList.filter(y=>y>=2026)){const st=(data.archived_seasons?.[String(y)]?.standings||[]).slice().sort((a,b)=>b.rank-a.rank);if(st[0]?.franchise_id){let row=last.find(x=>x.id===st[0].franchise_id);if(!row){row={id:st[0].franchise_id,years:[]};last.push(row)}row.years.push(y)}}
 if(regularClosed&&!hasArchive&&seasonState.last_id&&names[seasonState.last_id]){let row=last.find(x=>x.id===seasonState.last_id);if(!row){row={id:seasonState.last_id,years:[]};last.push(row)}row.years.push(activeYear)}
 best('Antirrécords','Más últimos puestos documentados',last,x=>x.years.length,x=>teamYears(x,x.years),1,num,'Últimos puestos confirmados; no se presume un desempate sin tabla.');
 best('Antirrécords','Más últimos puestos consecutivos',last,x=>seq(x.years).length,x=>name(x.id)+' · '+range(seq(x.years)),1,num,'Archivo del Draft y tablas finales disponibles.');
 const streakDetail=x=>name(x.id)+' · '+x.start.year+' S'+x.start.week+' → '+x.end.year+' S'+x.end.week;
 best('Temporadas y rachas','Racha de victorias más larga',streaks.filter(x=>x.k==='W'),x=>x.n,streakDetail);
 best('Antirrécords','Racha de derrotas más larga',streaks.filter(x=>x.k==='L'),x=>x.n,streakDetail);
 const starts=[];for(const id of activeIds)for(const year of [...new Set(games.map(g=>g.year))]){const own=games.filter(g=>g.year===year&&(g.a===id||g.b===id)).sort((a,b)=>a.week-b.week);const first=own[0];if(!first||first.week!==1)continue;const k=first.winner===id?'W':first.loser===id?'L':null;if(!k)continue;let n=0,end=first;for(const g of own){if(g.week!==n+1||(k==='W'?g.winner:g.loser)!==id||own.filter(x=>x.week===g.week).length!==1)break;n++;end=g}if(n)starts.push({id,k,n,start:first,end})}
 best('Temporadas y rachas','Mejor arranque de temporada',starts.filter(x=>x.k==='W'),x=>x.n,streakDetail,1,n=>n+'–0');
 best('Antirrécords','Peor arranque de temporada',starts.filter(x=>x.k==='L'),x=>x.n,streakDetail,1,n=>'0–'+n);
 best('Puntos y partidos','Puntaje más alto en un partido',scores,x=>x.points,desc,1,num,'Marcas del video y marcadores cerrados disponibles.');
 best('Antirrécords','Puntaje más bajo en un partido documentado',scores,x=>x.points,desc,-1,num,'Los puntajes semanales antiguos no están completos; mínimo entre marcadores disponibles.');
 const margin=g=>Math.abs(g.pa-g.pb),pair=g=>name(g.a)+' vs '+name(g.b)+' · '+g.year+(g.week?' · Semana '+g.week:'');
 best('Puntos y partidos','Mayor diferencia en un partido documentado',scoreGames,margin,pair);
 best('Puntos y partidos','Partido más ajustado documentado',scoreGames.filter(g=>margin(g)>0),margin,pair,-1);
 best('Puntos y partidos','Mayor puntaje combinado documentado',scoreGames,g=>g.pa+g.pb,pair);
 const pf=(data.legacy_stats_review||[]).flatMap(r=>Object.entries(r.season_points||{}).filter(([y,p])=>+y<2026&&+y>=2019&&+p>0&&names[r.franchise_id]).map(([y,p])=>({id:r.franchise_id,year:+y,points:+p})));
 for(const [y,a] of Object.entries(data.archived_seasons||{}))if(+y>=2026&&+y<activeYear)for(const r of a.standings||[])if(names[r.franchise_id]&&Number.isFinite(r.pf))pf.push({id:r.franchise_id,year:+y,points:r.pf});
 if(regularClosed)for(const id of activeIds){const g=currentGames.filter(g=>g.type==='regular'&&(g.a===id||g.b===id));if(g.length===ends[activeYear])pf.push({id,year:activeYear,points:g.reduce((n,g)=>n+(g.a===id?g.pa:g.pb),0)})}
 best('Puntos y partidos','Mayor PF en una temporada',pf,x=>x.points,desc);
 best('Antirrécords','Menor PF en una temporada documentada',pf,x=>x.points,desc,-1);
 const overall=activeIds.map(id=>{const g=games.filter(g=>g.a===id||g.b===id),wins=g.filter(g=>g.winner===id).length,losses=g.filter(g=>g.loser===id).length;return{id,wins,losses,rate:g.length?100*wins/g.length:0,points:pf.filter(x=>x.id===id).reduce((n,x)=>n+x.points,0)+(regularClosed?0:currentGames.filter(g=>g.type==='regular'&&(g.a===id||g.b===id)).reduce((n,g)=>n+(g.a===id?g.pa:g.pb),0))}});
 best('Temporadas y rachas','Más victorias históricas documentadas',overall,x=>x.wins,x=>name(x.id));
 best('Temporadas y rachas','Mayor porcentaje histórico de victorias documentado',overall,x=>x.rate,x=>name(x.id),1,v=>num(v)+'%');
 best('Antirrécords','Más derrotas históricas documentadas',overall,x=>x.losses,x=>name(x.id));
 best('Puntos y partidos','Mayor PF histórico acumulado',overall,x=>x.points,x=>name(x.id));
 const finals=seasons.filter(s=>s.final_score);const finalDesc=s=>s.champion_name+' vs '+s.runner_up_name+' · '+s.year;
 best('Finales','Mayor puntaje de un campeón en una final',finals,s=>s.final_score.champion,finalDesc);
 best('Finales','Final más ajustada',finals,s=>Math.abs(s.final_score.champion-s.final_score.runner_up),finalDesc,-1);
 best('Finales','Mayor diferencia en una final',finals,s=>Math.abs(s.final_score.champion-s.final_score.runner_up),finalDesc);
 best('Finales','Mayor puntaje combinado en una final',finals,s=>s.final_score.champion+s.final_score.runner_up,finalDesc);
 best('Finales','Menor puntaje de un finalista',finals,s=>s.final_score.runner_up,finalDesc,-1);
 return cards;
}

function render(data,games,year,closed,seasonState){
 const marks=compute(data,games,year,closed,seasonState);
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const groups=['Palmarés y playoffs','Temporadas y rachas','Puntos y partidos','Finales','Antirrécords'];
 const display=m=>/Puntaje más (alto|bajo) en un partido/.test(m.title)?Number(m.value.replace(/\./g,'').replace(',','.')).toLocaleString('es-AR',{minimumFractionDigits:2,maximumFractionDigits:2}):m.value;
 return '<div class="records-summary"><span>'+marks.length+' marcas históricas · desde 2019</span><a href="#lfaRankingAnchor">Ir al ranking ↓</a></div>'+groups.map(group=>'<section class="record-group '+(group==='Antirrécords'?'record-shame':'')+'"><h3>'+esc(group)+'</h3><div class="record-compact-grid">'+marks.filter(m=>m.group===group).map(m=>'<article class="recordcard"'+(m.note?' title="'+esc(m.note.replace('Marcas del video y marcadores cerrados disponibles.','Marcadores cerrados disponibles.').replace('Archivo del Draft y tablas finales disponibles.','Últimos puestos confirmados.'))+'"':'')+'><label>'+esc(m.title)+'</label><b>'+esc(display(m))+'</b><p>'+esc(m.detail)+'</p></article>').join('')+'</div></section>').join('');
}
function currentStreaks(data,games,year,closed,state){
 return compute(data,games,year,closed,state,true);
}
if(typeof module==='object'&&module.exports)module.exports={compute,render,currentStreaks};
if(typeof window!=='undefined')window.LFA_HISTORICAL_RECORDS={compute,render,currentStreaks};
})();