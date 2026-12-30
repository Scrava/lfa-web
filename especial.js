(()=>{
'use strict'
const box=$('finalLfa'), expected=['scravengers','boom-or-bust']
let lastHtml=''
function special(){
 if(ACTIVE_SEASON!==2026)return
 const po=postseason(), official=po.finalists.length===2
 const ids=official?po.finalists:expected
 const standard=expected.every(id=>ids.includes(id))
 const played=completedGames(), semis=played.filter(g=>g.week===16)
 const conflict=(live.bracket||[]).some(g=>Number(g.r)===1&&g.w&&!expected.includes(assigned(roster(g.w))?.id))
 if(!official&&(conflict||semis.some(g=>!expected.includes(assigned(roster(g.pa>g.pb?g.a:g.b))?.id)))){box.hidden=true;return}
 const regular=id=>{
  const games=played.filter(g=>g.type==='regular'&&[g.a,g.b].some(r=>assigned(roster(r))?.id===id))
  if(games.length!==15)return ''
  const wins=games.filter(g=>assigned(roster(g.a))?.id===id?g.pa>g.pb:g.pb>g.pa).length
  return '<div class="balance">'+wins+'–'+(15-wins)+' <small>fase regular</small></div>'
 }
 const team=id=>'<div>'+logoImg(id)+'<strong>'+esc(teamName(id))+'</strong><small>'+esc(franchise(id)?.manager)+' · '+(franchiseHonors(id).wins.filter(y=>y<2026).join(' y ')||'Sin títulos')+'</small>'+regular(id)+'</div>'
 const pair=standard?expected:ids
 const games=played.filter(g=>g.type==='regular'&&pair.every(id=>[g.a,g.b].some(r=>assigned(roster(r))?.id===id)))
 const score=(g,id)=>assigned(roster(g.a))?.id===id?g.pa:g.pb
 const rows=games.map(g=>'<div class="duelscore"><b>'+fmt(score(g,pair[0]))+'</b><span>Semana '+g.week+'</span><b>'+fmt(score(g,pair[1]))+'</b></div>').join('')
 const final=played.find(g=>g.week===17)
 const title=po.winner?'Campeón 2026 · '+esc(teamName(po.winner)):standard?'Dos campeones, un segundo anillo':'La gran final'
 const intro=standard&&!po.winner?'Gaspi vuelve después de perder la final de 2025 por 4,90 puntos. Scrava busca repetir la vuelta olímpica de 2021.':''
 const semiLines=semis.map(g=>'<p>'+esc(rname(g.a))+' '+fmt(g.pa)+' – '+fmt(g.pb)+' '+esc(rname(g.b))+'</p>').join('')
 const status=official?'Cuadro confirmado por Sleeper':'Cruce informado por la liga · Pendiente de validación en Sleeper'
 const html='<div class="eyetop">FINAL LFA · SEMANA 17 · 2026</div><h2>'+title+'</h2><div class="duel">'+team(pair[0])+'<div class="prize"><img src="assets/ring-2026.webp" alt="Anillo LFA 2026">'+(final?fmt(score(final,pair[0]))+' – '+fmt(score(final,pair[1])):'VS')+'</div>'+team(pair[1])+'</div><p>'+intro+'</p><p><small>'+status+'</small></p><button type="button" id="writeFinal">Escribí tu nota para el Diario ↗</button><details><summary>El camino a la final y los mano a mano</summary><div class="eyetop">FASE REGULAR 2026</div>'+(rows||'<p>Consultando enfrentamientos…</p>')+(standard&&games.length===2&&games.every(g=>score(g,pair[1])>score(g,pair[0]))?'<p>Boom or Bust ganó los dos cruces. La diferencia total fue de '+fmt(games.reduce((s,g)=>s+score(g,pair[1])-score(g,pair[0]),0))+' puntos.</p>':'')+'<div class="eyetop">SEMIFINALES · S16</div>'+(semiLines||'<p>Los resultados oficiales aparecerán cuando Sleeper valide el cuadro.</p>')+'</details>'
 box.hidden=false
 if(lastHtml!==html){const open=box.querySelector('details')?.open;box.innerHTML=html;lastHtml=html;box.querySelector('details').open=!!open}
 if(!official){
  const target=$('playoffView').querySelector('.playoff-shortlist')
  if(target&&target.textContent.includes('Por definir'))target.textContent='The Scravengers vs. Boom or Bust · Informado por la liga, pendiente en Sleeper'
  if(live.currentWeek===17&&$('homeGames').textContent.includes('Sin enfrentamientos'))$('homeGames').textContent='The Scravengers vs. Boom or Bust · A la espera del marcador de Sleeper'
 }
}
new MutationObserver(special).observe($('playoffView'),{childList:true})
special()
const news=$('tribuna'), archive=$('archivoTribuna'), history=$('historiaTribuna')
const endpoint='/.netlify/functions/diario'
const form=$('notaLfa'),fields=form.elements,status=$('notaAviso'),proof=$('pruebaNota')
const local=(id)=>'lfa:autor:'+id
let draft=null,items=[],next=null,loading=false
function article(item,preview=false){
 const el=document.createElement('article')
 const meta=document.createElement('small'),heading=document.createElement('h3'),body=document.createElement('p')
 meta.textContent=[item.category,item.author,item.date&&new Date(item.date).toLocaleDateString('es-AR',{timeZone:'America/Argentina/Buenos_Aires'})].filter(Boolean).join(' · ')
 heading.textContent=item.title
 body.textContent=item.body
 el.append(meta,heading,body)
 let secret
 try{if(!preview)secret=localStorage.getItem(local(item.id))}catch{}
 if(secret){
  const del=document.createElement('button')
  del.type='button';del.className='secondary';del.textContent='Borrar mi nota'
  del.onclick=async()=>{
   if(!confirm('¿Borrar tu nota del Diario y del archivo de la liga?'))return
   del.disabled=true
   try{await call('DELETE',{id:item.id,secret});localStorage.removeItem(local(item.id));items=items.filter(x=>x.id!==item.id);render()}
   catch(e){del.disabled=false;alert(e.message)}
  }
  el.append(del)
 }
 return el
}
async function call(method,data,cursor){
 const res=await fetch(endpoint+(cursor?'?antes='+encodeURIComponent(cursor):''),{method,cache:'no-store',signal:AbortSignal.timeout(15000),...(data?{headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}:{})})
 const result=await res.json().catch(()=>null)
 if(!res.ok||!result)throw Error(result?.error||(res.status===429?'Esperá un minuto y volvé a intentar.':'El archivo no respondió. Volvé a intentar.'))
 return result
}
function render(error=''){
 for(const root of [news,archive,history]){
  const list=root.querySelector('.notes')
  list.replaceChildren()
  const all=root===archive
  for(const item of items.slice(0,all?items.length:3))list.append(article(item))
  if(!items.length&&!error)list.textContent='Todavía no hay notas. La primera puede ser tuya.'
  if(error){const p=document.createElement('p');p.textContent=error;list.append(p)}
  if(error||(all&&next)){
   const more=document.createElement('button');more.className='secondary';more.textContent=error?'Reintentar':'Ver notas anteriores';more.onclick=()=>load(next);list.append(more)
  }
 }
}
async function load(cursor){
 if(loading)return
 loading=true
 try{
  const page=await call('GET',null,cursor)
  if(!Array.isArray(page.items))throw Error('Archivo no disponible.')
  items=[...new Map([...(cursor?items:[]),...page.items].map(x=>[x.id,x])).values()].sort((a,b)=>b.id.localeCompare(a.id))
  next=page.next;render()
 }catch(e){render(e.message)}finally{loading=false}
}
function start(){
 nav('noticias');load();form.hidden=false;news.scrollIntoView({block:'start'});fields.author.focus({preventScroll:true})
}
box.addEventListener('click',e=>{if(e.target.id==='writeFinal'){if(form.hidden&&!fields.body.value)fields.category.value='Previa';start()}})
$('newNote').onclick=start
$('cerrarNota').onclick=()=>{form.hidden=true}
document.querySelectorAll('[data-archive-lfa]').forEach(b=>b.onclick=()=>{nav('hechos');archive.scrollIntoView()})
document.querySelectorAll('[data-page],[data-go]').forEach(b=>b.addEventListener('click',()=>{if(['noticias','hechos','historia'].includes(b.dataset.page||b.dataset.go))load()}))
function resetPreview(){proof.hidden=true;draft=null;$('previewBtn').hidden=false;status.textContent=''}
form.oninput=resetPreview
form.onsubmit=e=>{
 e.preventDefault()
 const values=Object.fromEntries(new FormData(form))
 if(!values.author.trim()||values.title.trim().length<4||values.body.trim().length<15){status.textContent='Completá tu firma, un título de al menos 4 caracteres y un texto de al menos 15.';return}
 draft={...values,secret:crypto.randomUUID(),timestamp:Date.now()}
 $('previewText').replaceChildren(article(draft,true));proof.hidden=false;$('previewBtn').hidden=true;proof.scrollIntoView({block:'nearest'})
}
$('editNote').onclick=()=>{resetPreview();fields.body.focus()}
$('publicarNota').onclick=async()=>{
 if(!draft||form.dataset.sending)return
 form.dataset.sending='1';fields.editor.disabled=true
 status.textContent='Guardando en el archivo…'
 try{
  const item=await call('POST',draft)
  if(!item.id)throw Error('No se pudo confirmar la publicación.')
  let saved=true
  try{localStorage.setItem(local(item.id),draft.secret)}catch{saved=false}
  items=[item,...items.filter(x=>x.id!==item.id)];render();form.reset();resetPreview();form.hidden=true
  status.textContent='Tu nota salió en el Diario y quedó guardada en Historia y Hechos históricos.'+(saved?'':' Este navegador no pudo guardar la clave para borrarla.')
  news.scrollIntoView({block:'start'})
 }catch(e){status.textContent=e.message}finally{fields.editor.disabled=false;delete form.dataset.sending}
}
load()
})()
