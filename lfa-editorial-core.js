/* Diario LFA · humor argentino natural, sin puteadas automáticas: 1.024 variantes de título y 1.024 de cuerpo por nota.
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
  "Ojo con esta:",
  "Lo que dejó la fecha:",
  "Desde el tablón:",
  "El archivo recuerda:",
  "En la tapa de LFA:",
  "Sin vender humo:",
  "Esto no se lo sacan de encima:",
  "La lectura del vestuario:",
  "El dato incómodo:",
  "La crónica de la liga:",
  "Para que arranque el quilombo en el chat:",
  "Del campo al diario:",
  "Una historia que pesa:",
  "El recorte del día:",
  "Punto por punto:",
  "Los números mandan:",
  "En primera plana:",
  "El otro lado del partido:",
  "La columna de la fecha:",
  "El expediente de LFA:",
  "Así lo cuenta el archivo:",
  "Entre chamuyo y excusas:",
  "Lo que no tapa el marcador:",
  "A la hora del balance:",
  "La liga tiene memoria:",
  "Un domingo para recordar:",
  "El detalle que quedó:",
  "Sin cassette:",
  "Revisando la planilla:",
  "Las cuentas de la liga:",
  "La versión del Diario:",
  "De la cancha al papel:"
];
 const end=[
  "— El recorte completo",
  "— Balance de la fecha",
  "— Desde la tribuna",
  "— La mirada de LFA",
  "— Para el archivo",
  "— El dato en contexto",
  "— Crónica de vestuario",
  "— Una página de Fantasy",
  "— Sin cambiar el resultado",
  "— La letra chica",
  "— El registro queda",
  "— Lo cuenta la planilla",
  "— La otra lectura",
  "— Con sello de liga",
  "— En la hemeroteca",
  "— Así quedó escrito",
  "— La historia detrás",
  "— Desde la cabina",
  "— Una mirada más",
  "— La libreta del GM",
  "— La memoria de LFA",
  "— El partido y sus vueltas",
  "— Anotado en el diario",
  "— El balance final",
  "— Bajo la lupa",
  "— En primera plana",
  "— Resumen de archivo",
  "— El tablero habla",
  "— Una noche particular",
  "— El contexto importa",
  "— De cara al chat",
  "— Lo que dejó el campo"
];
 const lead=[
  "Para entender este capítulo, hay que mirar lo siguiente:",
  "El archivo de LFA deja este dato:",
  "Antes de sacar conclusiones, repasemos la historia:",
  "La crónica de la liga lo cuenta así:",
  "Hay una buena historia detrás de este resultado:",
  "El registro original dice lo siguiente:",
  "Volvemos a esta fecha por una razón:",
  "En la libreta del Diario aparece esta escena:",
  "El marcador pone en contexto lo ocurrido:",
  "Este episodio merece volver al centro de la discusión:",
  "Conviene recordar qué pasó realmente:",
  "El detalle de la planilla es el siguiente:",
  "Una lectura distinta del mismo episodio:",
  "El dato que abre esta crónica es simple:",
  "Entre las páginas del archivo figura esto:",
  "Para la memoria de la liga quedó anotado:",
  "Este capítulo empieza por los hechos:",
  "El Diario recupera una historia conocida:",
  "Desde el vestuario lo releemos así:",
  "El contexto ayuda a entender el resultado:",
  "Acá está la parte que vale la pena contar:",
  "Lo que pasó aquella vez fue esto:",
  "El debate arranca con un dato concreto:",
  "Así quedó este registro en la historia:",
  "Es un buen momento para recordar:",
  "El archivo conserva este pasaje:",
  "En LFA todavía se habla de esto:",
  "La historia merece su propia página:",
  "Hay una razón para volver al recorte:",
  "Una fecha, un resultado y una historia:",
  "La memoria del Fantasy trae este episodio:",
  "Así se lee hoy aquella jornada:"
];
 const close=[
  "El resultado queda en el archivo y la discusión sigue abierta.",
  "Cada GM verá cómo la dibuja en el grupo.",
  "Podés vender todo el humo que quieras; la tabla no se negocia.",
  "En el próximo cruce habrá revancha, si les da el cuero.",
  "Para bien o para mal, esta fecha ya quedó registrada.",
  "El contexto cambia las miradas, no los puntos.",
  "Los números están ahí para quien quiera revisarlos.",
  "Así cierra este recorte de la liga.",
  "Lo que opine cada uno no modifica el marcador.",
  "Un episodio más que forma parte de LFA.",
  "Este capítulo todavía tiene lectores en el vestuario.",
  "Y esa es la parte que queda en la memoria.",
  "El archivo conserva los detalles.",
  "Que arranquen las cargadas en el grupo.",
  "El Diario anota el papelón y sigue de largo.",
  "Una historia para volver a contar en la próxima reunión.",
  "Así quedó escrito, sin tocar el resultado.",
  "Los años pasan; los números siguen siendo los mismos.",
  "Este recuerdo merece un lugar en la hemeroteca.",
  "El resultado explica bastante por sí solo.",
  "Cada temporada suma su propio capítulo.",
  "Al final, la planilla ordena la discusión.",
  "Es una historia que no necesita inventos.",
  "Ahí queda el dato, para las próximas cargadas.",
  "Esta página termina, pero el debate puede continuar.",
  "La liga tiene memoria para estas cosas.",
  "Una lectura más de una historia conocida.",
  "El archivo recoge tanto las buenas como las malas.",
  "Lo dicho: el partido ya está en los libros.",
  "El chat tendrá, seguramente, otra versión.",
  "Material de sobra para gastarlo hasta el próximo draft.",
  "Y con eso cerramos el recorte de hoy."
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
