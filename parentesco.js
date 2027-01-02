'use strict';

// La dirección de cada paso es la de la consulta. Los abuelos calculados
// por el modelo se explican con las dos filiaciones que los sustentan.
function crearParentesco(archivo,g) {
  const {personas,familias}=archivo;
  const relaciones=new Map(Object.keys(personas).map(id=>[
    id,new Map(g.relaciones(id).map(r=>[r.id,r]))
  ]));
  const relacion=(a,b)=>relaciones.get(a).get(b);
  const genero=(id,m,f)=>personas[id].genero==='x'?m+'/a':personas[id].genero==='m'?m:f;
  const ultimo=ids=>ids[ids.length-1];
  const sinTramo=ids=>ids.slice(0,-1);

  function camino(titulo,ids) {
    const pasos=ids.slice(1).map((id,i)=>{
      const {rol,fuente}=relacion(ids[i],id);
      return {rol,fuente};
    });
    return {titulo,ids,pasos};
  }

  // Se conservan las dos líneas de ascendencia y no se presume que los
  // hermanos de una persona tengan los mismos padres que ella.
  const ascendencias=new Map();
  function ascendencia(id) {
    if(ascendencias.has(id))return ascendencias.get(id);
    const rutas=[[id]];
    for(const ruta of rutas) {
      for(const padre of relaciones.get(ultimo(ruta)).values()) {
        if(padre.tipo==='padre'&&!ruta.includes(padre.id))rutas.push([...ruta,padre.id]);
      }
    }
    ascendencias.set(id,rutas);
    return rutas;
  }

  function lineaDirecta(a,b,ids) {
    const sube=relacion(a,ids[1]).tipo==='padre';
    const distancia=ids.length-1;
    if(distancia===1)return relacion(a,b).rol;
    if(distancia===2&&sube) {
      const lado=genero(ids[1],'paterno','materno');
      return genero(b,'Abuelo '+lado,'Abuela '+lado.slice(0,-1)+'a');
    }
    if(distancia===2)return genero(b,'Nieto','Nieta');
    const prefijo=distancia===3?'Bis':distancia===4?'Tatar':null;
    if(!prefijo)return sube?'Antepasado en línea directa':'Descendiente en línea directa';
    return prefijo+(sube?genero(b,'abuelo','abuela'):genero(b,'nieto','nieta'));
  }

  function colateral(b,ida,vuelta) {
    const arriba=ida.length-1, abajo=vuelta.length-1;
    if(!arriba&&!abajo)return relacion(ultimo(ida),b)?.rol||genero(b,'Hermano','Hermana');
    if(!arriba) {
      const sobrino=genero(b,'Sobrino','Sobrina');
      return [null,sobrino,sobrino+genero(b,' nieto',' nieta'),sobrino+genero(b,' bisnieto',' bisnieta')][abajo]||'Parentesco indirecto';
    }
    if(!abajo) {
      const tio=genero(b,'Tío','Tía');
      return [null,tio,tio+genero(b,' abuelo',' abuela'),tio+genero(b,' bisabuelo',' bisabuela')][arriba]||'Parentesco indirecto';
    }
    const grado=['','hermano','segundo','tercero','cuarto'][Math.min(arriba,abajo)];
    if(!grado||Math.abs(arriba-abajo)>1)return 'Parentesco indirecto';
    if(arriba<abajo) {
      const progenitor=genero(vuelta[1],'un primo '+grado,'una prima '+grado.slice(0,-1)+'a');
      return genero(b,'Hijo','Hija')+' de '+progenitor;
    }
    const primo=genero(b,'Primo '+grado,'Prima '+grado.slice(0,-1)+'a');
    return arriba===abajo?primo:primo+genero(ida[1],' de su padre',' de su madre');
  }

  // Cada línea se une en los hermanos más próximos. Si sólo se conoce
  // el progenitor común, se recorre el vínculo a través de ese progenitor.
  function consanguinidad(a,b) {
    const rutas=[];
    for(const ida of ascendencia(a))for(const vuelta of ascendencia(b)) {
      const p=ultimo(ida), q=ultimo(vuelta);
      const comun=p===q;
      if(!comun&&relacion(p,q)?.tipo!=='hermano')continue;
      const ids=[...ida,...(comun?sinTramo(vuelta):vuelta.slice()).reverse()];
      if(new Set(ids).size!==ids.length)continue;
      if(comun&&(ida.length===1||vuelta.length===1)){
        return [camino(lineaDirecta(a,b,ids),ids)];
      }
      const ladoA=comun?sinTramo(ida):ida, ladoB=comun?sinTramo(vuelta):vuelta;
      const rol=colateral(b,ladoA,ladoB);
      const familia=Object.values(familias).find(f=>f.hijos.includes(ultimo(ladoA))&&f.hijos.includes(ultimo(ladoB)));
      const titulo=familia&&ladoA.length>1&&ladoB.length>1?rol+' · '+familia.titulo:rol;
      const rama=[ultimo(ladoA),ultimo(ladoB)].join('/');
      const existente=rutas.find(r=>r.rama===rama);
      if(!existente)rutas.push({rama,camino:camino(titulo,ids)});
      else if(ids.length<existente.camino.ids.length)existente.camino=camino(titulo,ids);
    }
    return rutas.sort((x,y)=>x.camino.ids.length-y.camino.ids.length).map(r=>r.camino);
  }

  // El cónyuge de un tío puede estar también emparentado por la otra rama.
  // Se comprueban los tres vínculos y se conserva la dirección de la consulta.
  function afinidadTio(origen,destino,inverso) {
    for(const padre of relaciones.get(origen).values()){
      if(padre.tipo!=='padre')continue;
      for(const hermano of relaciones.get(padre.id).values()){
        if(hermano.tipo!=='hermano'||relacion(hermano.id,destino)?.tipo!=='pareja')continue;
        const ids=[origen,padre.id,hermano.id,destino];
        const lado=genero(padre.id,' por parte de padre',' por parte de madre');
        if(inverso)return camino(genero(origen,'Sobrino político','Sobrina política'),ids.reverse());
        return camino(genero(destino,'Tío político','Tía política')+lado,ids);
      }
    }
  }

  // Los tíos y primos conocidos sólo por testimonio también dan acceso
  // a otras ramas, pero no permiten deducir ascendientes desconocidos.
  function indirecto(a,b,conParejas) {
    const pendientes=[[a]], visitados=new Set([a]);
    for(const ids of pendientes) {
      for(const r of relaciones.get(ultimo(ids)).values()) {
        if(visitados.has(r.id)||['abuelo','nieto'].includes(r.tipo))continue;
        if(r.tipo==='pareja'&&!conParejas)continue;
        // Los primos deducidos están ya unidos por filiaciones y hermanos.
        if(r.tipo==='primo'&&archivo.fuentes[r.fuente][1]==='Parentesco deducido')continue;
        const siguiente=[...ids,r.id];
        if(r.id===b)return siguiente;
        visitados.add(r.id);
        pendientes.push(siguiente);
      }
    }
  }

  return function comparar(a,b) {
    if(!personas[a]||!personas[b])return {resumen:'Faltan datos para comparar estas fichas',caminos:[]};
    if(a===b)return {resumen:'Es la misma persona',caminos:[]};
    const directa=relacion(a,b);
    if(directa?.tipo==='pareja')return {resumen:directa.rol,caminos:[camino(directa.rol,[a,b])]};
    const comunes=[...relaciones.get(a).values()].filter(r=>r.tipo==='hijo'&&relacion(b,r.id)?.tipo==='hijo');
    if(comunes.length){
      const quienes=comunes.length===1?genero(comunes[0].id,'un hijo','una hija'):
        comunes.length+' '+(comunes.every(r=>personas[r.id].genero==='f')?'hijas':'hijos');
      return {resumen:'Tienen '+quienes+' en común',caminos:comunes.map(({id})=>
        camino('Por '+g.nombreVisible(id),[a,id,b]))};
    }
    const caminos=consanguinidad(a,b);
    const afinidad=afinidadTio(a,b,false)||afinidadTio(b,a,true);
    if(afinidad){
      const resumen=caminos.length?caminos[0].titulo.split(' · ')[0]+' y '+afinidad.titulo.toLowerCase():afinidad.titulo;
      return {resumen,caminos:[...caminos,afinidad]};
    }
    if(caminos.length) {
      const resumen=directa?.tipo==='primo'&&caminos.length>1?directa.rol:
        caminos.length>1?'Parentesco por dos ramas':caminos[0].titulo.split(' · ')[0];
      return {resumen,caminos};
    }
    if(directa&&['primo','tio','sobrino'].includes(directa.tipo)) {
      return {resumen:directa.rol,caminos:[camino(directa.rol,[a,b])]};
    }
    const ids=indirecto(a,b,false)||indirecto(a,b,true);
    if(!ids){
      const pista=archivo.pistasParentesco?.find(p=>
        p.familiaA.includes(a)&&p.familiaB.includes(b)||p.familiaA.includes(b)&&p.familiaB.includes(a));
      if(pista)return {resumen:'Parentesco en estudio',caminos:[],pista};
      return {resumen:'No consta un vínculo documentado entre estas personas',caminos:[]};
    }
    const pareja=ids.some((id,i)=>i>0&&relacion(ids[i-1],id).tipo==='pareja');
    const resumen=pareja?'Conexión por pareja':'Parentesco indirecto';
    return {resumen,caminos:[camino(resumen,ids)]};
  };
}
