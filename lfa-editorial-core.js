/* Diario LFA · sátira argentina bien picante: 1.024 variantes de título y 1.024 de cuerpo por nota.
   El hecho original es inmutable. La selección depende de la edición de 72 h
   y de una identidad estable: no repite una variante hasta completar 1.024. */
(function(root,factory){
 const api=factory();
 if(root)root.LFA_EDITORIAL_CORE=api;
 if(typeof module==='object'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:null,function(){
 'use strict';
 const VARIANTS=1024;
 const open=[
  "Atención, manga de boludos:",
  "Papelón con moño:",
  "Se pudrió todo en LFA:",
  "Dale, no me jodas:",
  "La puta madre, mirá esto:",
  "El tribunal de los pechos fríos:",
  "Noticia para cerrar el orto:",
  "Este diario no perdona:",
  "Dejá de chamuyar, fenómeno:",
  "La redacción vino a bardear:",
  "El escándalo de la semana:",
  "Alguien que le avise al salame:",
  "Leé y bancátela:",
  "Sin anestesia, carajo:",
  "No alcanza con llorar:",
  "Manual del vendehumo:",
  "Ni el VAR te salva, boludo:",
  "Una burrada para enmarcar:",
  "Se armó el quilombo:",
  "La tapa que te merecés:",
  "El diario del descanso:",
  "La vergüenza ajena es gratis:",
  "A llorar al vestuario:",
  "Cortala con las excusas:",
  "Roast con estadísticas:",
  "¿Quién dejó entrar a este gil?:",
  "Los números te descansan:",
  "Qué lindo desastre, papá:",
  "La cabina no tiene piedad:",
  "Te atiende el diario LFA:",
  "Puro humo y poco touchdown:",
  "Crónica de una gastada anunciada:"
];
 const end=[
  "— Bancate la gastada",
  "— No apto para sensibles",
  "— La tabla no miente",
  "— Una joyita del papelón",
  "— Tu excusa no vale puntos",
  "— Cerrá y seguí jugando",
  "— Hasta el kicker se ríe",
  "— Fin del chamuyo",
  "— La próxima traé puntos",
  "— Dejalo en el archivo",
  "— Se festeja o se llora",
  "— Qué manera de pechearla",
  "— Un misil al ego",
  "— Clavado en la hemeroteca",
  "— No le eches culpa a Sleeper",
  "— Premio al boludeo",
  "— Con cariño, manga de giles",
  "— El resultado te condena",
  "— Te lo recuerda la LFA",
  "— Que lo lea el vestuario",
  "— Sin llorar, campeón",
  "— En el museo del descanso",
  "— Para la sobremesa del chat",
  "— Con el ego en terapia",
  "— Acomodate el casco",
  "— El diario te vacunó",
  "— Ni el comisionado te rescata",
  "— No se borra con un trade",
  "— Otro lunes de mierda",
  "— Pegó en el orgullo",
  "— Así es este bendito quilombo",
  "— La próxima edición será peor"
];
 const lead=[
  "Vamos a los bifes, porque el chamuyo ya aburre:",
  "Te lo cuento sin anestesia, boludo:",
  "Si te arde, probá mirar la tabla antes de protestar:",
  "La redacción abrió el archivo y encontró esta joya para el descanso:",
  "Dejá el celular y atendé, campeón de las excusas:",
  "Los números hablan; el gerente de turno que deje de vender humo:",
  "Si en el chat se ríen, no es casualidad:",
  "Acá no se juzga la vida privada: se descansa al que la pechea en Fantasy:",
  "Traigan un casco, porque este dato pega más que un tackle:",
  "El informe empezó serio y terminó siendo un descanso monumental:",
  "Sin inventar una sola estadística, el papelón se cuenta solo:",
  "Qué manera de buscar excusas cuando el resultado está escrito:",
  "Alguien avísele al dueño del roster que la tabla no acepta chamuyo:",
  "Ni con un trade mágico se arregla este recuerdo:",
  "Se abrió la hemeroteca y el gerente salió corriendo:",
  "El comité de cargadas encontró material de sobra:",
  "Hay números que dan orgullo y otros que dan ganas de esconderse:",
  "Lo importante es competir, dicen; claro, qué conveniente:",
  "En el vestuario ya pidieron que no lo lean en voz alta:",
  "Si la bronca sumara PPR, acá habría un campeón imbatible:",
  "La liga tiene memoria, pedazo de salame, y esta es la prueba:",
  "El dato es real; la cargada, cortesía de la casa:",
  "Una escena digna de ponerse la capucha y fingir demencia:",
  "Con semejante expediente, mejor no pedir derecho a réplica:",
  "El narrador quiso ser amable, pero apareció el marcador:",
  "Vos seguí explicando: nosotros vamos contando los puntos:",
  "Abrió la cabina de transmisión y alguien gritó «qué carajo pasó»:",
  "El ego llegó en limusina; la estadística vino caminando:",
  "Esto no lo arregla ni tu vieja alineando el flex al azar:",
  "Te lo decimos de frente, sin filtro y con los datos al lado:",
  "Tomá asiento, maestro, que la hemeroteca tiene pruebas:",
  "Si querías inmunidad al descanso, elegiste la liga equivocada:"
];
 const close=[
  "Moraleja: dejá de romper las pelotas y poné un equipo que gane.",
  "Si no te gusta la crónica, mandá un trade. Llorar no suma.",
  "Desde la mesa de al lado se escuchó un «no podés ser tan boludo».",
  "El chat ya prepara el sticker; el marcador hizo todo el trabajo.",
  "La dignidad no figura en la planilla, por suerte para más de uno.",
  "Se archiva el resultado y también la cara de póker del gerente.",
  "Una última recomendación: menos discurso, más puntos PPR, carajo.",
  "No hay botón de deshacer para semejante gastada.",
  "El domingo que viene hay revancha; la vergüenza queda en la vitrina.",
  "Al que le moleste, que lo discuta con la tabla de posiciones.",
  "Los rivales están agradecidos: regalar material así es un servicio.",
  "La redacción se retira antes de que aparezca otra excusa de mierda.",
  "Así se construye una leyenda; a veces, una leyenda del papelón.",
  "El que quiera denunciar al diario, primero que revise su flex.",
  "Hasta el banco de suplentes se tapó la cara para no reírse.",
  "Hay derrotas que duelen; esta además trae subtítulos para los giles.",
  "El editor lo leyó dos veces y todavía se está cagando de risa.",
  "Que alguien le alcance agua al GM, se le secó la boca de justificar.",
  "Si esto fuera una materia, alguno estaría recursando Fantasy I.",
  "No es mala suerte, fenómeno: la estadística está ahí, mirándote.",
  "Y pensar que después pretenden respeto en el grupo de WhatsApp.",
  "Queda asentado: mucho bla bla, pero el partido se ganó con puntos.",
  "La próxima vez llevá un argumento que no sea «me cagó el calendario».",
  "El estudio de televisión pidió cambiar de tema para no reírse más.",
  "Ni el trofeo ni la historia se consiguen a fuerza de puteadas.",
  "Hay días para festejar y días para cerrar el orto; elegí bien.",
  "La liga agradece el espectáculo y recomienda revisar los waivers.",
  "Al final el que más habló fue el marcador, como corresponde.",
  "El problema no es que se rían: es que les diste razones.",
  "Listo el parte médico del orgullo: ego golpeado, puntos intactos.",
  "Terminó la columna; arrancaron las cargadas en el chat.",
  "Sin datos inventados: la gastada viene con recibo y firma LFA."
];
 const keyOf=article=>String(article?.editorial_key||article?.id||
     [article?.category||'',article?.title||'',article?.year||''].join('|'));
 function hash(value){
  let h=2166136261;
  for(const c of String(value)){h=Math.imul(h^c.charCodeAt(0),16777619)}
  return h>>>0;
 }
 const modulo=n=>(n%VARIANTS+VARIANTS)%VARIANTS;
 function variantIndex(key,edition){
  const n=Number(edition);
  if(!Number.isSafeInteger(n))throw Error('Edición editorial inválida');
  // El paso 73 es coprimo con 1.024: permutación completa, sin repeticiones.
  return modulo((hash(String(key))%VARIANTS)+modulo(n)*73);
 }
 function enhance(article,edition,sourceKey){
  if(!article||typeof article!=='object')return article;
  // Los titulares externos verificables se respetan literalmente.
  if(article.external||article.url&&article.category==='ACTUALIDAD NFL')return article;
  const title=String(article.title||'').trim(),body=String(article.description||article.body||'').trim();
  if(!title||!body)return article;
  const i=variantIndex(sourceKey||keyOf(article),edition);
  const first=i%32,last=Math.floor(i/32);
  return {...article,
   title:open[first]+' '+title+' '+end[last],
   description:lead[(first*5+last*7)%32]+' '+body+' '+close[(last*11+first*4)%32],
   editorial_variant:i,
   editorial_original_title:title
  };
 }
 return {VARIANTS,open,end,lead,close,keyOf,hash,variantIndex,enhance};
});
