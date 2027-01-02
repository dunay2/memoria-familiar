const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const read = f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const {a,g,graph} = vm.runInNewContext([read('data.js'),read('historias.js'),read('cuaderno.js'),read('aldea.js'),read('sanchez.js'),read('memorias.js'),read('archivo-historico.js'),read('relatos.js'),read('ramas-familiares.js'),read('modelo.js'),
  '({a:archivo, g:genealogia(archivo), graph:dibujarFamilia})'].join('\n'));
const ids = Object.keys(a.personas);
const portadas=vm.runInNewContext(read('portada.js')+'\nportadas');
assert.equal(new Set(portadas.map(p=>p[0])).size,portadas.length);
const rotar=vm.runInNewContext(read('portada.js')+'\nportadasPara');
for(const [id,foto] of Object.entries({
  carmenAP:'bahia',carmenRios:'cheltenham-lansdown-1961',lolaRios:'gloucester-docks-1973',
  juanRios:'valle-tasarte',bibiano:'magisterio-aldea',carmela:'cambulloneros-puerto-luz',
  faustina:'casa-columnas-fachada',juanS:'imperio',javier:'javier-colegio-1959'
})){
  const carrusel=rotar(id,a.historias);
  assert.equal(carrusel[0][0],foto,id);
  assert.deepEqual(new Set(carrusel.map(c=>c[0])),new Set(portadas.map(c=>c[0])));
}
assert.equal(rotar('carmenAP',a.historias)[0][0],'bahia');
for(const [foto,relato,pie] of portadas){
  assert.ok(a.fotos[foto]&&pie);
  assert.ok(a.historias.find(h=>h.id===relato)?.fotos.includes(foto),foto+' → '+relato);
}
const ancestros=vm.runInNewContext(read('modelo.js')+'\ndibujarAncestros');
for (const raiz of ids) {
  const conocidos=new Set([raiz]);
  for(const persona of conocidos)for(const r of g.relaciones(persona))if(r.tipo==='padre')conocidos.add(r.id);
  for(const [movil,mediano] of [[true,false],[false,true],[false,false]]){
    const arbol=ancestros(raiz,g,movil,mediano);
    assert.deepEqual(new Set(arbol.nodos.map(n=>n.id)),conocidos);
    for (const n of arbol.nodos){
      assert.equal(n.id===raiz,n.nivel===0);
      assert.ok(n.x+arbol.x-n.w/2>=0&&n.x+arbol.x+n.w/2<=arbol.ancho);
      for (const otro of arbol.nodos)if(otro!==n&&otro.nivel===n.nivel)assert.ok(Math.abs(otro.x-n.x)>n.w);
      if(n.nivel)assert.ok(arbol.nodos.some(h=>h.nivel===n.nivel-1&&g.relaciones(n.id).some(r=>r.id===h.id&&r.tipo==='hijo')));
    }
  }
}
assert.equal(ancestros('anaHija',g).niveles,5);
assert.equal(ancestros('anaHija',g).nodos.length,15);
assert.deepEqual(Array.from(ancestros('anaHija',g,false,false,2).nodos,n=>n.id),['anaHija','diego','hermanoE','anaMari','raquel']);
assert.deepEqual(Array.from(ancestros('pedroCris',g).nodos,n=>n.id),['pedroCris','cristinaIsa','javier','joseLeonP','luisaSosa','chari']);
assert.equal(ids.length,149);
assert.equal(a.personas.elena.profesion,'Maestra');
assert.ok(a.personas.elena.fuentes.includes('elenaMemoria'));
assert.ok(!a.personas.elena.lugar);
for(const c of a.recortes.filter(c=>c.completa)){
  assert.ok(fs.statSync(path.join(__dirname,'..','documentos',c.completa+'.'+(c.formatoPagina||c.ext||'png'))).size>10000);
}
assert.equal(a.recortes.filter(c=>c.completa&&c.completa.startsWith('gaceta-1936-')).length,3);
assert.ok(a.recortes.some(c=>c.ref==='solicitudPadres41'&&c.completa));
assert.ok(a.personas.juanRios.fuentes.includes('tasarteMemoria'));
assert.ok(!a.personas.bibiano.fuentes.includes('tasarteMemoria'));
assert.ok(!/Tasart/.test(a.personas.bibiano.biografia));
assert.equal(a.personas.juanRios.fotos[0],'valle-tasarte');
for(const ref of ['tasartico55','tasarticoJul55','tasarte57','tasartico59']){
  assert.ok(a.recortes.some(c=>c.ref===ref&&c.personas.includes('juanRios')));
  assert.ok(!a.personas.bibiano.fuentes.includes(ref));
}
assert.ok(a.documentos.every(d=>['foto','registro','voz'].includes(d.tipo)));
for(const c of a.cotejos){
  assert.ok(c.titulo&&c.texto&&['familiar','probable','documentado','pendiente'].includes(c.estado));
  assert.ok(c.fuentes.every(k=>a.fuentes[k]&&a.historias.find(h=>h.id==='juanRios').fuentes.includes(k)));
}
// Las miniaturas también se abren al cargar la aplicación desde otra carpeta.
{
assert.doesNotMatch(read('app.js'), /<img[^>]+src="documentos\//);
const anteriores=read('app.js').split('function fuentesAnteriores(){')[1].split('function escalarDocumento')[0];
const portadas=Array.from(anteriores.matchAll(/data-recorte="([^"]+)"/g),m=>m[1]);
assert.ok(portadas.length>=4);
for(const id of portadas){
  assert.ok(a.recortes.some(r=>r.fichero===id),id);
  assert.ok(anteriores.includes("imagen('"+id+"')"),id);
}
}
const lista=read('app.js').split('function agruparLista(ids)')[1].split('function renderList()')[0];
const agrupar=vm.runInNewContext('const nivelesIsa='+JSON.stringify(vm.runInNewContext(read('modelo.js')+'\nnivelesIsa'))+'; (function agruparLista(ids)'+lista+')',{P:a.personas,F:a.familias});
const bloques=agrupar(ids);
assert.equal(bloques.length,4);
assert.equal(bloques[3].grupos[0].ids.join(','),'joseLL,pedroLL');
assert.equal(bloques[2].grupos.length,2);
assert.equal(bloques[2].grupos[0].ids.join(','),'andresAM,asuncionPR');
assert.equal(bloques[2].grupos[1].ids.length,9);
assert.equal(agrupar(g.miembros('auyanet')).length,1);
assert.ok(g.miembros('general').every(id=>!a.personas[id].ramaEnEstudio));
assert.equal(g.miembros('general').length+g.miembros('auyanet').length,ids.length);
assert.ok(g.miembros('auyanet').every(id=>g.tituloFamilia(id)==='Padrón de La Isleta'));
assert.ok(g.buscar('Andrés Auyanet Medina').includes('andresAM'));
assert.ok(g.miembros('auyanet').every(id=>a.personas[id].ramaEnEstudio==='isletaCarmen'));
assert.ok(g.miembros('auyanet').every(id=>g.relaciones(id).every(r=>g.miembros('auyanet').includes(r.id))));
assert.ok(!ancestros('carmela',g).nodos.some(n=>g.miembros('auyanet').includes(n.id)));
assert.deepEqual(Array.from(ancestros('carmenAP',g).nodos,n=>n.id),['carmenAP','andresAM','asuncionPR']);
assert.ok(bloques[0].grupos.every(g=>!g.ids.includes('joseLL')&&!g.ids.includes('pedroLL')));
assert.equal(bloques[0].grupos.length,6);
assert.deepEqual([...bloques[0].grupos[5].ids].sort(),['anaHija','juliaHija','lauraRios','paula','victoria','ines','aliciaNavas','carlosNavas','aliciaEstelita','albertoEstelita'].sort());
assert.equal(bloques[1].grupos.length,4);
assert.equal(bloques[1].grupos[1].ids.join(','),'javier,chari');
assert.equal(new Set(bloques.flatMap(b=>b.grupos.flatMap(s=>s.ids))).size,ids.length);
assert.equal(agrupar(g.miembros('yarena')).length,1);
assert.equal(a.historias.length,119);
assert.equal(a.hitos.length,204);
assert.equal(Object.keys(a.fotos).length,355);
assert.equal(Object.keys(a.fuentes).length,983);
assert.equal(a.documentos.length,856);
assert.equal(a.recortes.length,555);
for(const id of ['alberto','estela',...a.familias.estela.hijos]){
  assert.match(a.personas[id].biografia,/muy pequeños/);
}
for(const id of ['oliver','rios']){
  assert.match(a.historias.find(h=>h.id===id).parrafos.join(' '),/trabajaron con sus padres/);
}
assert.doesNotMatch(JSON.stringify(a),/trabaj(?:ó|aron)(?: con sus hermanos)? en el Oliver/i);
for(const c of a.recortes){
  const doc=a.documentos.find(d=>d.ref===c.ref);
  assert.ok(doc&&c.personas.every(id=>doc.personas.includes(id)));
  if(c.foto){
    const p=a.fotos[c.foto];
    assert.equal(p.src,'documentos/'+c.fichero+'.'+(c.ext||'png'));
    assert.equal(p.ref,c.ref);
    assert.ok(['www3.gobiernodecanarias.org','www.gobiernodecanarias.org','sede.gobiernodecanarias.org','prensahistorica.mcu.es','ufdcimages.uflib.ufl.edu','veda.bbtk.ull.es','www.boe.es','www.freebmd.org.uk','www.redalyc.org','ww3.gloucestershire.gov.uk','documentos.docutren.com','transparencia.villademoya.es','www.bienmesabe.org','dialnet.unirioja.es','lpgcsostenible.laspalmasgc.es','laregenta.org'].includes(new URL(p.url).hostname));
  }else if(c.ref==='cartasMatos23'){
    assert.equal(a.fuentes[c.ref][3],'https://www3.gobiernodecanarias.org/aplicaciones/publicadoresperia/#/showDescripcion/10908f0bf13250000000000000000d8c');
    assert.equal(c.transcripcion,'documentos/ficha-matos-leon-llarena-1923.txt');
    assert.match(require('fs').readFileSync(require('path').join(__dirname,'..',c.transcripcion),'utf8'),/LMM-008\/45/);
    assert.ok(c.pendiente);
  }else if(a.fuentes[c.ref][3].startsWith('https://www3.gobiernodecanarias.org/')){
    assert.match(a.fuentes[c.ref][3],/publicadoresperia\/downResource\?id=(?:dV\d+|[0-9a-f]{32})#page=\d+$/);
  }else if(new URL(a.fuentes[c.ref][3]).hostname==='veda.bbtk.ull.es' && c.completa){
    assert.match(a.fuentes[c.ref][3],/^https:\/\/veda\.bbtk\.ull\.es\/pdf\.raw\?lang=es&page=\d+&query=id%3A\d+&view=hemeroteca/);
  }else if(/^(notasPaco10|interinoPaco11|tituloPaco13|secretarioPaco14|culturaAgosto20|escuelasCuba20|culturaOctubre20|marti20|sociedadCanarias24|pilarSaavedra24|libroCanario24)$/.test(c.ref)){
    assert.equal(new URL(a.fuentes[c.ref][3]).hostname,'veda.bbtk.ull.es');
  }else if(['leonActa10','leonLista11','leonEdicto11','joseMoya23','leonMoya27','pedroAldea27'].includes(c.ref))assert.equal(new URL(a.fuentes[c.ref][3]).hostname,'veda.bbtk.ull.es');
  else if(['joseTelde','prensaPedro'].includes(c.ref))assert.equal(new URL(a.fuentes[c.ref][3]).hostname,'pandora02.bbtk.ull.es');
  else if(c.ref==='guajaraFelix')assert.equal(new URL(a.fuentes[c.ref][3]).hostname,'riull.ull.es');
  else if(c.ref==='islasFelix')assert.equal(new URL(a.fuentes[c.ref][3]).hostname,'www.ull.es');
  else if(c.ref==='arona10')assert.equal(new URL(a.fuentes[c.ref][3]).hostname,'www.arona.org');
  else if(c.ref==='premioRaquel')assert.equal(new URL(a.fuentes[c.ref][3]).hostname,'forodepacientes.org');
  else if(['aneja94','titularFelix','raquel05','raquel07','pedroReserva90','pedroConcurso90','anaMusica95'].includes(c.ref))assert.equal(new URL(a.fuentes[c.ref][3]).hostname,'www.gobiernodecanarias.org');
  else if(c.ref==='quintasCapital')assert.equal(a.fuentes[c.ref][3],'https://sedeelectronica.laspalmasgc.es/textos/2/doc/Inventario_Admon_Local_AHPLP.pdf#page=3');
  else if(c.ref==='reclutasPalmas')assert.equal(a.fuentes[c.ref][3],'https://ejercito.defensa.gob.es/eu/Galerias/Descarga_pdf/Unidades/Madrid/Ihcm/20220707-agm-guadalajara-fondos.pdf#page=13');
  else if(c.ref==='padronesInventario26')assert.equal(a.fuentes[c.ref][3],'https://www.gobiernodecanarias.org/cmsgob1/export/sites/cultura/archivo_historico_lp/.content/AHPLP_galerias/FONDOS_AHPLP_pdf/Ayuntamiento_LPGC/208-Padron-General-de-habitantes_.pdf#page=2');
  else if(c.ref==='padronesCapital')assert.equal(a.fuentes[c.ref][3],'https://www.gobiernodecanarias.org/cmsgob1/export/sites/cultura/archivo_historico_lp/.content/AHPLP_galerias/FONDOS_AHPLP_pdf/Ayuntamiento_LPGC/208-Padron_General_habitantes_LPGC.pdf#page=2');
  else if(['rellenoSiete','muroSiete','cuartoSeis'].includes(c.ref))assert.ok(a.fuentes[c.ref][3].startsWith('https://www.gobiernodecanarias.org/cmsgob1/export/sites/cultura/archivo_historico_lp/.content/AHPLP_galerias/FONDOS_AHPLP_pdf/Ayuntamiento_LPGC/AYTO_Obras_')&&c.completa);
  else if(c.ref==='rubioRosario01')assert.equal(a.fuentes[c.ref][3],'https://veda.bbtk.ull.es/results.vm?o=&w=%22R%C3%ADos+Rubio%22+%22Mart%C3%ADn+Sosa%22&lang=es&view=general&f=');
  else if(c.ref==='escuelasAire')assert.equal(a.fuentes[c.ref][3],'https://sede.defensa.gob.es/acceda/tablon/descargarfichero?id=868#page=9');
  else if(c.ref==='lluviasCanteras')assert.equal(a.fuentes[c.ref][3],'https://dialnet.unirioja.es/descarga/articulo/250569.pdf#page=10');
  else if(c.ref==='lluviasGuanarteme')assert.equal(a.fuentes[c.ref][3],'https://dialnet.unirioja.es/descarga/articulo/250569.pdf#page=11');
  else if(c.ref==='guiaFicheros')assert.ok(a.fuentes[c.ref][3].endsWith('/HIPOTECAS_GUIA_.pdf#page=13'));
  else if(c.ref==='guiaIndice19')assert.ok(a.fuentes[c.ref][3].endsWith('/HIPOTECAS_GUIA_.pdf#page=7'));
  else if(c.ref==='parroquiaSanN')assert.equal(new URL(a.fuentes[c.ref][3]).hostname,'archivisticayarchivos.wordpress.com');
  else if(c.ref==='herederosCapotes')assert.equal(a.fuentes[c.ref][3],'https://www.gobiernodecanarias.org/boc/1990/096/boc-1990-096-013.pdf#page=1');
  else if(c.ref==='dispensas1892')assert.equal(a.fuentes[c.ref][3],'https://dialnet.unirioja.es/descarga/libro/674313.pdf#page=624');
  else if(c.ref==='granillar96')assert.equal(a.fuentes[c.ref][3],'https://www.gobiernodecanarias.org/boc/1997/001/boc-1997-001-011.pdf#page=1');
  else if(['leonorJun24','manifiestoNov24','protocolosGuia','torreRamos','ordenesCura','serieSeminario','cajasSeminario','partidaSeminario','retrato'].includes(c.ref))assert.equal(new URL(a.fuentes[c.ref][3]).hostname,'dialnet.unirioja.es');
  else if(['casoGuia05','antesForense29','forenseGuia29','fuentesGuia'].includes(c.ref)){
    const rutaMuerte='https://www.bienmesabe.org/uploads/publicaciones/libro_muerte_sociedad_tradicional.pdf#page=';
    assert.equal(a.fuentes[c.ref][3],rutaMuerte+c.completa.replace('suarez-muerte-',''));
  }
  else if(c.ref==='cronicaRon42')assert.equal(a.fuentes[c.ref][3],'https://www.bienmesabe.org/uploads/publicaciones/libro_procesos.pdf#page=42');
  else if(c.ref==='cierreHabana30')assert.equal(new URL(a.fuentes[c.ref][3]).hostname,'www.medigraphic.com');
  else if(['londresVentas','londresCarga'].includes(c.ref))assert.equal(new URL(a.fuentes[c.ref][3]).hostname,'economiaagriculturayexportacionencanarias.com');
  else if(c.ref==='correctoresEcca'){
    assert.equal(a.fuentes[c.ref][3],'https://ecca.edu.es/wp-content/uploads/2024/12/Radio-ECCA.-Centro-docente.pdf#page=115');
    assert.ok(c.pendiente);
  }
  else if(c.ref==='pedroMogan')assert.equal(new URL(a.fuentes[c.ref][3]).hostname,'www.saltodelpastorcanario.org');
  else if(c.ref==='cursillos31')assert.equal(a.fuentes[c.ref][3],'https://veda.bbtk.ull.es/pdf.raw?lang=es&page=2&query=id%3A0000293028&view=hemeroteca#page=1');
  else assert.ok(a.fuentes[c.ref][3].startsWith('https://www.boe.es/'));
  assert.ok(fs.statSync(path.join(__dirname,'..','documentos',c.fichero+'.'+(c.ext||'png'))).size>1000);
}
assert.equal(new Set(a.documentos.map(d=>d.ref)).size,a.documentos.length);
assert.equal(new Set(a.recortes.map(c=>c.fichero)).size,a.recortes.length);
for(const c of a.recortes){
  if(c.historia)assert.ok(a.historias.find(h=>h.id===c.historia)?.fuentes.includes(c.ref),c.ref);
}
const castillo=a.historias.find(h=>h.id==='calleSiete');
assert.equal(castillo.cotejoListas.nombres.join('/'),'1900/1910/1920');
assert.equal(a.fuentes.familiaCastillo00[3],'https://www3.gobiernodecanarias.org/aplicaciones/publicadoresperia/downResource?id=1c240521bfc230000000000000001cd8#page=32');
assert.ok(!g.menciones(castillo.parrafos[1],castillo.personas,castillo.fuentes).some(x=>x.id==='carmenAP'));
assert.ok(!g.menciones(castillo.parrafos[8],castillo.personas,castillo.fuentes).some(x=>x.id));
assert.equal(castillo.cotejoListas.filas[3].slice(1).map(c=>c[0]).join('/'),'10 meses/7/18');
assert.ok(!a.hitos.find(h=>h.fuente==='familiaCastillo00').ids.includes('carmenAP'));
assert.ok(!a.personas.carmenAP.fuentes.includes('familiaCastillo00'));
assert.ok(!a.personas.andresAM.fuentes.includes('carbonero00'));
const nombreAndres=a.historias.find(h=>h.id==='andresRubio');
assert.ok(nombreAndres.fuentes.includes('rubioEsc01')&&nombreAndres.fuentes.includes('rubio48'));
assert.ok(a.recortes.some(c=>c.ref==='rubioEsc01'&&c.foto&&c.pendiente));
assert.ok(a.recortes.filter(c=>c.ref==='rubio48').every(c=>!c.personas.length&&c.pendiente&&c.completa));
assert.ok(!a.hitos.some(h=>h.fuente==='rubio48'));
assert.ok(!Object.values(a.personas).some(p=>p.fuentes.includes('rubio48')));
assert.equal(g.buscarRelatos('Andrés Ríos Rubio')[0].id,'andresRubio');
const enero1936=a.historias.find(h=>h.id==='despedida');
assert.equal(enero1936.fotos[0],'ramos-leon-1936');
assert.match(enero1936.parrafos[3],/15 de enero.*Faustina.*habría disparado/);
assert.match(enero1936.parrafos[4],/17.*habría disparado a Ana/);
assert.ok(enero1936.parrafos.every(p=>typeof p==='string' && p.length>0));
for(const [ref,id] of [['prensa15','0004791773'],['gaceta15','0003991495'],['prensa17','0004791791']]){
  assert.ok(enero1936.fuentes.includes(ref) && a.fuentes[ref][3].includes(id));
  assert.ok(a.recortes.some(c=>c.ref===ref && c.completa));
}
for(const ref of ['notasPaco10','interinoPaco11','tituloPaco13','secretarioPaco14'])assert.ok(a.recortes.find(c=>c.ref===ref)?.pendiente);
// Las piezas insertadas en el texto deben tener un original local y una fuente.
for(const h of a.historias){
  if(h.cotejoListas){
    const c=h.cotejoListas;
    assert.ok(c.posicion>0&&h.parrafos[c.posicion]);
    for(const [anio,...campos] of c.filas){
      assert.equal(campos.length,c.nombres.length);
      for(const [valor,clave] of campos){
        const pieza=a.recortes.find(x=>x.fichero===clave);
        if(c.criterio==='edad'){
          const indice=campos.findIndex(([,id])=>id===clave);
          assert.ok(valor&&pieza?.foto&&h.fuentes.includes(pieza.ref)&&a.fuentes[pieza.ref][1].includes(c.nombres[indice]));
          assert.equal(new URL(a.fuentes[pieza.ref][3]).hostname,'www3.gobiernodecanarias.org');
          continue;
        }
        assert.ok(valor&&pieza&&pieza.historia===h.id&&pieza.completa);
        if(c.miniaturas){
          const d=a.documentos.find(d=>d.ref===pieza.ref);
          if(c.encabezado==='Fecha')assert.equal(d.lugar,anio,clave);
          else assert.ok(d.lugar.includes(c.encabezado)&&d.lugar.startsWith(anio),clave);
        }else assert.ok(a.fuentes[pieza.ref][1].includes(String(anio)),clave);
      }
    }
  }
  if(h.serieFotos){
    const {posicion,titulo,fotos,fechas}=h.serieFotos;
    assert.ok(h.parrafos[posicion]&&posicion>0&&titulo);
    assert.equal(new Set(fotos).size,fechas.length);
    assert.equal(fotos.length,new Set(fechas).size);
    for(const id of fotos){
      assert.ok(h.fotos.slice(1).includes(id)&&a.fotos[id].texto);
      assert.ok(h.fuentes.includes(a.fotos[id].ref));
    }
  }
  if(h.compararFotos){
    const c=h.compararFotos;
    assert.ok(h.parrafos[c.posicion]&&c.titulo&&c.control);
    assert.equal(new Set(c.fotos).size,2);
    for(const foto of c.fotos){
      assert.ok(h.fotos.slice(1).includes(foto));
      assert.ok(h.fuentes.includes(a.fotos[foto].ref));
    }
  }
  if(h.tablaDeNombres){
    const t=h.tablaDeNombres;
    assert.ok(h.parrafos[t.posicion]&&t.titulo&&t.nota);
    assert.ok(t.cabeceras.every(([nombre,fuente])=>nombre&&h.fuentes.includes(fuente)&&a.fuentes[fuente][3]));
    for(const [id,apodo,...variantes] of t.filas){
      assert.ok(h.personas.includes(id)&&apodo&&variantes.every(Boolean));
      assert.equal(variantes.length,t.cabeceras.length);
    }
  }
  for(const [i,reglas] of Object.entries(h.mencionesRevisadas||{})){
    const texto=h.parrafos[i];
    for(const [nombre,ficha] of Object.entries(reglas)){
      assert.ok(texto?.includes(nombre),h.id+' '+i+' '+nombre);
      if(ficha!==null)assert.ok(a.personas[ficha]);
    }
  }
  const intercaladas=Object.values(h.piezas||{}).flat();
  assert.equal(new Set(intercaladas).size,intercaladas.length,h.id);
  for(const [i,ids] of Object.entries(h.piezas||{})){
    assert.ok(Number(i)>0&&h.parrafos[i],h.id+' '+i);
    for(const id of ids){
      const c=a.recortes.find(x=>x.fichero===id);
      assert.ok(c&&h.fuentes.includes(c.ref),h.id+' '+id);
    }
  }
}
assert.match(a.fuentes.sentencia316[3],/34869#page=38$/);
assert.match(a.historias.find(h=>h.id==='sancion').parrafos.join(' '),/de cinco a ocho/);
assert.match(a.fuentes.firma39[2],/soltero/);
assert.match(a.fuentes.declaraBibiano[2],/casado/);
const trayectoria=a.historias.find(h=>h.id==='servicios');
for(const [fecha,titulo,relato,refs] of trayectoria.carrera){
  assert.ok(fecha&&titulo&&relato);
  for(const ref of refs.split(' ')){
    assert.ok(trayectoria.fuentes.includes(ref)&&a.personas.bibiano.fuentes.includes(ref),ref);
    assert.ok(a.recortes.some(c=>c.ref===ref&&c.personas.includes('bibiano')),ref);
  }
}
assert.match(a.fuentes.expediente40[1],/3862/);
assert.match(a.fuentes.negrin[3],/#page=20$/);
for(const d of a.documentos){
  assert.ok(a.fuentes[d.ref][3].startsWith('https://'));
  assert.ok(a.historias.find(r=>r.id===d.historia).fuentes.includes(d.ref));
  assert.ok(d.personas.every(k=>a.personas[k].fuentes.includes(d.ref)));
}
for(const [q,id] of [['Don Juan Sánchez','bibiano'],['Marinita','marina'],['Titi Marina','marina'],['Titi Carmen','carmen'],['sastre','magdalena'],['Paco Ventura','ventura'],['Pepe Ojeda del Hoyo','pepeO']]){
  assert.equal(g.buscar(q).join(','),id);
}
assert.equal(g.nombre('juanRios'),'Juan Ríos Martín');
assert.equal(g.nombre('piedadM'),'Piedad Martín Sosa');
assert.equal(g.relaciones('rosarioMS').map(e=>e.id+':'+e.rol).join('/'),'juanRioHijo:Sobrino');
assert.equal(g.relaciones('juanRioHijo').find(e=>e.id==='rosarioMS').rol,'Tía');
assert.equal(g.relaciones('juanRioHijo').find(e=>e.id==='saro').rol,'Hermana');
assert.equal(g.ramaDe('rosarioMS'),'riosMartin');
assert.equal(g.relaciones('juanLeonM').find(r=>r.id==='padreLeon').rol,'Hermano');
assert.equal(g.nombre('padreLeon'),'Miguel León Martín');
assert.equal(g.nombre('luciaLeon'),'Lucía León Ojeda');
assert.equal(a.personas.juan.fecha,'1877 (?) – 1961');
assert.match(a.historias.find(h=>h.id==='edadCura').parrafos.join(' '),/1877.*1887.*1901/);
assert.ok(a.recortes.some(c=>c.ref==='presbitero01'&&c.completa==='ull-0000297174-p13'));
for(const [id,ref] of [['luciaLeon','luciaMiguel63'],['nestor','nestorMiguel63'],['carmenLeon','leonFamilia']]){
  assert.equal(g.relaciones('padreLeon').find(r=>r.id===id).fuente,ref);
  assert.equal(g.relaciones(id).find(r=>r.id==='padreLeon').fuente,ref);
}
assert.equal(g.nombre('carmenLeon'),'Carmen León');
assert.equal(g.relaciones('padreLeon').find(r=>r.id==='faustina').rol,'Prima');
assert.equal(g.relaciones('nestor').find(r=>r.id==='padreLeon').rol,'Padre');
assert.equal(g.relaciones('rayko').find(r=>r.id==='nestor').rol,'Padre');
assert.equal(g.relaciones('rayko').find(r=>r.id==='hermanaRayko').rol,'Hermana');
assert.equal(g.nombre('marilola'),'María Dolores Sánchez Ramos');
assert.equal(g.nombre('pedroS'),'Pedro Alfonso Sánchez Ramos');
assert.ok(g.buscar('Mari Lola').includes('marilola'));
// El índice de lectura admite búsquedas por texto, fichas, fotos y referencias.
assert.equal(g.buscarRelatos('  ').length,a.historias.length);
assert.equal(g.buscarRelatos('« »').length,0);
assert.equal(g.buscarRelatos('NoHayRelatoConEsteNombre').length,0);
for(const [q,primero] of [['Lola Inglaterra','pistasInglesas'],['PIFDAD','pistasInglesas'],
  ['Los Calixtos','futbolJavier'],['TURRON','esquinaOjeda'],['Tasarte 1952','aulaTasarte'],
  ['Casa de las Columnas','casaColumnas'],['Paco Ramos','callePaco']]){
  const hs=g.buscarRelatos(q);
  assert.equal(hs[0].id,primero,q);
  assert.equal(new Set(hs.map(h=>h.id)).size,hs.length);
}
assert.ok(!g.buscarRelatos('195').some(h=>h.id==='aulaTasarte'));
assert.ok(g.buscar('Pedro Sánchez Ramos').includes('pedroS'));
assert.equal(g.nombre('estelita'),'Estela Marina');
assert.equal(g.nombre('piedad'),'Piedad Desire');
assert.ok(g.buscar('Estelita').includes('estelita'));
assert.ok(g.buscar('Piedad Desire').includes('piedad'));
assert.equal(g.nombre('diego'),'Diego Javier Ríos Sánchez');
assert.equal(g.relaciones('isabel').filter(r=>r.tipo==='hijo').map(r=>r.id).join(','),'silviaHija,daniIsa');
assert.equal(g.relaciones('isabel').filter(r=>r.tipo==='hermano').map(r=>r.id).join(','),'cristinaIsa,silviaIsa');
assert.equal(g.relaciones('diego').filter(r=>r.tipo==='hijo').map(r=>r.id).join(','),'anaHija,juliaHija');
assert.equal(g.relaciones('silviaHija').find(r=>r.id==='silviaIsa').rol,'Tía');
const parientes=(id,tipo)=>g.relaciones(id).filter(r=>r.tipo===tipo).map(r=>r.id).join(',');
assert.equal(parientes('javier','padre'),'joseLeonP,luisaSosa');
for(const id of ['javier','chari']){
  assert.equal(parientes(id,'hijo'),'cristinaIsa,isabel,silviaIsa');
  assert.equal(parientes(id,'nieto'),'pedroCris,juliaCris,silviaHija,daniIsa');
  assert.equal(parientes(id,'pareja'),id==='javier'?'chari':'javier');
  assert.ok(a.personas[id].fuentes.includes('madreIsa'));
  assert.equal(g.relaciones(id).find(r=>r.tipo==='pareja').fuente,'madreIsa');
}
for(const id of ['cristinaIsa','isabel','silviaIsa']){
  assert.equal(parientes(id,'padre'),'javier,chari');
  assert.equal(g.nombreVisible(id),a.personas[id].nombre+' León Ponte*');
  assert.equal(parientes(id,'abuelo'),'joseLeonP,luisaSosa');
}
for(const id of ['pedroCris','juliaCris','silviaHija','daniIsa']){
  assert.equal(g.relaciones(id).find(r=>r.id==='javier').rol,'Abuelo materno');
  assert.equal(g.relaciones(id).find(r=>r.id==='chari').rol,'Abuela materna');
}
for(const id of ['joseLeonP','luisaSosa']){
  assert.equal(parientes(id,'nieto'),'cristinaIsa,isabel,silviaIsa');
  assert.equal(parientes(id,'pareja'),'');
  assert.equal(g.ramaDe(id),'yarena');
}
assert.equal(g.buscar('Jose Leon del Pino').join(','),'joseLeonP');
assert.equal(g.buscar('Luisa Sosa Suarez').join(','),'luisaSosa');
assert.deepEqual([...g.itinerario('joseLeonP')].map(h=>h.inicio),[1958]);
assert.equal(enlaces('joseLeonP').find(m=>m.id==='marina').texto,'Marinita');
assert.equal(enlaces('marina').find(m=>m.id==='joseLeonP').texto,'José León del Pino');
for(const ref of ['bancoBilbao','contabilidad'])assert.ok(enlaces('joseLeonP').some(m=>m.ref===ref));
assert.equal(g.nombre('javier'),'Javier León Sosa');
assert.equal(g.buscar('Javier Leon Sosa').join(','),'javier');
assert.ok(g.buscar('Cris').includes('cristinaIsa'));
assert.equal(g.miembros('yarena').length,11);
assert.equal(g.relaciones('cristinaIsa').filter(r=>r.tipo==='hijo').map(r=>r.id).join(','),'pedroCris,juliaCris');
for(const id of ['pedroCris','juliaCris']){
  const entorno=g.relaciones(id);
  assert.equal(entorno.find(r=>r.tipo==='padre').id,'cristinaIsa');
  assert.equal(entorno.find(r=>r.tipo==='hermano').id,id==='pedroCris'?'juliaCris':'pedroCris');
  assert.equal(entorno.filter(r=>r.tipo==='tio').map(r=>r.id).sort().join(','),'isabel,silviaIsa');
  assert.equal(entorno.filter(r=>r.tipo==='primo').map(r=>r.id).sort().join(','),'daniIsa,silviaHija');
}
assert.notEqual(g.etiqueta('juliaCris'),g.etiqueta('juliaHija'));
assert.equal(g.buscar('Julia Cris').join(','),'juliaCris');
for(const id of ['cristinaIsa','silviaIsa','pedroCris','juliaCris','daniIsa',...a.familias.estela.hijos]){
  assert.equal(a.personas[id].apellidos,'');
  assert.ok(a.personas[id].propuesta.motivo&&g.nombreVisible(id).endsWith('*'));
  assert.ok(g.buscar(g.nombreVisible(id).replace(/[.*…]/g,'')).includes(id));
}
assert.equal(g.nombreVisible('silviaHija'),'Silvia de Castro León');
assert.equal(g.nombre('isabel'),'Isabel León');
function enlaces(id){
  const p=a.personas[id];
  return g.menciones(p.biografia,[id],p.fuentes,id);
}
assert.equal(enlaces('daniel').find(m=>m.texto==='María Dolores').id,'doloresO');
assert.equal(enlaces('piedadM').find(m=>m.texto==='Juan').id,'juanRios');
assert.equal(enlaces('piedadM').find(m=>m.texto==='Juan Antonio').id,'juanRioHijo');
for(const id of a.familias.estela.hijos)assert.ok(enlaces('estela').some(m=>m.id===id));
assert.equal(enlaces('gloriaS').find(m=>m.texto==='Carmen León').id,'carmenLeon');
assert.equal(enlaces('carmenLeon').find(m=>m.texto==='Gloria Sánchez Ramos').id,'gloriaS');
assert.equal(enlaces('gloriaS').find(m=>m.ref==='leonLasso').texto,'colegio León de El Lasso');
assert.equal(enlaces('diego').find(m=>m.texto==='Julia').id,'juliaHija');
assert.equal(enlaces('cristinaIsa').find(m=>m.texto==='Julia').id,'juliaCris');
assert.equal(enlaces('cristinaIsa').find(m=>m.texto==='Pedro').id,'pedroCris');
function enlacesRelato(id){
  const h=a.historias.find(r=>r.id===id);
  return h.parrafos.flatMap(t=>g.menciones(t,h.personas,h.fuentes)).filter(x=>x.id);
}
assert.ok(!enlacesRelato('gestora36').some(m=>m.id==='paco'));
assert.equal(enlacesRelato('relevoLeon').filter(l=>l.texto==='Pedro'&&l.id==='pedroLL').length,7);
assert.ok(!enlacesRelato('relevoLeon').some(l=>l.id==='pedroCris'||l.id==='donPedro'));
assert.ok(!enlacesRelato('indice1919').some(m=>['juan','joseLL','pedroLL','alcalde','ramos'].includes(m.id)));
assert.equal(a.fuentes.casaRegistro19[3].endsWith('40045#page=42'),true);
assert.ok(!enlacesRelato('despedida').some(m=>m.texto==='María'));
assert.equal(enlacesRelato('pistasInglesas').filter(m=>m.texto==='Juan Ríos Martín').map(m=>m.id).join('/'),'juanRios/juanRios');
assert.equal(enlacesRelato('casaColumnas').find(m=>m.texto==='Ana María Barrionuevo').id,'ana');
assert.ok(!enlaces('pedrin').some(m=>m.id==='donPedro'));
assert.ok(!g.menciones('En casa había dos Pedro Sánchez, padre e hijo.',['donPedro','pedroO'],[]).some(m=>m.id));
assert.ok(enlacesRelato('almacen').some(m=>m.id==='pedroO'));
const hLL=a.historias.find(h=>h.id==='leonLlarena');
assert.equal(a.familias.hijosJuanRios.hijos.length,8);
assert.equal(enlacesRelato('hijosInspector').filter(m=>m.texto==='Manuel').map(m=>m.id).join('/'),'manuelHijoJuan/manoloRios');
assert.ok(enlacesRelato('hijosInspector').some(m=>m.id==='piede'));
assert.ok(!enlacesRelato('hijosInspector').some(m=>m.texto==='Piedad'&&m.id==='piedadM'));
assert.equal(enlacesRelato('hijosInspector').find(m=>m.texto==='Teresita').id,'teresitaRios');
assert.equal(g.buscar('Bioko')[0],'bioco');
assert.equal(g.nombre('manoloRios'),'Manuel Ríos Martín');
assert.equal(g.nombre('saro'),'Rosario Ríos Martín');
assert.equal(g.relaciones('juanRios').find(p=>p.id==='piedadM').rol,'Esposa');
assert.equal(a.personas.juanRios.defuncion,'26 de diciembre de 2000');
for(const id of a.familias.hijosJuanRios.hijos){
  assert.ok(a.personas[id].fuentes.includes('hijosInspector'));
  assert.ok(g.relaciones(id).some(x=>x.id==='juanRioHijo'&&x.tipo==='padre'));
  assert.equal(g.relaciones(id).filter(x=>x.tipo==='hermano').length,7);
}
assert.equal(g.nombre('juanRioHijo'),'Juan Antonio Ríos Martín');
assert.equal(g.nombre('felixRios'),'Félix Juan Ríos Torres');
assert.equal(a.personas.juanRioHijo.nacimiento,'3 de octubre de 1934');
assert.ok(!a.personas.juanRios.nacimiento);
assert.equal(g.buscar('inspector').includes('juanRioHijo'),true);
assert.equal(g.buscar('Félix Ríos Torres').join('/'),'felixRios');
assert.equal(a.personas.felixRios.fotos[0],'felix-ull');
assert.ok(!a.personas.felixRios.propuesta);
assert.notEqual(g.etiqueta('juanRios'),g.etiqueta('juanRioHijo'));
assert.ok(!a.personas.juanRioHijo.propuesta);
assert.equal(g.buscar('Juan Ríos Martín').join('/'),'juanRios/juanRioHijo');
assert.equal(g.buscar('ana rios').join('/'),'anaHija');
assert.equal(g.buscar('carmen ríos').join('/'),'carmenRios');
assert.equal(g.buscar('Lola Ríos').join('/'),'lolaRios');
for(const [q,id] of [['Alan Jones','alanJones'],['Toni Hoyle','anthonyHoyle'],['Toni Clutterbuck','anthonyClutterbuck']])assert.equal(g.buscar(q)[0],id);
assert.equal(g.buscar('inspector')[0],'juanRioHijo');
assert.ok(!g.buscar('Pedro Sánchez').includes('olivia'));
assert.ok(!g.buscar('Juan Ríos').includes('jonayRios'));
assert.ok(g.buscar('profesor de piano').includes('daniel'));
const hito55=a.hitos.find(h=>h.fuente==='juan55');
assert.equal(hito55.ids.join('/'),'juanRioHijo');
assert.ok(g.identidadAbierta(hito55)&&hito55.otras.includes('juanVolante'));
assert.equal(a.historias.find(h=>h.id==='cuentas').fotos[0],'jose-banco-bilbao');
assert.ok(a.recortes.some(c=>c.ref==='juzgadoOctubre11'&&c.pendiente&&c.completa==='ull-0002130624-p1'));
assert.equal(enlaces('bioco').find(m=>m.texto==='Juan Antonio Ríos Martín').id,'juanRioHijo');
assert.equal(enlaces('juanRioHijo').find(m=>m.texto==='Juan Ríos Martín').id,'juanRios');
const ochoHermanos=a.historias.find(h=>h.id==='ochoRios');
assert.ok(!/ocho hermanos|los ocho ríos|sus ocho hijos/i.test([ochoHermanos.titulo,ochoHermanos.parrafos.join(' '),a.personas.juanRios.biografia,a.personas.piedadM.biografia].join(' ')));
assert.equal(a.familias.riosMartin.hijos.length,9);
assert.equal(ochoHermanos.tablaDeNombres.filas.length,6);
assert.equal(ochoHermanos.tablaDeNombres.filas.find(([id])=>id==='lolaRios').slice(2).join('/'),'Lola/Dolores');
assert.ok(!a.personas.carmenRios.fuentes.includes('inspectorCinco'));
assert.ok(!enlacesRelato('abastosPaco').some(m=>['pedroO','juanLeonM'].includes(m.id)));
assert.equal(enlacesRelato('abastosPaco').find(m=>m.id==='bebito').texto,'Bebito');
assert.ok(a.hitos.some(h=>g.identidadAbierta(h)&&h.fuente==='guiaCupo92'));
assert.ok(!g.identidadAbierta({certeza:'Documento'}));
for(const [id,persona,desde] of [['javier','javier',8],['magisterioPaco','paco',1],['elenaDocente','elena',1],['vocalPedro','pedroO',0]]){
  const h=a.historias.find(h=>h.id===id);
  for(const frase of h.parrafos.slice(desde))
    assert.ok(!g.menciones(frase,h.personas,h.fuentes).some(m=>m.id===persona),id+' · '+frase);
}
const textoRevisado=(h,n)=>g.menciones(h.parrafos[n],h.personas,h.fuentes).filter(m=>m.id);
assert.equal(textoRevisado(ochoHermanos,6).find(m=>m.texto==='Piedad').id,'piede');
assert.equal(textoRevisado(a.historias.find(h=>h.id==='hijosInspector'),5).find(m=>m.texto==='Rosario').id,'rosarioMS');
assert.equal(textoRevisado(a.historias.find(h=>h.id==='dosRosarios'),4).map(m=>m.id).join('/'),'juanRios');
for(const i of [5,6])assert.equal(textoRevisado(a.historias.find(h=>h.id==='dosRosarios'),i).length,0);
assert.ok(a.familias.riosMartin.hijos.includes('aliciaRios'));
assert.equal(g.nombre('lolaRios'),'Dolores Ríos Martín');
for(const [ficha,fuente] of [['piede','cheltenham66'],['carmenRios','cheltenham68'],['lolaRios','gloucester71']]){
  assert.ok(a.personas[ficha].fuentes.includes(fuente));
  assert.ok(a.recortes.some(c=>c.ref===fuente&&c.historia==='pistasInglesas'&&!c.pendiente));
  const conyuge=({piede:'alanJones',carmenRios:'anthonyHoyle',lolaRios:'anthonyClutterbuck'})[ficha];
  assert.equal(g.relaciones(ficha).find(r=>r.tipo==='pareja').id,conyuge);
  assert.equal(g.relaciones(conyuge).find(r=>r.tipo==='pareja').id,ficha);
  assert.equal(g.ramaDe(conyuge),'riosMartin');
  assert.ok(g.miembros('riosMartin').includes(conyuge));
  assert.ok(a.personas[conyuge].fuentes.includes('maridosDeLasRios'));
  assert.ok(enlacesRelato('pistasInglesas').some(x=>x.id===conyuge));
  for(const origen of [ficha,conyuge]){
    const arbol=graph('riosMartin',a.familias,true,false,undefined,origen);
    const pos=id=>arbol.nodos.find(n=>n.id===id).x;
    assert.equal(pos(ficha)+pos(conyuge),pos('juanRios')+pos('piedadM'));
  }
  assert.ok(enlacesRelato('pistasInglesas').some(x=>x.id===ficha));
}
const notasTomate=a.historias.find(h=>h.id==='anunciosTomate');
assert.ok(textoRevisado(notasTomate,5).some(m=>m.id==='juanLeonM'));
for(const j of [1,2,3,4])assert.ok(!textoRevisado(notasTomate,j).some(m=>m.id==='juanLeonM'));
assert.ok(a.recortes.some(c=>c.ref==='pedro38'&&c.completa==='pedro-exportador-1938-hoja'));
assert.ok(enlaces('juanRios').some(m=>m.texto==='Piedad'&&m.id==='piede'));
assert.ok(enlaces('juanRios').some(m=>m.texto==='Piedad Martín Sosa'&&m.id==='piedadM'));
assert.ok(enlaces('lolaRios').some(m=>m.texto==='Juan Antonio'&&m.id==='juanRioHijo'));
const cincoSalidas=a.historias.find(h=>h.id==='salidasInglaterra');
assert.equal(cincoSalidas.fotos[0],'pendennis-castle');
assert.ok(cincoSalidas.relacionados.includes('pistasInglesas'));
for(const fuente of ['salidas68','vuelo68'])
  assert.ok(a.recortes.some(c=>c.ref===fuente&&c.historia===cincoSalidas.id&&c.completa&&c.foto));
const margenRios=a.historias.find(h=>h.id==='margenRios');
assert.equal(margenRios.serieFotos.fechas.join('|'),'Boda|Aviso|Nacimiento');
assert.equal(margenRios.serieFotos.fotos.map(k=>a.fotos[k].ref).join('|'),'matrimonios59|parte59|nacimientos59');
for(const [clave,hoja] of [['matrimonios59',4],['parte59',19],['nacimientos59',3],['consulado57',4],['referencia57',5],['bodaCanonica89',1],['modelo70',3],['asiento70',1],['fallecimiento70',2],['oficina61',2]]) {
  assert.ok(a.recortes.some(c=>c.ref===clave&&c.completa),clave);
  assert.ok(a.fuentes[clave][3].endsWith('#page='+hoja),clave);
}
assert.equal(textoRevisado(margenRios,1).filter(x=>['Piede','Carmen','Lola'].includes(x.texto)).map(x=>x.id).join('/'),'piede/carmenRios/lolaRios');
assert.ok(!textoRevisado(margenRios,1).some(x=>['Piedad','Dolores','Maria del Carmen'].includes(x.texto)));
assert.equal(textoRevisado(margenRios,2).map(x=>x.id).join('/'),'juanRios/piedadM');
assert.equal(enlacesRelato('padresBibiano').filter(x=>x.texto==='Pedro').at(-1).id,'donPedro');
assert.equal(enlacesRelato('antonioCharco').filter(x=>x.texto==='Antonio').at(-1).id,'antonioS');
const ramaGlos=a.historias.find(h=>h.id==='pistasInglesas');
assert.equal(ramaGlos.fotos[0],'cheltenham-lansdown-1961');
assert.deepEqual(Array.from(ramaGlos.serieFotos.fechas),['Abril de 1971','1972','1976']);
for(const id of ramaGlos.serieFotos.fotos){
  assert.ok(a.fotos[id].soloContexto&&a.fotos[id].licencia==='CC BY-SA 2.0');
  assert.equal(new URL(a.fotos[id].url).hostname,'www.geograph.org.uk');
}
assert.deepEqual(Array.from(ramaGlos.tablaDeNombres.filas,f=>f[0]),['piede','carmenRios','lolaRios']);
assert.ok(ramaGlos.fuentes.includes('piedadAlan19')&&ramaGlos.fuentes.includes('yernosJuan'));
assert.ok(!textoRevisado(ramaGlos,8).some(m=>m.id==='piede'||m.id==='piedadM'));
assert.ok(textoRevisado(ramaGlos,2).some(m=>m.id==='piede'));
const lasCuentas=a.historias.find(h=>h.id==='cuentas');
assert.equal(textoRevisado(lasCuentas,1).filter(m=>m.texto.startsWith('Silvia')).map(m=>m.id).join('/'),'silviaIsa/silviaHija');
assert.equal(textoRevisado(lasCuentas,6).map(m=>m.id).join('/'),'joseLeonP');
const puenteIsa=a.historias.find(h=>h.id==='puenteIsa');
assert.deepEqual(Array.from(puenteIsa.esquema.ramas,r=>r.slice(1).join(',')),['diego,isabel','anaMari,javier','bibiano,faustina','joseLeonP,luisaSosa']);
for(const ref of ['futbolJavier','seis','padresJavier','tierras','asiento70','ramaFaustina'])assert.ok(puenteIsa.fuentes.includes(ref));
const juanYJavier=a.historias.find(h=>h.id==='futbolJavier');
assert.equal(textoRevisado(juanYJavier,1).map(m=>m.id).join('/'),'javier/juanS');
assert.equal(juanYJavier.serieFotos.fotos.join('/'),'feria-calixtos-1954/imperio/cascajosc');
assert.ok(a.fotos['feria-calixtos-1954'].soloContexto);
assert.equal(textoRevisado(a.historias.find(h=>h.id==='escuelaEspinos'),5).map(m=>m.id).join('/'),'bibiano/pedroO/marcos');
assert.ok(a.recortes.find(c=>c.ref==='caminoEspinos54')?.pendiente);
assert.ok(a.recortes.find(c=>c.ref==='sixtoPino59')?.pendiente);
assert.ok(a.recortes.find(c=>c.ref==='inspeccionTasarte52').pie.includes('sin nombres'));
const alistamiento=a.historias.find(h=>h.id==='quintasRios');
assert.equal(alistamiento.serieFotos.fechas.join('|'),'Calles|1910|1920');
assert.equal(a.fuentes.nocheCiudad10[3],'https://www3.gobiernodecanarias.org/aplicaciones/publicadoresperia/#/showDocumentos/1a25df00026a10000000000000001c03');
assert.equal(a.fuentes.nocheCiudad20[3],'https://www3.gobiernodecanarias.org/aplicaciones/publicadoresperia/#/showDocumentos/1a244fc0e7f380000000000000001bff');
assert.ok(enlacesRelato('quintasRios').some(m=>m.id==='juanRios'));
assert.ok(!enlacesRelato('quintasRios').some(m=>m.id==='juan'||m.id==='pedroCris'));
assert.ok(a.fuentes.seccionesDatos41[1].includes('2650'));
assert.equal(a.historias.find(h=>h.id==='sancion').piezas[6].join('|'),'escuela-abril-1940|bibiano-dos-anos-1940|bibiano-san-nicolas-1940');
const bandaCalle=a.historias.find(h=>h.id==='bandaCalle');
assert.equal(bandaCalle.serieFotos.fechas.join('|'),'1930–31|1934|1984|2008');
assert.equal(bandaCalle.piezas[3].join('|'),'direccion-banda-septiembre-1959|banda-plaza-1959');
assert.equal(a.fotos['banda-1963'].soloContexto,true);
assert.ok(a.fuentes.bandaPlaza59[3].endsWith('35538#page=152'));
assert.ok(a.fuentes.bandaDespues63[3].endsWith('#page=18'));
assert.ok(a.fuentes.arreglosBanda[3].endsWith('#page=51'));
assert.ok(!enlacesRelato('bandaCalle').some(m=>['anaMari','antonio'].includes(m.id)));
const actaDeLaPalmilla=a.historias.find(h=>h.id==='esquinaOjeda');
assert.equal(actaDeLaPalmilla.cotejoListas.filas.length,3);
assert.equal(textoRevisado(actaDeLaPalmilla,0).map(m=>m.id).join('/'),'paco');
for(const i of [1,2,3,5])assert.equal(textoRevisado(actaDeLaPalmilla,i).length,0);
assert.ok(textoRevisado(actaDeLaPalmilla,4).some(m=>m.texto==='Pepe Ojeda del Hoyo'&&m.id==='pepeO'));
for(const i of [0,1,2])assert.equal(textoRevisado(a.historias.find(h=>h.id==='lali'),i).find(m=>m.texto==='Juan Antonio').id,'juanA');
assert.ok(a.recortes.filter(c=>c.pregunta).every(c=>c.pendiente&&/^¿.*\?$/.test(c.pregunta)));
assert.equal(a.recortes.filter(c=>c.historia==='pistasInglesas'&&c.pregunta).length,0);
assert.ok(a.recortes.find(c=>c.ref==='cunadoAlcalde52').pregunta.includes('Titi Carmen'));
const garajeDelAbuelo=a.historias.find(h=>h.id==='garajeBibiano');
assert.equal(textoRevisado(garajeDelAbuelo,1).map(m=>m.id).join('/'),'paco/faustina/bibiano');
assert.equal(textoRevisado(garajeDelAbuelo,3).length,0);
assert.ok(a.hitos.some(h=>h.historia===garajeDelAbuelo.id&&h.ids.join('/')==='bibiano/paco'&&h.inicio===1950));
const ramaDeLaPlaza=a.historias.find(h=>h.id==='subidaRama');
assert.equal(textoRevisado(ramaDeLaPlaza,1).map(m=>m.id).join('/'),'ventura');
assert.equal(textoRevisado(ramaDeLaPlaza,2).map(m=>m.id).join('/'),'pepeO');
assert.ok(a.hitos.some(h=>h.historia==='subidaRama'&&h.ids.join('/')==='ventura/pepeO'&&h.fin===1951));
assert.equal(textoRevisado(ramaDeLaPlaza,3).map(m=>m.id).join('/'),'marina/carmen/faustina/ventura/pepeO/diego/lali/felix');
assert.equal(textoRevisado(a.historias.find(h=>h.id==='edadCura'),8).map(m=>m.id).join('/'),'magdalena');
for(const foto of ramaDeLaPlaza.fotos.filter(k=>k.startsWith('rama-'))){
  assert.ok(a.fotos[foto].soloContexto);
  assert.ok(!Object.values(a.personas).some(p=>p.fotos.includes(foto)));
}
assert.equal(a.recortes.find(c=>c.ref==='grsi66').personas.join(','),'piede,alanJones');
for(const [ref,id,lugar,anio] of [['grsi66','piede','cheltenham',1966],['grsi68','carmenRios','cheltenham',1968],['grsi71','lolaRios','gloucester',1971]]){
  assert.equal(g.gruposMapa(anio).get(lugar).length,1);
  const h=g.gruposMapa(anio).get(lugar)[0];
  assert.ok(h.fuente===ref&&h.ids[0]===id&&!g.identidadAbierta(h));
  assert.equal(h.ids[1],g.relaciones(id).find(r=>r.tipo==='pareja').id);
  assert.ok(a.recortes.some(c=>c.ref===ref&&!c.pendiente&&c.foto));
}
assert.ok(!enlacesRelato('pistasInglesas').some(x=>x.id==='toni'));
assert.equal(g.relaciones('carmenRios').find(p=>p.id==='lolaRios').rol,'Hermana');
assert.equal(enlacesRelato('ochoRios').find(m=>m.texto==='Lola').id,'lolaRios');
assert.equal(enlacesRelato('ochoRios').find(m=>m.texto==='Carmen').id,'carmenRios');
assert.ok(a.personas.carmenRios.fuentes.includes('inglaterraRios')&&a.personas.lolaRios.fuentes.includes('inglaterraRios'));
const juanes=g.menciones(ochoHermanos.parrafos[0],ochoHermanos.personas,ochoHermanos.fuentes).filter(m=>/^Juan (?:Antonio )?Ríos Martín$/.test(m.texto));
assert.equal(juanes.map(m=>m.id).join('/'),'juanRios/juanRioHijo');
assert.equal(g.relaciones('bioco').filter(r=>r.tipo==='padre').map(r=>r.id).join('/'),'juanRioHijo');
assert.ok(!g.menciones('Un maestro de San Mateo llamado Juan Ríos Martín.',['juanRios'],[]).some(m=>m.id));
const claseTasarte=a.historias.find(h=>h.id==='aulaTasarte');
const mencionesAula=claseTasarte.parrafos.flatMap(t=>g.menciones(t,claseTasarte.personas,claseTasarte.fuentes)).filter(m=>m.id);
assert.ok(mencionesAula.some(m=>m.id==='juanRios'&&m.texto==='Juan Ríos Martín'));
assert.ok(!mencionesAula.some(m=>['cristinaIsa','juanRioHijo'].includes(m.id)));
assert.equal(g.menciones('Cristina Moreno Umpiérrez y Cristina, hermana de Isa.',['isabel'],[]).filter(m=>m.id).map(m=>m.id).join('/'),'cristinaIsa/isabel');
assert.ok(!g.menciones('Pedro Rodríguez vivía en La Aldea.',hLL.personas,hLL.fuentes).some(m=>m.id));
assert.ok(g.menciones('Pedro volvió a Mogán.',hLL.personas,hLL.fuentes).some(m=>m.id==='pedroLL'));
assert.ok(claseTasarte.fotos.every(id=>a.personas.juanRios.fotos.includes(id)));
assert.equal(claseTasarte.fotos.filter(id=>a.fotos[id].ref==='tasartePajar').length,3);
assert.equal(a.fotos['tasartico-reclamacion-1950'].ref,'defensaTasartico50');
assert.ok(enlacesRelato('planoBibiano').every(m=>!m.id||m.id==='bibiano'));
assert.equal(a.fotos['juan-alcalde-la-aldea-1947'].tipo,'De época');
assert.ok(!a.personas.juanLeonM.fotos.includes('juan-alcalde-la-aldea-1947'));
assert.ok(a.personas.bibiano.fotos.includes('aseo-bibiano-1952'));
assert.equal(a.historias.find(h=>h.id==='cuarentena').parrafos.find(p=>p.includes('Caroline'))?.includes('18 de enero'),true);
assert.equal(a.historias.find(h=>h.id==='cuarentena').parrafos.some(p=>p.includes('34 bajas')),true);
assert.ok(!enlacesRelato('escuelasRios').some(m=>m.texto==='Juan Ríos Martín'&&m.id));
for(const ref of ['interinoLlanos35','arucas52','molledo48'])assert.ok(a.recortes.some(c=>c.ref===ref&&c.pendiente));
assert.equal(a.recortes.find(c=>c.ref==='anaMusica95').pendiente,true);
const linksLL=hLL.parrafos.flatMap(t=>g.menciones(t,hLL.personas,hLL.fuentes)).filter(m=>m.id);
assert.equal(linksLL.filter(m=>m.texto==='Pedro'&&m.id==='pedroLL').length,4);
assert.ok(!linksLL.some(m=>m.id==='pedroCris'||m.id==='juliaCris'));
assert.ok(linksLL.filter(m=>m.texto==='José').every(m=>m.id==='joseLL'));
assert.ok(!g.menciones('Pedro salió de La Aldea.',['javier'],[]).some(m=>m.id));
assert.ok(g.menciones('Pedro y Julia son hijos de Cris.',['javier'],[]).some(m=>m.id==='pedroCris'));
assert.equal(enlaces('isabel').find(m=>m.texto==='Silvia').id,'silviaIsa');
assert.equal(enlaces('isabel').find(m=>m.texto==='Silvia de Castro León').id,'silviaHija');
assert.equal(enlaces('silviaHija').find(m=>m.id==='silviaIsa').texto,'Silvia');
assert.ok(!g.menciones('El sustituto era don Néstor León.',['nestor'],[]).some(m=>m.id==='nestor'));
assert.ok(enlaces('alberto').some(m=>m.ref==='ojosAlberto'));
assert.deepEqual([...g.itinerario('javier')].map(h=>h.inicio),[1954,1958,1959,1960,2024]);
for(const id of ids){
  const partes=enlaces(id);
  assert.equal(partes.map(m=>m.texto).join(''),a.personas[id].biografia);
  assert.ok(partes.every(m=>(!m.id||m.id!==id&&a.personas[m.id])&&(!m.ref||a.personas[id].fuentes.includes(m.ref))));
}
for(const r of a.historias)for(const texto of r.parrafos){
  const partes=g.menciones(texto,r.personas,r.fuentes);
  assert.equal(partes.map(m=>m.texto).join(''),texto);
  assert.ok(partes.every(m=>(!m.id||a.personas[m.id])&&(!m.ref||r.fuentes.includes(m.ref))));
}
assert.equal(g.buscar('yarena').join(','),'isabel');
assert.equal(g.relaciones('marina').find(p=>p.id==='ventura').rol,'Esposo');
assert.equal(g.relaciones('bibiano').find(p=>p.id==='pedroO').rol,'Hermano');
assert.equal(g.relaciones('bibiano').find(p=>p.id==='faustina').rol,'Esposa');
assert.equal(g.relaciones('faustina').find(p=>p.id==='anaR').fuente,'familiaS');
assert.equal(g.relaciones('carmen').find(p=>p.id==='pepeO').rol,'Esposo');
assert.equal(a.familias.sanchez.total,6);
assert.equal(a.familias.sanchez.hijos.length,6);
assert.equal(a.familias.sanchez.hijos.join(','),'marilola,juanS,pedroS,anaMari,gloriaS,teresaS');
for(const id of a.familias.sanchez.hijos){
  const parientes=g.relaciones(id);
  assert.equal(parientes.filter(p=>p.tipo==='hermano').length,5);
  assert.equal(parientes.filter(p=>p.tipo==='padre').map(p=>p.id).sort().join(','),'bibiano,faustina');
}
assert.equal(g.relaciones('anaMari').find(r=>r.id==='hermanoE').tipo,'pareja');
assert.equal(g.relaciones('hermanoE').find(r=>r.id==='anaMari').tipo,'pareja');
assert.equal(g.relaciones('anaMari').filter(p=>p.tipo==='primo').length,17);
assert.ok(!g.relaciones('anaMari').some(r=>r.id==='javier'));
assert.ok(!g.relaciones('javier').some(r=>r.id==='juanS'));
assert.equal(g.relaciones('alberto').find(p=>p.id==='anaMari').rol,'Prima');
assert.equal(g.relaciones('estela').find(p=>p.id==='hermanoE').rol,'Hermano');
assert.equal(g.relaciones('alberto').filter(p=>p.tipo==='hijo').length,4);
for(const id of ['pedrin','loli','lidia']){
  const entorno=g.relaciones(id);
  assert.equal(entorno.filter(x=>x.tipo==='padre').map(x=>x.id).sort().join(','),'carmela,marcos');
  assert.equal(entorno.filter(x=>x.tipo==='hermano').length,2);
  assert.equal(entorno.filter(x=>x.tipo==='primo').length,6);
}
assert.equal(g.relaciones('lidia').find(x=>x.id==='josePedro').rol,'Esposo');
assert.equal(g.relaciones('lali').find(x=>x.id==='felix').rol,'Tío');
assert.equal(g.relaciones('felix').find(x=>x.id==='lali').rol,'Sobrina');
assert.equal(g.relaciones('juanFelix').find(x=>x.id==='felix').rol,'Padre');
assert.equal(g.relaciones('juanFelix').filter(x=>x.tipo==='hijo').length,2);
assert.equal(g.buscar('Oliver').join(','),'alberto');
assert.equal(g.relaciones('marilola').find(p=>p.id==='navas').rol,'Esposo');
for(const id of ['diego','daniel']){
  assert.equal(g.relaciones(id).filter(p=>p.tipo==='primo'&&p.fuente==='dobleRios').length,4);
  assert.equal(g.relaciones(id).find(p=>p.id==='hermanoE').rol,'Padre');
}
assert.equal(g.relaciones('estela').find(p=>p.id==='piedadM').rol,'Madre');
assert.equal(g.relaciones('hermanoE').find(p=>p.id==='juanRios').rol,'Padre');
assert.equal(g.relaciones('lali').find(p=>p.id==='carmen').rol,'Madre');
assert.equal(g.relaciones('juanA').find(p=>p.id==='pepeO').rol,'Padre');
assert.equal(g.buscar('Pepito').join(','),'marcos');
assert.equal(g.nombre('marcos'),'Marcos Antonio Sánchez Ojeda');
for(const alias of ['Marcos Sánchez Ojeda','Pepe Sánchez','Marcos Antonio Sánchez Ojeda'])assert.ok(g.buscar(alias).includes('marcos'));
assert.ok(a.personas.marcos.fuentes.includes('esquelaMarcos'));
assert.ok(a.personas.marcos.fuentes.includes('aniversarioMarcos'));
for(const [id,nombre,apodo,apellidos] of [['pedrin','Pedro','Pedrín','Sánchez González'],['loli','Dolores','Loli','Sánchez González'],['carmela','Carmen','Carmela','González Auyanet']]){
  assert.equal(a.personas[id].nombre,nombre);
  assert.ok(a.personas[id].alias.includes(apodo));
  assert.equal(g.apellidosVisibles(id),apellidos);
  assert.ok(a.personas[id].fuentes.includes('hijosGonzalez03'));
  assert.ok(enlacesRelato('disa').some(m=>m.id===id));
}
assert.ok(!enlacesRelato('disa').some(m=>m.id==='pedroCris'||m.id==='donPedro'));
assert.ok(!enlaces('padreC').some(m=>m.texto.startsWith('Juan')));
assert.equal(a.personas.donPedro.apellidos,'Sánchez');
assert.ok(a.hitos.some(h=>h.historia==='antonioCharco'&&h.ids.includes('antonioS')&&h.fuente==='alumno'));
assert.ok(a.hitos.some(h=>h.historia==='linagua'&&h.fuente==='linaguaNota'));
assert.ok(a.hitos.some(h=>h.historia==='servicios'&&h.fuente==='cursillos31'));
for(const h of a.historias){
  if(h.acceso)assert.ok(h.fuentes.includes(h.acceso),h.id);
  for(const [ref] of h.consulta?.enlaces||[])assert.ok(h.fuentes.includes(ref),ref);
  for(const id of h.relacionados||[])assert.ok(h.id!==id&&a.historias.some(rel=>rel.id===id),id);
}
assert.equal(g.buscar('cambuyonero').join(','),'padreC');
assert.equal(g.relaciones('marcos').find(p=>p.id==='carmela').rol,'Esposa');
assert.equal(g.relaciones('carmela').find(p=>p.id==='padreC').rol,'Padre');
assert.equal(g.relaciones('bibiano').filter(p=>p.tipo==='hermano').map(p=>p.id).sort().join(','),'antonioS,marcos,pedroO,vicente');
assert.deepEqual([...g.relaciones('antonioS')].map(r=>[r.tipo,r.id]),[['hermano','bibiano']]);
assert.equal(a.personas.marcos.fotos[0],'carnaval-marcos');
assert.ok(a.personas.marcos.fuentes.includes('pepitoFoto'));
assert.equal(g.gruposMapa(2006).has('londres'),false);
assert.equal(new Set(a.anden).size,7);
assert.equal(a.anden[0],'jinete-anden-1922');
assert.equal(a.fotos[a.anden[0]].tipo,'De época');
assert.equal(a.anden[1],'pastor-arenas');
assert.equal(a.fotos[a.anden[1]].tipo,'De época');
assert.ok(a.anden.slice(2).every(k=>a.fotos[k]?.tipo==='Del lugar'));
assert.equal(a.personas.rayko.retrato,'rayko-guiniguada');
assert.equal(a.personas.rayko.fotos[0],a.personas.rayko.retrato);
assert.ok(a.personas.nestor.enlaces.some(([ref])=>ref==='nestorRed'));
for(const [titulo,nota,refs] of trayectoria.consultas){
  assert.ok(titulo&&nota);
  for(const ref of refs.split(' '))assert.ok(trayectoria.fuentes.includes(ref)&&a.fuentes[ref],ref);
}
for(const h of a.historias){
  assert.equal(new Set(h.fotos).size,h.fotos.length,h.id);
  const ilustraciones=h.ilustraciones||[];
  assert.equal(new Set(ilustraciones).size,ilustraciones.length,h.id);
  for(const id of ilustraciones)assert.ok(h.fotos.slice(2).includes(id)&&a.fotos[id],h.id);
}
for(const id of ['donPedro','doloresO']){
  const padre=g.relaciones('bibiano').find(x=>x.id===id);
  assert.equal(padre.fuente,'padres41');
  assert.equal(g.relaciones(id).find(x=>x.id==='bibiano').fuente,'padres41');
  assert.equal(g.relaciones(id).find(x=>x.id==='marcos').fuente,'hermanosS');
  assert.ok(a.personas[id].fuentes.includes('hermanosS'));
  assert.ok(a.fuentes.padres41[3].endsWith('34872#page=23'));
  assert.match(a.fuentes[padre.fuente][2],/Pedro Sánchez y María Dolores Ojeda/);
  assert.ok(a.personas[id].fuentes.includes('parroquiaSanN'));
}
const dosFranciscos=a.historias.find(h=>h.id==='firmaRamos');
assert.equal(dosFranciscos.fotos[0],'ramos-firma-1880');
assert.equal(a.recortes.filter(c=>c.historia==='firmaRamos'&&c.completa).length,20);
assert.equal(enlacesRelato('firmaRamos').filter(m=>m.id==='gonzalez').length,1);
assert.ok(!enlacesRelato('firmaRamos').some(m=>m.texto.includes('Ramírez González')));
assert.ok(a.recortes.find(c=>c.ref==='ramosFirma80').pendiente);
const gestora=a.historias.find(h=>h.id==='gestora36');
assert.match(gestora.parrafos[2],/diez y seis.*diez y siete/);
assert.match(gestora.parrafos[4],/a las tres de la tarde/);
assert.equal(gestora.piezas[5].length,2);
assert.ok(a.personas.bibiano.fuentes.includes('firmaCirculo'));
assert.ok(a.recortes.some(c=>c.ref==='teniente28'&&c.pendiente));
assert.equal(a.hitos.find(e=>e.fuente==='destitucion23').historia,'gestora36');
const padresDeBibiano=a.historias.find(h=>h.id==='padresBibiano');
assert.equal(g.nombre('donPedro'),'Pedro Sánchez');
assert.ok(padresDeBibiano.fuentes.includes('finca24'));
assert.equal(new Set(a.recortes.filter(r=>['finca24','proyectoPuerto59','finPuerto59'].includes(r.ref)).map(r=>r.completa)).size,3);
assert.equal(padresDeBibiano.consulta.enlaces.length,4);
assert.ok(a.recortes.some(c=>c.ref==='finca24'&&c.pendiente&&c.foto));
assert.ok(!g.menciones('Pedro Sánchez Rodríguez y Viviano Sánchez Ojeda',padresDeBibiano.personas,padresDeBibiano.fuentes).some(m=>m.id));
for(const id of ['diaz','gonzalez']){
  assert.ok(!g.relaciones(id).some(x=>x.tipo==='padre'));
  assert.ok(a.historias.find(h=>h.id==='antesRamos').personas.includes(id));
}
assert.equal(g.nombre('doloresO'),'María Dolores Ojeda');
assert.ok(padresDeBibiano.personas.includes('antonioS'));
for(const fuente of ['alumno','molinosVecinos','archivoAPSNT','guiaZorLP','tropaLasPalmas'])assert.ok(padresDeBibiano.fuentes.includes(fuente));
for(const frase of ['Pedro Sánchez Rodríguez','Pedro Segura Almeida'])assert.ok(!g.menciones(frase,padresDeBibiano.personas,padresDeBibiano.fuentes).some(m=>m.id));
for(const id of ['pedroO','donPedro','bibiano','doloresO','antonioS'])assert.ok(padresDeBibiano.parrafos.some(t=>g.menciones(t,padresDeBibiano.personas,padresDeBibiano.fuentes).some(m=>m.id===id)),id);
assert.equal(a.historias.find(h=>h.id==='cartero').fotos[0],a.anden[0]);
assert.equal(a.personas.padreLeon.retrato,'miguel-leon-martin');
assert.equal(a.personas.javier.fotos.slice(0,2).join(','),'javier-colegio-1959,javier-colegio-2024');
for(const [id,titulo] of Object.entries({gonzalez:'Familia Ramos González',diego:'Familia Ríos Sánchez',raquel:'Familia Quiñones Pereira',bibiano:'Familia Sánchez Ojeda',isabel:'Familia León Ponte*',juliaCris:'Familia de Julia',anaHija:'Familia Ríos Quiñones'}))assert.equal(g.tituloFamilia(id),titulo);
assert.equal(g.buscar('organista').join(','),'cronista');
assert.equal(g.relaciones('hector').filter(p=>p.tipo==='hijo').length,2);
assert.equal(g.relaciones('cronista').find(p=>p.id==='santiago').rol,'Hermano');
assert.equal(g.relaciones('santiago').find(p=>p.id==='hector').rol,'Padre');
assert.equal(g.relaciones('juan').find(p=>p.id==='alcalde').fuente,'tierras');
assert.equal(g.relaciones('alcalde').find(p=>p.id==='juan').rol,'Primo');
assert.equal(g.relaciones('alcalde').length,1);
assert.ok(a.personas.cronista.fuentes.includes('joseFamilia'));
assert.ok(!a.fuentes.joseFamilia[3]);
assert.equal(g.gruposMapa(1971).get('ibiza')[0].ids.join(','),'santiago,cronista,hector');
assert.deepEqual([...g.gruposMapa(1927).keys()].sort(),['aldea','habana','moya']);
for(const [id,[label,url]] of Object.entries({...a.portraits,...a.fotoDeGrupo})){
  assert.ok(a.personas[id]&&label);
  assert.ok(a.personas[id].fuentes.some(k=>a.fuentes[k][3]===url));
}
assert.equal(g.relaciones('paco').filter(r=>r.tipo==='hijo').length,12);
assert.equal(g.relaciones('alberto').find(r=>r.id==='hector').rol,'Hermano');
assert.equal(g.relaciones('juanB').find(r=>r.id==='lorenza').rol,'Hermana');
assert.equal(g.buscar('saxofon')[0],'alberto');
assert.equal(g.buscar('Juan Ramos Barrionuevo')[0],'juanB');
assert.equal(g.gruposMapa(2019).get('palmas')[0].ids[0],'juanB');
assert.equal(new Set(a.hitos.map(h=>h.clave)).size,a.hitos.length);
assert.equal(new Set(a.historias.map(h=>h.id)).size,a.historias.length);
for(const h of a.historias) {
  assert.ok(h.parrafos.length>=3&&h.fuentes.length);
  if(h.esquema){
    // Un relato con árbol abre con sus ramas. Las fotos de época solo
    // ilustran los párrafos a los que están expresamente asociadas.
    assert.deepEqual([...h.fotos].sort(),Object.values(h.juntoAlParrafo||{}).sort());
    for(const [rotulo,...ids] of h.esquema.ramas)assert.ok(rotulo&&ids.length>=2&&ids.every(id=>h.personas.includes(id)));
  }else assert.ok(h.fotos.length>1);
  assert.ok(h.personas.every(k=>a.personas[k])&&h.fuentes.every(k=>a.fuentes[k])&&h.fotos.every(k=>a.fotos[k]));
}
assert.equal(g.relaciones('ana').find(r=>r.id==='barrionuevoPadre').rol,'Padre');
assert.equal(g.relaciones('carlos').find(r=>r.id==='lorenza').rol,'Madre');
assert.equal(g.relaciones('hector').find(r=>r.id==='cronista').rol,'Hijo');
assert.equal(a.personas.maruca.retrato,'mary');
assert.equal(new Set(ids.map(g.etiqueta)).size,ids.length);
for (const id of ids) {
  const p=a.personas[id];
  assert.ok((p.fotos.length||p.sinRetrato&&g.relaciones(id).length)&&p.fuentes.length);
  p.fotos.forEach(k=>assert.ok(a.fotos[k]));
  p.fuentes.forEach(k=>assert.ok(a.fuentes[k]));
  assert.ok(g.buscar(g.nombre(id)).includes(id));
  assert.ok(g.miembros(g.ramaDe(id)).includes(id));
  for (const {id:other,tipo,fuente} of g.relaciones(id)) {
    assert.ok(other!==id && a.fuentes[fuente]);
    const back=g.relaciones(other).find(r=>r.id===id);
    assert.equal(back.tipo,({padre:'hijo',hijo:'padre',abuelo:'nieto',nieto:'abuelo',tio:'sobrino',sobrino:'tio'}[tipo]||tipo));
  }
}
assert.equal(g.relaciones('magdalena').find(p=>p.id==='faustina').rol,'Hija');
assert.equal(g.relaciones('faustina').find(p=>p.id==='paco').rol,'Hermano');
assert.equal(g.relaciones('paco').find(p=>p.id==='faustina').rol,'Hermana');
assert.equal(g.relaciones('juan').find(p=>p.id==='magdalena').rol,'Hermana');
for(const [q,id] of [['Hector cubaldo','hector'],['Maruca','maruca'],['paco','paco'],['leon juan','juan']])assert.equal(g.buscar(q)[0],id);
assert.equal(g.buscar('ninguno').length,0);
assert.equal(a.personas.lorenza.retrato,'lorenza');
for(const [id,pic,ref] of [['daniel','daniel-arona','arona23'],['diego','diego-altia','altia24'],['raquel','raquel-radio','rtvcFoto']]){
  assert.equal(a.personas[id].retrato,pic);
  assert.equal(a.personas[id].fotos[0],pic);
  assert.equal(a.fotos[pic].ref,ref);
  assert.ok(a.personas[id].fuentes.includes(ref));
  assert.ok(g.itinerario(id).some(h=>h.historia==='oficiosRios'));
}
assert.ok(g.gruposMapa(2013).has('arona'));
assert.equal(a.hitos.find(h=>h.fuente==='sorriba').foto,'peticion-aldea-1927');
for (const [persona,ref,historia] of [['lorenza','inmemoriam','galdar'],['juanB','coral','gloria'],['rayko','raykoBanda','pianos'],['juan','sorriba','gaceta']]){
  const imagenes=Object.values(a.fotos).filter(f=>f.ref===ref);
  assert.equal(imagenes.length,ref==='sorriba'?2:1);
  const relato=a.historias.find(h=>h.id===historia);
  assert.ok(a.documentos.some(d=>d.ref===ref&&d.historia===historia));
  for (const foto of imagenes)assert.ok(a.personas[persona].fotos.includes(foto.id)&&relato.fotos.includes(foto.id));
}
for(const [k,p] of Object.entries(a.fotos)){
  for(const ref of p.otrasFuentes||[])assert.ok(a.fuentes[ref]?.[3],k+' / '+ref);
  if(p.ref){
    assert.ok(p.autor&&p.pagina&&p.licencia&&p.url===a.fuentes[p.ref][3]);
    assert.ok(['oldpik.com','www.bienmesabe.org','commons.wikimedia.org','ea8rcb.es','infonortedigital.com','revistaelpajar.com',
      'mdc.ulpgc.es','prensahistorica.mcu.es','ufdcimages.uflib.ufl.edu','veda.bbtk.ull.es','www.boe.es','dialnet.unirioja.es',
      'www.los80pasanfactura.com','www.idecanarias.es','www.gobiernodecanarias.org','wp.ull.es','miplayadelascanteras.com',
      'www.saltodelpastorcanario.org','www3.gobiernodecanarias.org','www.udemy.com','silospeceshablaran.com','fedac.org','vidamaritima.com','hermes.bbtk.ull.es',
      'www.radiofarodelnoroeste.es','www.perinkebigband.com','www.fundacionmapfrecanarias.org',
      'www.soldelsurtenerife.com','www.altiacompany.com','rtvc.es','www.ull.es','sede.gobiernodecanarias.org','www.redalyc.org',
      'www.fotosantiguascanarias.org','www.realacademiasantelmo.org','artevirgo.blogia.com','www.flickr.com','www.freebmd.org.uk','ww3.gloucestershire.gov.uk','documentos.docutren.com','www.geograph.org.uk','transparencia.villademoya.es','lpgcsostenible.laspalmasgc.es','laregenta.org','sabiosguiasinterpretes.com','riull.ull.es'].includes(new URL(p.url).hostname));
    assert.ok(a.historias.find(h=>h.id===p.historia)?.fotos.includes(k));
  }else assert.ok(p.autor&&p.licencia&&p.url.startsWith(k==='magisterio-aldea'?'https://www.gobiernodecanarias.org/':k==='mary'||p.publicacion?'https://www.bienmesabe.org/':'https://commons.wikimedia.org/'));
  assert.ok(fs.statSync(path.join(__dirname,'..',p.src)).size>(p.miniatura?4000:5000));
  if(p.soloContexto){
    const historia=a.historias.find(h=>h.id===p.historia);
    assert.ok(historia?.personas.length&&historia.fotos.includes(k)&&historia.fuentes.includes(p.ref),k);
    assert.equal(p.tipo,k==='castillo-fundacion'?'Del lugar':'De época');
    assert.ok(!ids.some(i=>a.personas[i].fotos.includes(k)),k);
    assert.ok(a.documentos.some(d=>d.tipo==='foto'&&d.ref===p.ref&&d.historia===p.historia),k);
  }else assert.ok(ids.some(i=>a.personas[i].fotos.includes(k)));
}
const imagenes=vm.runInNewContext(read('fototeca.js')+'\nreferenciasVisuales(a)',{a});
for(const d of a.documentos.filter(d=>d.tipo==='foto'))assert.ok(imagenes.some(x=>a.fuentes[x.ref][3]===a.fuentes[d.ref][3]));
for(const [,url] of Object.values({...a.portraits,...a.fotoDeGrupo}))assert.ok(imagenes.some(x=>a.fuentes[x.ref][3]===url));
assert.equal(new Set(imagenes.map(x=>a.fuentes[x.ref][3])).size,imagenes.length);
for(const [id,ref] of [['casa-columnas-1929','casaFoto'],['casa-columnas-fachada','casaFoto'],['casa-columnas-detalle','casaDetalle'],['colegio-santo-tomas-1919','diario1919'],['santo-tomas-1926','patria26']]){
  assert.equal(a.fotos[id].ref,ref);
  assert.match(a.fotos[id].src,/^(photos|documentos)\//);
}
assert.ok(a.fuentes.casaDetalle[3].endsWith('#page=130'));
assert.equal(a.historias.find(h=>h.id==='casaColumnas').fotos[0],'casa-columnas-1929');
for(const id of ['bibiano','ramos'])assert.equal(a.personas[id].fotos[0],'magisterio-aldea');
assert.equal(a.fotoDeGrupo.paco,undefined);
assert.equal(a.documentos.find(d=>d.ref==='doc49').personas.join(','),'bibiano,ramos');
assert.equal(a.historias.find(h=>h.id==='maestros').personas.join(','),'bibiano,ramos,faustina,padreLeon');
assert.ok(a.personas.faustina.fuentes.includes('viajeFaustina'));
assert.ok(a.personas.bibiano.fuentes.includes('istmoFamilia'));
assert.ok(a.personas.padreLeon.fuentes.includes('tenderete84'));
assert.ok(!g.menciones('Faustina Suárez',['padreLeon'],[]).some(t=>t.id==='faustina'));
assert.equal(g.itinerario('bibiano').find(h=>h.inicio===1922).historia,'istmo');
assert.ok(g.itinerario('faustina').find(h=>h.fuente==='prensaRoger').certeza.includes('sin confirmar'));
for(const [desde,hasta,titulo,explicacion,historia,ref] of a.epocas){
  assert.ok(desde<=hasta&&titulo&&explicacion&&a.historias.some(r=>r.id===historia)&&a.fuentes[ref][3]);
}
for(const h of a.hitos) {
  assert.equal(a.epocas.filter(([d,f])=>h.inicio>=d&&h.inicio<=f).length,1);
  assert.ok(h.inicio<=h.fin&&h.ids.every(i=>ids.includes(i)));
  if(!h.ids.length)assert.ok(h.certeza==='Contexto histórico'&&h.historia&&a.fotos[h.foto].soloContexto);
  assert.ok(a.fuentes[h.fuente]&&a.fotos[h.foto]&&(!h.lugar||a.lugares[h.lugar]));
}
assert.deepEqual([...g.gruposMapa(1920).keys()].sort(),['aldea','habana','moya','palmas','tenerife']);
assert.equal(g.gruposMapa(1930).size,0);
assert.equal(g.porAnio(1928).length,5);
assert.equal(g.gruposMapa(1924).get('habana').length,6);
assert.ok(g.gruposMapa(1924).get('habana').some(h=>h.fuente==='comiteJunio24'));
assert.deepEqual([...g.gruposMapa(1959).keys()].sort(),['aldea','barcelona','palmas']);
assert.equal(g.gruposMapa(1966).has('habana'),false);
for(const branch of ['general','auyanet','familiaAna','familiaJose','familiaTeresa','juanRosadelia','pedroMarina','gloriaPepe','hijasDiego','musicosLeon','yarena','rios','riosMartin','estela','navas','doble','abuelos','carmela','vivos','felix','sanchez','ojeda','ojedaR','ventura','diaz','leon','llarena','primos','maestrosLeon','barrionuevo','legado'])for(const [sm,medium] of [[true,false],[false,true],[false,false]]){
  const layout=graph(branch,a.familias,sm,medium);
  const items=layout.nodos;
  if(branch==='primos'){
    assert.deepEqual(new Set(items.map(n=>n.id)),new Set(g.miembros(branch)));
    assert.deepEqual([...layout.lineas].filter(l=>l.tipo==='primo').map(l=>l.ids.join(',')).sort(),['juan,alcalde']);
    assert.equal(layout.uniones.length,3);
    const isa=new Set(g.miembros('yarena'));
    assert.ok(!layout.lineas.some(l=>l.ids.some(id=>isa.has(id))&&l.ids.some(id=>!isa.has(id))));
    assert.ok(layout.lineas.some(l=>l.tipo==='pareja'&&l.ids.join(',')==='javier,chari'));
    assert.ok(layout.lineas.some(l=>l.tipo==='pareja'&&l.ids.join(',')==='bibiano,faustina'));
    assert.ok(!layout.lineas.some(l=>l.ids.includes('joseLeonP')&&l.ids.includes('alcalde')));
    assert.equal(new Set(items.map(n=>n.y)).size,4);
    assert.ok(!items.some(n=>['joseLL','pedroLL'].includes(n.id)));
  }
  if(branch==='auyanet'){
    assert.equal(new Set(items.filter(n=>a.familias.auyanet.hijos.includes(n.id)).map(n=>n.y)).size,1);
    for(const id of a.familias.auyanet.hijos){
      const movil=graph(branch,a.familias,true,false,new Set(),id);
      assert.ok(Math.abs(movil.uniones[0].x-movil.nodos.find(n=>n.id===id).x)<=140);
    }
  }
  if(branch==='maestrosLeon'){
    assert.equal(layout.lineas.length,1);
    assert.equal(layout.lineas[0].tipo,'hermano');
  }
  if(branch==='yarena'){
    const node=id=>items.find(n=>n.id===id);
    assert.equal(new Set(items.map(n=>n.y)).size,4);
    assert.equal(node('joseLeonP').y,node('luisaSosa').y);
    assert.ok(node('joseLeonP').y<node('javier').y&&node('javier').y<node('cristinaIsa').y);
    assert.equal(node('javier').x,(node('joseLeonP').x+node('luisaSosa').x)/2);
    assert.equal(node('javier').x,(node('cristinaIsa').x+node('isabel').x)/2);
    assert.equal(node('chari').y,node('javier').y);
    const union=(node('javier').x+node('chari').x)/2;
    assert.equal(layout.uniones.length,1);
    assert.equal(layout.uniones[0].x,union);
    assert.ok(layout.lineas.some(l=>l.tipo==='pareja'&&l.ids.join(',')==='javier,chari'));
    assert.ok(layout.lineas.some(l=>l.tipo==='hijo'&&l.puntos[0][0]===union&&l.puntos[0][1]===node('javier').y));
    assert.ok(ancestros('isabel',g).lineas.some(l=>l.tipo==='pareja'&&l.ids.join(',')==='javier,chari'));
    for(const id of ['cristinaIsa','isabel','silviaIsa']){
      assert.ok(layout.lineas.some(l=>l.tipo==='hijo'&&l.ids.includes('chari')&&l.ids.includes('javier')&&l.puntos.some(([x,y])=>x===node(id).x&&y===node(id).y)));
    }
    for(const [madre,hijo,hija] of [['cristinaIsa','pedroCris','juliaCris'],['isabel','daniIsa','silviaHija']]){
      assert.equal(node(madre).x,(node(hijo).x+node(hija).x)/2);
      assert.equal(node(madre).y,node('silviaIsa').y);
      assert.equal(node(hijo).y,node('daniIsa').y);
      assert.equal(node(hija).y,node('daniIsa').y);
    }
  }
  if(['sanchez','abuelos','familiaAna'].includes(branch)){
    assert.equal(new Set(items.filter(n=>a.familias.sanchez.hijos.includes(n.id)).map(n=>n.y)).size,1);
  }
  if(branch!=='general')assert.deepEqual([...g.miembros(branch)].sort(),[...items].filter(n=>!n.titulo).map(n=>n.id).sort());
  for(const n of items){
    assert.ok(n.x-n.w/2+layout.x>=0&&n.x+n.w/2+layout.x<=layout.ancho);
    assert.ok(n.y+n.h/2+layout.y<=layout.alto);
    for(const o of items)if(n!==o)assert.ok(Math.abs(n.y-o.y)>=(n.h+o.h)/2||Math.abs(n.x-o.x)>=(n.w+o.w)/2);
    for(const l of layout.lineas)for(let i=1;i<l.puntos.length;i++) {
      const [x,y]=l.puntos[i-1],[u,v]=l.puntos[i];
      if([[x,y],[u,v]].some(([cx,cy])=>cx===n.x&&cy===n.y))continue;
      assert.ok(Math.max(x,u)<=n.x-n.w/2||Math.min(x,u)>=n.x+n.w/2||
        Math.max(y,v)<=n.y-n.h/2||Math.min(y,v)>=n.y+n.h/2,'Línea sobre '+n.id);
    }
  }
}
// La expansión se hace sobre el mismo dibujo. Verificar todas las combinaciones
// de filas y las ramas de los hijos para móvil, tableta y ordenador.
const llaves=['sanchez','barrionuevo','diaz','leon','rios','navas','hijasDiego','hector','lorenza','estela'];
for(let mascara=0;mascara<2**llaves.length;mascara++){
  const abiertas=new Set(llaves.filter((_,i)=>mascara&(1<<i)));
  for(const [sm,medium] of [[true,false],[false,true],[false,false]]){
    const arbol=graph('general',a.familias,sm,medium,abiertas);
    const nodos=new Map(arbol.nodos.map(n=>[n.id,n]));
    assert.equal(nodos.size,arbol.nodos.length);
    for(const n of arbol.nodos){
      assert.ok(n.x-n.w/2+arbol.x>=0&&n.x+n.w/2+arbol.x<=arbol.ancho);
      assert.ok(n.y-n.h/2+arbol.y>=0&&n.y+n.h/2+arbol.y<=arbol.alto);
      for(const m of arbol.nodos)if(n!==m&&Math.abs(n.y-m.y)<(n.h+m.h)/2){
        assert.ok(Math.abs(n.x-m.x)>=(n.w+m.w)/2,n.id+' y '+m.id+' · '+mascara);
      }
    }
    for(const k of llaves.slice(0,4))assert.ok(nodos.has('+'+k));
    for(const k of ['sanchez','barrionuevo']){
      const hijos=a.familias[k].hijos;
      assert.ok(hijos.every(i=>nodos.has(i)===abiertas.has(k)));
      if(abiertas.has(k))assert.equal(new Set(hijos.map(i=>nodos.get(i).y)).size,1);
    }
    assert.equal(nodos.has('carmenDiaz'),abiertas.has('diaz'));
    assert.equal(nodos.has('antonioR'),abiertas.has('leon'));
    assert.equal(nodos.has('anaHija'),abiertas.has('sanchez')&&abiertas.has('rios')&&abiertas.has('hijasDiego'));
    assert.equal(nodos.has('estelita'),abiertas.has('barrionuevo')&&abiertas.has('estela'));
    if(abiertas.has('sanchez')&&abiertas.has('barrionuevo'))assert.equal(nodos.get('teresaS').y,nodos.get('bebito').y);
  }
}
const ramaCompleta=[...llaves,'juanRosadelia','pedroMarina','gloriaPepe','familiaTeresa',
  'yurena','desire','gustavo','hijosEstelita','hijaDaniel','hijosJuanRios','bodaPiede','bodaCarmen','bodaLola'];
let pruebasNuevas=0;
for(const rama of ['general','sanchez','abuelos','familiaAna','familiaJose','familiaTeresa','navas','riosMartin','estela','hijasDiego','rios']){
  for(const [sm,medium] of [[true,false],[false,true],[false,false]]){
    for(const cerrar of ['',...ramaCompleta]){
      const abrir=new Set(ramaCompleta.filter(k=>k!==cerrar));
      const arbol=graph(rama,a.familias,sm,medium,abrir);
      const n=new Map(arbol.nodos.map(p=>[p.id,p]));
      assert.equal(n.size,arbol.nodos.length);
      for(const p of arbol.nodos){
        assert.ok(p.x-p.w/2+arbol.x>=0&&p.x+p.w/2+arbol.x<=arbol.ancho);
        for(const q of arbol.nodos)if(p!==q&&Math.abs(q.y-p.y)<(p.h+q.h)/2)
          assert.ok(Math.abs(q.x-p.x)>=(p.w+q.w)/2,p.id+' y '+q.id+' en '+rama);
      }
      if(n.has('pepin')){
        assert.ok(n.get('pepin').x<n.get('teresaS').x&&n.get('toni').x>n.get('teresaS').x);
        assert.equal(n.get('desire').y,n.get('raquelGarcia').y);
        assert.equal(n.has('paula'),abrir.has('yurena'));
        assert.equal(n.has('ines'),abrir.has('desire'));
        for(const par of ['pepin','toni'])assert.ok(arbol.lineas.some(l=>l.tipo==='pareja'&&l.ids.includes(par)&&l.ids.includes('teresaS')));
        for(const [hijo,pareja] of [['yurena','pepin'],['desire','pepin'],['raquelGarcia','toni']]){
          const x=(n.get('teresaS').x+n.get(pareja).x)/2;
          assert.ok(arbol.lineas.some(l=>l.tipo==='hijo'&&l.ids.includes(hijo)&&l.puntos[0][0]===x&&l.puntos[0][1]===n.get('teresaS').y));
        }
      }
      if(n.has('marisa')){
        assert.ok(arbol.lineas.some(l=>l.tipo==='pareja'&&l.ids.join('/')==='gustavo/marisa'));
        assert.ok(arbol.lineas.some(l=>l.tipo==='hijo'&&l.ids.includes('aliciaNavas')&&l.puntos[0][0]===n.get('gustavo').x));
      }
      if(rama==='general'&&!cerrar)for(const id of ['olivia','gloriaHija','rosadeliaHija','paula','aliciaNavas','aliciaEstelita','anaHija','lauraRios'])assert.ok(n.has(id));
      if(['familiaJose','riosMartin'].includes(rama))assert.equal(new Set(a.familias.riosMartin.hijos.map(id=>n.get(id).y)).size,1);
      pruebasNuevas++;
    }
  }
}
assert.equal(g.nombreVisible('anaHija'),'Ana Ríos Quiñones');
assert.equal(g.nombreVisible('juliaHija'),'Julia Ríos Quiñones');
assert.equal(g.nombreVisible('lauraRios'),'Laura Ríos');
for(const [id,oficio] of [['diego','ingeniero de software'],['daniel','profesor de piano'],['daniel','pianista'],['raquel','periodista']]){
  assert.ok(g.buscar(oficio).includes(id));
  assert.ok(a.personas[id].profesion.toLowerCase().includes(oficio));
  assert.ok(a.personas[id].fuentes.includes('oficiosRios'));
}
for(const id of ['anaHija','juliaHija','lauraRios'])assert.ok(!a.personas[id].nacimiento);
assert.ok(!a.fuentes.mesesPrimas);
assert.equal(g.buscar('Laura Rios')[0],'lauraRios');
assert.deepEqual([...g.buscar('rios quinones')].sort(),['anaHija','juliaHija']);
assert.deepEqual([...g.relaciones('lauraRios')].filter(r=>r.tipo==='padre').map(r=>r.id),['daniel']);
assert.equal(g.tituloFamilia('juliaHija'),'Familia Ríos Quiñones');
assert.equal(g.buscar('Alicia').length,3);
assert.equal(g.buscar('Marisa')[0],'marisa');
assert.equal(g.buscar('Piede')[0],'piede');
assert.equal(new Set(g.buscar('Alicia').map(id=>g.etiqueta(id))).size,3);
assert.equal(g.relaciones('hermanoE').filter(r=>r.tipo==='hermano').length,8);
assert.equal(g.relaciones('teresaS').filter(r=>r.tipo==='hijo').length,3);
for(const id of ['aliciaNavas','carlosNavas'])assert.equal(g.relaciones(id).filter(r=>r.tipo==='padre').map(r=>r.id).join('/'),'gustavo');
for(const [id,esperados] of [['estela',['alberto','albertoH','albertoEstelita','aliciaEstelita','aliciaRios']],['juanS',['rosadelia','rosadeliaHija','ricardoJuan']],['gloriaS',['gloriaHija','pepeLlinas','pablo']],['teresaS',['yurena','desire','raquelGarcia','paula','ines','victoria']]]){
  const enlacesFicha=new Set(enlaces(id).map(m=>m.id));
  for(const familiar of esperados)assert.ok(enlacesFicha.has(familiar),id+' enlaza a '+familiar);
}
console.log('OK · '+ids.length+' fichas · '+a.hitos.length+' hitos · '+Object.keys(a.fotos).length+' fotos · '+a.historias.length+' historias · '+Object.keys(a.fuentes).length+' fuentes · 93 distribuciones · '+(3072+pruebasNuevas)+' combinaciones de ramas');
