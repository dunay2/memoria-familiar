'use strict';

// La perspectiva se guarda solo en la pestaña. Los enlaces compartidos
// siguen apuntando a una rama y no incluyen la identidad del visitante.
function crearExplorador(){
  const relacion=crearParentesco(archivo,g);
  const clave='memoria-familiar.persona';
  const claveVista=clave+'.vista';
  let yo='', seleccion=null, origen='';
  try{
    const previo=sessionStorage.getItem(clave);
    if(allIds.includes(previo)&&!P[previo].ramaEnEstudio)yo=previo;
    const vista=sessionStorage.getItem(claveVista)||'';
    if(yo&&/^#(?:arbol|ancestros)\//.test(vista))origen=vista;
  }catch{}

  function entorno(id){
    // Escoger la vista que reúna más vínculos de primer grado sin perder al
    // protagonista. Desempatar por la vista más pequeña y la rama de origen.
    const cercanos=g.relaciones(id);
    const opciones=[...new Set([g.ramaDe(id),...Object.keys(ramas)])]
      .filter(r=>r!=='general'&&g.miembros(r).includes(id)).map(r=>{
        const ids=g.miembros(r);
        const valor=cercanos.filter(x=>ids.includes(x.id))
          .reduce((n,x)=>n+({padre:6,hijo:7,pareja:7,hermano:3,abuelo:2,nieto:2}[x.tipo]||1),0);
        return {r,valor,tam:ids.length};
      });
    const r=opciones.sort((a,b)=>b.valor-a.valor||a.tam-b.tam)[0].r;
    return {v:'arbol',id,r,mode:'arbol'};
  }
  function elegir(id){
    if(P[id]?.ramaEnEstudio)return;
    if(id&&!yo)origen=hashFor(state);
    yo=id; seleccion=null;
    try{
      if(id){
        sessionStorage.setItem(clave,id);
        if(origen)sessionStorage.setItem(claveVista,origen);
      }else{
        sessionStorage.removeItem(clave);sessionStorage.removeItem(claveVista);
      }
    }catch{}
    if($dialog.open)$dialog.close();
    expanded=false;
    if(!id&&origen){
      if(location.hash!==origen)history.pushState(null,'',origen);
      origen='';restore();window.scrollTo(0,0);return;
    }
    const vista=id?entorno(id):{v:'arbol',r:'general',id:estaVisible(state.id)?state.id:'faustina',mode:'arbol'};
    state={...state,...vista,raiz:'',limite:0};
    tab='historia';pic=0;
    history.pushState(null,'',hashFor(state));
    render();window.scrollTo(0,0);
  }
  function controles(){
    return `<div class="controles-familia">
      <div class="toggle">
        <button data-explorar aria-pressed="${!yo}">${icon('globe',16)}Explorar</button>
        <button data-mi-familia aria-pressed="${!!yo}" title="${yo?'Volver a '+g.etiqueta(yo):'Elige tu ficha'}">${icon('people',16)}Mi familia</button>
      </div>
      <button class="iniciar-comparacion" data-comparar aria-pressed="${!!seleccion}">${icon('comparar',17)}Comparar</button>
    </div>`;
  }
  function referencia(){
    if(!yo)return '';
    return `<span class="identidad-activa"><button class="yo-actual" data-identidad title="Cambiar mi ficha">${icon('target',14)}Soy ${g.nombreVisible(yo)} ${icon('down',13)}</button><button data-quitar-yo aria-label="Quitar mi selección y volver a explorar" title="Quitar mi selección y volver a explorar">${icon('x',14)}</button></span>`;
  }
  function ficha(id){
    const conmigo=yo&&yo!==id;
    return `<div class="acciones-ficha">
      ${conmigo?`<button class="relacion-propia" data-ver-relacion="${yo},${id}" title="Ver el recorrido entre ambas fichas"><span>Parentesco contigo</span><strong>${relacion(yo,id).resumen}</strong>${icon('right',16)}</button>`:''}
      <button class="inline" data-desde="${id}">${icon('comparar',16)}Comparar esta ficha</button>
      ${state.raiz===id?`<button class="inline" data-familia-raiz>${icon('tree',16)}Ver familia</button>`:`<button class="inline" data-ancestros="${id}">${icon('tree',16)}Ver ancestros</button>`}
      ${P[id].ramaEnEstudio?'':yo===id?'<button class="inline" data-identidad>Cambiar mi ficha</button>':`<button class="inline" data-soy="${id}">${icon('target',16)}Soy yo</button>`}
    </div>`;
  }
  function sincronizar(){
    if(state.v!=='arbol')return;
    const zona=$('#left .canvas-top')||$('#list');
    zona?.querySelector('.elegir-dos')?.remove();
    $('#actions [data-comparar]')?.setAttribute('aria-pressed',String(!!seleccion));
    for(const n of document.querySelectorAll('#left [data-person]')){
      n.classList.toggle('mi-nodo',n.dataset.person===yo);
      n.classList.toggle('primera-ficha',seleccion?.[0]===n.dataset.person);
    }
    if(!zona||!seleccion)return;
    const titulo=seleccion.length?`<b>1 · ${g.etiqueta(seleccion[0])}</b>Elige la segunda persona`:'<b>Comparar parentesco</b>Elige la primera persona';
    zona.insertAdjacentHTML('afterbegin',`<div class="elegir-dos">
      <span role="status">${titulo}</span>
      <button class="float control" data-buscar-par>${icon('search',16)}Buscar</button>
      ${glyph('x','Cancelar comparación','data-cancelar-par')}
    </div>`);
    if(zona.id==='list')zona.scrollTop=0;
  }
  function iniciar(primero){
    seleccion=primero?[primero]:[];
    if(state.v!=='arbol')change(destinoFicha(primero||state.id));
    sincronizar();
    if(compact())$('#left').scrollIntoView({block:'start'});
    $('#status').textContent=primero?'Selecciona otra persona en el árbol o usa Buscar.':'Elige dos personas en el árbol o usa Buscar.';
  }
  function cancelar(){
    seleccion=null;sincronizar();
  }
  function agregar(id){
    if($dialog.open)$dialog.close();
    if(!seleccion.length){seleccion.push(id);sincronizar();return}
    if(seleccion[0]===id){seleccion=[];sincronizar();return}
    const a=seleccion[0];cancelar();comparar(a,id);
  }
  function comparar(a,b){
    const {resumen,caminos}=relacion(a,b);
    const mini=(id,otro,orden)=>{
      const p=P[id];
      return `<div class="persona-comparada">
        <button data-person="${id}" title="Abrir ficha de ${g.etiqueta(id)}">${avatar(id)}<strong>${g.nombreVisible(id)}</strong></button>
        <small>${[p.fecha,p.lugar&&places[p.lugar][0]].filter(Boolean).join(' · ')}</small>
        <button class="inline" data-sustituir="${otro}" data-orden="${orden}">Cambiar</button>
      </div>`;
    };
    const ruta=({titulo,ids,pasos})=>{
      const fuentes=[...new Set(pasos.map(p=>p.fuente).filter(k=>refs[k]))];
      if(fuentes.includes('futbolJavier'))fuentes.push('ramaFaustina');
      return `<section class="ruta-familiar"><h3>${titulo===resumen?"Cómo se unen":titulo}</h3>
        <ol>${ids.map((id,i)=>`<li>
          ${i?`<span>${icon('down',15)}${pasos[i-1].rol}${pasos[i-1].fuente==='futbolJavier'?' · Por Faustina, según Diego':''}</span>`:''}
          <button data-person="${id}">${avatar(id)}${g.etiqueta(id)}${icon('right',15)}</button>
        </li>`).join('')}</ol>
        ${fuentes.length?`<details><summary>Fuentes de esta relación (${fuentes.length})</summary>${fuentes.map(citation).join('')}</details>`:''}</section>`;
    };
    openDialog('comparativa',`<div class="modalhead"><h2 id="modal-heading">Comparar fichas</h2>${closeButton}</div>
      <div class="par-familiar">${mini(a,b,'a')}${glyph('comparar','Intercambiar personas',`data-ver-relacion="${b},${a}"`)}${mini(b,a,'b')}</div>
      <div class="conclusion-par"><small>Relación de ${g.etiqueta(b)} con ${g.etiqueta(a)}</small><h3>${resumen}</h3></div>
      ${caminos.length?`<div class="rutas-familiares">${caminos.map(ruta).join('')}</div>`:'<p class="note">Las fichas actuales no permiten unir estas dos ramas. Compartir un apellido o un lugar no acredita un parentesco.</p>'}
      ${caminos.some(c=>c.pasos.some(p=>p.fuente==='futbolJavier'))?'<div class="note nota-isa"><p>Diego sitúa el parentesco en la familia de <button class="inline" data-person="faustina">Faustina Ramos León</button>, madre de Ana María. Aún se desconoce el grado y quién fue el antepasado común.</p><button class="inline" data-story="puenteIsa">Las dos ramas y sus fuentes →</button></div>':''}
      ${[a,b,...caminos.flatMap(c=>c.ids)].some(id=>P[id].propuesta)?'<p class="nota-par">* Apellidos deducidos, pendientes de confirmación.</p>':''}
      <button class="inline" data-nuevo-par>${icon('comparar',17)}Comparar otras dos personas</button>`);
    $dialog.scrollTop=0;
    $('.comparativa .close').focus({preventScroll:true});
  }
  function buscarPersona(){
    const accion=yo?`<button data-quitar-yo>${icon('back',16)}Quitar mi selección y volver</button>`:`<button data-close>${icon('back',16)}Volver sin seleccionar</button>`;
    search('¿Quién eres?',elegir,`<span class="volver-busqueda">${accion}${yo?`<button data-close>Cancelar</button>`:''}</span>`,'',true);
  }
  function buscarPar(){
    search(seleccion.length?'Elige la segunda persona':'Elige la primera persona',agregar,'Puedes elegir a alguien de cualquier rama.',seleccion[0]);
  }
  function manejar(d){
    if('miFamilia' in d)yo?elegir(yo):buscarPersona();
    else if('identidad' in d)buscarPersona();
    else if('quitarYo' in d||'explorar' in d)elegir('');
    else if(d.soy)elegir(d.soy);
    else if('comparar' in d)seleccion?cancelar():iniciar();
    else if('nuevoPar' in d){$dialog.close();iniciar()}
    else if(d.desde)iniciar(d.desde);
    else if('cancelarPar' in d)cancelar();
    else if('buscarPar' in d)buscarPar();
    else if(d.verRelacion)comparar(...d.verRelacion.split(','));
    else if(d.sustituir)search('Cambiar persona',id=>d.orden==='a'?comparar(id,d.sustituir):comparar(d.sustituir,id),'',d.sustituir);
    else if(d.person&&seleccion)agregar(d.person);
    else return false;
    return true;
  }
  return {controles,ficha,referencia,sincronizar,manejar,cancelar,buscarPar,
    inicial:()=>yo?entorno(yo):null,activo:()=>!!seleccion,parentesco:(a,b)=>relacion(a,b).resumen};
}
