import { getStore } from '@netlify/blobs'
import { createHash } from 'node:crypto'

const reply=(data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}})
const bad=(error,status=400)=>reply({error},status)
const clean=(x,max,min=1)=>typeof x==='string'&&x.trim().length>=min&&x.trim().length<=max&&!/[\x00-\x08\x0b-\x1f\u202a-\u202e\u2066-\u2069]/.test(x)?x.trim():''
const hash=s=>createHash('sha256').update(s).digest('hex')
const valid=/^\d{13}-[a-f0-9]{64}$/
export const config={rateLimit:{windowLimit:35,windowSize:60,aggregateBy:['ip']}}
export default async function handler(req){
 try{
  const db=getStore({name:'diario-lfa',consistency:'strong'})
  const url=new URL(req.url)
  if(req.method==='GET'){
   const cursor=url.searchParams.get('antes')
   if(cursor&&!valid.test(cursor))return bad('Página inválida.')
   const {blobs}=await db.list({prefix:'notas/'})
   const ids=blobs.map(b=>b.key.slice(6)).filter(k=>valid.test(k)&&(!cursor||k<cursor)).sort().reverse()
   const items=await Promise.all(ids.slice(0,10).map(id=>db.get('notas/'+id,{type:'json'})))
   return reply({items:items.filter(Boolean),next:ids.length>10?ids[9]:null})
  }
  if(!['POST','DELETE'].includes(req.method))return bad('Método inválido.',405)
  if(req.headers.get('origin')!==url.origin||!req.headers.get('content-type')?.startsWith('application/json'))return bad('Publicá desde el Diario LFA.',403)
  const raw=await req.text()
  if(raw.length>10000)return bad('La nota es demasiado larga.',413)
  let data
  try{data=JSON.parse(raw)}catch{return bad('Formato inválido.')}
  if(!data||typeof data.secret!=='string'||!/^[-a-f0-9]{36}$/.test(data.secret))return bad('Falta la clave de autor.')
  const signature=hash(data.secret)
  if(req.method==='DELETE'){
   if(!valid.test(data.id)||data.id.split('-')[1]!==signature)return bad('Solo el autor puede borrar la nota.',403)
   await db.delete('notas/'+data.id)
   return reply({ok:true})
  }
  const author=clean(data.author,32),title=clean(data.title,105,4),body=clean(data.body,2500,15)
  if(!author||!title||!body||data.website||/[\n\r]/.test(author+title)||!['Crónica','Opinión','Humor','Previa'].includes(data.category))return bad('Revisá la firma, el título y el texto.')
  const timestamp=Number(data.timestamp)
  if(!Number.isSafeInteger(timestamp)||Math.abs(timestamp-Date.now())>900000)return bad('Volvé a abrir la vista previa para publicar.')
  const id=timestamp+'-'+signature
  const item={id,author,title,body,category:data.category,date:new Date().toISOString()}
  const {modified}=await db.setJSON('notas/'+id,item,{onlyIfNew:true})
  return reply(modified?item:await db.get('notas/'+id,{type:'json'}),modified?201:200)
 }catch{return bad('No se pudo acceder al archivo. Volvé a intentar.',503)}
}
