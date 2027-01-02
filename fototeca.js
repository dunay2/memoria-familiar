'use strict';

// Las páginas con varias fotografías se catalogan por referencia y conservan
// el enlace al original. Una foto guardada localmente tiene su propio visor.
function referenciasVisuales(a){
  const coleccion=new Map();
  function incluir(ref,ids=[],historia=''){
    const url=a.fuentes[ref]?.[3];
    if(!url)return;
    const item=coleccion.get(url)||{ref,personas:[],historia};
    item.personas=[...new Set([...item.personas,...ids])];
    coleccion.set(url,item);
  }
  for(const d of a.documentos)if(d.tipo==='foto')incluir(d.ref,d.personas,d.historia);
  for(const [id,[,url]] of Object.entries({...a.portraits,...a.fotoDeGrupo})){
    const ref=a.personas[id].fuentes.find(k=>a.fuentes[k][3]===url);
    if(ref)incluir(ref,[id],a.historias.find(h=>h.fuentes.includes(ref))?.id);
  }
  for(const ref of ['mirador','raykoBanda','nuevaVia']){
    const ids=Object.keys(a.personas).filter(id=>a.personas[id].fuentes.includes(ref));
    incluir(ref,ids,a.historias.find(h=>h.fuentes.includes(ref))?.id);
  }
  return [...coleccion.values()];
}

function fotosDeFuente(ref){
  return allPhotos.filter(id=>photos[id].ref===ref||photos[id].otrasFuentes?.includes(ref));
}
function imagenesDeFuente(ref){
  const ids=fotosDeFuente(ref);
  if(!ids.length)return '';
  return `<div class="copias-foto">${ids.map(id=>`<button data-zoomphoto="${id}" aria-label="Ver ${photos[id].titulo}"><img loading="lazy" src="${photos[id].src}" alt="${photos[id].titulo}"></button>`).join('')}</div>`;
}

function renderFototeca(filtro){
  const originales=referenciasVisuales(archivo);
  const retratos=new Set(Object.values({...archivo.portraits,...archivo.fotoDeGrupo}).map(x=>x[1]));
  const personales=['pregon2','oficios','ganania','vivos','mary','jor6','ramos-leon-1936','magisterio-aldea','cafe-agaete'];
  const vistas=[['fotos','Todas'],['album','Álbum familiar'],['retratos','Retratos'],['epoca','De época'],['lugar','Del lugar'],['anden','Andén Verde'],['originales','En publicaciones'],['recortes','Recortes']];
  const seleccion=allPhotos.filter(id=>{
    if(filtro==='fotos')return true;
    if(filtro==='album')return personales.includes(id)||!!photos[id].ref;
    if(filtro==='anden')return archivo.anden.includes(id)||['cafe-agaete','arrieros','puerto-nieves'].includes(id);
    if(filtro==='retratos')return photos[id].tipo==='Retrato'||['magisterio-aldea','felix-ull'].includes(id)||['javierColegio','bandaFoto'].includes(photos[id].ref)||id==='carnaval-marcos';
    return photos[id].tipo===({epoca:'De época',lugar:'Del lugar'})[filtro];
  });
  const enlaces=originales.filter(d=>filtro==='originales'||!fotosDeFuente(d.ref).length&&(['fotos','album'].includes(filtro)||
    filtro==='anden'&&['anden','cartero'].includes(d.historia)||
    filtro==='retratos'&&(['javierColegio','javierPromocion','retratoBanda','bandaFoto','nestorDocente','anejaFotos','araujo'].includes(d.ref)||retratos.has(refs[d.ref][3]))));
  const recortes=filtro==='recortes'?archivo.recortes:filtro==='fotos'?archivo.recortes.filter(c=>!c.foto):[];
  const grupos=[
    ['Imágenes del archivo',seleccion],
    ['Fotografías en publicaciones',enlaces],
    ['Recortes de documentos',recortes]
  ];
  const acceso=filtro==='fotos'||filtro==='album'?`<div class="puerta-fotos">${['casaColumnas','reina','callePaco'].map(id=>`<button class="inline" data-story="${id}">${icon('book',16)}${stories.find(h=>h.id===id).titulo}</button>`).join('')}</div>`:filtro==='anden'?`<div class="puerta-fotos"><button class="inline" data-story="cartero">${icon('book',16)}Papá Juan y el cartero</button>
    <button class="inline" data-story="anden">${icon('book',16)}La carretera del Andén Verde</button></div>`:'';
  $('#left').innerHTML=`<section class="archive-panel fototeca">
    <div class="archiveHead">${tabs(vistas,filtro,'filter')}</div>
    <div class="busca-archivo"><label>${icon('search',19)}<input type="search" id="buscar-archivo" placeholder="Persona, lugar, fecha o tema" aria-label="Buscar en fotos" maxlength="120"></label>
      <span role="status" id="total-archivo"></span><button class="inline" id="limpiar-archivo" hidden>Borrar búsqueda</button>
    </div>${acceso}
    ${grupos.map(([titulo,datos],i)=>datos.length?`<section class="bloque-fotos" data-grupo="${i}"><h2>${titulo}</h2><div class="${i?'sourcegrid':'gallery'}"></div></section>`:'').join('')}
  </section>`;
  const campo=$('#buscar-archivo'),limpiar=$('#limpiar-archivo');
  const etiquetas=ids=>ids.map(id=>[g.nombreVisible(id),P[id].alias].join(' ')).join(' ');
  const tags=ids=>`<div class="tags">${ids.map(id=>`<button data-person="${id}">${g.nombreVisible(id)}</button>`).join('')}</div>`;
  const filas=grupos.map(([,datos],i)=>datos.map(d=>{
    let html,texto;
    if(!i){
      const p=photos[d];
      const ids=allIds.filter(id=>P[id].fotos.includes(d));
      const historias=stories.filter(r=>r.fotos.includes(d)).map(r=>r.titulo);
      texto=[p.titulo,p.fecha,p.texto,p.autor,p.tipo,etiquetas(ids),...historias,...(p.ref?refs[p.ref].slice(0,3):[])];
      if(filtro==='anden'&&d==='jinete-anden-1922'){
        html=`<article class="card tile jinete">
          <button data-zoomphoto="${d}"><img src="${p.src}" alt="${p.titulo}" fetchpriority="high"></button>
          <div><small>${p.tipo} · 1922</small><h3>${p.titulo}</h3>
          <p>Autor sin identificar · ${externo(p.url,'OldPik')}</p></div></article>`;
      }else{
        html=`<button class="card tile" data-zoomphoto="${d}"><img src="${p.src}" alt="${p.titulo}" loading="lazy"><div><small>${p.tipo} · ${p.fecha}</small><h3>${p.titulo}</h3></div>${icon('expand')}</button>`;
      }
    }else{
      const [titulo,autor,nota,url]=refs[d.ref];
      const historia=stories.find(r=>r.id===d.historia);
      texto=[titulo,autor,nota,d.pie||'',etiquetas(d.personas),historia?.titulo||''];
      html=`<article class="card original-foto"><small>${autor}</small><h3>${externo(url,titulo)}</h3>
        ${i===2?recorte(d):imagenesDeFuente(d.ref)+`<p>${nota}</p>`}${tags(d.personas)}
        ${historia?`<button class="inline" data-story="${historia.id}">${icon('book',16)}${historia.titulo}</button>`:''}</article>`;
    }
    return {d,html,texto:g.normalizar(texto.join(' '))};
  }));
  function mostrar(){
    const palabras=g.normalizar(campo.value).split(/\s+/);
    const cantidades=filas.map((lista,i)=>{
      const grupo=$(`[data-grupo="${i}"]`);
      const visibles=lista.filter(x=>palabras.every(p=>x.texto.includes(p)));
      if(i===0)album=visibles.map(x=>x.d);
      if(grupo){
        grupo.hidden=!visibles.length;
        grupo.lastElementChild.innerHTML=visibles.map(x=>x.html).join('');
      }
      return visibles.length;
    });
    $('#total-archivo').textContent=cantidades.map((n,i)=>n?n+' '+['imágenes','publicaciones','recortes'][i]:'').filter(Boolean).join(' · ')||'Sin coincidencias en esta selección';
    limpiar.hidden=!campo.value;
  }
  campo.value=state.fotoTexto||'';
  campo.oninput=()=>{state.fotoTexto=campo.value;mostrar();updateHash(true)};
  limpiar.onclick=()=>{campo.value='';campo.oninput();campo.focus()};
  mostrar();
}
