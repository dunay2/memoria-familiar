'use strict';
const $=s=>document.querySelector(s);
const g=genealogia(archivo);
const {personas:P, familias:F, fotos:photos, fuentes:refs, hitos:events, lugares:places}=archivo;
const carpetaWeb=new URL('.',document.currentScript.src);
const icons={
  pause:'M8 5v14M16 5v14',play:'M6 4l13 8-13 8z',
  comparar:'M4 7h16l-4-4M20 17H4l4 4',
  tree:'M12 9v5M5 16v-2h14v2M10 3h4q1 0 1 1v4H9V4q0-1 1-1ZM2 17h6v5H2zM16 17h6v5h-6z',
  globe:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0M2.5 12h19M12 2.5c-5.8 5-5.8 14 0 19 5.8-5 5.8-14 0-19Z',
  time:'M3 11a9 9 0 1 1 2.4 7.3M3 5.5V11h5.5M12 7v5l3 2',
  archive:'M3 7l4-4h12l2 4v13H3zM3 8h18M10 12h4',
  search:'M18 10.5A7.5 7.5 0 1 1 3 10.5a7.5 7.5 0 1 1 15 0Zm-2 5.5 5 5',
  help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9.3 9a2.8 2.8 0 1 1 4.2 2.4c-1.2.7-1.5 1-1.5 2.2M12 17v.2',
  people:'M15 20v-1a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v1M12 7.5a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0ZM16 4.5a3 3 0 0 1 0 6M22 20v-1a5 5 0 0 0-4-4.9',
  layers:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
  pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  calendar:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM7 3v4M17 3v4M3 10h18',
  filter:'M3 7h3m4 0h11M3 17h11m4 0h3M10 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0ZM18 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z',
  down:'m6 9 6 6 6-6',right:'m9 6 6 6-6 6',left:'m15 6-6 6 6 6',back:'M21 12H3m7-7-7 7 7 7',
  list:'M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1',
  plus:'M12 5v14M5 12h14',minus:'M5 12h14',
  focus:'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  expand:'M15 4h5v5M20 4l-6 6M4 15v5h5m-5 0 6-6',
  collapse:'M20 9h-5V4m0 5 6-6M9 20v-5H4m5 0-6 6',
  camera:'M8 6l1.5-2h5L16 6h4a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2ZM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z',
  photo:'M3 3h18v18H3zM3 17l5-5 4 4 5-6 4 5M10 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0Z',
  link:'M9 15l6-6M10 8l2.5-2.5a4.25 4.25 0 1 1 6 6L16 14m-2 2-2.5 2.5a4.25 4.25 0 1 1-6-6L8 10',
  x:'M6 6l12 12M6 18 18 6',external:'M10 5H5v14h14v-5m-6-11h8v8m0-8L11 13',
  heart:'M12 20 4.3 12.5C-2 6 6 0 12 6.5 18 0 26 6 19.7 12.5Z',
  book:'M4 4h6l2 2 2-2h6v15h-6l-2 2-2-2H4zM12 6v14',
  check:'m4 13 5 5L20 6',target:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 1v5M12 18v5M1 12h5m12 0h5'
};
function icon(k,size=18) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[k]}"/></svg>`;
}
const glyph=(k,label,attr='',cls='icon')=>`<button type="button" class="${cls}" aria-label="${label}" title="${label}" ${attr}>${icon(k)}</button>`;
const externo=(url,title)=>`<a class="external" target="_blank" rel="noopener noreferrer" href="${url}">${title} ${icon('external',15)}</a>`;
const stories=archivo.historias;
const cards=['arbol','historias','atlas','tiempo','archivo'];
const vistas={arbol:['tree','Árbol'],historias:['book','Historias'],atlas:['globe','Atlas'],tiempo:['time','Cronología'],archivo:['archive','Archivo']};
const ramas={auyanet:'Padrón · La Isleta, 1920',familiaAna:'Rama de Ana María',familiaJose:'Los Ríos Martín',familiaTeresa:'Teresa y sus hijas',juanRosadelia:'Juan y Rosadelia',pedroMarina:'Pedro y Marina',gloriaPepe:'Gloria y Pepe',musicosLeon:'Miguelito y los León',general:'Todas las ramas',hijasDiego:'Las tres primas Ríos',yarena:'Javier y Chari',sanchez:'Sánchez Ramos',rios:'Ríos Sánchez',riosMartin:'Ríos Martín',doble:'Doble parentesco',estela:'Alberto y Estela',navas:'Mari Lola y Francisco',abuelos:'Los cuatro abuelos',ojeda:'Sánchez Ojeda',carmela:'Pepito y Carmela',vivos:'Lidia y José Pedro',felix:'Félix y su familia',ojedaR:'Ojeda Ramos',ventura:'Marinita y Paco',diaz:'Ramos Díaz',leon:'Ramos León',llarena:'León Llarena',primos:'Por Faustina',maestrosLeon:'Los maestros León Llarena',barrionuevo:'Ramos Barrionuevo',legado:'Abuelos y nietos'};
const tiposDoc={todo:'Todos',voz:'Testimonios',registro:'Escritos',foto:'Imágenes'};
const shades={'Quiñones Pereira':5,'Martín Sosa':5,'León Martín':1,'Ríos Sánchez':5,'Ríos Martín':5,'Ríos':5,'Martín':5,'Sánchez Ramos':4,'Sánchez Ojeda':4,'Sánchez':4,'Ojeda':4,'Ramos González':0,'Díaz':1,'Ramos Díaz':0,'León Llarena':1,'Ramos León':2,'Barrionuevo Roig':3,'Ramos Barrionuevo':3};
const $dialog=$('#dialog');
const initial=p=>p.nombre[0]+(g.apellidosVisibles(p.id).match(/[A-ZÁÉÍÓÚÑ]/u)?.[0]||'');
function avatar(id) {
  if(['bibiano','ramos'].includes(id))return `<span class="avatar cara-escuela ${id}" aria-hidden="true"><img src="${photos['magisterio-aldea'].src}" alt=""></span>`;
  const p=P[id];return `<span class="avatar tone${shades[p.apellidos]??0}" aria-hidden="true">${p.retrato?`<img src="${photos[p.retrato].src}" alt="">`:initial(p)}</span>`;}
function names(id,sub) {
  return `${avatar(id)}<span class="rowtext"><b>${g.nombreVisible(id)}</b>${sub?`<small>${sub}</small>`:''}</span>`;
}
function row(id,sub) {
  return `<button class="personrow" data-person="${id}">${names(id,sub)}${icon('right',16)}</button>`;
}
const nombreFecha=h=>h.inicio===h.fin?h.inicio:h.inicio+' – '+h.fin;
const allIds=Object.keys(P);
const explorador=crearExplorador();
const disponerPortada=crearPortada();
const allPhotos=[...new Set(['casa-columnas-1929','casa-columnas-fachada','casa-columnas-detalle','imperio','cascajosc','colegio-santo-tomas-1919','santo-tomas-1926','prensa-de-bloques','simeon-rodriguez','camioneta-los-machitos','paco-conservatorio-1924','camino-galo-ponte','peticion-aldea-1927','lorenza','rayko','coral-alcaravan','charco-1900','charco-1928','charco-1971','orilla-aldea','carnaval-marcos','inagua-ojeda','inagua-agua','jinete-anden-1922','pastor-arenas','ermita-aldea','rayko-guiniguada','aldea-panoramica','rayko-ivan','rancho-museo','rebanos-tomates','molino-aldea','aldea-fiestas-plaza','javier-colegio-1959','javier-colegio-2024','miguel-leon-martin','museo-musica-2008','juan-leon-llarena','carnaval-cencerras','carta-isleta-1879','puntilla-1885','magisterio-aldea','cafe-agaete','puerto-habana-1921','ramos-leon-1936','vega-san-mateo','puntilla-1885','pregon2','oficios','mary','ramos-leon-1936','epoca11','ganania','playa04','vivos','jor6','balcon','epoca10','mercado','barrio','ingles8','londres','epoca11','reina','anden','epoca9','parral','madrid','barranco','ibiza','reina2','tomates','malaga','eulalia','agustin','gabinete','jara','manzana','charco','barcelona','consistorial2','malecon','teatro','iglesia',...Object.keys(photos)])];
const fechas=[...new Set(events.map(h=>h.inicio))];
const desde=fechas[0], hasta=Math.max(...events.map(h=>h.fin));
const guard=(x,options,fallback)=>options.includes(x)?x:fallback;
const claveRamas='memoria-familiar.desplegadas';
const abiertas=new Set();
const opcionesRama=['diaz','leon','sanchez','barrionuevo',...new Set(Object.values(despliegues).map(x=>x.clave))];
const ramasAbiertas=new Map([['general',abiertas]]);
function nivelesRama(r){
  if(!ramasAbiertas.has(r))ramasAbiertas.set(r,new Set(vistasFamilia[r]?.inicial));
  return ramasAbiertas.get(r);
}
const integrantes=r=>g.miembros(r,nivelesRama(r));
// Una búsqueda puede conducir a una persona de una rama previamente plegada.
function asegurarFicha(r,id){
  if(!vistasFamilia[r]||integrantes(r).includes(id)||!g.miembros(r).includes(id))return false;
  const previas=nivelesRama(r);
  // Al recuperar una ficha, abrir únicamente el camino hasta ella.
  const camino=new Set(vistasFamilia[r].inicial);
  for(const clave of [...camino]){
    camino.delete(clave);
    if(!g.miembros(r,camino).includes(id))camino.add(clave);
  }
  for(const clave of camino)previas.add(clave);
  return true;
}
function enlaceNiveles(r){
  if(!vistasFamilia[r])return '';
  const claves=nivelesRama(r), inicial=vistasFamilia[r].inicial||[];
  if(claves.size===inicial.length&&inicial.every(k=>claves.has(k)))return '';
  return 'abrir='+[...claves].join(',');
}
function recordarRamas(valor){
  for(const id of valor.split(','))if(opcionesRama.includes(id))abiertas.add(id);
}
try{recordarRamas(sessionStorage.getItem(claveRamas)||'')}catch{}
function estaVisible(id){
  return dibujarFamilia('general',F,false,false,abiertas).nodos.some(n=>n.id===id);
}
function readState() {
  const [v,id,r,mode,year,filter,evento]=location.hash.slice(1).split('/');
  if(v==='arbol'&&r==='general'&&year?.startsWith('abrir='))recordarRamas(year.slice(6));
  const s={
    v:guard(v,cards,'arbol'),id:guard(id,allIds,'paco'),raiz:'',limite:0,
    r:guard(r,Object.keys(ramas),'general'),mode:mode==='lista'?'lista':'arbol',
    year:Number.isInteger(+year)&&+year>=desde&&+year<=hasta?+year:1920,
    filter:guard(filter,['fuentes','fotos','epoca','lugar','persona','retratos','documentos','anden','originales','recortes'],'fotos'),
    doc:v==='documentos'?guard(id,Object.keys(tiposDoc),'todo'):'todo',
    story:v==='historias'?guard(id,stories.map(rel=>rel.id),stories[0].id):stories[0].id,
    evento:guard(evento,events.map(h=>h.clave),'')
  };
  if(v==='historias'&&r){
    try{s.buscaRelato=decodeURIComponent(r).slice(0,100).replace(/[\uD800-\uDBFF]$/,'').trim()}catch{s.buscaRelato=''}
  }
  if(v==='ancestros'&&allIds.includes(id)){
    const raiz=id, limite=+mode>0&&Number.isInteger(+mode)?Math.min(+mode,allIds.length):0;
    const visible=dibujarAncestros(raiz,g,false,false,limite||Infinity).nodos.some(n=>n.id===r);
    return {...s,v:'arbol',r:g.ramaDe(raiz),raiz,limite,mode:'arbol',id:visible?r:raiz};
  }
  if(v==='fotos'){
    s.v='archivo';s.id='paco';
    s.filter=guard(id,['fotos','album','anden','retratos','epoca','lugar','originales','recortes'],'fotos');
    try{s.fotoTexto=decodeURIComponent(r||'')}catch{s.fotoTexto=''}
  }
  if(v==='londres')Object.assign(s,{v:'atlas',id:'marcos',r:'ojeda',rutaUK:true});
  if(v==='album'){s.v='archivo';s.filter='album';s.id='paco'}
  if(v==='anden'){s.v='archivo';s.filter='anden';s.id='paco'}
  if(v==='documentos'||v==='fuentes'){
    s.v='archivo';s.filter=v;s.id='paco';
    const termino=(v==='documentos'?r:id)||'';
    try{s.consulta=decodeURIComponent(termino)}catch{s.consulta=''}
  }
  if(v==='arbol'&&vistasFamilia[s.r]){
    const niveles=year?.startsWith('abrir=')?year.slice(6).split(',').filter(k=>opcionesRama.includes(k)):vistasFamilia[s.r].inicial;
    ramasAbiertas.set(s.r,new Set(niveles));
    asegurarFicha(s.r,s.id);
  }
  if(!integrantes(s.r).includes(s.id))s.r=P[s.id].ramaEnEstudio?g.ramaDe(s.id):'general';
  if(s.v==='arbol'&&s.mode==='arbol'&&s.r==='general'&&!estaVisible(s.id))s.r=g.ramaDe(s.id);
  return s;
}
let state=readState(),tab='historia',pic=0,expanded=false,modeModal='';
let album=[], currentPhoto=0, atlasPoint=null, surface=null, small=false;
const compact=()=>matchMedia('(max-width: 899px)').matches;
function hashFor(s) {
  if(s.v==='arbol'&&s.raiz)return '#ancestros/'+s.raiz+(s.limite||s.raiz!==s.id?'/'+s.id:'')+(s.limite?'/'+s.limite:'');
  if(s.v==='atlas'&&s.rutaUK)return '#londres';
  if(s.v==='archivo'&&!['documentos','fuentes','persona'].includes(s.filter)&&s.fotoTexto)return '#fotos/'+s.filter+'/'+encodeURIComponent(s.fotoTexto);
  if(s.v==='archivo'&&s.filter==='album')return '#album';
  if(s.v==='archivo'&&s.filter==='anden')return '#anden';
  if(s.v==='archivo'&&['documentos','fuentes'].includes(s.filter)){
    const consulta=s.consulta?'/'+encodeURIComponent(s.consulta):'';
    const tipo=s.filter==='documentos'&&(s.doc!=='todo'||consulta)?'/'+s.doc:'';
    return '#'+s.filter+tipo+consulta;
  }
  if(s.v==='historias')return '#historias/'+s.story+(s.buscaRelato?'/'+encodeURIComponent(s.buscaRelato):'');
  const parts=[s.v,s.id,s.r,s.mode,s.year,s.filter];
  if(s.v==='tiempo'&&s.evento)parts.push(s.evento);
  const defaults=['arbol','paco','general','arbol',1920,'fotos'];
  if(s.v==='arbol'){
    parts.length=4;
    const niveles=enlaceNiveles(s.r);
    if(niveles)parts.push(niveles);
  }
  while(parts.length>2 && parts.at(-1)===defaults[parts.length-1])parts.pop();
  return '#'+parts.join('/');
}
function updateHash(replace=false) {
  if(hashFor(state)===location.hash)return;
  const anterior=state.v==='arbol'&&state.r!=='general'?history.state?.anterior:null;
  history[replace?'replaceState':'pushState'](anterior?{anterior}:null,'',hashFor(state));
}
function change(next,detail=false,anterior=null) {
  if($dialog.open)$dialog.close();
  const prior=state;
  if(next.v&&next.v!=='arbol')explorador.cancelar();
  state={...state,...next};
  if(state.buscaRelato&&(state.v!=='historias'||(next.story&&!g.buscarRelatos(state.buscaRelato).some(h=>h.id===next.story))))state.buscaRelato='';
  if(!('raiz' in next)&&(next.mode||next.r||next.v))Object.assign(state,{raiz:'',limite:0});
  if(state.v!=='atlas'||next.year!==undefined)state.rutaUK=false;
  if(state.id!==prior.id||state.v!==prior.v){tab='historia';pic=0;atlasPoint=null;}
  if(state.v!==prior.v||state.mode==='lista')expanded=false;
  updateHash();
  if(anterior)history.replaceState({anterior},'',location.hash);
  // Un clic en el dibujo conserva su escala y su posición.
  const sameTree=state.v==='arbol'&&prior.v===state.v&&state.mode===prior.mode&&state.r===prior.r&&
    state.raiz===prior.raiz&&state.limite===prior.limite;
  const reabrir=state.v==='arbol'&&!state.raiz&&asegurarFicha(state.r,state.id);
  if(reabrir)updateHash(true);
  if(sameTree&&!reabrir){
    syncTree(); renderSheet();
    if(state.mode==='arbol'){
      const ficha=$('#graph .node.on');
      if(ficha)surface.asomar(ficha,0);
    }
    else $('#list .on')?.scrollIntoView({block:'nearest'});
  }else render();
  if(compact()&&detail)$('#sheet').scrollIntoView({block:'start'});
  else if(!sameTree)window.scrollTo(0,0);
}
function destinoFicha(id) {
  if(state.raiz&&dibujarAncestros(state.raiz,g,false,false,state.limite||Infinity).nodos.some(n=>n.id===id))
    return {v:'arbol',r:state.r,mode:'arbol',raiz:state.raiz,id};
  let r=state.r;
  if(!integrantes(r).includes(id)&&!g.miembros(r).includes(id))r='general';
  if(r==='general'&&!estaVisible(id))r=g.ramaDe(id);
  const mode=state.v==='arbol'?state.mode:'arbol';
  if(mode==='lista'&&state.r==='general'&&!P[id].ramaEnEstudio)r='general';
  return {id,v:'arbol',r,mode};
}
function pick(id,detail=true,fromGraph=false) {
  const destino=destinoFicha(id);
  const volver=!fromGraph&&destino.mode==='arbol'&&(state.v!=='arbol'||destino.r!==state.r);
  if(!fromGraph&&expanded) setExpanded(false);
  change(destino,detail,volver?{hash:hashFor(state),estado:history.state}:null);
}
function conEnlaces(texto,ids,fuentes,propia='',mostrarPersonas=true) {
  return g.menciones(texto,ids,fuentes,propia).map(({texto,id,ref})=>{
    if(id&&mostrarPersonas)return `<a class="mencion" data-person="${id}" href="${hashFor(destinoFicha(id))}" title="Ver ficha de ${g.etiqueta(id)}">${texto}</a>`;
    if(ref){
      const corte=texto.lastIndexOf(' ')+1;
      const recorte=archivo.recortes.find(c=>c.ref===ref);
      const foto=ref==='casaFoto'&&texto.includes('terminada')?'casa-columnas-fachada':fotosDeFuente(ref)[0];
      if(recorte||foto){
        const src=recorte?rutaRecorte(recorte):photos[foto].src;
        const accion=recorte?`data-recorte="${recorte.fichero}"`:`data-zoomphoto="${foto}"`;
        return `<a class="mencion fuente-texto" href="${src}" ${accion} title="Ver en el archivo · ${refs[ref][0]}">${texto.slice(0,corte)}<span>${texto.slice(corte)}${icon(recorte?'book':'photo',12)}</span></a>`;
      }
      return `<a class="mencion fuente-texto" href="${refs[ref][3]}" title="${refs[ref][1]}" target="_blank" rel="noopener noreferrer">${texto.slice(0,corte)}<span>${texto.slice(corte)}${icon('external',12)}</span></a>`;
    }
    return texto;
  }).join('');
}
function abrirRama(r,id) {
  const anterior={hash:hashFor(state),estado:history.state};
  change({v:'arbol',r,id,mode:'arbol'},false,anterior);
}
function abrirAncestros(raiz,limite=0,ajuste=false){
  const visibles=dibujarAncestros(raiz,g,false,false,limite||Infinity).nodos;
  const id=ajuste&&visibles.some(n=>n.id===state.id)?state.id:raiz;
  const anterior=ajuste?history.state?.anterior:{hash:hashFor(state),estado:history.state};
  change({v:'arbol',id,raiz,limite,r:g.ramaDe(raiz),mode:'arbol'},false,anterior);
  if(compact())$('#left').scrollIntoView({block:'start'});
}
function branch(r) {
  const def={auyanet:'carmenAP',familiaAna:'anaMari',familiaJose:'juanRios',familiaTeresa:'teresaS',juanRosadelia:'juanS',pedroMarina:'pedroS',gloriaPepe:'gloriaS',hijasDiego:"diego",musicosLeon:'padreLeon',yarena:"isabel",general:'paco',sanchez:'bibiano',rios:'hermanoE',riosMartin:'juanRios',doble:'estela',estela:'alberto',ojeda:'bibiano',abuelos:'anaMari',carmela:'marcos',vivos:'lidia',felix:'felix',navas:'marilola',ojedaR:'carmen',ventura:'marina',diaz:'ramos',leon:'faustina',llarena:'juan',primos:'faustina',maestrosLeon:'joseLL',barrionuevo:'ana',legado:'ana'};
  if(state.v!=='arbol')return abrirRama(r,def[r]);
  const keep=integrantes(r).includes(state.id)&&(r!=='general'||estaVisible(state.id)||state.mode==='lista');
  const origen=g.ramaDe(state.id);
  const id=keep?state.id:r==='general'?(['doble','estela','barrionuevo','legado'].includes(origen)?'paco':'faustina'):def[r];
  if(!state.raiz&&state.r===r&&state.mode==='arbol')return surface.fit();
  if(state.v==='arbol'&&state.mode==='arbol'&&r!=='general')return abrirRama(r,id);
  change({r,id});
}
function tabs(opts,active,attr,cls='tabs') {
  return `<div class="${cls}">${opts.map(([key,label,ic])=>`<button data-${attr}="${key}" aria-pressed="${key===active}">${ic?icon(ic,17):''}${label}</button>`).join('')}</div>`;
}
function encabezadoPista(){
  if(state.r!=='auyanet')return '';
  return `<aside class="pista-archivo" aria-label="Procedencia de estas fichas">
    <div><strong>Sin parentesco demostrado con Diego</strong>
    <p>Andrés, Asunción y sus nueve hijos figuran juntos en el padrón de 1920. Una hija se llamaba Carmen Auyanet Padrón. Podría ser la madre de Carmela, esposa de Pepito, hermano de Bibiano. Esa identificación sigue abierta.</p></div>
    <div class="pista-enlaces"><button class="inline" data-recorte="auyanet-1920">${icon('book',16)}Ver la cédula 55</button>
    <button class="inline" data-person="carmela">${icon('tree',16)}Ir a Carmela</button></div>
  </aside>`;
}
function opcionesArbol(actual){
  const opcion=k=>`<option value="${k}" ${k===actual?'selected':''}>${ramas[k]}</option>`;
  return opcion('general')+'<optgroup label="Ramas familiares">'+Object.keys(ramas)
    .filter(k=>!['general','auyanet'].includes(k)).map(opcion).join('')+
    '</optgroup><optgroup label="Pistas del archivo">'+opcion('auyanet')+'</optgroup>';
}
function metaArbol(r,mode,ids){
  if(r==='auyanet')return `${icon('book',16)} 1920 · Cédula 55 <em></em> ${icon('people',16)} 11 personas <em></em> Solo en el archivo`;
  return `${icon('people',16)} ${ids.length} personas <em></em> ${icon('layers',16)} ${r==='general'?'6 generaciones':r==='maestrosLeon'?'1 generación':r==='primos'?'4 niveles':agruparLista(ids)[0].grupos.length+' generaciones'} <em></em> ${icon('pin',16)} ${['riosMartin','familiaJose'].includes(r)?'Canarias e Inglaterra':['rios','hijasDiego','familiaAna','doble'].includes(r)?'Gran Canaria y Tenerife':['estela','navas','musicosLeon','familiaTeresa','juanRosadelia','pedroMarina','gloriaPepe','yarena','primos','maestrosLeon'].includes(r)?'Gran Canaria':r==='auyanet'?'La Isleta, Gran Canaria':['carmela','ojeda'].includes(r)?'Gran Canaria y Londres':['sanchez','abuelos'].includes(r)?'La Aldea y La Isleta':['primos','ojedaR','ventura','vivos','felix','leon','llarena'].includes(r)?'La Aldea':r==='general'?'Canarias, Cuba e Inglaterra':'Gran Canaria y Cuba'}`;
}
function render() {
  surface?.destroy(); surface=null;
  const {v,r,mode,id}=state, ids=integrantes(r);
  $('#nav').innerHTML=cards.map(k=>`<button data-view="${k}" ${v===k?'aria-current="page"':''}>${icon(vistas[k][0],19)}${vistas[k][1]}</button>`).join('');
  $('body').classList.toggle('expanded',expanded);
  document.title=(v==='arbol'?g.etiqueta(id):vistas[v][1])+' · Memoria familiar';
  $('#layout').className='layout '+v;
  $('#sheet').hidden=v==='archivo';
  $('#sheet').setAttribute('aria-label',v==='arbol'?'Ficha de la persona seleccionada':v==='historias'?'Índice de historias':'Detalle de los acontecimientos');
  const titulo=$('#page-title');
  titulo.removeAttribute('title');
  if(v!=='arbol')titulo.textContent={historias:'Historias de familia',tiempo:'Cronología familiar',atlas:'Atlas familiar',archivo:'Archivo familiar'}[v];
  $('#meta').innerHTML={
    arbol:metaArbol(r,mode,ids),
    tiempo:`${icon('time',16)} ${events.length} acontecimientos <em></em> ${desde} – ${hasta}`,
    atlas:'Los lugares y las fechas que aparecen en las fuentes familiares.',
    historias:`${icon('book',16)} ${stories.length} relatos <em></em> Canarias, Cuba e Inglaterra`,
    archivo:`${icon('photo',16)} ${allPhotos.length} imágenes <em></em> ${icon('book',16)} ${Object.keys(refs).length} referencias`
  }[v];
  $('#recientes').hidden=v!=='arbol';
  if(v==='arbol')historiasParaFicha(id);
  if(v!=='arbol')disponerPortada(false);
  $('#actions').innerHTML='';
  if(v==='arbol'){
    if(state.raiz){
      const {nodos,niveles}=dibujarAncestros(state.raiz,g,false,false,state.limite||Infinity);
      const total=new Set(nodos.map(n=>n.id)).size-1;
      $('#meta').innerHTML=total?`${icon('people',16)} ${total} ${total===1?'ancestro':'ancestros'} <em></em> ${icon('layers',16)} ${niveles+1} generaciones`:'Aún no constan los padres en esta ficha.';
    }
    $('#meta').insertAdjacentHTML('beforeend',explorador.referencia());
    $('#actions').innerHTML=explorador.controles()+`<label class="picker">${icon('filter',17)}<select id="branch" aria-label="Rama familiar">${opcionesArbol(r)}</select>${icon('down',15)}</label>`+
      tabs([['arbol','Árbol','tree'],['lista','Lista','list']],mode,'mode','toggle');
    if(state.raiz){
      $('#branch').insertAdjacentHTML('afterbegin','<option value="" disabled>Ir a una rama</option>');
      $('#branch').value='';
    }
    $('#branch').onchange=e=>branch(e.target.value);
    if(mode==='arbol')renderGraph();else renderList();
    renderSheet();
  }
  if(v==='tiempo')renderTimeline();
  if(v==='historias')renderStories();
  if(v==='atlas')renderAtlas();
  if(v==='archivo')renderArchive();
}

// Coordenadas en unidades de dibujo. Al cambiar de tamaño se vuelve a ajustar.
function viewport(canvas,world,box,maxFit,report=()=>{}) {
  const size=()=>[canvas.clientWidth,canvas.clientHeight];
  const touches=new Map();
  let scale=1, tx=0, ty=0, base=1, start=null, dragged=false, lastPinch=0;
  function paint() {
    const [w,h]=size();
    tx=Math.min(w-50,Math.max(50-box.w*scale,tx));
    ty=Math.min(h-40,Math.max(40-box.h*scale,ty));
    if(world)world.style.transform=`translate(${tx}px,${ty}px) scale(${scale})`;
    report(scale,tx,ty,base);
  }
  function fit(centrar=false) {
    const [w,h]=size();
    base=Math.min(w/box.w,h/box.h,maxFit);
    if(centrar&&box.referencia){
      base=Math.min(w/(box.referencia.ancho+16),h/(box.referencia.alto+18),maxFit);
      scale=base;tx=w/2-box.centro*scale;ty=h/2-box.nivel*scale;
      paint();return;
    }
    scale=centrar?Math.max(base,Math.min(box.min||0,h/box.h)):base;
    tx=scale>base?Math.min(0,Math.max(w-box.w*scale,w/2-box.centro*scale)):(w-box.w*scale)/2;
    ty=(h-box.h*scale)/2;
    paint();
  }
  function zoom(k,x=canvas.clientWidth/2,y=canvas.clientHeight/2) {
    const next=Math.max(Math.min(base*.6,canvas.clientWidth/box.w,canvas.clientHeight/box.h),Math.min(Math.max(base*box.limit,box.min||0),scale*k));
    tx=x-(x-tx)*next/scale;ty=y-(y-ty)*next/scale;scale=next;paint();
  }
  function reveal(x,y,w,h,always=false,level=scale) {
    const [W,H]=size();
    const cx=tx+x*scale,cy=ty+y*scale;
    if(!always&&cx>=w*scale/2&&cy>=h*scale/2&&cx<=W-w*scale/2&&cy<=H-h*scale/2)return;
    scale=level; tx=W/2-x*scale; ty=H/2-y*scale;paint();
  }
  const pos=e=>{const r=canvas.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};
  const distance=()=>{const [a,b]=touches.values();return Math.hypot(a[0]-b[0],a[1]-b[1]);};
  canvas.onpointerdown=e=>{
    if(e.button!==0)return;
    touches.set(e.pointerId,pos(e));
    if(touches.size===1){dragged=false;start=pos(e);}
    if(touches.size===2)lastPinch=distance();
  };
  canvas.onpointermove=e=>{
    const a=touches.get(e.pointerId); if(!a)return;
    const b=pos(e);
    if(!dragged&&touches.size===1&&Math.hypot(start[0]-b[0],start[1]-b[1])<5)return;
    dragged=true;canvas.setPointerCapture(e.pointerId);
    touches.set(e.pointerId,b);
    if(touches.size===2) {
      const [u,v]=touches.values(),d=distance();
      if(lastPinch>1)zoom(d/lastPinch,(u[0]+v[0])/2,(u[1]+v[1])/2);
      lastPinch=d;
    }else{
      tx+=b[0]-a[0];ty+=b[1]-a[1];paint();
    }
  };
  function release(e) {
    touches.delete(e.pointerId);
    if(!touches.size)setTimeout(()=>{if(!touches.size)dragged=false},40);
  }
  window.addEventListener('pointerup',release);
  window.addEventListener('pointercancel',release);
  const stopDragClick=e=>{if(dragged&&e.detail){e.stopPropagation();e.preventDefault()}};
  const wheelZoom=e=>{
    if(!e.ctrlKey&&!e.metaKey&&!expanded)return;
    e.preventDefault();zoom(Math.exp(-e.deltaY*.002),...pos(e));
  };
  canvas.addEventListener('click',stopDragClick,true);
  canvas.addEventListener('wheel',wheelZoom,{passive:false});
  canvas.onkeydown=e=>{
    const d={ArrowLeft:[50,0],ArrowRight:[-50,0],ArrowUp:[0,50],ArrowDown:[0,-50]}[e.key];
    if(d){e.preventDefault();tx+=d[0];ty+=d[1];paint()}
    if(e.key==='+'||e.key==='=')zoom(1.2);
    if(e.key==='-')zoom(1/1.2);
    if(e.key==='Home')fit();
  };
  fit(true);
  // La ficha puede hacer aparecer una barra de desplazamiento tras el primer dibujo.
  // Observamos el espacio efectivo del árbol, también dentro de un marco estrecho.
  let observer;
  if(world&&typeof ResizeObserver==='function'){
    let [width,height]=size();
    observer=new ResizeObserver(()=>{
      if(canvas.clientWidth===width&&canvas.clientHeight===height)return;
      [width,height]=size();
      if(width&&height)fit(true);
    });
    observer.observe(canvas);
  }
  function capturar(n){
    return {x:tx+n.offsetLeft*scale,y:ty+n.offsetTop*scale,scale,base};
  }
  function reponer(n,ancla){
    base=ancla.base;scale=ancla.scale;
    tx=ancla.x-n.offsetLeft*scale;
    ty=ancla.y-n.offsetTop*scale;
    paint();
  }
  // Avanzar solo lo necesario para mostrar la primera ficha nueva. Los demás
  // niveles conservan su escala, incluso al desplegar los doce hermanos.
  function asomar(n,margen=12){
    const antes=world.style.transform;
    const rect=n.getBoundingClientRect(), marco=canvas.getBoundingClientRect();
    const ajustar=(i,f,a,b)=>i<a+margen?a+margen-i:f>b-margen?b-margen-f:0;
    tx+=ajustar(rect.left,rect.right,marco.left,marco.right);
    ty+=ajustar(rect.top,rect.bottom,marco.top,marco.bottom);
    paint();
    if(antes!==world.style.transform&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
      const animacion=world.animate([{transform:antes},{transform:world.style.transform}],{duration:285,easing:'ease-out'});
      const parar=()=>animacion.cancel();
      canvas.addEventListener('pointerdown',parar,{once:true});
      animacion.onfinish=()=>canvas.removeEventListener('pointerdown',parar);
    }
  }
  return {capturar,reponer,asomar,fit,zoom,reveal,pan:dx=>{tx+=dx;paint();},base:()=>base,destroy(){
    observer?.disconnect();
    window.removeEventListener('pointerup',release);
    window.removeEventListener('pointercancel',release);
    canvas.removeEventListener('click',stopDragClick,true);
    canvas.removeEventListener('wheel',wheelZoom);
  }};
}
function zoomBar() {
  return `<div class="zoom float">${glyph('minus','Alejar','data-zoom="out"')}<button class="level" data-zoom="fit" title="Ajustar a la vista" aria-label="Ajustar a la vista">100 %</button>${glyph('plus','Acercar','data-zoom="in"')}<span></span>${glyph('focus','Restablecer vista','data-zoom="fit"')}</div>`;
}
function leyendaArbol(){
  const ramas=legend();
  if(!state.raiz&&!['general','leon','llarena','abuelos','diaz','doble'].includes(state.r))return ramas;
  return ramas.replace('</div>','<span class="marca-cotejo" hidden><i class="line sin-cotejo"></i>Por cotejar</span></div>');
}
function legend(){
  if(state.raiz)return '<div class="legend"><span><i class="line"></i>Filiación</span><span><i class="couple">♥</i>Pareja</span></div>';
  if(['riosMartin','familiaJose'].includes(state.r))return '<div class="legend"><span><i class="line"></i>Filiación</span><span><i class="couple">♥</i>Pareja</span><span><i class="line cousin"></i>Tía y sobrino</span><span>* Por confirmar</span></div>';
  if(state.r==='felix')return '<div class="legend"><span><i class="line"></i>Filiación</span><span><i class="couple">♥</i>Pareja</span><span><i class="line cousin"></i>Tío y sobrina</span></div>';
  if(state.r==='yarena')return `<div class="legend"><span><i class="line"></i>Filiación</span><span><i class="couple">${icon('heart',14)}</i>Matrimonio</span><span>* Apellido por confirmar</span></div>`;
  if(state.r==='primos')return '<div class="legend leyenda-primos"><span><i class="line"></i>Filiación</span><span><i class="couple">♥</i>Pareja</span><span><i class="line siblings"></i>Hermanos</span><button data-story="puenteIsa"><i class="line cousin"></i>Primos · Ver fuentes</button></div>';
  if(state.r==='musicosLeon')return '<div class="legend"><span><i class="line"></i>Filiación</span><span><i class="line siblings"></i>Hermanos</span><span><i class="line cousin"></i>Primos</span></div>';
  if(state.r==='maestrosLeon')return '<div class="legend"><span><i class="line siblings"></i>Hermanos</span></div>';
  return `<div class="legend"><span><i class="line"></i>Filiación</span><span><i class="couple">${icon('heart',14)}</i>Pareja</span><span><i class="line siblings"></i>Hermanos</span>${(state.r==='general'?dibujarFamilia('general',F,false,false,abiertas).nodos.map(n=>n.id):integrantes(state.r)).some(id=>P[id]?.propuesta)?'<span>* Por confirmar</span>':''}</div>`;
}
function renderGraph() {
  const r=state.r;
  const raiz=state.raiz, niveles=raiz?dibujarAncestros(raiz,g).niveles:0;
  const inicio=raiz&&!history.state?.anterior?'<button class="float control" data-familia-raiz>'+icon('back')+'Familia</button>':'';
  const nivelesVisibles=niveles?`<select id="alcance" aria-label="Generaciones de ancestros">
    <option value="0">Todos los niveles</option>
    ${Array.from({length:niveles-1},(_,i)=>`<option value="${i+1}" ${state.limite===i+1?'selected':''}>${['Solo padres','Hasta abuelos','Hasta bisabuelos','Hasta tatarabuelos'][i]||'Hasta el nivel '+(i+1)}</option>`).join('')}
  </select>`:'<span class="branchmsg">Sin ascendencia conocida</span>';
  const rb=F.barrionuevo;
  const volver=history.state?.anterior?'<button class="float control" data-volver-rama>'+icon('back')+'Volver</button>':'<button data-branch="general" class="float control">'+icon('back')+'Vista general</button>';
  const msg={diaz:'Hijos de Francisco y María Antonia',leon:'Hijos de Francisco y María Magdalena',llarena:'Magdalena, su hermano Juan y la familia Ramos León',barrionuevo:`${rb.hijos.length} de ${rb.total} hijos · <button class="branch-link" data-branch="legado">Ver nietos</button>`,legado:'Dos líneas de descendencia · <button class="branch-link" data-branch="barrionuevo">Ver hermanos</button>'};
  msg.familiaAna='<button class="branch-link" data-branch="familiaJose">Los hermanos Ríos Martín</button>';
  msg.sanchez='<button class="branch-link" data-branch="abuelos">Los cuatro abuelos</button>';
  msg.doble='<button class="branch-link" data-story="doble">Cómo son primos</button>';
  msg.estela='<button class="branch-link" data-branch="doble">Doble parentesco</button>';
  msg.rios='<button class="branch-link" data-branch="doble">Doble parentesco</button>';
  msg.riosMartin='<button class="branch-link" id="relato-rios" data-story="dosRosarios">La hermana y la tía</button>';
  for(const rama of ['navas','juanRosadelia','pedroMarina','gloriaPepe'])msg[rama]='<button class="branch-link" data-story="nombresPrimos">Los nombres de los primos</button>';
  msg.familiaTeresa='<button class="branch-link" data-story="dosGemelas">Dos generaciones de gemelas</button>';
  msg.familiaJose='<button class="branch-link" data-story="ochoRios">Los hermanos Ríos Martín</button>';
  msg.abuelos='<button class="branch-link" data-branch="sanchez">Los seis hermanos</button>';
  msg.vivos='<button class="branch-link" data-branch="carmela">Hermanos de Lidia</button>';
  msg.felix='<button class="branch-link" data-branch="ojedaR">Los padres de Lali</button>';
  msg.carmela='<button class="branch-link" data-branch="ojeda">Hermanos de Pepito</button>';
  msg.ojeda='<button class="branch-link" data-branch="sanchez">Don Juan y Faustina</button>';
  msg.ventura='<button class="branch-link" data-branch="leon">Hermanos de Marina</button>';
  msg.ojedaR='<button class="branch-link" data-branch="leon">Hermanos de Carmen</button>';
  msg.leon='<button class="branch-link" data-branch="ojedaR">Titi Carmen y Pepe</button>';
  const verIsa='<button class="branch-link" data-branch="primos">Diego e Isa · Por Faustina</button>';
  msg.musicosLeon='<button class="branch-link" data-story="pianos">La horchatería y los músicos</button>';
  msg.hijasDiego='<button class="branch-link" data-branch="rios">José y Ana María</button>';
  msg.yarena=verIsa;
  msg.llarena=verIsa;
  for(const rama of ['hijasDiego','familiaAna','sanchez'])msg[rama]+=' · '+verIsa;
  msg.primos='<button class="branch-link" data-story="puenteIsa">Primos por Faustina · Ver las fuentes</button>';
  msg.auyanet='<button class="branch-link" data-story="isletaCarmen">Archivo · El posible vínculo con Carmela</button>';
  msg.maestrosLeon='<button class="branch-link" data-story="leonLlarena">Los documentos de los hermanos</button>';
  $('#left').innerHTML=encabezadoPista()+`<section class="card stage${raiz?' ascendencia': ['leon','llarena','barrionuevo','abuelos','sanchez','doble','auyanet'].includes(r)?' many-children':r==='maestrosLeon'?' cousin-stage':''}">
    <div class="canvas-top">
      ${raiz?(inicio||volver)+nivelesVisibles:r==='general'?`<button class="float control" id="focus">${icon('target')}Ver entorno</button>`:`${volver}<span class="branchmsg">${msg[r]}</span>`}
      ${raiz?'':`<button class="float control ver-ancestros" data-ancestros>${icon('tree',17)}Ancestros</button>`}
      ${glyph(expanded?'collapse':'expand',expanded?'Salir de pantalla completa':'Ampliar árbol','id="expand"','float icon')}
      ${raiz?`<span class="rotulo-raiz">Ancestros de ${g.nombreVisible(raiz)}</span>`:''}
    </div>
    <div class="canvas" id="graph" tabindex="0" role="group" aria-label="Árbol familiar. Las flechas desplazan la vista. Usa Tab para recorrer las personas."><div class="world" id="world"></div></div>
    <div class="canvas-foot">${leyendaArbol()}${zoomBar()}</div>
    ${!raiz&&r==='maestrosLeon'?`<section class="context-panel">
    <img src="${photos.moya.src}" alt="${photos.moya.titulo}">
    <div><small class="eyebrow">Moya y La Aldea · 1888–1927</small><h2>Dos hermanos maestros</h2><p>El cronista identifica a José y Pedro como hermanos. Queda por averiguar si compartían padres con María Magdalena y Juan.</p>
    <button class="inline" data-story="leonLlarena">Ver los documentos ${icon('right',15)}</button></div></section>`:''}</section>`;
  $('#expand').onclick=()=>setExpanded(!expanded);
  if($('#alcance'))$('#alcance').onchange=e=>abrirAncestros(raiz,+e.target.value,true);
  if($('#focus'))$('#focus').onclick=()=>branch(state.id==='juan'?'llarena':state.id==='ana'||state.id==='paco'?'barrionuevo':g.ramaDe(state.id));
  buildGraph();
}
function alternarGrupo(clave,boton){
  const abiertas=nivelesRama(state.r);
  const abre=!abiertas.has(clave);
  const ancla=surface.capturar(clave==='sanchez'?$('#graph [data-person="faustina"]'):boton);
  const referencia={diaz:'ramos',leon:'faustina',sanchez:'faustina',barrionuevo:'paco',rios:'anaMari',hijasDiego:'diego',navas:'marilola',hector:'hector',lorenza:'lorenza',estela:'alberto'};
  if(boton.dataset.origen)referencia[clave]=boton.dataset.origen;
  if(abre)abiertas.add(clave);else abiertas.delete(clave);
  if(state.r==='general')try{sessionStorage.setItem(claveRamas,[...abiertas].join(','))}catch{}
  const mantener=state.r==='general'?estaVisible(state.id):integrantes(state.r).includes(state.id);
  if(!mantener){
    state.id=referencia[clave];tab='historia';pic=0;
    updateHash(true);renderSheet();
  }else if(state.r!=='general'||location.hash.includes('/abrir=')){
    // Ya se aplicó el enlace inicial. Al recargar se respetará el cierre manual.
    updateHash(true);
  }
  $('#meta').innerHTML=metaArbol(state.r,state.mode,integrantes(state.r));
  $('.canvas-foot .legend').outerHTML=leyendaArbol();
  buildGraph({clave,abre,ancla,teclado:boton.matches(':focus-visible')});
  $('#status').textContent=(abre?'Se ha abierto ':'Se ha contraído ')+(ramas[clave]||'la familia de '+g.nombreVisible(referencia[clave]));
}
function conservarEncuadre({clave,abre,ancla,teclado}){
  const boton=$('#graph [data-nivel="'+clave+'"]');
  if(!boton)return;
  surface.reponer(clave==='sanchez'?$('#graph [data-person="faustina"]'):boton,ancla);
  if(teclado)boton.focus({preventScroll:true});
  if(!abre)return;
  const primero=({diaz:'carmenDiaz',leon:'alfonsoR',sanchez:'teresaS',barrionuevo:'bebito',
    rios:'diego',navas:'navas',hijasDiego:'anaHija',hijaDaniel:'lauraRios',hector:'cronista',lorenza:'carlos',estela:'albertoH',
    juanRosadelia:'rosadeliaHija',pedroMarina:'olivia',gloriaPepe:'gloriaHija',familiaTeresa:'desire',
    bodaPiede:'alanJones',bodaCarmen:'anthonyHoyle',bodaLola:'anthonyClutterbuck',
    hijosJuanRios:'felixRios',gustavo:'aliciaNavas',yurena:'paula',desire:'ines',hijosEstelita:'albertoEstelita'})[clave];
  const destino=$('#graph [data-person="'+primero+'"]');
  if(destino)surface.asomar(destino);
}
function buildGraph(continuar) {
  const abiertas=nivelesRama(state.r);
  surface?.destroy();
  const canvas=$('#graph'),world=$('#world');
  small=canvas.clientWidth<548;
  const medium=!small&&canvas.clientWidth<950;
  world.classList.toggle('small',small);
  world.classList.toggle('medium',medium);
  world.classList.toggle('summary',state.r==='general');
  $('#left').querySelectorAll('.pan-tree').forEach(button=>button.remove());
  const a=state.raiz?dibujarAncestros(state.raiz,g,small,medium,state.limite||Infinity):dibujarFamilia(state.r,F,small,medium,abiertas,state.id);
  a.x+=8;a.y+=9;a.ancho+=16;a.alto+=18;
  // La consulta de fuentes ocupa su propia franja. Nunca cuenta como una
  // persona ni cambia las distancias entre las generaciones ya desplegadas.
  const cabeceras=a.nodos.filter(n=>['gonzalez','diaz'].includes(n.id)&&
    !g.relaciones(n.id).some(r=>r.tipo==='padre'));
  let anterior='';
  if(cabeceras.length){
    const x=a.x+cabeceras.reduce((s,n)=>s+n.x,0)/cabeceras.length;
    const ancho=Math.min(270,a.ancho-10,x*2-10,2*(a.ancho-x)-10);
    const corto=ancho<200;
    const espacio=corto?62:49;
    a.y+=espacio;a.alto+=espacio;
    anterior=`<button data-generacion class="fuentes-ascendientes" style="left:${x}px;width:${ancho}px" aria-haspopup="dialog"
      title="Consultar las fuentes de la generación anterior" aria-label="Generación anterior a Francisco Ramos González y María Antonia Díaz. Consultar fuentes">
      ${icon('book',16)}${corto?'Ver fuentes':'Generación anterior'}${icon('right',14)}</button>`;
  }
  const point=([x,y])=>[x+a.x,y+a.y];
  // Solo las filiaciones procedentes del árbol colaborativo quedan señaladas
  // como pendientes de cotejo. Los apellidos inferidos llevan su propio *.
  const dudosa=l=>{
    if(l.tipo!=='hijo')return false;
    const ids=state.raiz?l.ids.slice(-1):l.ids;
    return ids.length&&ids.every(id=>id==='+diaz'||id==='+leon'||P[id]&&g.relaciones(id).some(x=>x.tipo==='padre'&&x.fuente==='registro'));
  };
  const guia=$('#left .marca-cotejo');
  if(guia)guia.hidden=!a.lineas.some(dudosa);
  const lines=a.lineas.map(l=>{
    const pts=l.puntos.map(point);
    return `<polyline class="wire ${l.tipo}${dudosa(l)?' sin-cotejo':''}" data-ids="${l.ids.join(' ')}" points="${pts.map(p=>p.join(',')).join(' ')}"/>`;
  }).join('');
  const union=a.uniones.map(n=>`<span class="heart" style="left:${n.x+a.x}px;top:${n.y+a.y}px">${icon('heart',small?13:15)}</span>`).join('');
  const rutas={
    general:{faustina:'sanchez',paco:'barrionuevo',juan:'llarena',magdalena:'leon',ramos:'diaz'},
    sanchez:{anaMari:'familiaAna',marilola:'navas',bibiano:'ojeda',faustina:'leon'},
    abuelos:{anaMari:'familiaAna',marilola:'navas',bibiano:'ojeda',faustina:'leon'},
    familiaAna:{hermanoE:'familiaJose',marilola:'navas',diego:'hijasDiego',bibiano:'ojeda',faustina:'leon'},
    familiaJose:{anaMari:'familiaAna',diego:'hijasDiego',alberto:'estela',estela:'estela'},
    rios:{anaMari:'familiaAna',hermanoE:'familiaJose',diego:'hijasDiego',juanRios:'riosMartin',piedadM:'riosMartin'},
    riosMartin:{hermanoE:'familiaJose',estela:'familiaJose'},
    hijasDiego:{anaMari:'familiaAna',hermanoE:'familiaJose'},
    doble:{anaMari:'familiaAna',hermanoE:'familiaJose',estela:'familiaJose',diego:'hijasDiego',alberto:'estela'},
    estela:{estela:'familiaJose',alberto:'barrionuevo'},
    barrionuevo:{alberto:'estela',hector:'legado',lorenza:'legado',paco:'leon'},
    leon:{faustina:'sanchez',paco:'barrionuevo',carmen:'ojedaR',marina:'ventura'},
    llarena:{faustina:'sanchez',paco:'barrionuevo',carmen:'ojedaR',marina:'ventura',juan:'primos'},
    primos:{ramos:'diaz',bibiano:'sanchez',juan:'llarena',magdalena:'llarena',faustina:'leon',javier:'yarena',isabel:'yarena',joseLeonP:'yarena',luisaSosa:'yarena',anaMari:'familiaAna',juanS:'sanchez',diego:'hijasDiego'},
    yarena:{javier:'primos',isabel:'primos'},
    ojeda:{bibiano:'sanchez',marcos:'carmela'},
    carmela:{lidia:'vivos',marcos:'ojeda'},
    ojedaR:{faustina:'sanchez',lali:'felix'},
    musicosLeon:{faustina:'sanchez'}
  };
  const nodes=a.nodos.map(n=>{
    const id=n.id,p=P[id];
    const style=`left:${a.x+n.x}px;top:${a.y+n.y}px;width:${n.w}px;height:${n.h}px`;
    if(n.titulo){
      const clave=id.slice(1), abierto=abiertas.has(clave);
      return `<button class="node fold tone${id==='+diaz'?0:id==='+leon'?2:id==='+sanchez'?4:3}" style="${style}" data-nivel="${clave}" data-branch="${clave}" aria-expanded="${abierto}" aria-label="${abierto?'Contraer':'Desplegar'} ${n.titulo} de ${n.sub}"><span class="avatar">${icon('people',19)}</span><span><b>${n.titulo}</b><small>${n.sub}</small></span><i class="marca-nivel" aria-hidden="true">${abierto?'−':'+'}</i></button>`;
    }
    const anexo=n.despliega;
    const accion=(abiertas.has(anexo)?'Contraer':'Desplegar')+' la familia de '+g.nombreVisible(id);
    const extra=anexo?`<button class="nexo" data-origen="${id}" data-nivel="${anexo}" aria-expanded="${abiertas.has(anexo)}" aria-label="${accion}" title="${accion}" style="top:${a.y+n.y-n.h/2+6}px;left:${a.x+n.x+n.w/2-5}px">${abiertas.has(anexo)?'−':'+'}</button>`:'';
    const destino=anexo||state.raiz||state.r==='general'?'':rutas[state.r]?.[id];
    const abrir=destino?' data-rama-nodo="'+destino+'"':'';
    const via=!state.raiz&&state.r==='primos'&&id==='faustina';
    const nombreNodo=g.nombreVisible(id).replace('*',' (por confirmar)');
    const rol=via?'Abuela de Diego':state.raiz?(n.nivel>4?'Ascendiente · '+n.nivel+'.º nivel':n.nivel?explorador.parentesco(state.raiz,id):'Persona de partida'):'';
    const gemela=!rol&&p.fecha.startsWith('Gemela de ');
    const descripcion=rol?' · '+rol:destino?' · Abrir '+ramas[destino]:'';
    return `<button class="node${gemela?' gemela':''}${via?' via-faustina':''}" data-person="${id}"${abrir} style="${style}" aria-label="${nombreNodo}, ${p.fecha}${descripcion}" title="${nombreNodo}${descripcion}">${avatar(id)}<span><b>${p.nombreFamiliar||p.nombre}<br>${g.apellidosVisibles(id)}</b> <small>${rol||p.fecha}</small></span>${destino?icon('right',15):''}</button>${extra}`;
  }).join('');
  // Solo la línea recordada por Diego lleva el acceso a su testimonio.
  const primos=!state.raiz&&state.r==='primos'&&a.lineas.find(l=>l.tipo==='primo'&&l.ids.includes('javier'));
  const enlace=primos?primos.puntos.map(point):null;
  const lazo=enlace?`<button class="lazo-isa" data-ver-relacion="anaMari,javier"
    aria-label="Primos por la rama de Faustina según Diego. Ver la relación de Ana María y Javier" title="Primos según Diego · Grado desconocido"
    style="left:${(enlace[0][0]+enlace[1][0])/2}px;top:${enlace[0][1]}px">Primos<small>Por Faustina</small></button>`:'';
  world.innerHTML=`<svg width="${a.ancho}" height="${a.alto}" aria-hidden="true" class="wires">${lines}</svg>${anterior}${union}${lazo}${nodes}`;
  world.style.width=a.ancho+'px';world.style.height=a.alto+'px';
  const amplia=a.ancho>canvas.clientWidth*(small?1.54:1.4)||state.r==='general'&&abiertas.size>0;
  const foco=a.nodos.find(n=>n.id===state.id);
  const cerca=state.raiz&&small&&foco?a.nodos.filter(n=>n.nivel<=2):[];
  const margen=cerca.length?Math.max(...cerca.map(n=>Math.abs(n.x-foco.x)+n.w/2)):0;
  const escalaInicial=margen?Math.max(.67,Math.min(.9,(canvas.clientWidth-10)/(2*margen))):.84;
  const referencia=state.r==='general'&&!state.raiz&&abiertas.size?dibujarFamilia('general',F,small,medium):null;
  let centro=foco?foco.x+a.x:a.ancho/2;
  if(!state.raiz&&vistasFamilia[state.r]&&foco&&amplia){
    // En vistas anchas, mantener juntos a los cónyuges y dar cabida a los padres cuando sea posible.
    const visibles=tipo=>g.relaciones(foco.id).filter(r=>r.tipo===tipo).map(r=>a.nodos.find(n=>n.id===r.id)).filter(Boolean);
    const parejas=visibles('pareja'), padres=visibles('padre');
    for(const grupo of [[...parejas,...padres],parejas,padres]){
      if(!grupo.length)continue;
      const xs=[foco,...grupo].map(n=>n.x),min=Math.min(...xs),max=Math.max(...xs);
      if((max-min+foco.w+20)*escalaInicial<=canvas.clientWidth){centro=(min+max)/2+a.x;break}
    }
  }
  surface=viewport(canvas,world,{w:a.ancho,h:a.alto,referencia,nivel:foco?foco.y+a.y:a.alto/2,limit:5,min:amplia?escalaInicial:0,centro},small?1.12:1.24,(scale,x,y,base)=>{
    $('.level').textContent=Math.round(100*scale/base)+' %';
  });
  if(amplia){
    const barra=$('.arbol .zoom');
    barra.insertAdjacentHTML('afterbegin',`<button class="pan-tree prev" aria-label="Ver personas a la izquierda">${icon('left')}</button>`);
    barra.insertAdjacentHTML('beforeend',`<button class="pan-tree next" aria-label="Ver personas a la derecha">${icon('right')}</button>`);
    for(const button of barra.querySelectorAll('.pan-tree')){
      button.onpointerdown=e=>e.stopPropagation();
      button.onclick=()=>surface.pan((button.matches('.prev')?1:-1)*canvas.clientWidth*.68);
    }
  }
  world.onfocusin=e=>{if(e.target.matches('button:focus-visible'))surface.asomar(e.target)};
  syncTree();
  if(compact()&&!expanded){
    const ficha=$('#ficha-seleccionada')||document.createElement('button');
    ficha.id='ficha-seleccionada';ficha.className='inline';ficha.textContent='Ver ficha';
    ficha.setAttribute('aria-label','Ver ficha de '+g.nombreVisible(state.id));
    ficha.onclick=()=>$('#sheet').scrollIntoView({block:'start'});
    if(!ficha.isConnected)($('#focus')||$('.arbol .canvas-top>button')).after(ficha);
  }else $('#ficha-seleccionada')?.remove();
  if(continuar)conservarEncuadre(continuar);
  else if(state.r==='general'&&!state.raiz&&abiertas.size){
    const inferior=({paco:'bebito',ana:'bebito',faustina:'teresaS',bibiano:'teresaS'})[state.id];
    const destino=inferior&&$('#graph [data-person="'+inferior+'"]');
    if(destino)surface.asomar(destino);else revealSelected();
  }
}
function revealNode(n) {if(n)surface.reveal(n.offsetLeft,n.offsetTop,n.offsetWidth,n.offsetHeight)}
function revealSelected() {revealNode($('#graph .node.on'))}
// Actualiza los relatos también al elegir otro nodo del mismo dibujo, sin
// volver a construir la superficie y sin mover ni cerrar la rama abierta.
function historiasParaFicha(id){
  const recientes=$('#recientes');
  if(recientes.dataset.ficha===id)return;
  const propias=stories.filter(h=>h.personas.includes(id));
  const preferidas=propias.filter(h=>h.personas[0]===id);
  const vinculadas=[...new Set([...preferidas,...propias])].slice(0,2);
  const ilustradas=stories.filter(h=>!h.esquema);
  const seleccion=[...new Set([...vinculadas,...ilustradas,...stories])].slice(0,4);
  recientes.dataset.ficha=id;
  recientes.innerHTML=`<div class="encabezado-recientes"><h2>Historias del archivo</h2><button class="inline" data-story="${stories[0].id}">Ver las ${stories.length} historias ${icon('right',16)}</button></div>
    <div class="seleccion-recientes">${seleccion.map(storyButton).join('')}</div>`;
}
function syncTree(){
  disponerPortada(true,state.id);
  const relatoRios=$('#relato-rios');
  if(relatoRios){
    const bodas=['bodaPiede','bodaCarmen','bodaLola'].some(k=>F[k].padres.includes(state.id));
    relatoRios.dataset.story=bodas?'pistasInglesas':'dosRosarios';
    relatoRios.textContent=bodas?'Tres bodas en Inglaterra':'La hermana y la tía';
  }
  historiasParaFicha(state.id);
  const titulo=$('#page-title');
  const familia=g.tituloFamilia(state.id);
  if(titulo.textContent!==familia)titulo.textContent=familia;
  if(familia.endsWith('*'))titulo.title=P[state.id].propuesta.motivo;
  else titulo.removeAttribute('title');
  explorador.sincronizar();
  const seleccionada=$('#ficha-seleccionada');
  if(seleccionada)seleccionada.setAttribute('aria-label','Ver ficha de '+g.nombreVisible(state.id));
  const boton=$('#left [data-ancestros]');
  if(boton)boton.title='Ancestros de '+g.nombreVisible(state.id);
  document.title=(state.raiz?'Ancestros de '+g.nombreVisible(state.raiz)+' · '+g.etiqueta(state.id):g.etiqueta(state.id))+' · Memoria familiar';
  document.querySelectorAll('#left [data-person]').forEach(n=>{
    n.classList.toggle('on',n.dataset.person===state.id);
    n.setAttribute('aria-pressed',String(n.dataset.person===state.id));
  });
  document.querySelectorAll('.wire').forEach(l=>{
    const active=l.dataset.ids.split(' ').includes(state.id);
    l.classList.toggle('highlight',active);
    if(active)l.parentNode.append(l);
  });
}
function setExpanded(value) {
  expanded=value;
  $('body').classList.toggle('expanded',value);
  if($('#graph')) renderGraph();
}
function agruparLista(ids){
  const presentes=new Set(ids);
  const ramaIsa=new Set(nivelesIsa.flat());
  const nivelesLazareto=[F.auyanet.padres,F.auyanet.hijos];
  const lazareto=new Set(nivelesLazareto.flat());
  const maestros=['joseLL','pedroLL'].filter(id=>presentes.has(id));
  const generaciones=new Map();
  for(const id of presentes){
    if(ramaIsa.has(id)||maestros.includes(id)||lazareto.has(id))continue;
    const nivel=P[id].generacion;
    if(!generaciones.has(nivel))generaciones.set(nivel,[]);
    generaciones.get(nivel).push(id);
  }
  const principal=[...generaciones].sort(([a],[b])=>a-b)
    .map(([nivel,ids])=>({titulo:nivel+'.ª generación',ids}));
  const nombres=['José y Luisa','Javier y Chari','Las tres hermanas','Hijos de Cris e Isa'];
  const leonPonte=nivelesIsa.map((nivel,i)=>({
    titulo:(i+1)+'.ª generación · '+nombres[i],
    ids:nivel.filter(id=>presentes.has(id))
  })).filter(grupo=>grupo.ids.length);
  return [
    {titulo:'Línea principal',subtitulo:'',grupos:principal},
    {titulo:'Rama León Ponte',subtitulo:'Según Diego, Javier y Ana María eran primos por Faustina Ramos León. Se desconoce el grado.',grupos:leonPonte},
    {titulo:'Auyanet Padrón · La Isleta',subtitulo:'Cédula 55 · La familia que figura en el padrón de 1920.',
      grupos:nivelesLazareto.map((lista,i)=>({titulo:i?'Los nueve hijos':'Andrés y Asunción',ids:lista.filter(id=>presentes.has(id))})).filter(g=>g.ids.length)},
    {titulo:'Los maestros León Llarena',subtitulo:'Hermanos entre sí. Su relación con María Magdalena y Juan está por documentar.',grupos:maestros.length?[{titulo:'La Escuela Normal de Las Palmas · 1888',ids:maestros}]:[]}
  ].filter(seccion=>seccion.grupos.length);
}
function renderList(){
  const secciones=agruparLista(integrantes(state.r));
  function fila(id){
    const {fecha,alias}=P[id];
    const normalizar=texto=>texto.toLocaleLowerCase('es').replace(/\*/g,'').trim();
    const nombre=normalizar(g.nombreVisible(id));
    const datos=new Map();
    // Los alias también contienen términos de búsqueda. Mostrar solo los
    // que aportan información distinta de la fecha o del nombre visible.
    const opciones=[fecha,alias].filter(Boolean).join(' · ').split(' · ');
    for(const parte of opciones){
      const clave=normalizar(parte);
      if(!clave||clave==='sin fecha'||nombre.includes(clave)||datos.has(clave))continue;
      if([...datos.keys()].some(dato=>dato.startsWith(clave+',')||dato.startsWith(clave+' y ')))continue;
      datos.set(clave,parte);
      if(datos.size===2)break;
    }
    return row(id,[...datos.values()].join(' · '));
  }
  $('#left').innerHTML=encabezadoPista()+`<section class="card list" id="list">${secciones.map(({titulo,subtitulo,grupos})=>
    `<section class="rama-lista">
      ${subtitulo||secciones.length>1?`<header><h2>${titulo}</h2>${subtitulo?`<p>${subtitulo}</p>`:''}</header>`:''}
      ${grupos.map(grupo=>`<section class="generacion-lista">
        <h3>${grupo.titulo}</h3>
        <div class="personas-lista">${grupo.ids.map(fila).join('')}</div>
      </section>`).join('')}
    </section>`
  ).join('')}</section>`;
  syncTree();
}
function citation(key) {
  const [title,origin,description,url]=refs[key];
  return `<article class="source"><small>${origin}</small><h3>${url?externo(url,title):title}</h3>${imagenesDeFuente(key)}<p>${description}</p></article>`;
}
function paginaGuardada(id,entera=false){
  if(!archivo.recortes.some(c=>c.fichero===id&&c.completa))return '';
  return `<button class="inline ver-pagina" data-recorte="${id}" ${entera?'':'data-entera'}>
    ${icon(entera?'left':'book',16)}${entera?'Volver al recorte':'Ver la página completa'}</button>`;
}
function rutaRecorte(c,entera=false){
  return new URL('documentos/'+(entera&&c.completa?c.completa:c.fichero)+'.'+((entera&&c.formatoPagina)||c.ext||'png'),carpetaWeb);
}
function recorte(c){
  const {fichero,ref,pie}=c;
  const [,origen,,url]=refs[ref];
  const src=rutaRecorte(c);
  return `<figure class="recorte">
    <button class="abrir-recorte" data-recorte="${fichero}" aria-label="Leer el recorte. ${pie}">
      <img src="${src}" loading="lazy" alt="${pie}">
      <span class="corner">${icon('expand',16)}</span>
    </button>
    <figcaption>${c.pendiente?'<strong>Por cotejar</strong>':''}${pie}
      ${paginaGuardada(fichero)} ${externo(url,origen)}
    </figcaption>
  </figure>`;
}
function lecturaFolio(breve=false){
  const pieza=photos['bibiano-filiacion-1941'];
  return `<figure class="lectura-folio${breve?' breve':''}">
    <figcaption><span>San Nicolás · 30 ene 1941</span>Folio 105</figcaption>
    <button class="linea-original" data-recorte="${pieza.id}" aria-label="Leer el renglón de Bibiano en el folio 105">
      <img src="${pieza.src}" alt="3. Bibiano Sánchez Ojeda. Padre, Pedro. Madre, Dolores.">
    </button>
    <div class="lectura-columnas">
      ${[['bibiano','Nombre y apellidos','Bibiano Sánchez Ojeda'],['donPedro','Padre','Pedro'],['doloresO','Madre','Dolores']].map(([id,campo,nombre])=>
        `<button data-person="${id}" title="Ver ficha de ${g.nombre(id)}"><small>${campo}</small><b>${nombre}</b></button>`).join('')}
    </div>
    <div class="lectura-notas">
      <button class="inline" data-recorte="bibiano-filiacion-cabecera">${icon('book',15)} Ver encabezado</button>
      ${breve?'<button class="inline" data-story="padresBibiano">Leer la historia</button>':externo(pieza.url,'AHPLP · tomo 5, imagen 23')}
    </div>
  </figure>`;
}
function renderSheet(){
  const id=state.id,p=P[id],keys=p.fotos;
  const ph=photos[keys[pic]||keys[0]];
  const rels=g.relaciones(id),when=g.itinerario(id);
  const warning=id==='paco'?'Su nieto sitúa el nacimiento en 1891. La investigación de la ULPGC recoge 1893.':p.fecha.includes('?')?'El signo de interrogación indica una fecha provisional.':'';
  const notice=state.r==='yarena'?'«Yarena» fue el primer nombre de esta rama. José León del Pino y Luisa Sosa Suárez son los abuelos paternos de las hijas de Javier y Chari.':id==='vicente'||id==='pedroO'||state.r==='ojeda'?'Bibiano era el mayor y Marcos, el menor. Queda por saber si Vicente nació antes o después de Pedro.':F.barrionuevo.padres.includes(id)?`El testimonio familiar cita doce hijos. Hay ${F.barrionuevo.hijos.length} fichas públicas de esa generación.`:'';
  const texts=stories.filter(rel=>rel.personas.includes(id));
  const puertas={lidia:['fedacVivos','Los museos en imágenes · FEDAC'],josePedro:['entrevistaLidia','Entrevista con José Pedro'],felix:['guiaAcademia','El cafetín en el plano comercial'],juanFelix:['juanFelix','Ver las fotos de Juan en el campo'],marina:['guiaMarinita','La academia de Marinita en la plaza'],hermanoE:['boeJose','José en el BOE · página 456, n.º 10'],marilola:['casaFoto','Las fotos de la Casa de las Columnas'],faustina:['casaFoto','Las dos fotos de la Casa de las Columnas'],anaMari:['casaFoto','Las dos fotos de la Casa de las Columnas'],vicente:['cuevasFoto','El rótulo de Las Cuevas en 1965'],alberto:['araujo','El número 7 de la orquesta · por confirmar'],ramos:['majanos','Francisco y el molino · pág. 45'],marcos:['pepito','Lo que le contó Pepito al cronista'],padreC:['cambu','Los cambulloneros del Puerto de La Luz']};
  const relatoPortada=({antonioR:'despedida',anaR:'despedida',alfonsoR:'despedida',juanRios:'juanRios',elena:'elenaDocente',juanRioHijo:'inspectorFilologia',bioco:'hijosInspector',felixRios:'inspectorFilologia',daniel:'oficiosRios',diego:'oficiosRios',raquel:'oficiosRios',faustina:'casaColumnas',anaMari:'casaColumnas',marilola:'casaColumnas',bibiano:'gestora36',donPedro:'padresBibiano',doloresO:'padresBibiano',paco:'reina',gonzalez:'antesRamos',diaz:'antesRamos',dolores:'antesRamos',carmenDiaz:'antesRamos',ramos:'callePaco',cronista:'callePaco'})[id];
  const puerta=puertas[id];
  const portrait=archivo.portraits[id]||archivo.fotoDeGrupo[id]||(puerta&&[puerta[1],refs[puerta[0]][3]]);
  const fotosPortada=portrait?allPhotos.filter(k=>photos[k].url===portrait[1]||photos[k].otrasFuentes?.some(ref=>refs[ref][3]===portrait[1])):[];
  const usaPortada=relatoPortada?stories.find(h=>h.id===relatoPortada):null;
  const code=archivo.identificadores[id];
  const otrasRamas=[
    [g.miembros('familiaAna'),'familiaAna','Ana María, José y sus descendientes'],
    [g.miembros('familiaJose'),'familiaJose','Los hermanos Ríos Martín'],
    [[...g.miembros('musicosLeon'),'bibiano','gloriaS','daniel','anaMari'],'musicosLeon','Miguelito León y su familia'],
    [['anaMari','magdalena','juan','faustina','padreLeon'],'yarena','José, Luisa y las cuatro generaciones de Isa y Cris'],
    [g.miembros('hijasDiego'),'hijasDiego','Ana, Julia y Laura, las tres primas Ríos'],
    [g.miembros('rios'),'rios','José y Ana María con Diego y Daniel'],
    [[...g.miembros('riosMartin'),...F.rios.hijos,...F.estela.hijos],'riosMartin','Juan Ríos Martín y Piedad Martín Sosa'],
    [[...g.miembros('barrionuevo'),...F.estela.hijos],'barrionuevo','Los doce Ramos Barrionuevo'],
    ...['navas','juanRosadelia','pedroMarina','gloriaPepe','familiaTeresa'].map(r=>[g.miembros(r).filter(id=>!F.sanchez.padres.includes(id)),r,ramas[r]]),
    [[...g.miembros('doble'),'ana','bibiano'],'doble','Ver el doble parentesco'],
    [[...g.miembros('estela'),'ana','paco','hermanoE'],'estela','Alberto, Estela y sus hijos'],
    [g.miembros('primos'),'primos','Diego e Isa por la rama de Faustina'],
    [['juan','magdalena','javier','anaMari','alcalde'],'maestrosLeon','José y Pedro, los dos maestros León Llarena'],
    [['carmela','padreC','marcos'],'auyanet','Padrón de La Isleta · Posible familia de Carmela'],
    [g.miembros('auyanet'),'carmela','Carmela y Pepito · Volver a la familia'],
    [['joseLL','pedroLL'],'llarena','Magdalena y Juan León Llarena'],
    [['faustina','bibiano','pedroO','vicente','marcos','donPedro','doloresO',...F.sanchez.hijos],'sanchez','Los seis Sánchez Ramos'],
    [g.miembros('abuelos'),'abuelos','Los cuatro abuelos'],
    [[...g.miembros('carmela'),'anaMari','josePedro'],'carmela','Pepito, Carmela y sus hijos'],
    [g.miembros('vivos'),'vivos','Lidia y José Pedro'],
    [[...g.miembros('felix'),'bibiano','pepeO'],'felix','Félix y su sobrina Lali'],
    [['faustina','carmen','ramos','magdalena'],'leon','Ver a los hermanos Ramos León'],
    [['marina','ventura','faustina'],'ventura','Ver a Marinita y a Paco Ventura'],
    [[...g.miembros('ojedaR'),'anaMari','felix','juanFelix'],'ojedaR','Titi Carmen, Pepe y sus hijos'],
    [[...g.miembros('ojeda'),...F.sanchez.hijos,'carmela'],'ojeda','Bibiano y sus hermanos']
  ];
  const otherBranch=otrasRamas.filter(([ids,k])=>ids.includes(id)&&k!==state.r)
    .map(([,k,t])=>`<button class="inline" data-branch="${k}">${icon('tree')}${t}</button>`).join('');
  const archivoFotos=archivo.documentos.filter(d=>d.tipo==='foto'&&d.personas.includes(id)&&refs[d.ref][3]!==portrait?.[1]&&!p.enlaces?.some(([ref])=>ref===d.ref));
  const fotosExtra=archivoFotos.length?`<details class="extra-photos" open><summary>Fotos en documentos (${archivoFotos.length})</summary>${archivoFotos.map(d=>`${imagenesDeFuente(d.ref)}<p>${externo(refs[d.ref][3],refs[d.ref][0])}<small>${d.lugar}</small></p>`).join('')}</details>`:'';
  const itinerarioFotos={paco:'callePaco',marilola:'columnas',anaMari:'columnas',antonioS:'antonioCharco',donPedro:'linagua',doloresO:'romero',vicente:'cuevas',padreLeon:'pianos',rayko:'pianos',pedroO:'almacen',juanRios:'juanRios',piedadM:'juanRios',ramos:'maestros',bibiano:'maestros',faustina:'cuarentena',joseLeonP:'cuentas',luisaSosa:'cuentas',chari:'javier',javier:'javier',anaR:'despedida',antonioR:'despedida',alberto:'oliver',estela:'oliver',lidia:'vivos',josePedro:'vivos',marcos:'linagua',carmela:'vivos',felix:'felix',juanFelix:'felix',lolaLeon:'felix',marina:'academia',lali:'felix'}[id];
  const leerFotos=itinerarioFotos?`<button class="go-album" data-story="${itinerarioFotos}">${icon('photo',18)}<span>${stories.find(rel=>rel.id===itinerarioFotos).titulo}</span>${icon('right',18)}</button>`:'';
  const companeros={javier:'juanS',juanS:'javier',carmenLeon:'gloriaS',gloriaS:'carmenLeon',daniel:'hermanaRayko',hermanaRayko:'daniel'};
  const companero=companeros[id];
  const enlaceCompanero=companero?row(companero,['javier','juanS'].includes(id)?'Jugaban juntos al fútbol':['daniel','hermanaRayko'].includes(id)?'Compañeros de estudios':'Colegio León · compañeras de trabajo'):'';
  const enlaces=p.enlaces||[];
  const perfil=enlaces.length?`<div class="perfiles">${enlaces.map(([ref,titulo])=>{
    const copia=fotosDeFuente(ref)[0];
    return copia?`<button class="inline" data-zoomphoto="${copia}">${icon('photo',16)} ${titulo}</button>`:externo(refs[ref][3],titulo);
  }).join('')}</div>`:'';
  const cercanos=rels.filter(r=>['padre','pareja','hijo'].includes(r.tipo)||
    r.tipo==='hermano'&&(state.r==='yarena'||r.rol.includes('gemela')||r.rol.includes('parte de madre')));
  if(cercanos.length<=3)cercanos.push(...rels.filter(r=>r.tipo==='abuelo'));
  const familiares=cercanos.length?`<div class="familia-cercana" aria-label="Familia directa">${cercanos.map(r=>
    `<button data-person="${r.id}" title="${g.nombreVisible(r.id)}"><small>${r.rol}</small><b>${P[r.id].nombreFamiliar||P[r.id].nombre}</b></button>`
  ).join('')}</div>`:'';
  const historiasRelacionadas=texts.filter(rel=>rel.id!==itinerarioFotos);
  const claves=[...new Set(p.fuentes)];
  const recortesFicha=archivo.recortes.filter(c=>c.personas.includes(id));
  const muestras=recortesFicha.length>4
    ?`<details class="extra-photos"><summary>Recortes documentales (${recortesFicha.length})</summary>${recortesFicha.map(recorte).join('')}</details>`
    :recortesFicha.map(recorte).join('');
  const originales=claves.filter(k=>refs[k][3]);
  const documentos=originales.length?`<details class="extra-photos documentos-ficha"><summary>Consultar originales (${originales.length})</summary>${originales.map(k=>`<p>${externo(refs[k][3],refs[k][0])}<small>${refs[k][1]}</small></p>`).join('')}</details>`:'';
  const notaNombre=p.propuesta?`<p class="apellido-propuesto"><b>* Por confirmar</b><br> ${p.propuesta.motivo}</p>`:'';
  const avisoFecha=p.ramaEnEstudio?'<button class="revisar-dato" data-story="isletaCarmen">Archivo · Posible familia de Carmela, esposa de Pepito</button>':id==='juanRioHijo'?'<button class="revisar-dato verificado" data-recorte="juan-antonio-1974-gomera-hierro">Inspector de enseñanza · BOE de 1974</button>':['javier','anaMari','isabel','diego','faustina','joseLeonP','luisaSosa'].includes(id)?state.r==='primos'&&!state.raiz?'<button class="revisar-dato" data-story="puenteIsa">Por la rama de Faustina · Ver el relato y las fuentes</button>':'<button class="revisar-dato" data-branch="primos">Ana María y Javier · Primos por Faustina. Ver las dos ramas</button>':['magdalena','juan','joseLL','pedroLL'].includes(id)?'<button class="revisar-dato" data-story="leonLlarena">Los hermanos León Llarena · Ver documentos</button>':['donPedro','doloresO'].includes(id)?'<button class="revisar-dato verificado" data-recorte="bibiano-filiacion-1941">Filiación documentada · 30 ene 1941</button>':id==='bibiano'?'<button class="revisar-dato verificado" data-story="servicios">Papá Juan · Trayectoria y documentos del maestro</button>':id==='paco'?'<button class="revisar-dato" data-tab="fuentes">Nacimiento · 1891 o 1893 según la fuente</button>':'';
  const bio=`${avisoFecha}${id==='juanRios'?'<button class="revisar-dato" data-story="juanRios">Escuela por verificar · Tasarte o Tasartico</button>':id==='marcos'?'<button class="revisar-dato verificado" data-story="carnaval">Fotografía identificada por la familia</button>':''}${familiares}${['bibiano','donPedro','doloresO'].includes(id)?lecturaFolio(true):''}${perfil}${leerFotos}<p class="bio">${conEnlaces(p.biografia,[id],claves,id)}</p>${muestras}${id==='marcos'||id==='carmela'?rutaInglesa():''}${documentos}${fotosExtra}${enlaceCompanero}${otherBranch}
   ${historiasRelacionadas.length?`<h3 class="subhead">Historias relacionadas</h3>${historiasRelacionadas.map(storyButton).join('')}`:''}
   ${when.length?`<h3 class="subhead">Acontecimientos</h3>${when.map(h=>eventButton(h)).join('')}`:''}
   <button class="inline" data-tab="familia">Ver familia ${icon('right',15)}</button>`;
  const extensa=F.sanchez.hijos.includes(id)?F.sanchez.padres.map(padre=>{
    const linea=padre==='bibiano'?'Por parte de don Juan':'Por parte de Faustina';
    const extra=g.relaciones(padre).filter(x=>['padre','hermano'].includes(x.tipo));
    return `<details class="extra-photos"><summary>${linea}</summary>${extra.map(x=>row(x.id,(x.tipo==='padre'?'Abuel':'Tí')+(P[x.id].genero==='m'?'o':'a'))).join('')}</details>`;
  }).join(''):'';
  const primos=rels.filter(x=>x.tipo==='primo');
  const parientes=rels.filter(x=>primos.length<2||x.tipo!=='primo');
  const detallePrimos=primos.length>1?`<details class="extra-photos" ${primos.some(x=>x.fuente==='dobleRios')?'open':''}><summary>${primos.some(x=>x.fuente==='dobleRios')?'Primos por las dos ramas':primos.some(x=>x.fuente==='futbolJavier')?'Primos':'Primos hermanos'} (${primos.length})</summary>${primos.map(x=>row(x.id,x.rol+(x.fuente==='futbolJavier'?' · Testimonio familiar · Grado por precisar':''))).join('')}</details>`:'';
  const related=`${state.r==='yarena'&&id!=='javier'?row('anaMari','Prima de Javier · Testimonio familiar'):''}${notice?`<p class="note">${notice}</p>`:''}${g.miembros('legado').includes(id)&&state.r!=='legado'?`<button data-branch="legado" class="inline">${icon('tree')}Ver cuatro generaciones</button>`:''}${parientes.map(x=>row(x.id,x.rol+' · '+(x.fuente==='registro'?'Por cotejar · ':'')+refs[x.fuente][1])).join('')}${extensa}${detallePrimos}`;
  const more=`${p.contexto?`<p class="note">${p.contexto}</p>`:''}${warning?`<p class="note">${warning}</p>`:''}${code?externo('https://www.familysearch.org/es/tree/person/details/'+code,'FamilySearch · '+code):''}${claves.map(citation).join('')}`;
  const sheet=$('#sheet');
  sheet.innerHTML=`<button class="inline return" data-backtop>${icon('back')} Volver al árbol</button>
   ${ph?`<div class="photohead">
    <button class="cover ${ph.tipo==='Retrato'||ph.tipo==='Recorte'||ph.id==='carnaval-marcos'?'portrait-cover':''}" data-zoomphoto="${ph.id}" aria-label="Ampliar foto. ${ph.titulo}, ${ph.fecha}">
      <img src="${ph.src}" alt="${ph.titulo}" fetchpriority="high">
      <span class="corner">${icon('expand',17)}</span>
      <span class="caption"><span>${icon('camera',15)} ${ph.tipo==='Retrato'?'Retrato':ph.id==='magisterio-aldea'||['felix-ull','carnaval-marcos','javier-colegio-2024','javier-colegio-1959','museo-musica-2008'].includes(ph.id)?'Foto documentada':ph.tipo==='Recorte'?'Documento':'Contexto · '+ph.tipo} · ${ph.fecha}</span><b>${ph.titulo}</b></span>
    </button>
    <div class="thumbs"><div class="thumbstrip">${keys.map((k,i)=>`<button data-pic="${i}" aria-label="Foto ${i+1}, ${photos[k].titulo}" aria-pressed="${ph.id===k}"><img src="${photos[k].src}" alt=""></button>`).join('')}</div>
    <button class="album" data-zoomphoto="${ph.id}">${icon('photo',16)} ${keys.length} fotos</button></div>
    ${usaPortada?`<div class="portrait"><button class="inline" data-story="${usaPortada.id}">${icon('book',18)} ${usaPortada.titulo} ${icon('right',16)}</button></div>`:fotosPortada.length?`<div class="portrait"><button class="inline" data-zoomphoto="${fotosPortada[0]}">${icon('photo',18)} ${portrait[0]}</button></div>`:portrait?`<div class="portrait">${icon('book',18)} ${externo(portrait[1],portrait[0])}</div>`:''}
   </div>`:`<div class="cabecera-personal">${avatar(id)}<span>${icon('tree',15)} ${ramas[g.ramaDe(id)]}</span></div>`}
   <div class="sheetbody">
    <div class="identity"><h2>${g.nombreVisible(id)}</h2>${glyph('link','Copiar enlace a esta ficha','data-copy')}</div>
    <div class="facts">${/^\d|^†/.test(p.fecha)||p.nacimiento?icon('calendar',15):''} ${p.fecha} ${p.lugar?`<span>${icon('pin',15)} ${places[p.lugar][0]}</span>`:''}</div>
    ${state.v==='arbol'?explorador.ficha(id):''}
    ${notaNombre}
    ${tabs([['historia','Historia'],['familia','Familia'],['fuentes','Fuentes · '+claves.length]],tab,'tab')}
    <div class="tabcontent">${tab==='historia'?bio:tab==='familia'?otherBranch+related:more}</div>
   </div>`;
  if(pic){
    const active=$('.thumbstrip [aria-pressed=true]');
    if(active)$('.thumbstrip').scrollLeft=active.offsetLeft-64;
  }
  sheet.scrollTop=0;
  $('#status').textContent='Ficha de '+g.nombreVisible(id);
}
function eventButton(h) {
  return `<button class="milestone" data-event="${events.indexOf(h)}"><span>${nombreFecha(h)}</span>${h.titulo}${icon('right',15)}</button>`;
}

function contextoHistorico(h){
  const epoca=archivo.epocas.find(([desde,hasta])=>h.inicio>=desde&&h.inicio<=hasta);
  if(!epoca)return '';
  const [desde,hasta,titulo,explicacion,historia,ref]=epoca;
  const relacionados=events.filter(t=>t!==h&&t.inicio===h.inicio);
  return `<section class="en-su-tiempo"><small>En su tiempo · ${desde===hasta?desde:desde+'–'+hasta}</small>
    <h3>${titulo}</h3><p>${explicacion}</p>
    <button class="inline" data-story="${historia}">${icon('book',15)}${stories.find(t=>t.id===historia).titulo}</button>
    ${refs[ref][3]?externo(refs[ref][3],'Consultar la fuente'):''}
    ${relacionados.length?`<details><summary>También en ${h.inicio}</summary>${relacionados.map(eventButton).join('')}</details>`:''}
  </section>`;
}
function eventDetail(h,showMap=true) {
  return `<article class="eventdetail">
    <button class="cover ${['Retrato','Recorte'].includes(photos[h.foto].tipo)?'portrait-cover':''}" data-zoomphoto="${h.foto}" aria-label="Ampliar imagen"><img src="${photos[h.foto].src}" alt="${photos[h.foto].titulo}"><span class="corner">${icon('expand')}</span>
    <span class="caption"><span>${icon('camera',15)} ${photos[h.foto].tipo} · ${photos[h.foto].fecha}</span><b>${photos[h.foto].titulo}</b></span></button>
    <div class="sheetbody">
    <div class="eyebrow">${nombreFecha(h)} · ${h.certeza}</div><h2>${h.titulo}</h2><p class="bio">${conEnlaces(h.texto,h.ids,[h.fuente,...(h.otras||[])],'',!g.identidadAbierta(h))}</p>
    ${h.lugar&&showMap?`<button class="inline" data-map="${h.inicio}">${icon('pin',16)} ${places[h.lugar][0]} ${icon('right',14)}</button>`:''}
    ${h.historia&&h.historia!==archivo.epocas.find(([d,f])=>h.inicio>=d&&h.inicio<=f)?.[4]?`<button class="inline" data-story="${h.historia}">${icon('book',16)}${stories.find(t=>t.id===h.historia).titulo}</button>`:''}
    ${contextoHistorico(h)}
    <h3 class="subhead">${!h.ids.length?'Fuentes del acontecimiento':g.identidadAbierta(h)?'Fichas para contrastar':'En el árbol'}</h3>${h.ids.map(i=>row(i)).join('')}${citation(h.fuente)}${(h.otras||[]).map(citation).join('')}
    </div></article>`;
}
function renderTimeline(){
  const personal=state.filter==='persona',list=personal?g.itinerario(state.id):events;
  $('#actions').innerHTML=tabs([['fotos','Toda la familia'],['persona',P[state.id].nombre]],personal?'persona':'fotos','filter','toggle');
  const current=list.find(h=>h.inicio===state.year&&h.clave===state.evento)||list.find(h=>h.inicio===state.year)||list.find(h=>h.inicio<=state.year&&h.fin>=state.year)||list[0];
  $('#left').innerHTML=`<section class="list timeline card" aria-label="Acontecimientos por año">
    ${list.map(h=>`<button data-event="${events.indexOf(h)}" class="timeitem" aria-pressed="${current===h}">
      <time>${nombreFecha(h)}</time><i></i><img alt="" src="${photos[h.foto].src}"><span><b>${h.titulo}</b><small>${h.lugar?places[h.lugar][0]+' · ':''}${h.certeza}</small></span>${icon('right',16)}
    </button>`).join('')||'<p class="note">Todavía no hay fechas contrastadas para esta ficha. Selecciona «Toda la familia» para consultar los demás acontecimientos.</p>'}
  </section>`;
  if(current){
    $('#sheet').innerHTML='<button data-backtop class="inline return">'+icon('back')+'Volver a la cronología</button>'+eventDetail(current);
    $('#sheet').scrollTop=0;
    const active=$('.timeitem[aria-pressed=true]');
    if(!compact())$('.timeline').scrollTop=active.offsetTop-155;
  } else renderSheet();
}
// El término queda en la URL para volver a la misma selección o compartirla.
function buscadorArchivo(){
  const grid=$('#left .sourcegrid');
  grid.insertAdjacentHTML('beforebegin',`<div class="busca-archivo">
    <label>${icon('search',19)}<input type="search" id="buscar-archivo" placeholder="Nombre, fecha, título o archivo" aria-label="Buscar en ${state.filter}" maxlength="120"></label>
    <span role="status" id="total-archivo"></span>
    <button class="inline" type="button" id="limpiar-archivo" hidden>Borrar búsqueda</button>
  </div>`);
  const campo=$('#buscar-archivo'),limpiar=$('#limpiar-archivo');
  const fichas=[...grid.children].map(card=>{
    const alias=[...card.querySelectorAll('[data-person]')].map(n=>P[n.dataset.person].alias);
    return [card,g.normalizar([card.textContent,...alias].join(' '))];
  });
  function filtrar(){
    const termino=g.normalizar(campo.value);
    const palabras=termino.split(/\s+/);
    const exactas=[],otras=[];
    let total=0;
    for(const [card,contenido] of fichas){
      card.hidden=!palabras.every(p=>contenido.includes(p));
      if(!card.hidden)total++;
      (contenido.includes(termino)?exactas:otras).push(card);
    }
    // Los resultados con el nombre completo deben ser los primeros también al usar Tab.
    grid.append(...exactas,...otras);
    limpiar.hidden=!campo.value;
    $('#total-archivo').textContent=total?total+' de '+fichas.length+' '+state.filter:'Sin coincidencias en esta selección';
  }
  campo.value=state.consulta||'';
  campo.oninput=()=>{state.consulta=campo.value;filtrar();updateHash(true)};
  limpiar.onclick=()=>{campo.value='';campo.oninput();campo.focus()};
  filtrar();
}
function renderDocuments(){
  const docs=archivo.documentos.filter(d=>state.doc==='todo'||d.tipo===state.doc);
  const labels={registro:'Documento',voz:'Testimonio',foto:'Fotografía'};
  document.title=tiposDoc[state.doc]+' · Documentos · Memoria familiar';
  $('#left').innerHTML=`<section class="archive-panel docs">
    <div class="archiveHead">${tabs(Object.entries(tiposDoc),state.doc,'doc')}<p>${docs.length} piezas con enlaces al original y a su historia.</p></div>
    <div class="sourcegrid">${docs.map(d=>{
      const [title,origin,,url]=refs[d.ref];
      return `<article class="card docitem ${d.tipo}">
        <div class="doclabel">${icon(d.tipo==='foto'?'photo':d.tipo==='voz'?'people':'book',17)}${labels[d.tipo]}<span>${d.lugar}</span></div>
        <h2><a href="${url}" rel="noopener noreferrer" target="_blank">${title}</a></h2>${imagenesDeFuente(d.ref)}<p>${d.nota}</p><small>${origin}</small>
        ${archivo.recortes.filter(c=>c.ref===d.ref&&!c.foto).map(c=>`<button class="abrir-recorte doc-recorte" data-recorte="${c.fichero}"><img loading="lazy" alt="${c.pendiente?(c.pregunta||'Identificación pendiente.')+' ':''}${c.pie}" src="${rutaRecorte(c)}"><span class="corner">${icon('expand',16)}</span></button>`).join('')}
        <div class="tags">${d.personas.map(id=>`<button data-person="${id}">${g.etiqueta(id)}</button>`).join('')}</div>
        <div class="doclinks">${externo(url,'Ver original')}<button class="inline" data-story="${d.historia}">Leer historia ${icon('right',14)}</button></div>
      </article>`;
    }).join('')}</div></section>`;
  buscadorArchivo();
}
function renderArchive(){
  $('#sheet').innerHTML='';
  const filter=state.filter==='persona'?'fotos':state.filter;
  $('#actions').innerHTML=tabs([['fotos','Fotos','photo'],['documentos','Documentos'],['fuentes','Fuentes','book']],['documentos','fuentes'].includes(filter)?filter:'fotos','filter','toggle');
  if(filter==='documentos')return renderDocuments();
  if(filter==='fuentes'){
    $('#left').innerHTML=`<section class="sourcegrid">${Object.keys(refs).map(key=>{
      const ids=allIds.filter(i=>P[i].fuentes.includes(key));
      return `<div class="card">${citation(key)}<div class="tags">${ids.map(i=>`<button title="${g.etiqueta(i)}" data-person="${i}">${g.etiqueta(i)}</button>`).join('')}</div></div>`;
    }).join('')}</section>`;
    buscadorArchivo();
    return;
  }
  renderFototeca(filter);
}
function openDialog(kind,content) {
  modeModal=kind;$dialog.className=kind;$dialog.innerHTML=content;
  if(!$dialog.open)$dialog.showModal();
}
const closeButton=glyph('x','Cerrar','data-close','icon close');
function fuentesAnteriores(){
  const imagen=id=>rutaRecorte(archivo.recortes.find(r=>r.fichero===id));
  openDialog('guide anteriores',`<div class="modalhead"><h2 id="modal-heading">La generación anterior</h2>${closeButton}</div>
    <p>¿Quiénes fueron los padres de <strong>Francisco Ramos González</strong> y de <strong>María Antonia Díaz</strong>?</p>
    <p>Aún desconocemos sus nombres. La partida de bautismo de María de los Dolores, hija de la pareja, podría identificar a sus cuatro abuelos. La familia sitúa su nacimiento hacia 1864.</p>
    <button class="indice-antiguo" data-recorte="parroquia-aldea-series">
      <img src="${imagen('parroquia-aldea-series')}" alt="">
      <span>San Nicolás de Tolentino<small>Bautismos y bodas desde 1742</small></span>${icon('expand',16)}
    </button>
    <button class="indice-antiguo" data-recorte="guia-cupo-marzo92">
      <img src="${imagen('guia-cupo-marzo92')}" alt="">
      <span>El cupo militar de 1888<small>Francisco Ramos Díaz · una pista para buscar el bautismo hacia 1869</small></span>${icon('expand',16)}
    </button>
    <button class="indice-antiguo" data-recorte="ramos-firma-1880">
      <img src="${imagen('ramos-firma-1880')}" alt="">
      <span>La firma de 1880<small>Francisco Ramos González · identidad por confirmar</small></span>${icon('expand',16)}
    </button>
    <button class="indice-antiguo" data-recorte="san-nicolas-1911-03-24-concejales">
      <img src="${imagen('san-nicolas-1911-03-24-concejales')}" alt="">
      <span>Los dos Franciscos<small>Boletín del 24 de marzo de 1911</small></span>${icon('expand',16)}
    </button>
    <button class="inline" data-story="antesRamos">${icon('book',17)}Leer la investigación ${icon('right',16)}</button>`);
}
// El tamaño se mide sobre el ancho disponible. Al cambiarlo se conserva el renglón que se está leyendo.
function escalarDocumento(accion,event){
  const lienzo=$dialog.querySelector('.lienzo-recorte');
  if(!lienzo)return;
  const boton=lienzo.querySelector('[data-tamano-recorte]'),imagen=boton.querySelector('img');
  const pagina=imagen.getBoundingClientRect(), marco=lienzo.getBoundingClientRect();
  const actual=Number(boton.dataset.ancho||0);
  if(!pagina.width||!pagina.height)return;
  const puntero=event?.detail>0;
  const x=puntero?event.clientX:marco.left+marco.width/2;
  const y=puntero?event.clientY:marco.top+marco.height/2;
  const px=Math.min(1,Math.max(0,(x-pagina.left)/pagina.width));
  const py=Math.min(1,Math.max(0,(y-pagina.top)/pagina.height));
  const escalas=[0,100,150,200,300,400],paso=escalas.indexOf(actual);
  const ancho=accion==='alternar'?(actual?0:200):accion==='mas'?escalas[Math.min(paso+1,escalas.length-1)]
    :accion==='menos'?escalas[Math.max(0,paso-1)]:accion==='ancho'?100:0;
  boton.dataset.ancho=ancho;
  boton.setAttribute('aria-pressed',String(!!ancho));
  boton.setAttribute('aria-label',ancho?'Mostrar el documento entero':'Ampliar esta zona del documento');
  boton.style.width=ancho?ancho+'%':'';
  lienzo.classList.toggle('con-zoom',!!ancho);
  const nueva=imagen.getBoundingClientRect();
  if(ancho){
    lienzo.scrollLeft+=nueva.left+px*nueva.width-x;
    lienzo.scrollTop+=nueva.top+py*nueva.height-y;
  }else lienzo.scrollTo(0,0);
  const barra=$dialog.querySelector('.escala-documental');
  barra.querySelector('output').textContent=ancho?ancho+' %':'Entero';
  barra.querySelector('[data-escala-doc="menos"]').disabled=!ancho;
  barra.querySelector('[data-escala-doc="mas"]').disabled=ancho===400;
}
function abrirRecorte(fichero,entera=false){
  const desdeAnterior=$dialog.open&&($dialog.classList.contains('anteriores')||!!$dialog.querySelector('[data-generacion]'));
  const c=archivo.recortes.find(x=>x.fichero===fichero);
  if(!c)return;
  const [titulo,origen,,url]=refs[c.ref];
  const src=rutaRecorte(c,entera);
  const relato=stories.find(r=>r.id===(c.historia||archivo.documentos.find(d=>d.ref===c.ref)?.historia));
  openDialog('visor-recorte',`<div class="modalhead"><h2 id="modal-heading">${titulo}</h2>${closeButton}</div>
    <div class="escala-documental" role="group" aria-label="Tamaño del documento">
      <button data-escala-doc="menos" aria-label="Reducir documento" disabled>${icon('minus',17)}</button>
      <output aria-live="polite">Entero</output>
      <button data-escala-doc="mas" aria-label="Ampliar documento">${icon('plus',17)}</button>
      <button data-escala-doc="ancho">Al ancho</button>
      <button data-escala-doc="entero">Ajustar</button>
    </div>
    <div class="lienzo-recorte" tabindex="0" aria-label="${entera?'Página completa':'Recorte'} de ${origen}">
      <button data-tamano-recorte aria-pressed="false" aria-label="Ampliar esta zona del documento"><img draggable="false" src="${src}" alt="${c.pie}"></button>
    </div>
    <div class="credits">${preguntaDeIdentidad(c)}<p>${c.pie}</p>
      ${paginaGuardada(c.fichero,entera)}
      <p class="creditline">${externo(url,origen)}</p>
      ${desdeAnterior?`<button class="inline" data-generacion>${icon('left',16)} Volver a la generación anterior</button>`:relato?`<button class="inline" data-story="${relato.id}">${icon('book',16)} ${relato.titulo}</button>`:''}
      <div class="tags">${c.personas.map(id=>`<button data-person="${id}">${g.etiqueta(id)}</button>`).join('')}</div>
    </div>`);
  $dialog.scrollTop=0;
  $dialog.querySelector('.close')?.focus({preventScroll:true});
}
function preguntaDeIdentidad(c,enFoto=false){
  if(!c?.pendiente)return '';
  return `<strong${enFoto?' class="autor-pendiente"':''}>${c.pregunta||'Identificación pendiente'}</strong>`;
}
function estadoIdentificacion(p){
  return p.tipo==='Recorte'?preguntaDeIdentidad(archivo.recortes.find(c=>c.fichero===p.id),true):'';
}
function showPhoto(id){
  const ph=photos[id];
  const linked=id==='magisterio-aldea'?['ramos','bibiano']:allIds.filter(i=>P[i].fotos.includes(id));
  currentPhoto=album.indexOf(id);
  const licenceUrl={'CC BY-NC 4.0':'https://creativecommons.org/licenses/by-nc/4.0/deed.es','CC BY 4.0':'https://creativecommons.org/licenses/by/4.0/deed.es','CC BY 2.0':'https://creativecommons.org/licenses/by/2.0/deed.es','CC BY-SA 3.0':'https://creativecommons.org/licenses/by-sa/3.0/deed.es','CC BY-SA 3.0 ES':'https://creativecommons.org/licenses/by-sa/3.0/es/deed.es','CC BY-NC 4.0':'https://creativecommons.org/licenses/by-nc/4.0/deed.es','CC BY-SA 2.0':'https://creativecommons.org/licenses/by-sa/2.0/deed.es','CC0 1.0':'https://creativecommons.org/publicdomain/zero/1.0/deed.es','CC BY 3.0':'https://creativecommons.org/licenses/by/3.0/deed.es','CC BY-SA 4.0':'https://creativecommons.org/licenses/by-sa/4.0/deed.es','Dominio público':'https://creativecommons.org/publicdomain/mark/1.0/deed.es'}[ph.licencia];
  const nav=album.length>1;
  const paginaFuente=ph.paginaPdf?ph.url.replace(/#page=\d+$/,'#page='+ph.paginaPdf):ph.url;
  openDialog('viewer',`<div class="photoframe">
    <img src="${ph.src}" alt="${ph.titulo}">
    ${closeButton}
    ${nav?`${glyph('left','Foto anterior','data-step="-1"','icon prev')}${glyph('right','Foto siguiente','data-step="1"','icon next')}
      <span class="position">${currentPhoto+1} / ${album.length}</span>`:''}
    </div><div class="credits">
    <small>${ph.soloContexto?(ph.tipo==='Del lugar'?'Contexto geográfico':'Contexto histórico'):ph.tipo} · ${ph.fecha}</small><h2 id="modal-heading">${ph.titulo}</h2>
    ${estadoIdentificacion(ph)}<p>${ph.texto}</p>
    ${ph.tipo==='Recorte'?`<button class="inline" data-recorte="${id}">${icon('expand',16)} Leer el recorte a mayor tamaño</button>${paginaGuardada(id)}`:''}
    <p class="creditline">${ph.autor} · ${ph.pagina||ph.historia==='despedida'?externo(paginaFuente,ph.pagina||'Libro original · pág. 71'):id==='mary'||ph.publicacion?externo(ph.publicacion||refs.tarjeta[3],'Artículo')+' · '+externo(ph.url,'Imagen original'):externo(ph.url,'Wikimedia Commons')} · ${licenceUrl?externo(licenceUrl,ph.licencia):ph.licencia}</p>
    ${(ph.otrasFuentes||[]).map(ref=>`<p class="creditline">También en ${externo(refs[ref][3],refs[ref][1])}</p>`).join('')}
    ${ph.historia?`<button class="inline" data-story="${ph.historia}">${stories.find(r=>r.id===ph.historia).titulo} →</button>`:''}
    ${archivo.anden.includes(id)?'<button class="inline" data-story="anden">Leer sobre el Andén Verde →</button>':''}
    ${id==='cafe-agaete'?'<button class="inline" data-story="cartero">Papá Juan y el camino del cartero →</button>':''}
    ${id==='puerto-habana-1921'?'<button class="inline" data-story="cuarentena">El barco de Faustina →</button>':''}
    ${id==='mary'?'<button class="inline" data-story="mary">Leer la historia de Maruca →</button>':''}
    ${linked.length?`<h3 class="subhead">${id==='mary'?'Familia de Maruca':ph.historia==='despedida'?'Familia de Ana y Antonio':id==='magisterio-aldea'?'Francisco y Bibiano en la fotografía':'Fichas relacionadas con este lugar o época'}</h3><div class="tags">${linked.map(i=>`<button data-person="${i}">${g.nombre(i)}</button>`).join('')}</div>`:''}
    </div>`);
  $dialog.scrollTop=0;
  $('.close').focus({preventScroll:true});
}
function seePhoto(id) {
  if(state.v==='arbol')album=P[state.id].fotos.slice();
  else if(state.v==='historias')album=stories.find(r=>r.id===state.story).fotos.slice();
  else if(state.v!=='archivo')album=allPhotos.slice();
  if(!album.includes(id))album=[id];
  showPhoto(id);
}
function advance(n) {showPhoto(album[(currentPhoto+n+album.length)%album.length])}
function search(titulo='Buscar persona',elegir=null,nota='',omitir='',soloFamilia=false) {
  if(!elegir&&explorador.activo())return explorador.buscarPar();
  openDialog('lookup',`<div class="modalhead"><h2 id="modal-heading">${titulo}</h2>${closeButton}</div>
    ${nota?`<p class="texto-busqueda">${nota}</p>`:''}
    <label class="searchbox">${icon('search',21)}<input id="q" type="search" placeholder="Nombre, apellido o apodo" aria-label="Nombre, apellido o apodo" autocomplete="off"></label>
    <div id="matches" aria-live="polite"></div>`);
  const q=$('#q');
  function filter(){
    const ids=g.buscar(q.value).filter(i=>i!==omitir&&(!P[i].ramaEnEstudio||(!soloFamilia&&q.value.trim())));
    $('#matches').innerHTML=ids.map(i=>row(i,P[i].ramaEnEstudio?'Archivo · La Isleta, 1920 · Sin parentesco demostrado':[P[i].alias,P[i].fecha].filter((v,j,arr)=>v&&v!==P[i].nombre&&!(j===0&&arr[1]&&v.toLowerCase().includes(arr[1].toLowerCase()))).join(' · '))).join('')||'<p class="note">No hay coincidencias en las fichas públicas. Prueba con otro apellido o apodo.</p>';
    $('#matches').scrollTop=0;
  }
  if(elegir)$('#matches').onclick=e=>{
    const b=e.target.closest('[data-person]');
    if(b){e.stopPropagation();elegir(b.dataset.person)}
  };
  q.oninput=filter;filter();q.focus();
  q.onkeydown=e=>{
    if(e.key==='Enter'||e.key==='ArrowDown'){
      e.preventDefault(); const top=$('#matches button');
      if(top)e.key==='Enter'?top.click():top.focus();
    }
  };
}
function help() {
  openDialog('guide',`<div class="modalhead"><h2 id="modal-heading">Cómo leer el árbol</h2>${closeButton}</div>
   ${legend()}<p>Las generaciones se leen de arriba abajo. La línea que sale de una pareja reúne a sus hijos. El trazo discontinuo une hermanos. Un asterisco señala un apellido deducido de la familia que todavía falta confirmar.</p>
   <p>En «Mi familia» elige quién eres para centrar el árbol en tus parientes. Puedes cambiar de ficha o volver a «Explorar». Para ver cómo se unen dos personas pulsa «Comparar» y selecciónalas en el árbol, en la lista o en el buscador.</p>
   <p>Selecciona un nombre para abrir su ficha. Los recuadros discontinuos abren las ramas. Bajo Faustina, «6 hijos» abre las seis fichas de los Sánchez Ramos. En «Los cuatro abuelos» se ven las dos familias de sus padres. La rama de Paco y Ana María se abre con «12 hijos». La lista recoge todas las fichas públicas.</p>
   <p>Arrastra el fondo para moverte. Para acercar la vista usa los botones, dos dedos o Ctrl y la rueda. Con el teclado puedes usar las flechas, + y −. Pulsa / para buscar y Esc para volver.</p>
   <p>Los años con «?» son provisionales. Las fechas alternativas conservan discrepancias entre fuentes. Las fotos de época y de lugares son imágenes de contexto.</p>
   <p>El árbol sigue en investigación. Algunas relaciones proceden del testimonio familiar o de un árbol colaborativo y están pendientes de contrastar con las partidas.</p>`);
}
// El mapa y los puntos comparten la misma proyección. Solo se amplía la
// geometría de la costa. El tamaño de los rótulos se mide en píxeles de pantalla.
let mapFrame=null, direction=null;
function positionMarkers(){
  if(!mapFrame)return;
  const {s,x,y,w}=mapFrame;
  const arrow=$('#crossing');
  arrow.hidden=!direction||s<2.4;
  if(direction){
    arrow.style.left=(x+direction.x*s)+'px';
    arrow.style.top=(y+direction.y*s)+'px';
    arrow.style.transform='translate(-50%,-50%) rotate('+direction.angle+'rad)';
  }
  document.querySelectorAll('#markers .pin').forEach(pin=>{
    const [,lon,lat]=places[pin.dataset.place];
    const left=x+(lon+180)*s;
    pin.style.left=left+'px';
    pin.style.top=(y+(90-lat)*s)+'px';
    const margin=Math.min(w/2,pin.offsetWidth/2+6);
    const shift=left<0||left>w?0:Math.min(w-margin,Math.max(left,margin))-left;
    pin.style.setProperty('--label-shift',shift+'px');
  });
}
function rutaInglesa(){
  return `<button class="inline" data-uk>${icon('globe',16)}La Aldea y Londres en el mapa</button>`;
}
function renderAtlas() {
  const y=state.year;
  $('#actions').innerHTML=`<button class="control float" data-area="mundo">Mundo</button><button class="control float" data-area="ruta">Atlántico</button><button class="control float" data-area="cuba">Cuba</button><button class="control float" data-area="isla">Gran Canaria</button>`;
  $('#left').innerHTML=`<section class="card stage atlas-panel">
   <div class="scrub"><div class="yearpick">${glyph('left','Año con datos anterior','data-year="-1"')}<output id="yearLabel">${y}</output>${glyph('right','Siguiente año con datos','data-year="1"')}</div>
    <div class="rangebox"><input type="range" id="year" min="${desde}" max="${hasta}" value="${y}" aria-label="Año del atlas">
      <div class="marks">${fechas.map(yr=>`<i style="left:${(yr-desde)*100/(hasta-desde)}%"></i>`).join('')}</div><span>${desde}</span><span>${hasta}</span></div>
   </div>
   <div class="ocean"><div id="map" class="canvas" tabindex="0" role="group" aria-label="Mapa de acontecimientos">
    <svg id="coasts" viewBox="0 0 360 180" preserveAspectRatio="none" aria-hidden="true">
      <path class="land" transform="translate(180 90)" d="${land}"/>
      <path class="route"/>
    </svg>
    <span class="geolabel" id="atlantic" aria-hidden="true">Océano Atlántico</span>
    <span class="geolabel" id="gc" aria-hidden="true">Gran Canaria</span>
    <span class="geolabel" id="cu" aria-hidden="true">Cuba</span>
    <span id="crossing" aria-hidden="true"></span>
    <div id="markers"></div></div>
    <div class="maptools">${zoomBar()}</div></div>
    <div class="mapfooter"><span>Lugares aproximados · Los arcos indican origen y destino.</span>${externo('https://www.naturalearthdata.com/','Natural Earth')}</div>
  </section>`;
  const map=$('#map');
  surface=viewport(map,null,{w:360,h:180,limit:1300},10,(s,x,y,base)=>{
    const w=map.clientWidth,h=map.clientHeight;
    mapFrame={s,x,y,w};
    $('#coasts').setAttribute('viewBox',[-x/s,-y/s,w/s,h/s].join(' '));
    for (const [k,u,v,min,max] of [['#atlantic',132,62,4.5,17],['#gc',164.399,62.12,560,5000],['#cu',101.9,68.27,43,330]]){
      const label=$(k);
      label.hidden=s<min||s>max;
      label.style.left=(x+u*s)+'px';
      label.style.top=(y+v*s)+'px';
    }
    positionMarkers();
    $('.level').textContent=(s/base).toFixed(s/base>10?0:1)+'×';
  });
  const slider=$('#year');
  if(state.rutaUK) {
    $('.scrub').innerHTML=`<b>La Aldea y Londres</b><button class="branch-link" data-finruta>Volver a los años</button>`;
    $('#meta').textContent='La estancia de Pepito en Londres sigue sin fecha.';
  } else slider.oninput=()=>setYear(+slider.value,true);
  showMapYear();area('ruta');
}
function area(key) {
  const W=$('#map').clientWidth,H=$('#map').clientHeight;
  document.querySelectorAll('[data-area]').forEach(n=>n.setAttribute('aria-pressed',String(n.dataset.area===key)));
  if(key==='mundo')surface.fit();
  if(key==='ruta'&&state.rutaUK)surface.reveal(171,51,0,0,true,Math.min(W/43,H/39));
  else if(key==='ruta')surface.reveal(138,61,0,0,true,Math.min(W/115,H/61));
  if(key==='cuba')surface.reveal(100.48,68.52,0,0,true,Math.min(W/13,H/6.4));
  if(key==='isla')surface.reveal(164.399,62.04,0,0,true,Math.min(W/.83,H/.61));
}
function setYear(year,replace=false) {
  state.year=year;state.evento='';updateHash(replace);$('#year').value=year;atlasPoint=null;showMapYear();
}
function showMapYear() {
  const y=state.year,uk=state.rutaUK;
  if(!uk)$('#yearLabel').textContent=y;
  const filtered=uk?[]:g.porAnio(y),pins=uk?new Map([['aldea',[]],['londres',[]]]):g.gruposMapa(y);
  const from=uk?'aldea':y===1915?'aldea':y===1928?'habana':null;
  const to=uk?'londres':y===1915?'habana':'aldea';
  if(from&&!pins.has(from))pins.set(from,pins.get(to)||[]);
  if(!pins.has(atlasPoint))atlasPoint=null;
  const xy=k=>[180+places[k][1],90-places[k][2]];
  let route='';
  direction=null;
  if(from){
    const [a,b]=xy(from),[c,d]=xy(to);
    const [u,v]=uk?[158,45]:[132,39];
    route=`M${a},${b} Q${u},${v} ${c},${d}`;
    direction={x:(a+2*u+c)/4,y:(b+2*v+d)/4,angle:Math.atan2(d-b,c-a)};
  }
  $('#coasts .route').setAttribute('d',route);
  $('#markers').innerHTML=[...pins].map(([key])=>{
    return `<button class="pin ${key==='habana'?'cuba':''}" data-place="${key}" aria-label="${places[key][0]}" aria-pressed="${key===atlasPoint}"><i></i><b>${places[key][0]}</b></button>`;
  }).join('');
  positionMarkers();
  if(uk){
    const origen=atlasPoint==='aldea';
    const h={inicio:'Sin fecha',fin:'Sin fecha',certeza:'Testimonio',ids:origen?['marcos','pedroO','bibiano']:['marcos','carmela'],
      titulo:origen?'Los embarques de La Aldea':'El Londres de Pepito',foto:origen?'ingles8':'mercado',
      texto:origen?'La familia vincula a Pedro con la exportación y a don Juan con la gestión del tomate en el almacén. Aquí se ve el muelle del pueblo. La línea del mapa une los dos lugares del relato. Se desconoce el itinerario exacto.':'Marcos Sánchez Ojeda vivió en Londres para atender el negocio de tomates de su familia. Recordaba los muelles y el mercado de Covent Garden. El año 1940 es la fecha de esta fotografía. Se desconoce en qué años estuvo allí Pepito.',
      fuente:'pepito',otras:origen?['casaAldea','muelle34']:['westIndia','mercadoIWM']};
    $('#sheet').innerHTML=`<div class="yearhead"><div class="tags">${[...pins.keys()].map(k=>`<button data-place="${k}" aria-pressed="${k===(atlasPoint||'londres')}">${places[k][0]}</button>`).join('')}</div>
    <button class="inline" data-story="pepito">Leer la historia de Pepito ${icon('right',14)}</button></div>${eventDetail(h,false)}`;
    $('#sheet').scrollTop=0;return;
  }
  const list=[...(atlasPoint?pins.get(atlasPoint):filtered)].sort((a,b)=>b.inicio-a.inicio);
  const caption=from?places[from][0]+' → '+places[to][0]:atlasPoint?places[atlasPoint][0]:'Acontecimientos';
  const empty=`<div class="sheetbody"><h2>Sin datos para ${y}</h2><p class="note">El archivo no acredita dónde estaba la familia ese año.</p></div>`;
  const nearby=fechas.slice().sort((a,b)=>Math.abs(a-y)-Math.abs(b-y)).slice(0,3).sort((a,b)=>a-b);
  $('#sheet').innerHTML=`<div class="yearhead"><div class="eyebrow">${y} · ${caption}</div>
   ${rutaInglesa()}
   ${atlasPoint?'<button class="inline" data-place="">Ver todos los lugares</button>':''}
   <div class="tags">${(filtered.length?['1915','1920','1927','1928','1966','1968','1971']:nearby).map(t=>`<button data-exact="${t}" aria-pressed="${+t===y}">${t}</button>`).join('')}</div>
   ${filtered.length>1&&!atlasPoint?`<div class="tags">${[...pins.keys()].map(k=>`<button data-place="${k}">${places[k][0]}</button>`).join('')}</div>`:''}
   ${filtered.length&&!pins.size?'<p>Sin ubicación precisa para el mapa.</p>':''}</div>
   ${list.length?list.map(h=>eventDetail(h,false)).join(''):empty}`;
  $('#sheet').scrollTop=0;
}

async function share(btn){
  const abrir=state.v==='arbol'&&!state.raiz&&state.r==='general'&&state.mode==='arbol'&&abiertas.size;
  const url=location.href.split('#')[0]+(abrir?'#arbol/'+state.id+'/general/arbol/abrir='+[...abiertas].join(','):hashFor(state));
  try{
    await navigator.clipboard.writeText(url);
    btn.innerHTML=icon('check');$('#status').textContent='Enlace copiado';
    const toast=document.createElement('span');toast.className='toast';toast.textContent='Enlace copiado';
    document.body.append(toast);
    setTimeout(()=>{toast.remove();btn.innerHTML=icon('link')},1800);
  }catch{
    openDialog('guide',`<div class="modalhead"><h2 id="modal-heading">Enlace a la ficha</h2>${closeButton}</div><input id="url" aria-label="Enlace a la ficha" readonly>`);
    $('#url').value=url;$('#url').select();
  }
}
function selectEvent(i) {
  const h=events[i], same=state.v==='tiempo';
  change({v:'tiempo',year:h.inicio,evento:h.clave,filter:same&&(state.filter!=='persona'||h.ids.includes(state.id))?state.filter:'fotos'},true);
}
function pickFromMenu(v) {
  if(v==='arbol'&&state.r==='general'&&!estaVisible(state.id))state.r=g.ramaDe(state.id);
  if(v==='archivo'&&state.filter==='persona')state.filter='fotos';
  if(v!=='archivo'&&state.filter==='album')state.filter='fotos';
  change({v});
}
document.addEventListener('click',e=>{
  if(e.target===$dialog){
    const r=$dialog.getBoundingClientRect();
    if(e.clientX<r.left||e.clientY<r.top||e.clientX>r.right||e.clientY>r.bottom)$dialog.close();
    return;
  }
  const b=e.target.closest('button, a[data-person], a[data-story], a[data-recorte], a[data-zoomphoto]');
  if(!b)return;
  if(b.tagName==='A'){
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;
    e.preventDefault();
  }
  const d=b.dataset;
  if('close' in d)return $dialog.close();
  if('generacion' in d)return fuentesAnteriores();
  if(explorador.manejar(d))return;
  if('uk' in d||'finruta' in d){atlasPoint=null;return change({v:'atlas',rutaUK:'uk' in d,id:'marcos',r:'ojeda'});}
  if(d.story)return change({v:'historias',story:d.story});
  if('indice' in d){
    $('#sheet').scrollIntoView({block:'start'});
    return $('#buscar-relatos')?.focus({preventScroll:true});
  }
  if('ancestros' in d)return abrirAncestros(d.ancestros||state.id);
  if('familiaRaiz' in d)return change({r:g.ramaDe(state.raiz),id:state.raiz,mode:'arbol'});
  if(d.view)return pickFromMenu(d.view);
  if(d.mode){
    const r=state.raiz||d.mode==='arbol'&&state.r==='general'&&!estaVisible(state.id)?g.ramaDe(state.id):state.r;
    return change({mode:d.mode,r});
  }
  if('veralbum' in d)return change({v:'archivo',filter:'album'});
  if('veranden' in d)return change({v:'archivo',filter:'anden'});
  if('doce' in d)return change({v:'arbol',id:'ana',r:'barrionuevo',mode:'arbol'});
  if('doble' in d)return change({v:'arbol',id:'estela',r:'doble',mode:'arbol'});
  if('volverRama' in d){
    const anterior=history.state?.anterior;
    if(anterior){
      history.replaceState(anterior.estado,'',anterior.hash);
      restore();
    }
    return;
  }
  if(d.nivel)return alternarGrupo(d.nivel,b);
  if(d.ramaNodo)return abrirRama(d.ramaNodo,d.person);
  if(d.branch)return branch(d.branch);
  if(d.person){
    const fromGraph=!!b.closest('#graph');
    // Un toque selecciona sin salir del gráfico. Para leer, usar Ver ficha
    // o tocar de nuevo a la persona seleccionada.
    if(fromGraph)return pick(d.person,!expanded&&state.id===d.person,true);
    return pick(d.person,true,fromGraph);
  }
  if(d.tab){
    tab=d.tab;renderSheet();
    if(compact())$('#sheet').scrollIntoView({block:'start'});
    if(e.detail===0)$('#sheet [aria-pressed=true][data-tab]')?.focus({preventScroll:true});
    return;
  }
  if(d.pic){
    pic=+d.pic;renderSheet();
    if(e.detail===0)$('#sheet [aria-pressed=true][data-pic]')?.focus({preventScroll:true});
    return;
  }
  if(d.recorte)return abrirRecorte(d.recorte,'entera' in d);
  if('tamanoRecorte' in d)return escalarDocumento('alternar',e);
  if(d.escalaDoc)return escalarDocumento(d.escalaDoc);
  if(d.zoomphoto)return seePhoto(d.zoomphoto);
  if(d.step)return advance(+d.step);
  if(d.filter)return change({filter:d.filter,fotoTexto:'',consulta:''});
  if(d.doc)return change({doc:d.doc});
  if(d.zoom==='fit')return state.v==='atlas'?area('ruta'):surface.fit();
  if(d.zoom)return surface.zoom(d.zoom==='in'?1.25:.8);
  if('event'in d)return selectEvent(+d.event);
  if('copy'in d)return share(b);
  if('backtop'in d)return window.scrollTo(0,0);
  if(d.map){atlasPoint=null;return change({v:'atlas',year:+d.map});}
  if(d.area)return area(d.area);
  if('place'in d){atlasPoint=d.place;showMapYear();if(compact())$('#sheet').scrollIntoView({block:'start'});return;}
  if(d.exact){setYear(+d.exact);area('ruta');return;}
  if(d.year){
    const i=+d.year;
    const dest=i===1?fechas.find(y=>y>state.year):fechas.slice().reverse().find(y=>y<state.year);
    setYear(dest??(i===1?fechas[0]:fechas.at(-1)));
  }
});
document.addEventListener('keydown',e=>{
  if($dialog.open){
    if(modeModal==='visor-recorte'&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&['+','=','-','0'].includes(e.key)){
      e.preventDefault();
      return escalarDocumento(e.key==='-'?'menos':e.key==='0'?'entero':'mas');
    }
    if(modeModal==='viewer'&&['ArrowRight','ArrowLeft'].includes(e.key))advance(e.key==='ArrowRight'?1:-1);
    if(modeModal==='lookup'&&e.target.matches('.personrow')&&['ArrowDown','ArrowUp'].includes(e.key)){
      e.preventDefault();
      (e.key==='ArrowDown'?e.target.nextElementSibling:(e.target.previousElementSibling||$('#q')))?.focus();
    }
    return;
  }
  if(e.key==='Escape'){
    if(explorador.activo())explorador.cancelar();
    else if(expanded)setExpanded(false);
    else if(state.r!=='general'&&state.v==='arbol')branch('general');
  }
  if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.target.matches('input,select')){e.preventDefault();search();}
});
function restore(){
  explorador.cancelar();
  state=readState();tab='historia';pic=0;expanded=false;atlasPoint=null;
  if($dialog.open)$dialog.close();
  render();
}
window.addEventListener('popstate',restore);
let resizeTimer,previousWidth=innerWidth;
window.addEventListener('resize',()=>{
  clearTimeout(resizeTimer);
  resizeTimer=setTimeout(()=>{
    if(previousWidth===innerWidth&&compact())return;
    previousWidth=innerWidth;
    if($('#graph')) buildGraph();
    if($('#map'))renderAtlas();
  },120);
});
if(!location.hash&&explorador.inicial())Object.assign(state,explorador.inicial());
$('#search').onclick=()=>search();
$('#help').onclick=help;
document.querySelectorAll('[data-icon]').forEach(n=>n.outerHTML=icon(n.dataset.icon,20));
render();

function miniEsquema(r){
  const nombres=r.esquema.ramas.flatMap(([,a,b])=>[a,b]);
  return `<i class="sello-relato sello-${r.id}" aria-hidden="true">${icon('tree',21)}
    <em>${nombres.map(id=>`<i>${P[id].nombre[0]}</i>`).join('')}</em></i>`;
}
function esquemaRelato(r){
  const {titulo,ramas}=r.esquema;
  if(r.esquema.columnas){
    const ficha=id=>`<button ${id==='faustina'?'class="rama-faustina" ':''}data-person="${id}" title="Ver ficha de ${g.etiqueta(id)}">
      <b>${P[id].nombreFamiliar||P[id].nombre}</b><small>${g.apellidosVisibles(id)}</small></button>`;
    return `<section class="esquema-relato dos-familias" aria-label="${titulo}">
      <h3>${icon('tree',18)} ${titulo}</h3>
      <div>${[0,1].map(i=>`<section>${ficha(ramas[0][i+1])}
        <h4>${i?'Padre de Isa':'Madre de Diego'}</h4>${ficha(ramas[1][i+1])}
        <h4>${i?'Abuelos paternos':'Abuelos maternos'}</h4>${ramas[i+2].slice(1).map(ficha).join('')}</section>`).join('')}</div>
      <footer><button data-branch="primos">${icon('tree',15)} Ver en el árbol</button>
        <button data-ver-relacion="diego,isabel">${icon('comparar',15)} Comparar</button></footer>
    </section>`;
  }
  return `<section class="esquema-relato" aria-label="${titulo}">
    <h3>${icon('tree',18)} ${titulo}</h3>
    ${ramas.map(([rotulo,...ids])=>`<div class="vinculo-relato">
      <h4>${rotulo}</h4>
      <div>${ids.map(id=>`<button data-person="${id}" title="Ver ficha de ${g.etiqueta(id)}">
        <b>${P[id].nombreFamiliar||P[id].nombre}</b>${P[id].apellidos?`<small>${P[id].apellidos}</small>`:''}</button>`).join('')}</div></div>`).join('')}
    </section>`;
}
function storyButton(r) {
  return `<button data-story="${r.id}" class="storylink" ${state.v==='historias'&&state.story===r.id?'aria-current="page"':''}>
    ${r.esquema?miniEsquema(r):`<img loading="lazy" alt="" src="${photos[r.fotos[0]].src}">`}
    <span><b>${r.titulo}</b> <small>${r.fecha}</small></span>${icon('right',16)}</button>`;
}
function contrasteDocumental(){
  const rotulos={documentado:'Coincidencia documental',probable:'Relación probable',pendiente:'Por verificar',familiar:'Testimonio familiar'};
  return `<section class="contraste"><h3>Qué sabemos de cada maestro</h3>
    <p>El maestro Juan Ríos Martín y su hijo Juan Antonio compartían los dos apellidos. La edad de Juan Antonio permite descartar que fuera el interino de 1946.</p>
    ${archivo.cotejos.map(c=>`<details class="${c.estado}"><summary><span>${rotulos[c.estado]}</span>${c.titulo}</summary>
      <p>${c.texto}</p>${c.fuentes.map(k=>citation(k)).join('')}</details>`).join('')}</section>`;
}
function tablaDeNombres({titulo,cabeceras,filas,nota,columnaFicha='En casa'}){
  return `<section class="nombres-prensa">
    <h3>${titulo}</h3>
    <table aria-label="${titulo}">
      <thead><tr>${cabeceras.map(([t,ref])=>`<th scope="col">${externo(refs[ref][3],t.replace(' · ','<br>'))}</th>`).join('')}
        <th scope="col">${columnaFicha}</th></tr></thead>
      <tbody>${filas.map(([id,apodo,...nombres])=>`<tr>
        ${nombres.map(n=>`<td>${n}</td>`).join('')}
        <th scope="row"><a class="mencion" data-person="${id}" href="${hashFor(destinoFicha(id))}"
          aria-label="${apodo}, ver ficha de ${g.etiqueta(id)}">${apodo} ${icon('right',14)}</a></th>
      </tr>`).join('')}</tbody>
    </table>
    <p>${nota}</p>
  </section>`;
}
function cotejoListas({titulo,ayuda,nombres,filas,miniaturas=false,encabezado='Año',criterio=''}){
  const edades=criterio==='edad';
  const fechaBreve=fecha=>miniaturas?fecha.replace(/ de (\w{3})\w+(?: de )?/," $1. ").trim():fecha;
  const celdas=([fecha,...campos])=>campos.map(([texto,id],i)=>{
    const pieza=miniaturas&&archivo.recortes.find(x=>x.fichero===id);
    const muestra=pieza?`<img loading="lazy" src="${rutaRecorte(pieza)}" alt="">`:'';
    const etiqueta=edades?`${fecha} en ${nombres[i]} · ${texto}${/^\d+$/.test(texto)?' años':''}. Abrir padrón`:miniaturas?`${fecha} · ${nombres[i]} · ${texto}. Abrir documento`:`Leer el número ${texto} de ${nombres[i]} en ${fecha}`;
    return `<td><button data-recorte="${id}" aria-label="${etiqueta}">${muestra}${texto} ${pieza||edades?'':icon('book',15)}</button></td>`;
  }).join('');
  return `<section class="serie-boletin${miniaturas?' cotejo-manuscrito':edades?' edades-padron':''}">
    <h3>${titulo}</h3>
    <p>${ayuda}</p>
    <table aria-label="${titulo}">
      <thead><tr><th scope="col">${encabezado}</th>${nombres.map(n=>`<th scope="col">${n}</th>`).join('')}</tr></thead>
      <tbody>${filas.map(fila=>`<tr><th scope="row">${fechaBreve(fila[0])}</th>${celdas(fila)}</tr>`).join('')}</tbody>
    </table>
  </section>`;
}
function trayectoriaDocente(r,narrar,muestras){
  const porRef=new Map(muestras.map(c=>[c.ref,c]));
  const etapas=r.carrera.map(([fecha,titulo,relato,fuentes])=>{
    const copia=fuentes.split(' ').map(k=>recorte(porRef.get(k))).join('');
    return `<section class="etapa-docente"><span class="fecha-docente">${fecha}</span><h4>${titulo}</h4>
        <p>${narrar(relato)}</p>${copia}</section>`;
  }).join('');
  return `<section class="trayectoria-docente" aria-label="Trayectoria documentada">
    <h3>De la Gaceta al aula</h3>
    <p>En estos recortes se puede seguir a don Juan desde las oposiciones hasta el escalafón. La hoja de servicios personal sigue pendiente de localizar.</p>
    <section class="contraste"><h3>Las pistas del archivo</h3>
      ${r.consultas.map(([titulo,nota,fuentes])=>`<details class="documentado"><summary>${titulo}</summary><p>${nota}</p>${fuentes.split(' ').map(citation).join('')}</details>`).join('')}
    </section>
    ${etapas}
    <button class="inline" data-story="padresBibiano">Pedro y María Dolores, los padres de Papá Juan ${icon('right',15)}</button>
    <button class="inline" data-story="sancion">La suspensión y el regreso al aula ${icon('right',15)}</button>
    <button class="inline" data-story="dolores">María Dolores intercede por su hijo ${icon('right',15)}</button>
    <button class="inline" data-story="excursion">Los recuerdos de un alumno ${icon('right',15)}</button>
  </section>`;
}
function crearIndiceHistorias(r) {
  const panel=$('#sheet');
  panel.innerHTML=`<header class="cabecera-indice">
    <div><h2>Índice de historias</h2><small id="cuenta-relatos" role="status"></small></div>
    <div class="busca-historias">${icon('search',18)}
      <input id="buscar-relatos" aria-label="Buscar en las historias" type="search" autocomplete="off" maxlength="100"
        placeholder="Persona, lugar, año o fuente" aria-controls="lista-relatos">
      ${glyph('x','Borrar búsqueda de historias','id="borrar-relatos"')}
    </div>
    <button class="inline volver-lectura" data-story="${r.id}">${icon('left',15)}Volver al relato</button>
  </header><div id="lista-relatos"></div>`;
  const campo=$('#buscar-relatos'), borrar=$('#borrar-relatos'), lista=$('#lista-relatos');
  campo.value=state.buscaRelato||'';
  function mostrar(alAbrir=false) {
    const filtro=campo.value.trim();
    const seleccion=g.buscarRelatos(filtro);
    borrar.hidden=!campo.value;
    $('#cuenta-relatos').textContent=filtro?seleccion.length+' de '+stories.length:stories.length+' relatos';
    lista.innerHTML=seleccion.length?seleccion.map(storyButton).join(''):
      '<p class="sin-historias">Ningún relato coincide con la búsqueda. Prueba con un apellido o un año.</p>';
    const actual=lista.querySelector('[aria-current=page]'), primero=lista.firstElementChild;
    const anterior=actual?.previousElementSibling;
    // Si estamos leyendo un resultado, las flechas recorren solo la selección.
    const dentro=!!(actual&&filtro), orden=dentro?seleccion:stories;
    const i=orden.indexOf(r), total=orden.length, antes=orden[(i+total-1)%total], despues=orden[(i+1)%total];
    $('#actions .count').textContent=(i+1)+' / '+total;
    $('#actions .count').title=dentro?'Relatos de la búsqueda':'Todos los relatos';
    for(const [boton,historia] of [[$('#acciones-anterior'),antes],[$('#acciones-siguiente'),despues]]) {
      boton.dataset.story=historia.id;
      boton.disabled=total===1;
    }
    const siguiente=$('#left .nextstory');
    siguiente.hidden=total===1;
    siguiente.innerHTML=total>1?`<small>${dentro?'Siguiente resultado':'Siguiente historia'}</small>${storyButton(despues)}`:'';
    panel.scrollTop=alAbrir&&anterior?Math.max(0,anterior.offsetTop-primero.offsetTop):0;
    if(!alAbrir) {
      state.buscaRelato=filtro;
      updateHash(true);
    }
  }
  function limpiar(){campo.value='';mostrar();campo.focus({preventScroll:true});}
  borrar.addEventListener('click',limpiar);
  campo.addEventListener('input',()=>mostrar());
  campo.addEventListener('keydown',e=>{
    if(e.isComposing)return;
    const primero=lista.querySelector('.storylink');
    if(e.key==='Escape'&&campo.value){e.preventDefault();e.stopPropagation();limpiar();}
    if(e.key==='Enter'&&primero){e.preventDefault();primero.click();}
    if(e.key==='ArrowDown'&&primero){e.preventDefault();primero.focus();}
  });
  mostrar(true);
}
function renderStories(){
  const r=stories.find(t=>t.id===state.story);
  const [a,b]=r.fotos.map(k=>photos[k]);
  const contiguas=[...Object.values(r.juntoAlParrafo||{}),...(r.compararFotos?.fotos||[]),...(r.serieFotos?.fotos||[])];
  const recortesDelTexto=Object.values(r.piezas||{}).flat();
  if(r.cotejoListas)for(const [, ...campos] of r.cotejoListas.filas)
    recortesDelTexto.push(...campos.map(([,rec])=>rec));
  const galeria=r.fotos.slice(2).filter(id=>!r.ilustraciones?.includes(id)&&!contiguas.includes(id)&&!recortesDelTexto.includes(id));
  const orden=d=>r.fuentes.includes(d.ref)?r.fuentes.indexOf(d.ref):Infinity;
  const documentos=archivo.documentos.filter(d=>d.historia===r.id).sort((a,b)=>orden(a)-orden(b));
  const pieza=r.id==='juanRios'?documentos.find(d=>d.ref==='tasarte50'):r.carrera?documentos.find(d=>d.ref==='espinos24'):documentos[0];
  const acceso=r.acceso?refs[r.acceso]:pieza?refs[pieza.ref]:null;
  const otrosDocumentos=documentos.filter(d=>refs[d.ref]!==acceso&&!r.consulta?.enlaces.some(([ref])=>ref===d.ref));
  const relacionados=(r.relacionados||[]).map(id=>stories.find(historia=>historia.id===id));
  document.title=r.titulo+' · Memoria familiar';
  $('#actions').innerHTML=`<button class="float control goindex" data-indice>${icon('list',16)}Índice</button>
    <button class="float control" id="acciones-anterior" aria-label="Historia anterior">${icon('left',16)}</button>
    <span class="count"></span>
    <button class="float control" id="acciones-siguiente" aria-label="Historia siguiente">${icon('right',16)}</button>
    ${glyph('link','Copiar enlace al relato','data-copy','float icon')}`;
  const figure=p=>`<figure${p.tipo==='Recorte'?' class="facsimil-relato"':''}><button class="storypic" aria-label="Ampliar ${p.titulo}" data-zoomphoto="${p.id}">
    <img src="${p.src}" alt="${p.titulo}"><span class="corner">${icon('expand',16)}</span></button>
    <figcaption>${estadoIdentificacion(p)}${p.titulo} · ${p.fecha}${paginaGuardada(p.id)}${p.ref?`<br><span class="credito-foto">${p.autor} · ${externo(p.paginaPdf?p.url.replace(/#page=\d+$/,'#page='+p.paginaPdf):p.url,p.pagina)}</span>`:''}</figcaption></figure>`;
  const narrar=texto=>conEnlaces(texto,r.personas,r.fuentes);
  const muestras=archivo.recortes.filter(c=>r.fuentes.includes(c.ref)&&(!c.foto||!r.fotos.includes(c.foto))&&!recortesDelTexto.includes(c.fichero));
  const copiaLocal=r.fichaDocumento||archivo.recortes.find(c=>refs[c.ref]===acceso)?.fichero;
  const pieDeArchivo=i=>{
    const piezas=r.piezas?.[i]||[];
    const cuadro=r.cotejoListas?.posicion===i?cotejoListas(r.cotejoListas):
      r.tablaDeNombres?.posicion===i?tablaDeNombres(r.tablaDeNombres):'';
    const comp=r.compararFotos;
    const fotos=comp?.posicion===i?`<section class="dos-copias">
      <h3>${comp.titulo}</h3>
      <label><input type="checkbox" aria-controls="segunda-copia">${comp.control}</label>
      <div>${figure(photos[comp.fotos[0]])}</div>
      <div id="segunda-copia">${figure(photos[comp.fotos[1]])}</div>
      <small>${comp.nota}</small>
    </section>`:'';
    const serie=r.serieFotos;
    const fechas=serie?.posicion===i?`<fieldset class="secuencia-fotos">
      <legend>${serie.titulo}</legend>
      <div class="fechas-fotos">${serie.fotos.map((id,k)=>`
        <label><input type="radio" name="fecha-foto" aria-controls="escena-${id}" value="${id}" ${k?'':'checked'}>
          <span>${serie.fechas[k]}</span></label>`).join('')}</div>
      <div class="escenas" aria-live="polite">${serie.fotos.map((id,k)=>`
        <div id="escena-${id}"${k?' hidden':''}>
          ${figure(photos[id])}<p>${photos[id].texto}</p>
        </div>`).join('')}</div>
    </fieldset>`:'';
    const html=piezas.map(id=>recorte(archivo.recortes.find(c=>c.fichero===id))).join('');
    return (piezas.length>1?`<div class="pruebas-juntas">${html}</div>`:html)+cuadro+fotos+fechas;
  };
  const cuaderno=()=>muestras.length<=3?muestras.map(recorte).join(''):
    `<details class="evidence documentos-relato"><summary>Más documentos para leer aquí (${muestras.length})</summary>${muestras.map(recorte).join('')}</details>`;
  const portada=r.id==='elLasso'?muestras.shift():null;
  $('#left').innerHTML=`<article class="card reading">
    <div class="opening ${a?.id==='magisterio-aldea'?'grupo-escuela':''} ${a?.tipo==='Retrato'?'autograph':''}">
      ${r.esquema?esquemaRelato(r):portada?recorte(portada):figure(a)}
      <div class="lead">
        <small class="eyebrow">${r.fecha}</small><h2>${r.titulo}</h2>
        <p>${narrar(r.parrafos[0])}</p>
        <div class="tags">${(r.esquema?.portada||r.personas.slice(0,3)).map(i=>`<button data-person="${i}">${icon('tree',13)}${g.etiqueta(i)}</button>`).join('')}</div>
        ${acceso?`<div class="doc-access">${icon(!r.acceso&&pieza?.tipo==='foto'?'photo':'book',17)} ${copiaLocal?`<button class="inline" data-recorte="${copiaLocal}">${acceso[0]}</button>`:externo(acceso[3],acceso[0])}</div>`:''}
      </div>
    </div>
    <div class="narration">
      <p>${narrar(r.parrafos[1])}</p>${pieDeArchivo(1)}
      ${r.fichaDocumento?lecturaFolio():b&&!contiguas.includes(b.id)&&!recortesDelTexto.includes(b.id)?`<div class="sidephoto">${figure(b)}</div>`: ''}
      ${r.parrafos.slice(2).map((p,i)=>{
        const id=r.juntoAlParrafo?.[i+2];
        return (id?`<div class="sidephoto integrada">${figure(photos[id])}</div>`:'')+`<p>${narrar(p)}</p>`+pieDeArchivo(i+2);
      }).join('')}
      ${r.ilustraciones?`<div class="ilustraciones-relato">${r.ilustraciones.map(id=>figure(photos[id])).join('')}</div>`:''}
      ${r.id==='juanRios'?contrasteDocumental():''}
      ${r.consulta?`<aside class="catalogue"><small>Investigación en curso</small><h3>${r.consulta.titulo}</h3>
        <p>${r.consulta.texto}</p>${r.consulta.enlaces.map(([ref,etiqueta])=>`<p>${externo(refs[ref][3],etiqueta)}</p>`).join('')}</aside>`:''}
      ${r.carrera?trayectoriaDocente(r,narrar,muestras):cuaderno()}
      ${r.id==='oliver'?`<aside class="catalogue"><small>Biblioteca de Catalunya · Registro de catálogo</small><h3>Oliver Pub</h3><p>Las Palmas de Gran Canaria · Siglo XX, sin año preciso</p><p>Donación de Pilar Estrada · Àlbum Fol 48/16</p>${externo(refs.oliverBC[3],'Consultar la entrada en la página 12')}</aside>`:''}
      ${galeria.length?`<div class="mini-collection">${galeria.map(k=>figure(photos[k])).join('')}</div>`:''}
      ${[...new Set(r.personas.map(id=>archivo.fotoDeGrupo[id]))].filter(p=>p&&p[1]!==acceso?.[3]&&(r.fuentes.includes('grupo')||p===archivo.fotoDeGrupo.juanB)).map(([label,url])=>`<p class="portrait">${icon('photo',18)} ${externo(url,label)}</p>`).join('')}
      ${r.id==='istmo'?'<button class="inline" data-map="1922">Ver el contexto de 1922 en el atlas →</button>':''}
      ${r.id==='faustina'?'<button class="inline" data-story="cuarentena">El viaje interrumpido y la cuarentena →</button>':''}
      ${r.id==='cuarentena'?'<button class="inline" data-map="1920">Ver los acontecimientos de 1920 en el atlas →</button>':''}
      ${r.id==='doce'?`<button class="inline" data-person="ana" data-doce>${icon('tree',17)}Los doce en el árbol</button>`:''}
      ${['doble','rios'].includes(r.id)?`<button class="inline" data-person="estela" data-doble>${icon('tree',17)}Ver los dos parentescos en el árbol</button>`:''}
      ${['pepito','carmela'].includes(r.id)?rutaInglesa():''}
      ${['puenteIsa','leonLlarena','futbolJavier','javier','cuentas'].includes(r.id)?`<button class="inline" data-branch="primos">${icon('tree',17)}Ver juntas las familias de Diego e Isa</button>`:''}
      ${({hijosInspector:['familiaJose'],dosGemelas:['familiaTeresa'],ochoRios:['familiaJose','estela','hijasDiego'],nombresPrimos:['navas','juanRosadelia','pedroMarina','gloriaPepe']}[r.id]||[]).map(rama=>
        `<button class="inline" data-branch="${rama}">${icon('tree',17)}${ramas[rama]}</button>`).join('')}
      ${['isletaCarmen','carmela'].includes(r.id)?`<button class="inline" data-branch="auyanet">${icon('tree',17)}Padrón de La Isleta · Posible familia de Carmela</button>`:''}
      ${r.id==='leonLlarena'?`<button class="inline" data-branch="maestrosLeon">${icon('tree',17)}Los dos maestros León Llarena</button>`:''}
      ${r.id==='vivos'?`<button class="inline" data-branch="carmela">${icon('tree',17)}Lidia, Pedrín y Loli en el árbol</button>`:''}
      ${r.id==='felix'?`<button class="inline" data-branch="felix">${icon('tree',17)}Félix, Lali y los hijos de Juan</button>`:''}
      ${['vivos','felix','oliver','academia','mary','alberto'].includes(r.id)?`<button class="inline" data-veralbum>${icon('camera',17)}Abrir el álbum familiar</button>`:''}
      ${['anden','cartero'].includes(r.id)?`<button class="inline" data-veranden>${icon('camera',18)}Fotos del Andén Verde y del camino</button><button class="inline" data-story="${r.id==='anden'?'cartero':'anden'}">${icon('book',16)}${r.id==='anden'?'Papá Juan y el camino del cartero':'Cómo cambió la carretera'}</button>`:''}
      ${relacionados.map(h=>`<button class="inline" data-story="${h.id}">${h.titulo} ${icon('right',14)}</button>`).join('')}
      ${r.id==='padresBibiano'?`<button class="inline" data-story="excursion">La excursión a El Charco ${icon('right',14)}</button><button class="inline" data-story="almacen">Pedro y el almacén de tomates ${icon('right',14)}</button><button class="inline" data-story="romero">La casa de María Dolores ${icon('right',14)}</button>`:''}
      ${['dolores','excursion','almacen','molino'].includes(r.id)?`<button class="inline" data-story="padresBibiano">Los padres de Papá Juan ${icon('right',14)}</button>`:''}
      ${['sancion','maestros','dolores','padresBibiano'].includes(r.id)?`<button class="inline" data-story="servicios">Los documentos de Papá Juan ${icon('right',14)}</button>`:''}
      ${r.id!=='juanRios'&&!r.carrera&&otrosDocumentos.length?`<div class="story-links">${otrosDocumentos.map(d=>`<p>${externo(refs[d.ref][3],refs[d.ref][0])}</p>`).join('')}</div>`:''}
      <section class="tree-mentions"><h3>Personas relacionadas</h3><div class="tags">${r.personas.map(i=>`<button data-person="${i}">${g.etiqueta(i)}${icon('right',13)}</button>`).join('')}</div></section>
      <details class="evidence"><summary>Fuentes de esta historia (${r.fuentes.length})</summary>${r.nota?`<p class="nota-documental">${narrar(r.nota)}</p>`:''}${r.fuentes.map(citation).join('')}</details>
      <div class="nextstory"></div>
    </div>
  </article>`;
  const secuencia=$('#left .secuencia-fotos');
  secuencia?.addEventListener('change',ev=>{
    for(const panel of secuencia.querySelectorAll('.escenas > div'))
      panel.hidden=panel.id!=='escena-'+ev.target.value;
  });
  crearIndiceHistorias(r);
}

