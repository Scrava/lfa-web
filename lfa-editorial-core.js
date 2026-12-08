/* Diario LFA: 1.024 variantes de título y 1.024 de cuerpo por nota.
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
  "Desde la redacción:",
  "En primera plana:",
  "La lupa de LFA:",
  "La tribuna lo comenta:",
  "En tinta dorada:",
  "Anotado en la libreta:",
  "Página central:",
  "El archivo pone el foco en:",
  "Crónica de vestuario:",
  "La otra mirada:",
  "La mesa de análisis:",
  "De la pizarra al papel:",
  "Esto quedó escrito:",
  "En la columna del domingo:",
  "El foco de esta edición:",
  "El cuaderno de la liga:",
  "La redacción observa:",
  "Titular para recordar:",
  "Bajo las luces del estadio:",
  "La carpeta de los domingos:",
  "Un capítulo en la cancha:",
  "El recorte que vuelve:",
  "El micrófono del archivo:",
  "La línea de la semana:",
  "De casco y corbata:",
  "La página sin filtro:",
  "En las páginas de LFA:",
  "El dato de tapa:",
  "Lo cuenta la hemeroteca:",
  "La línea más comentada:",
  "El pizarrón de la LFA:",
  "El especial de la casa:"
];
 const end=[
  "— Una página más",
  "— Edición de vestuario",
  "— Nota de archivo",
  "— Bajo la lupa",
  "— Sin bajar la guardia",
  "— Desde la cabina",
  "— Entre líneas",
  "— Con firma de LFA",
  "— El recorte del día",
  "— La lectura del estadio",
  "— Para el libro grande",
  "— De la cancha al papel",
  "— Apunte editorial",
  "— Otra vuelta de página",
  "— En la libreta azul",
  "— Tinta de domingo",
  "— Desde la tribuna LFA",
  "— Mirada de la redacción",
  "— El detalle importa",
  "— A pie de campo",
  "— Una historia nuestra",
  "— Sin tocar el marcador",
  "— En clave de liga",
  "— Cuaderno de campo",
  "— La columna del archivo",
  "— Lado B del Fantasy",
  "— Doble página",
  "— La voz del vestuario",
  "— Con sello de liga",
  "— Nota para conservar",
  "— En tiempo de Fantasy",
  "— Archivo de la casa"
];
 const lead=[
  "En la edición de hoy, la redacción rescata esta crónica:",
  "Volvemos sobre una página que merece leerse completa:",
  "El dato y el relato se encuentran en esta historia:",
  "Desde la mesa de análisis, el recorte dice lo siguiente:",
  "Esta vez abrimos el cuaderno por esta anotación:",
  "Una lectura de vestuario, sin alterar el registro:",
  "Con la pizarra delante, la historia aparece así:",
  "El archivo de la liga ofrece esta escena:",
  "Esta columna pone la mirada en un dato que permanece:",
  "La crónica de LFA recupera lo siguiente:",
  "En la página central dejamos asentado:",
  "El cuaderno azul de la liga conserva este relato:",
  "Sin cambiar resultados ni nombres, contamos:",
  "Desde la tribuna se relee este pasaje:",
  "El informe de esta edición reúne lo siguiente:",
  "Entre estadísticas y anécdotas, se lee:",
  "El recorte de esta entrega dice:",
  "Con el casco sobre la mesa, volvemos a esta página:",
  "La redacción abre el archivo en este punto:",
  "El marcador y las palabras se encuentran aquí:",
  "En la libreta de Fantasy quedó anotado:",
  "La memoria de la LFA nos devuelve esta historia:",
  "Lo que aparece hoy en la columna es esto:",
  "Este capítulo merece su propio espacio:",
  "Una mirada nueva para un registro que no cambia:",
  "La escena de esta edición está escrita así:",
  "De vuelta a la hemeroteca de la liga:",
  "Tomamos esta historia y la ponemos bajo la lupa:",
  "El cuaderno de campo guarda este renglón:",
  "En nuestro recorrido por la liga encontramos:",
  "La hoja de esta jornada editorial comienza así:",
  "Este número del Diario vuelve a contar:"
];
 const close=[
  "Y así queda una página más en el cuaderno de LFA.",
  "La redacción guarda el recorte para la próxima lectura.",
  "Los datos permanecen; la tinta cambia de tono.",
  "Así se escribe otra línea en el archivo de la liga.",
  "El cierre queda para quienes se animen a discutirlo en el chat.",
  "La libreta se cierra, pero el tema sigue dando vueltas.",
  "Una nota para volver a leer con casco y paciencia.",
  "Y el pizarrón conserva esta pequeña gran historia.",
  "El editor deja constancia y pasa a la siguiente página.",
  "Una firma más en el álbum de la LFA.",
  "Queda archivado para los que todavía quieran debatirlo.",
  "Una mirada distinta al mismo episodio de Fantasy.",
  "El registro sigue ahí, al margen de cualquier opinión.",
  "Lo demás queda en manos de los comentaristas de la liga.",
  "Así termina esta columna, no la conversación.",
  "El estadio se vacía; el recorte permanece.",
  "Se apaga el micrófono, no la memoria.",
  "El cuaderno vuelve al estante hasta otra edición.",
  "Un capítulo que la liga puede volver a abrir.",
  "Se guarda la hoja y se prepara la próxima.",
  "La redacción lo deja escrito sin mover un solo punto.",
  "Otro recorte para la colección de los domingos.",
  "El archivo pone punto final a esta entrega.",
  "Los comentarios podrán cambiar; la fuente, no.",
  "La última palabra de la nota queda sobre la mesa.",
  "Un recordatorio de por qué existe este diario.",
  "Y con eso, la hoja queda fechada en la hemeroteca.",
  "El debate queda abierto dentro de la liga.",
  "Una última línea antes de pasar a otra historia.",
  "Dejamos el resultado en su sitio y seguimos leyendo.",
  "La crónica se despide hasta que toque volver a contarla.",
  "Fin del recorte, comienzo de la próxima discusión."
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
   description:lead[first]+' '+body+' '+close[last],
   editorial_variant:i,
   editorial_original_title:title
  };
 }
 return {VARIANTS,open,end,lead,close,keyOf,hash,variantIndex,enhance};
});
