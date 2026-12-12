'use strict';
/* 1.024 diseños distintos por nota: hechos intactos y título/cuerpo no repetidos.
   Prueba determinista y sin Internet de las ediciones del Diario y del Archivo. */
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const editorial=require('../lfa-editorial-core.js');
assert.equal(editorial.VARIANTS,1024);
for(const key of ['open','end','lead','close']){
 assert.equal(editorial[key].length,32,key+' debe tener 32 estructuras');
 assert.equal(new Set(editorial[key]).size,32,key+' contiene duplicados');
}
const articles=[
 {id:'archive-2023',title:'La final de las 76 centésimas',description:'El resultado confirmado fue 125,24 a 124,48.',year:2023},
 {editorial_key:'satire-template-3',title:'Una conferencia sin autocrítica',description:'Una caricatura de los GM, sin resultados inventados.',satire:true},
 {id:'standings-13',title:'La tabla tiene líder',description:'All Bros está primero con 7–1.',fact:'Sleeper semana 9'},
];
const sampleEdition=Math.floor(Date.UTC(2026,11,7)/259200000);
for(const article of articles){
 const titles=new Set(),texts=new Set(),indices=new Set();
 for(let i=0;i<1024;i++){
  const value=editorial.enhance(article,sampleEdition+i);
  assert.ok(value.title.includes(article.title),'Nunca modificar el titular base');
  assert.ok(value.description.includes(article.description),'Nunca reescribir ni perder el dato original');
  assert.equal(value.editorial_original_title,article.title);
  titles.add(value.title);texts.add(value.description);indices.add(value.editorial_variant);
  assert.deepEqual(editorial.enhance(article,sampleEdition+i),value,'Una edición no puede cambiar al recargar');
 }
 assert.equal(titles.size,1024,'Se deben generar 1.024 títulos distintos por nota');
 assert.equal(texts.size,1024,'Se deben generar 1.024 textos distintos por nota');
 assert.equal(indices.size,1024,'Las 1.024 ediciones deben cubrir todas las combinaciones');
 assert.equal(editorial.enhance(article,sampleEdition).title,editorial.enhance(article,sampleEdition+1024).title);
}
const source=fs.readFileSync('data/editorial.json','utf8');
const archive=JSON.parse(source);
assert.ok(archive.length>=24,'Se deben conservar las crónicas históricas originales');
const originalCount=archive.filter(a=>a.status==='historical_verified').length;
assert.ok(originalCount>10,'Deben existir hechos verificados');
for(const article of archive){
 const result=editorial.enhance(article,sampleEdition);
 assert.ok(result.title.includes(article.title));
 assert.ok(result.description.includes(article.description));
 assert.equal(result.status,article.status,'No se puede cambiar la condición de verificación');
 assert.equal(result.year,article.year,'No se puede cambiar el año');
 assert.equal(result.fact,article.fact,'No se puede cambiar un dato verificable');
 assert.ok(result.title!==article.title && result.description.length>article.description.length,'La crónica final debe incluir la nueva voz editorial');
}
const bootstrapSource=fs.readFileSync('data/bootstrap.js','utf8').trim();
const boot=JSON.parse(bootstrapSource.replace(/^window\.LFA_DATA\s*=\s*/,'').replace(/;$/,''));
assert.equal(boot.editorial.length,archive.length,'Bootstrap y archivo deben coincidir');
for(const story of archive){
 assert.deepEqual(story,boot.editorial.find(x=>x.id===story.id),'La web debe usar la nueva versión de todos los hechos');
}
for(const key of ['open','end','lead','close']){
 const all=editorial[key].join(' ');
 assert.ok(!/\b(boludos?|carajo|mierda|putas?|giles?|pelotudos?)\b/i.test(all),'No debe haber puteadas automáticas en '+key);
}
assert.ok(!fs.readFileSync('enhancements.js','utf8').includes('manejar ese roster de mierda'),'No repetir el mismo insulto en cada crónica');
assert.ok(archive.some(a=>/\b(putear|pechearla|quilombo|cagó|gil)\b/i.test(a.title)),'Se deben conservar cargadas cuando encajan con la noticia');
const external={title:'Última noticia confirmada de NFL',description:'Información fuente original.',external:true,id:'espn-1'};
assert.strictEqual(editorial.enhance(external,sampleEdition),external,'La noticia externa no se reescribe');
const enhancementText=fs.readFileSync('enhancements.js','utf8');
const enh=enhancementText;
const matches=enh.match(/const jokes=\[([\s\S]*?)\n \];\n const idx=/);
assert.ok(matches,'No se puede verificar el catálogo de sátiras');
const jokes=vm.runInNewContext('const jokes=['+matches[1]+'];jokes',{});
assert.equal(jokes.length,59,'El Diario debe contar con 59 situaciones distintas');
assert.equal(new Set(jokes.map(j=>j[0])).size,59,'No repetir historias de sátira');
const html=fs.readFileSync('index.html','utf8'),edition=fs.readFileSync('edition.js','utf8');
assert.ok(html.includes('src="lfa-editorial-core.js"'),'Motor editorial no incluido');
const editorialScript=html.search(/src="lfa-editorial-core\.js(?:\?[^"]*)?"/),enhancementsScript=html.search(/src="enhancements\.js(?:\?[^"]*)?"/);
assert.ok(editorialScript>=0&&enhancementsScript>=0&&editorialScript<enhancementsScript,'Cargar antes del Diario');
assert.ok(edition.includes('window.v4DailySatire().map(editorialize)'),'Las sátiras deben rotar');
assert.ok(edition.includes('...window.generatedStories(),...(live.news||[])].map(editorialize)'),'Las noticias locales deben rotar');
assert.ok(edition.includes('window.v4StoryArticle(editorialize(s),i)'),'Las crónicas históricas deben rotar');
assert.ok(edition.includes("const editorialize=s=>editorial?editorial.enhance(s,issue()"),'La variante cambia cada 72 h');
console.log('OK: 1.024 títulos y 1.024 textos distintos por crónica durante 1.024 ediciones, sin alterar hechos; 59 sátiras, Historia y Diario integrados.');
