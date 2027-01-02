'use strict';
// La familia sitúa a Javier y Ana María como primos sin precisar el grado.
const nivelesIsa=[['joseLeonP','luisaSosa'],['javier','chari'],['cristinaIsa','isabel','silviaIsa'],['pedroCris','juliaCris','silviaHija','daniIsa']];
// Una rama puede abrir varias familias sin sustituir el gráfico de origen.
const vistasFamilia={
  auyanet:{base:'auyanet'}, sanchez:{base:'sanchez'}, abuelos:{base:'sanchez'},
  familiaAna:{base:'sanchez',inicial:['rios','hijasDiego','hijaDaniel']},
  rios:{base:'rios'}, hijasDiego:{base:'rios',inicial:['hijasDiego','hijaDaniel']},
  familiaJose:{base:'riosMartin',inicial:['hijosJuanRios','rios','bodaPiede','bodaCarmen','bodaLola','estela','hijosEstelita']},
  riosMartin:{base:'riosMartin',inicial:['bodaPiede','bodaCarmen','bodaLola']}, estela:{base:'estela',inicial:['hijosEstelita']},
  navas:{origen:'marilola',inicial:['gustavo']}, juanRosadelia:{origen:'juanS'},
  pedroMarina:{origen:'pedroS'}, gloriaPepe:{origen:'gloriaS'},
  familiaTeresa:{origen:'teresaS',inicial:['yurena','desire']}
};
const rutaFicha=Object.fromEntries(Object.entries({
  riosMartin:['rosarioMS','alanJones','anthonyHoyle','anthonyClutterbuck'],
  familiaJose:['montseRios','felixRios','lydiaRios','teresitaRios','joseJorgeRios','manuelHijoJuan','jonayRios','bioco'],
  hijasDiego:['lauraRios','daniel','anaHija','juliaHija','raquel'],
  navas:['navas','franciscoNavas','gustavo','marisa','aliciaNavas','carlosNavas'],
  juanRosadelia:['rosadelia','rosadeliaHija','ricardoJuan'], pedroMarina:['marinaPedro','olivia'],
  gloriaPepe:['pepeLlinas','gloriaHija','pablo'],
  familiaTeresa:['pepin','toni','yurena','desire','raquelGarcia','paula','victoria','ines'],
  estela:['albertoEstelita','aliciaEstelita']
}).flatMap(([rama,ids])=>ids.map(id=>[id,rama])));
const despliegues={
  piede:{clave:'bodaPiede'}, carmenRios:{clave:'bodaCarmen'}, lolaRios:{clave:'bodaLola'},
  juanRioHijo:{clave:'hijosJuanRios'}, marilola:{clave:'navas'}, juanS:{clave:'juanRosadelia'}, pedroS:{clave:'pedroMarina'},
  anaMari:{clave:'rios'}, hermanoE:{clave:'rios',izquierda:true}, gloriaS:{clave:'gloriaPepe'},
  teresaS:{clave:'familiaTeresa'}, gustavo:{clave:'gustavo',familia:'hijosGustavo',union:'matrimonioGustavo'},
  diego:{clave:'hijasDiego',izquierda:true}, daniel:{clave:'hijaDaniel'}, yurena:{clave:'yurena'}, desire:{clave:'desire'},
  hector:{clave:'hector',hijos:['cronista','santiago']}, lorenza:{clave:'lorenza',hijos:['carlos']},
  alberto:{clave:'estela'}, estela:{clave:'estela'}, estelita:{clave:'hijosEstelita'}
};
/* La unidad que reparte las líneas de filiación es la pareja. Una sola salida
   por familia evita que cada hijo tenga dos líneas cruzadas encima. */
function genealogia({personas, familias, hermandad, hitos, fuentes, filiaciones=[], primos=[], tios=[], historias=[], fotos={}}) {
  const todas = Object.keys(personas);
  const ordenar = (a,b) => personas[a].generacion - personas[b].generacion ||
    personas[a].apellidos.localeCompare(personas[b].apellidos, 'es') ||
    personas[a].nombre.localeCompare(personas[b].nombre, 'es');
  const miembros = (rama,abiertas) => {
    if(vistasFamilia[rama])return dibujarFamilia(rama,familias,false,false,abiertas).nodos.map(n=>n.id);
    if (rama === 'general') return todas.filter(id=>!personas[id].ramaEnEstudio).sort(ordenar);
    if (rama === 'yarena') return nivelesIsa.flat();
    if (rama === 'ojeda')return [...familias.ojeda.padres,'antonioS',...familias.ojeda.hijos];
    if (rama === 'musicosLeon') return ['faustina','padreLeon','juanLeonM','luciaLeon','nestor','carmenLeon','rayko','hermanaRayko'];
    if (rama === 'doble') return [...familias.leon.padres,'faustina',...familias.riosMartin.padres,'paco','anaMari','hermanoE','estela','alberto',...familias.rios.hijos,...familias.estela.hijos];
    if (rama === 'carmela') return [...familias.ojeda.padres,'padreC','marcos','carmela',...familias.carmela.hijos];
    if (rama === 'vivos') return [...familias.carmela.padres,...familias.vivos.padres];
    if (rama === 'felix') return ['lali','felix',...familias.felix.padres,...familias.felix.hijos];
    if (rama === 'ventura') return ['ramos','magdalena','faustina','marina','ventura'];
    if (rama === 'ojedaR') return ['ramos','magdalena','faustina','carmen','pepeO',...familias.ojedaR.hijos];
    if (rama === 'legado') return ['barrionuevoPadre','paco','ana','hector','lorenza','cronista','santiago','carlos'];
    if (rama === 'primos') return ['ramos','magdalena','juan','alcalde','bibiano','faustina','joseLeonP','luisaSosa','juanS','anaMari','javier','diego','isabel'];
    if (rama === 'maestrosLeon') return ['joseLL','pedroLL'];
    if (rama === 'llarena') return ['magdalena','juan','ramos',...familias.leon.hijos];
    return [...familias[rama].padres,...familias[rama].hijos];
  };
  const ramaDe = id => rutaFicha[id]?rutaFicha[id]:miembros('musicosLeon').includes(id)&&id!=='faustina'?'musicosLeon':
    miembros('yarena').includes(id)?'yarena':miembros('maestrosLeon').includes(id)?'maestrosLeon':
    id==='antonioS'?'ojeda':id==='felix'?'felix':id==='hermanoE'?'rios':id==='padreC'?'carmela':id==='alcalde'?'primos':id==='bibiano'?'sanchez':Object.keys(familias).find(r=>familias[r].hijos.includes(id))
    || (id==='juan' ? 'llarena' : Object.keys(familias).find(r=>familias[r].padres.includes(id))) || 'legado';
  const nombre = id => (personas[id].nombre+' '+personas[id].apellidos).trim();
  const apellidosVisibles = id => {
    const {apellidos,propuesta}=personas[id];
    return propuesta ? (apellidos+' '+propuesta.forma+'*').trim() : apellidos;
  };
  const nombreVisible = id => (personas[id].nombre+' '+apellidosVisibles(id)).trim();
  function tituloFamilia(id) {
    // Conservar los apellidos propuestos con el mismo asterisco que la ficha.
    const apellidos=apellidosVisibles(id);
    if(personas[id].ramaEnEstudio==='isletaCarmen')return 'Padrón de La Isleta';
    if(id==='padreC')return 'Familia de Carmela';
    if(!apellidos||apellidos.includes('…'))return 'Familia de '+personas[id].nombre;
    return 'Familia '+apellidos;
  }
  const repeticiones = new Set(todas.map(nombre).filter((n,i,ns)=>ns.indexOf(n)!==i));
  const etiqueta = id => nombreVisible(id)+(repeticiones.has(nombre(id))?' · '+personas[id].fecha:'');
  const normalizar = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase();
  // Buscar por palabras evita, por ejemplo, que «hermana» responda a «Ana».
  // Si el nombre encaja, no mezclar a sus familiares por la descripción del vínculo.
  const palabrasDe = s => normalizar(s).match(/[\p{L}\p{N}]+/gu)||[];
  // El catálogo conserva las menciones externas aunque no sumen en el árbol.
  const busquedaPersonas=[...todas].sort(ordenar).map(id=>{
    const p=personas[id], n=palabrasDe(nombreVisible(id)), alias=p.alias.split(' · ');
    const propias=alias.filter(a=>!/^\s*(?:hij[oa]|madre|padre|herman[oa]|marido|mujer|espos[oa]|pareja|niet[oa]|abuelo|abuela|cónyuge|rama|sobrin[oa]|tí[oa] del|prim[oa] de)\b/i.test(a));
    const personales=[...n,...palabrasDe([...propias,p.profesion,p.nacimiento].join(' '))];
    const contexto=palabrasDe([p.alias,p.profesion,p.nacimiento].join(' '));
    return {id,n,personales,completo:[...n,...contexto],inicios:[n,...propias.map(palabrasDe)].map(v=>v.join(' '))};
  });
  const buscar = s => {
    const palabras=palabrasDe(s);
    if(!palabras.length)return s.trim()?[]:busquedaPersonas.map(p=>p.id);
    const q=palabras.join(' ');
    const encaja=v=>palabras.every(p=>v.some(t=>t.startsWith(p)));
    const cercanas=[],otras=[];
    for(const {id,n,personales,completo,inicios} of busquedaPersonas){
      if(encaja(personales)){
        const rango=inicios[0]===q?0:inicios.some(v=>v===q||v.startsWith(q+' '))?1:encaja(n)?2:3;
        cercanas.push({id,rango});
      }else if(encaja(completo))otras.push(id);
    }
    return cercanas.length?cercanas.sort((a,b)=>a.rango-b.rango).map(p=>p.id):otras;
  };
  // Dos filiaciones documentadas permiten subir hasta los abuelos, sin
  // suponer que los hermanos comparten ambos progenitores.
  const directas=[...new Map([...filiaciones,...Object.values(familias).flatMap(f=>
    f.padres.flatMap(p=>f.hijos.map(h=>[p,h,f.porHijo?.[h]||f.fuente])))].map(r=>[r[0]+'/'+r[1],r])).values()];
  const abuelos=directas.flatMap(([abuelo,intermedio,fuente])=>
    directas.filter(([progenitor])=>progenitor===intermedio).map(([,nieto,origen])=>
      ({abuelo,nieto,paterno:personas[intermedio].genero==='m',fuente,origen})));
  function relaciones(id) {
    const out=new Map();
    function add(otro, masculino, femenino, fuente, tipo) {
      if(otro!==id) out.set(otro,{id:otro,tipo,fuente,rol:personas[otro].genero==='x'?masculino+'/a':personas[otro].genero==='m'?masculino:femenino});
    }
    for (const {padres,hijos,fuente,porHijo={},fuenteHermanos,gemelas,union} of Object.values(familias)) {
      if(padres.includes(id)) {
        const pareja=union==='pareja'||['gonzalez','anaMari'].includes(padres[0]);
        padres.forEach(p=>add(p,pareja?'Pareja':'Esposo',pareja?'Pareja':'Esposa',fuente,'pareja'));
        hijos.forEach(p=>add(p,'Hijo','Hija',porHijo[p]||fuente,'hijo'));
      }
      if(hijos.includes(id)) {
        padres.forEach(p=>add(p,'Padre','Madre',porHijo[id]||fuente,'padre'));
        hijos.forEach(p=>add(p,'Hermano',gemelas?'Hermana gemela':'Hermana',fuenteHermanos||porHijo[id]||porHijo[p]||fuente,'hermano'));
      }
    }
    for(const [a,b,fuente,lado] of hermandad) if([a,b].includes(id)) add(a===id?b:a,'Hermano',lado==='materna'?'Hermana por parte de madre':'Hermana',fuente,'hermano');
    for(const [a,b,fuente] of primos) if([a,b].includes(id)){
      const doble=fuente==='dobleRios';
      add(a===id?b:a,doble?'Primo hermano y segundo':'Primo',doble?'Prima hermana y segunda':'Prima',fuente,'primo');
    }
    for(const [padre,hijo,fuente] of filiaciones) {
      if(padre===id)add(hijo,'Hijo','Hija',fuente,'hijo');
      if(hijo===id)add(padre,'Padre','Madre',fuente,'padre');
    }
    for(const {abuelo,nieto,paterno,fuente,origen} of abuelos){
      if(nieto===id)add(abuelo,paterno?'Abuelo paterno':'Abuelo materno',paterno?'Abuela paterna':'Abuela materna',fuente,'abuelo');
      if(abuelo===id)add(nieto,'Nieto','Nieta',origen,'nieto');
    }
    for(const [tio,sobrino,fuente] of tios) {
      if(tio===id)add(sobrino,'Sobrino','Sobrina',fuente,'sobrino');
      if(sobrino===id)add(tio,'Tío','Tía',fuente,'tio');
    }
    const orden=['padre','pareja','hermano','hijo','abuelo','nieto','tio','sobrino','primo'];
    return [...out.values()].sort((a,b)=>orden.indexOf(a.tipo)-orden.indexOf(b.tipo));
  }
  // Solo las formas inequívocas se reconocen en todas las ramas. Las formas
  // cortas que se repiten se habilitan para personas y relatos concretos.
  // Un homónimo no debe heredar la última ficha que se insertó en el árbol.
  const nombresTexto=new Map(todas.filter(id=>personas[id].apellidos&&id!=='barrionuevoPadre')
    .map(id=>[nombre(id),repeticiones.has(nombre(id))?null:id]));
  const apodos={
    bibiano:['Bibiano','Bibiano Sánchez','don Juan Sánchez Ojeda','Papá Juan'],faustina:['Faustina','Mamá Faustina'],
    marcos:['Marcos Sánchez Ojeda','Pepito Sánchez','Pepe Sánchez','Pepito'],marilola:['Mari Lola'],marina:['Marinita','Titi Marina'],
    juan:['cura León'],magdalena:['María Magdalena'],carmen:['Titi Carmen'],
    hector:['Héctor Cubaldo'],ana:['Ana María Barrionuevo'],paco:['Paco Ramos León'],estelita:['Estela Marina','Estelita'],
    piedad:['Piedad Desire','Piedad Desiré'],diego:['Diego Javier','Diego'],raquel:['Raquel'],daniel:['Daniel'],
    padreLeon:['Miguelito León','Miguelito'],nestor:['Néstor José León Ojeda','Néstor José León','Néstor León','Néstor'],rayko:['Rayko','Raico'],
    hermanaRayko:['Ithaysa'],isabel:['Isa'],cristinaIsa:['Cris','Cristina'],chari:['Chari'],daniIsa:['Dani'],
    carmela:['Carmela'],lidia:['Lidia','Lidia Sánchez'],pedrin:['Pedrín'],loli:['Loli'],lali:['Lali'],
    lorenza:['Lorenza'],maruca:['Maruca','Mary Cubaldo'],bebito:['Bebito']
  };
  for(const [id,formas] of Object.entries(apodos))for(const forma of formas)nombresTexto.set(forma,id);
  const textosFuentes={
    padres41:['tercera fila','folio 105'],solicitudPadres41:['20 de enero de 1941'],elenaLaguna:['tribunal de La Laguna'],elenaFirgas:['Cabalud-Firgas'],elenaFebrero:['Calatayud-Firgas'],
    elenaSep36:['Cambalud al lado','En Firgas'],elenaEscalafon:['10.116'],elenaAscenso:['5.137'],
    decretoMaestros36:['segundo artículo del decreto'],espinosBarrio36:['página 2054','Gaceta de septiembre de 1936'],
    arona23:['centro cultural de El Fraile','Santa Brígida'],arona10:['plantilla del Patronato de Cultura'],
    arona13:['Feria del Libro de Arona'],raquel05:['primer premio'],raquel07:['Canarias en la Onda'],
    premioRaquel:['Colegio de Médicos de Las Palmas'],r8bits:['8BITS'],raquel26:['Al volante tasa cero'],
    altia24:['NiFi en acción'],
    finca24:['finca 24','la número 24','«Viviano Sánchez Ojeda y hermanos»'],
    protocolosGuia:['escribanía de Guía'],memoriasTestamentos:['dos archivadores de testamentos'],
    parroquiaSanN:['libros parroquiales'],leonLista11:['lista de vecinos de San Nicolás de 1911'],
    notasPaco10:['Trabajos manuales'],interinoPaco11:['Marsagán'],tituloPaco13:['título de maestro de primera enseñanza elemental'],
    secretarioPaco14:['secretarios de juzgados municipales'],aspirante06:['convocatoria de julio de 1906'],
    culturaAgosto20:['Domingo León'],escuelasCuba20:['escuelas de enseñanza elemental y superior'],marti20:['paseo de Martí'],
    sociedadCanarias24:['directiva de otra entidad'],libroCanario24:['El Libro Canario'],pilarSaavedra24:['Pilar Saavedra Benítez'],
    casaFoto:['foto de 1929','foto de la casa terminada','las figuras 6 y 7'],maquinaColumnas:['máquina que Simeón','máquina para hacerlos'],
    ultimaObra:['15 de marzo de 1929'],donPacoCalle:['calle Don Paco Ramos'],simeon:['hijo mayor del constructor','Pancho Evarista'],
    laDiscusion24:['Conservatorio Falcón'],patria26:['Patria Isleña'],testimonio:['1 de noviembre de 2012'],
    linaguaVigas:['vigas del techo','madera de tea'],linaguaVideo:['grabado las entrevistas en vídeo'],
    esquelaMarcos:['esquela del 4 de septiembre de 2003','estación Cepsa'],aniversarioMarcos:['primer aniversario'],
    pesadorLloret:['Ginés Lloret Padrón'],ganadoCormeja:['lomo de Cormeja'],alumno:['El 10 de agosto de 1920','10 de agosto de 1920'],
    nietosGonzalez:['una esquela de diciembre de 2002'],cursillos31:['Las Noticias'],
    furel:['Furel'],ojosAlberto:['Mis ojos brillarán'],feAlberto:['La negrita Fé'],
    gloria:['¡Gloria! ¡Gloria!'],millo:['Millo tierno'],canto:['Con su canto'],pleno:['pleno de Gáldar'],
    colegio:['colegio Santo Tomás'],sociedad:['La Sociedad de La Aldea'],solfeo:['La Estudiantina'],
    leonEgb:['BOE de 1991'],leonInfantil:['segundo ciclo de Educación Infantil'],
    leonLasso:['colegio León de El Lasso','colegio León de Las Palmas'],
    boeAnaPedro:['BOE de 1979'],javierColegio:['foto del reencuentro'],
    vueltaRoger:['crónica escrita en Las Palmas'],prensaRoger:['Roger de Lluria'],llegadaRoger:['18 de febrero'],barcoFoto:['El Sol'],aduanaHabana:['Archivo Nacional de Cuba'],
    calleMaestro:['Maestro don Bibiano Sánchez Ojeda','noticia del 18 de julio de 2011'],postalBibiano:['calle Bibiano Sánchez Ojeda'],
    actaCalles:['acta municipal del 28 de diciembre de 2023'],valsMiguel:['Playa de La Aldea','guía de La Marciega'],retratoMiguel:['retratos de los dos compositores'],
    tenderete84:['Tenderete'],legados25:['Herencias y Legados'],
    aspirantes05:['Gaceta del 30 de agosto'],pedro38:['registro de exportadores de 1938'],cabecera38:['cabecera del registro'],juan55:['boletín de octubre de 1955'],
    nota24:['nota 24'],cancionero22:['Cancionero de La Aldea'],canciones09:['Canciones de La Aldea'],
    istmoFomento:['ficha de Santa Catalina y Las Canteras'],istmoCronicas:['Chano Ceballos','Diario de Las Palmas del 14 de enero de 1895','crónicas de Las Canteras'],
    istmoCarta:['carta náutica de 1879'],istmoBarrio:['Las casas fueron frenando el paso de la arena'],
    elBarrio34:['Gaceta de 1934'],doc49:['documento 49'],anden1922:['fotografía de 1922'],
    correistas:['Andrés Segura Navarro'],correistaViaje:['Cecilio el Correísta'],cafeAgaete:['almuerzo en el campo'],
    contabilidad:['clases de Contabilidad','clases particulares de Contabilidad'],bancoBilbao:['Banco de Bilbao'],
    aperturaPalmilla:['19 de noviembre de 1959'],adopcionColegio:['Orden de 7 de julio de 1961'],
    viajeExamen:['viajes para examinarse'],guiaColegio:['plano de La Aldea'],cinePalmilla:['carrillos de dulces'],plazaAntes:['Ferretería León Sosa'],
    javierPromocion:['15 de agosto de 1959'],javierMagisterio:['estudiantes de Magisterio'],
    diario1918:['27 de agosto de 1918'],diario1919:['1 de septiembre de 1919'],
    esquelaJuan00:['El 3 de enero de 2001','esquela del abuelo'],hijosInspector:['El 13 de mayo de 2004','Canarias 7 del 13 de mayo de 2004'],inspectorElDia:['El Día del 12 de mayo'],
    libro10:['Una tragedia familiar en La Plaza'],retratoBanda:['libro de la banda'],
    librosAldea:['libros parroquiales de San Nicolás de Tolentino'],escuelaPedro:['escuela de La Plaza'],
    prensaPedro:['prensa del magisterio de 1922'],diegoLabyrinth:['Labyrinth'],diegoPerfil:['Altia'],
    raykoBio:['Canaribe'],raykoJazz:['Teatro Guiniguada'],bandaNestor:['Banda Aires de La Aldea'],
    tesisNestor:['tesis doctoral'],salseros:['Salseros de La Aldea'],hectorPasodoble:['No te olvido, mi España'],
    campillo:['estreno de Campillo','pasodoble Campillo'],elenaGaceta:['Gaceta de 1932'],elenaPlantilla:['BOE de 1942']
  };
  // Las decisiones editoriales se acotan al párrafo de esa historia.
  // null conserva el nombre en el texto sin atribuirlo a una ficha.
  const revisiones=new WeakMap(historias.filter(h=>h.mencionesRevisadas).map(h=>
    [h.fuentes,new Map(Object.entries(h.mencionesRevisadas).map(([i,reglas])=>[h.parrafos[i],reglas]))]));
  function menciones(texto,ids,refs,propia='') {
    const revisadas=!propia&&revisiones.get(refs)?.get(texto);
    const destinos=new Map(nombresTexto);
    const familiaIsa=ids.some(id=>miembros('yarena').includes(id));
    // El relato de los maestros también menciona a Javier. La presencia de
    // un pariente lejano nunca basta para identificar un nombre de pila.
    if(familiaIsa){
      if(ids.includes('pedroCris')||ids.includes('juliaCris')||/Pedro y Julia|Julia y Pedro/.test(texto))
        destinos.set('Pedro','pedroCris').set('Julia','juliaCris');
      if(!texto.includes('nombre de Silvia se repite'))destinos.set('Silvia','silviaIsa');
    }
    if(ids.includes('pedroLL')||ids.includes('joseLL')||refs.includes('pedroMogan')){
      destinos.set('Pedro','pedroLL').set('José','joseLL');
      if(texto.includes('Juan y José en estos documentos'))destinos.set('Juan','juan');
    }
    const familiaDiego=[...familias.hijasDiego.padres,...familias.hijasDiego.hijos,'lauraRios'];
    if(ids.some(id=>familiaDiego.includes(id))){
      destinos.set('Julia','juliaHija').set('Laura','lauraRios');
      if(familiaDiego.includes(propia))destinos.set('Ana','anaHija');
    }
    if(ids.some(id=>familias.sanchez.hijos.includes(id))&&!ids.includes('ana')){
      destinos.set('Ana María','anaMari').set('Teresita','teresaS').set('Teresa','teresaS').set('Gloria','gloriaS');
    }
    if(ids.some(id=>['padreLeon','nestor','luciaLeon','carmenLeon'].includes(id))){
      destinos.set('Lucía','luciaLeon').set('Carmen','carmenLeon');
    }
    if(['paco','barrionuevoPadre',...familias.barrionuevo.hijos].includes(propia)){
      destinos.set('Ana María','ana').set('Héctor','hector').set('Santiago','santiago');
    }
    if(['diego','daniel','marcos','doloresO','pedroO','vicente','felix'].includes(propia))destinos.set('don Juan','bibiano');
    if(['diego','daniel','hermanoE','juanRios','piedadM'].includes(propia))destinos.set('Estela','estela');
    if(texto.includes('Alberto, Paco, Estela Marina y Piedad Desire')){
      destinos.set('Alberto','albertoH').set('Paco','pacoH');
    }
    if(propia==='lorenza')destinos.set('Carlos','carlos');
    if(propia==='elena')destinos.set('Marina','marina').set('María del Carmen','carmen').set('Francisco','paco');
    if(refs.includes('elenaMemoria')&&/una Elena Ramos|escalafón|número 5.137|con el mismo nombre|un ascenso/i.test(texto))
      destinos.set('Elena Ramos León',null);
    if(propia==='bebito')destinos.set('José Antonio','hector').set('María','maruca');
    if(propia==='hector')destinos.set('José Antonio','cronista');
    if(propia==='faustina')destinos.set('Ana María','anaMari').set('Gloria','gloriaS').set('Teresa','teresaS').set('Antonio','antonioR');
    if(refs.includes('ramosFirma80')&&(!refs.includes('parroquiaSanN')||texto.includes('un concejal del pueblo'))){
      destinos.set('Francisco Ramírez González',null);
      if(!texto.includes('En el árbol,'))destinos.set('Francisco Ramos González',null);
    }
    if(refs.includes('cajaPaco41')&&!propia)
      locales({'Juan León Martín':null,'Francisco Ramos Barrionuevo':null,'Pedro Sánchez Ojeda':null,
        'Gregorio León García':null,Juan:null,Bebito:'bebito','don Paco':'paco','Ana María':'ana'});
    if(refs.includes('donPacoCalle')&&texto.includes('dos vecinos llamados'))
      locales({'Francisco Ramos González':null,'Francisco Ramos Díaz':null});
    if(refs.includes('colegioEscuela54'))locales({'Juan J. Sosa Suárez':null,'Juan Sosa Suárez':null,'Francisco León Herrera':null,'Carmen Afonso Armas':null,'Federico Rodríguez Gil':null});
    if(refs.includes('gestores23') && refs.includes('teniente28'))destinos.set('Francisco Ramos León',null);
    if(refs.includes('bibianoTenerife45')&&/alcalde|comisión|embalses/i.test(texto))
      locales({'Juan León Martín':null,'Francisco Ramos León':null,'Manuel Suárez Rodríguez':null,'Fernando Delgado de León':null,'Sara Díaz':null});
    if(refs.includes('prensa15') && ids.includes('antonioR') && ids.includes('anaR'))
      destinos.set('María',null).set('Alfonso','alfonsoR').set('Antonio','antonioR').set('Ana','anaR');
    if(propia==='anaR')destinos.set('Antonio','antonioR').set('Ana María','anaMari');
    if(propia==='antonioR')destinos.set('Ana','anaR');
    if(propia==='pedrin')destinos.set('Marcos','marcos');
    // Las coincidencias de nombre aún en estudio no enlazan a una identidad.
    if(/excursión|sustituto/.test(texto))destinos.set('Néstor León',null).set('Néstor',null);
    if(/dos maestros llamados|[Ee]l número 986|[Mm]aestro de San Mateo llamado|[Ll]ista de maestros volantes/.test(texto))destinos.set('Juan Ríos Martín',null);
    destinos.set('Faustina Suárez',null).set('Marilola Suárez',null).set('doña Carmen',null)
      .set('Juan García',null).set('José García',null).set('Gustavo León Sosa',null)
      .set('Francisco Suárez Moreno',null).set('Pedro Segura Almeida',null).set('Pedro Sánchez Rodríguez',null);
    if(ids.includes('juanRios')&&ids.includes('estela')){
      destinos.set('Piedad','piedadM').set('Estela','estela').set('José','hermanoE').set('Ana María','anaMari');
      destinos.set('Piedad Desire','piedad').set('Estela Marina','estelita');
    }
    if(ids.includes('antonioS')||propia==='antonioS'||propia==='bibiano')destinos.set('Antonio Sánchez','antonioS');
    if(ids.includes('lidia')||propia==='lidia')destinos.set('Marcos Sánchez','marcos');
    if(ids.includes('padreLeon')&&ids.includes('juanLeonM'))destinos.set('Su hermano Juan','juanLeonM');
    // Los nombres que se repiten se resuelven sólo en el contexto de la familia.
    function locales(mapa){for(const [nombre,id] of Object.entries(mapa))destinos.set(nombre,id)}
    if(refs.includes('tresHijasTeresa')||refs.includes('nietasTeresa')){
      locales({Pepín:'pepin',Toni:'toni',Yurena:'yurena',Desire:'desire',Raquel:'raquelGarcia',
        Paula:'paula',Victoria:'victoria',Inés:'ines',Teresa:'teresaS'});
    }
    if(refs.includes('casaGustavo')||refs.includes('mariNavas')){
      locales({Gustavo:'gustavo',Marisa:'marisa',Alicia:'aliciaNavas',Carlos:'carlosNavas'});
    }
    if(refs.includes('oliviaCasa'))locales({Marina:'marinaPedro',Olivia:'olivia'});
    if(refs.includes('rosadelias')){
      locales({'Ricardo Juan':'ricardoJuan','dos Rosadelias':null,'Juan Sánchez Ramos':'juanS'});
      destinos.set('Rosadelia',null);
    }
    if(refs.includes('gloriaPepe')){
      locales({Pepe:'pepeLlinas',Pablo:'pablo'});
      if(/(?:tuvieron a|hijos son|hermana es|Pablo y) Gloria/.test(texto))destinos.set('Gloria','gloriaHija');
    }
    if(refs.some(r=>['riosTenerife','biocoFamilia','felixProfesor','dosJuanRios'].includes(r)))
      locales({'Félix Juan Ríos Torres':'felixRios','Félix Ríos Torres':'felixRios',Félix:'felixRios','Juan Antonio Ríos Martín':'juanRioHijo','Juan Antonio':'juanRioHijo',Bioco:'bioco'});
    if(refs.includes('ochoRios')){
      locales({Piede:'piede',Carmen:'carmenRios',Lola:'lolaRios',Dolores:'lolaRios','Dolores Ríos Martín':'lolaRios',Estela:'estela',Saro:'saro',Manolo:'manoloRios',José:'hermanoE',
        'tío Juan Ríos':'juanRioHijo','tío Juan':'juanRioHijo','hermano Juan':'juanRioHijo','Juan, hermano mayor':'juanRioHijo',
        'tía Piedad':'piede',Alicia:'aliciaRios'});
      if(/Piedad, Carmen|Juan, José, Piedad/.test(texto)&&propia!=='piedadM')destinos.set('Piedad','piede');
      if(['juanRios','piedadM','hermanoE','estela','saro','carmenRios','lolaRios','manoloRios'].includes(propia))destinos.set('Juan','juanRioHijo');
    }
    if(refs.includes('hijosInspector')){
      locales({'José Jorge':'joseJorgeRios',Montse:'montseRios',Lydia:'lydiaRios',Jonay:'jonayRios',
        Bioko:'bioco',Bioco:'bioco',Saro:'saro',Rosario:'saro',Manolo:'manoloRios',Pepe:'hermanoE',
        'tía Piedad':'piede',Piede:'piede','Rosario Martín Sosa':'rosarioMS','Rosario Ríos Martín':'saro'});
      if(!/Teresita Sánchez/.test(texto))destinos.set('Teresita','teresitaRios');
      destinos.set('Manuel',/José Jorge, Manuel|hijos de Juan Antonio .*Manuel/.test(texto)?'manuelHijoJuan':'manoloRios');
      if(refs.includes('hermanasRios'))locales({Lola:'lolaRios',Dolores:'lolaRios','Dolores Ríos Martín':'lolaRios'});
    }
    if(refs.includes('martin22')||refs.includes('naranjo29')){
      locales({'María Dolores Martín Sosa':null,'Carmen Martín Naranjo':null,'Saruca Martín Sosa':null,
        'María Dolores y Rosario':null,'Piedad Martín Sosa':'piedadM','Piedad':'piedadM'});
      if(/1997|La Provincia|Saruca/.test(texto))destinos.set('Rosario Martín Sosa',null);
    }
    if(refs.includes('hijosEstelita')&&(['estela','estelita','aliciaEstelita','albertoEstelita'].includes(propia)||
       !propia&&texto.includes('Estelita'))){
      locales({Alicia:'aliciaEstelita',Alberto:'albertoEstelita'});
      if(propia==='estelita')locales({Estela:'estela',Paco:'pacoH',Piedad:'piedad'});
    }
    if(texto.includes('Estelita y Piedad'))destinos.set('Piedad','piedad');
    if(texto.includes('Alberto, Paco, Estelita y Piedad'))destinos.set('Paco','pacoH');
    if(texto.includes('hijos de Félix, el dueño'))destinos.set('Néstor León',null);
    // El índice de propietarios no trae filiaciones. Los nombres se
    // cotejan con las fichas del relato sin resolverlos automáticamente.
    if(refs.includes('casaRegistro19')&&(!propia||texto.includes('índice de 1919')))
      locales({'Francisco Ramos Díaz':null,'Juan León Llarena':null,'Pedro León Llarena':null,
        'José León Martín':null,'José León Llarena':null,José:null});
    if(refs.includes('presbitero01')&&refs.includes('aldeaCura02')){
      locales({'Juan León Larena':'juan','Juan León':'juan','Juan León y Llarena':'juan','Juan Gutiérrez Peña':null,
        Juan:'juan',Pedro:'pedroLL',José:'joseLL'});
    }
    if(refs.includes('hijosGonzalez03')||refs.includes('nietosGonzalez')){
      locales({'Juan González Pérez':null,'Carmen Auyanet Padrón':null});
      if(texto.includes('Primero Pedro, después Lidia'))locales({Pedro:'pedrin',Dolores:'loli'});
    }
    // Las formas largas tienen prioridad sobre cualquier nombre corto.
    for(const forma of ['María del Carmen Castillo Jiménez','Carmen Macías Martín','Carmen Macías','Carmen Chinea Negrín',
      'Gloria Esther Sánchez Ramos','José Antonio Cubaldo','Pedro Sánchez González','dos Pedro Sánchez',
      'Juan Alamo Sosa','Juan Álamo Sosa'])
      if(!destinos.has(forma))destinos.set(forma,null);
    if(propia==='daniel')locales({'María Dolores':'doloresO'});
    if(propia==='piedadM')locales({Juan:'juanRios','Juan Antonio':'juanRioHijo'});
    if(refs.includes('maridosDeLasRios')){
      locales({'Alan Jones':'alanJones','Alan Dalton Jones':'alanJones','Toni Hoyle':'anthonyHoyle',
        'Anthony Richard Hoyle':'anthonyHoyle','Toni Clutterbuck':'anthonyClutterbuck','Anthony George Clutterbuck':'anthonyClutterbuck'});
      if(propia==='alanJones')locales({'Piedad Ríos Martín':'piede',Piede:'piede'});
      if(propia==='anthonyHoyle')locales({'María del Carmen Ríos':'carmenRios'});
      if(propia==='anthonyClutterbuck')locales({Lola:'lolaRios',Dolores:'lolaRios','María de los Dolores':'lolaRios'});
    }
    if(propia==='lolaRios')locales({'Juan Antonio':'juanRioHijo'});
    if(propia==='juanRios'&&texto.includes('José, Piedad, Carmen'))
      locales({'Piedad Martín Sosa':'piedadM',Piedad:'piede'});
    if(propia&&personas[propia].ramaEnEstudio==='isletaCarmen'){
      locales({Sinforosa:'sinforosaAP',Manuel:'manuelAP',Antonia:'antoniaAP',Pedro:'pedroAP',José:'joseAP',
        Leonarda:'leonardaAP',Asunción:'asuncionAP','Asunción Padrón Roque':'asuncionPR',
        'Andrés Auyanet Medina':'andresAM',Andrés:propia==='andresAM'?null:'andresAP',Carmela:'carmela'});
    }
    if(revisadas)locales(revisadas);
    const documentos=new Map();
    for(const ref of refs)if(fuentes[ref]?.[3]){
      for(const forma of textosFuentes[ref]||[])documentos.set(forma,ref);
    }
    const formas=[...destinos.keys(),...documentos.keys()].filter(f=>texto.includes(f)).sort((a,b)=>b.length-a.length);
    if(!formas.length)return [{texto}];
    const patron=formas.map(f=>f.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|');
    const re=new RegExp('(?<![\\p{L}\\p{N}])('+patron+')(?![\\p{L}\\p{N}])','gu');
    const partes=[],vistos=new Set([propia]);
    let inicio=0;
    for(const {0:forma,index} of texto.matchAll(re)){
      let id=destinos.get(forma);
      const ref=documentos.get(forma),antes=texto.slice(0,index),despues=texto.slice(index+forma.length);
      // En un solo párrafo pueden aparecer dos personas con el mismo nombre.
      if(forma==='Juan Ríos Martín'){
        // El nombre sin Antonio en un boletín no basta para atribuir un destino.
        if(/(?:aquel |maestros llamados |maestro de San Mateo llamado |grupo de |un |el expediente de )$/iu.test(antes))id=null;
        else if(/(?:tío |su hijo mayor también se llamaba )$/iu.test(antes))id='juanRioHijo';
        else if(despues.startsWith(', viudo de Piedad Martín Sosa')||despues.startsWith(' y Piedad Martín Sosa')||despues.startsWith(', maestro de escuela')||
          /(?:maestro |padre de José, |su abuelo,? |su abuelo paterno,? |El abuelo de Diego, |su suegro )$/u.test(antes)||
          (propia==='carmenRios'&&antes.endsWith('la esquela de '))||
          (refs.includes('cheltenham68')&&antes.endsWith('la novia esperaríamos encontrar a ')))id='juanRios';
        else id=null;
      }
      if(forma==='Gloria'&&despues.startsWith(' Esther Sánchez Ramos'))id=null;
      if(forma==='Alberto'&&propia==='estela'&&despues.startsWith(', Paco'))id='albertoH';
      if(forma==='Alberto'&&propia==='estelita'){
        if(antes.endsWith('hermana de '))id='albertoH';
        if(antes.endsWith('por parte de '))id='alberto';
      }
      if(forma==='Alicia'&&propia==='estela'&&antes.endsWith('Manolo y '))id='aliciaRios';
      if(forma==='Alicia'&&propia==='aliciaRios'&&antes.endsWith('otra '))id='aliciaEstelita';
      if(forma==='Rosadelia'){
        if(antes.endsWith('Se casó con ')||antes.endsWith('Juan Sánchez Ramos y '))id='rosadelia';
        if(/(?:dos hijos, |se llama )$/.test(antes))id='rosadeliaHija';
      }
      if(revisadas&&Object.hasOwn(revisadas,forma))id=revisadas[forma];
      // Si sigue otro apellido, un nombre parcial no identifica a la persona.
      // Así «Cristina Moreno Umpiérrez» no hereda la ficha de Cristina León.
      if(id&&/^\s+\p{Lu}[\p{Ll}\p{M}]{1,}(?!\p{L})/u.test(despues))continue;
      if(id===null||vistos.has(id||ref))continue;
      if(inicio<index)partes.push({texto:texto.slice(inicio,index)});
      partes.push({texto:forma,id,ref});
      vistos.add(id||ref);
      inicio=index+forma.length;
    }
    if(inicio<texto.length)partes.push({texto:texto.slice(inicio)});
    return partes;
  }
  function itinerario(id) { return hitos.filter(h=>h.ids.includes(id)); }
  function porAnio(y) { return hitos.filter(h=>h.inicio<=y&&h.fin>=y); }
  function gruposMapa(y) {
    const puntos = new Map();
    for(const h of porAnio(y)) {
      if(!h.lugar) continue;
      if(!puntos.has(h.lugar)) puntos.set(h.lugar,[]);
      puntos.get(h.lugar).push(h);
    }
    return puntos;
  }

  // El índice se construye al buscar por primera vez. Las palabras de la
  // consulta pueden estar repartidas entre relato, fichas, fotos y fuentes.
  let indiceRelatos;
  const textoIndice = s => ' '+palabrasDe(s).join(' ')+' ';
  function indizarRelatos(){
    const nombres=new Map(busquedaPersonas.map(p=>[p.id,p.inicios.join(' ')]));
    return historias.map(h=>{
      const temas=textoIndice(h.titulo+' '+h.fecha);
      const personas=textoIndice(h.personas.map(i=>nombres.get(i)||nombreVisible(i)).join(' '));
      const texto=textoIndice([...h.parrafos,h.nota,h.consulta?.titulo,h.consulta?.texto].join(' '));
      const referencias=textoIndice(h.fuentes.map(k=>fuentes[k]?.slice(0,3).join(' ')).join(' '));
      const imagenes=textoIndice(h.fotos.map(k=>{
        const f=fotos[k];
        return f?[f.titulo,f.fecha,f.autor,f.texto].join(' '):'';
      }).join(' '));
      return {h,zonas:[temas,personas,texto,imagenes,referencias],pasajes:h.parrafos.map(textoIndice)};
    });
  }
  function buscarRelatos(consulta=''){
    if(!consulta.trim())return historias;
    const tokens=palabrasDe(consulta);
    if(!tokens.length)return [];
    indiceRelatos??=indizarRelatos();
    const significativas=tokens.filter(t=>!['a','al','de','del','el','en','la','las','los','y'].includes(t));
    const terminos=significativas.length?significativas:tokens;
    const frase=' '+tokens.join(' ')+' ';
    const resultados=[];
    for(const {h,zonas,pasajes} of indiceRelatos){
      let puntos=0;
      for(const palabra of terminos){
        const exacta=' '+palabra+' ';
        const prefijo=palabra.length>=3&&!/^\d+$/.test(palabra)?' '+palabra:null;
        let mejor=0;
        for(let i=0;i<zonas.length;i++){
          const peso=zonas.length-i;
          if(zonas[i].includes(exacta))mejor=Math.max(mejor,2*peso);
          else if(prefijo&&zonas[i].includes(prefijo))mejor=Math.max(mejor,peso);
        }
        if(!mejor){puntos=0;break}
        puntos+=mejor;
      }
      if(!puntos)continue;
      // Un año y un lugar en el mismo pasaje pesan más que dos alusiones aisladas.
      if(terminos.length>1&&pasajes.some(p=>terminos.every(t=>p.includes(' '+t+' '))))puntos+=9;
      const literal=zonas.findIndex(z=>z.includes(frase));
      if(literal>=0)puntos+=4*(zonas.length-literal);
      resultados.push({h,puntos});
    }
    return resultados.sort((a,b)=>b.puntos-a.puntos).map(item=>item.h);
  }
  function identidadAbierta(h){
    return /Identidad por (confirmar|cotejar)|Identificación (pendiente|probable)|coincidencia de nombre/i.test(h.certeza);
  }
  return {buscarRelatos, identidadAbierta, miembros, ramaDe, nombre, nombreVisible, apellidosVisibles, tituloFamilia, etiqueta, menciones, normalizar, relaciones, buscar, itinerario, porAnio, gruposMapa};
}

// Se recorre exclusivamente la filiación. Si falta un lado, se deja sin
// dibujar y el progenitor conocido queda centrado encima de su hijo.
function dibujarAncestros(raiz,g,compacto=false,mediano=false,limite=Infinity){
  const w=compacto?112:mediano?151:202, h=compacto?79:mediano?81:82;
  const paso=w+(compacto?32:mediano?39:45), fila=h+(compacto?29:mediano?35:42);
  const padres=id=>g.relaciones(id).filter(r=>r.tipo==='padre')
    .sort((a,b)=>Number(b.rol==='Padre')-Number(a.rol==='Padre')).map(r=>r.id);
  function dibujar(id,nivel,ruta){
    const nodos=[{id,x:0,y:0,nivel,w,h}], lineas=[], uniones=[];
    const progenitores=padres(id).filter(p=>!ruta.includes(p));
    if(nivel<limite&&progenitores.length){
      const ramas=progenitores.map(p=>dibujar(p,nivel+1,[...ruta,p]));
      // Aproximar las dos ramas hasta que sus contornos queden separados
      // por un paso en el nivel donde más se acercan.
      let distancia=paso;
      if(ramas.length===2){
        const [izq,der]=ramas;
        for(const a of izq.nodos)for(const b of der.nodos){
          if(a.nivel===b.nivel)distancia=Math.max(distancia,a.x-b.x+paso);
        }
      }
      for(const [i,r] of ramas.entries()){
        const dx=(i-(ramas.length-1)/2)*distancia;
        for(const n of [...r.nodos,...r.uniones]){n.x+=dx;n.y-=fila}
        for(const l of r.lineas)for(const xy of l.puntos){xy[0]+=dx;xy[1]-=fila}
        nodos.push(...r.nodos);lineas.push(...r.lineas);uniones.push(...r.uniones);
      }
      const [a,b]=progenitores;
      if(b&&g.relaciones(a).some(r=>r.id===b&&r.tipo==='pareja')){
        lineas.push({tipo:'pareja',puntos:[[-distancia/2,-fila],[distancia/2,-fila]],ids:[a,b]});
        uniones.push({x:0,y:-fila});
        lineas.push({tipo:'hijo',puntos:[[0,-fila],[0,0]],ids:[a,b,id]});
      }else{
        for(const r of ramas){
          const p=r.nodos[0];
          lineas.push({tipo:'hijo',puntos:[[p.x,-fila],[p.x,-fila/2],[0,-fila/2],[0,0]],ids:[p.id,id]});
        }
      }
    }
    return {nodos,lineas,uniones};
  }
  const arbol=dibujar(raiz,0,[raiz]), {nodos}=arbol;
  const niveles=Math.max(...nodos.map(n=>n.nivel));
  const izq=Math.min(...nodos.map(n=>n.x))-w/2;
  const der=Math.max(...nodos.map(n=>n.x))+w/2;
  return {...arbol,niveles,ancho:der-izq,alto:niveles*fila+h,x:-izq,y:niveles*fila+h/2};
}

function dibujarFamilia(rama, familias, compacto, mediano=false, abiertas=new Set(vistasFamilia[rama]?.inicial), seleccionado='') {
  const nodos=[], lineas=[], uniones=[];
  const movil=compacto&&rama==='general';
  const w=compacto?112:mediano?151:212, h=movil?70:compacto?81:mediano?89:84;
  const paso=movil?134:compacto?140:mediano?187:265, fila=movil?132:compacto?127:mediano?143:154;
  const grupo=(id,x,y,titulo,sub,ancho=w,alto=h-18)=>nodos.push({id,x,y,w:ancho,h:alto,titulo,sub});
  const nodo=(id,x,y)=>nodos.push({id,x,y,w,h});
  const trazo=(tipo,puntos,ids=[])=>lineas.push({tipo,puntos,ids});
  const pareja=(a,b,x,y)=>{
    nodo(a,x-paso/2,y); nodo(b,x+paso/2,y);
    trazo('pareja',[[x-paso/2,y],[x+paso/2,y]],[a,b]);
    uniones.push({x,y});
  };
  function hijos(x,y,lista) {
    const cruce=y+fila/2;
    trazo('hijo',[[x,y],[x,cruce]],lista.map(c=>c[0]));
    for(const [id,destino] of lista) {
      trazo('hijo',[[x,cruce],[destino,cruce],[destino,y+fila]],[id]);
    }
  }
  function filaHijos(x,y,lista) {
    const posiciones=lista.map((id,i)=>[id,x+(i-(lista.length-1)/2)*paso]);
    hijos(x,y,posiciones);
    for(const [id,cx] of posiciones)nodo(id,cx,y+fila);
  }
  // Cada subárbol reserva el ancho de sus hijos antes de colocar la pareja.
  // El pivote siempre corresponde a la persona de la que parte la rama.
  const anchura=lista=>lista.reduce((s,n)=>s+n.ancho,0);
  const ramasDe=ids=>ids.map(id=>familia(id));
  function familia(id,raiz=false){
    const cfg=despliegues[id], clave=raiz?undefined:cfg?.clave;
    if(!cfg||(!raiz&&!abiertas.has(clave)))return {id,clave,ancho:1,pivote:0,grupos:[]};
    if(id==='teresaS'){
      const izq=ramasDe(familias.teresaPepin.hijos), der=ramasDe(familias.teresaToni.hijos);
      const corte=anchura(izq);
      return {id,clave,ancho:corte+anchura(der),pivote:corte-1,grupos:[
        {par:'pepin',lado:-1,inicio:0,ramas:izq},
        {par:'toni',lado:1,inicio:corte,ramas:der}
      ]};
    }
    const f=familias[cfg.familia||cfg.clave];
    const par=(cfg.union?familias[cfg.union]:f)?.padres.find(p=>p!==id);
    const ramas=ramasDe(cfg.hijos||f.hijos), lado=cfg.izquierda?-1:1;
    const ancho=Math.max(par?2:1,anchura(ramas));
    return {id,clave,ancho,pivote:(ancho-1-(par?lado:0))/2,
      grupos:[{par,lado,inicio:(ancho-anchura(ramas))/2,ramas,solo:!!cfg.union}]};
  }
  function colocar(subarboles,x,y,origen,anterior){
    const cruce=(y+anterior)/2;
    trazo('hijo',[[origen,anterior],[origen,cruce]],subarboles.map(n=>n.id));
    for(const {id,clave,ancho,pivote,grupos} of subarboles){
      const px=x+pivote*paso;
      nodo(id,px,y);
      if(clave)nodos[nodos.length-1].despliega=clave;
      trazo('hijo',[[origen,cruce],[px,cruce],[px,y]],[id]);
      for(const {par,lado,inicio,ramas,solo} of grupos){
        let salida=px;
        if(par){
          const otro=px+lado*paso, centro=(px+otro)/2;
          nodo(par,otro,y);
          trazo('pareja',[[px,y],[otro,y]],[id,par]);
          uniones.push({x:centro,y});
          if(!solo)salida=centro;
        }
        if(ramas.length)colocar(ramas,x+inicio*paso,y+fila,salida,y);
      }
      x+=ancho*paso;
    }
  }
  if(vistasFamilia[rama]){
    const {base,origen}=vistasFamilia[rama], f=familias[base||'sanchez'];
    const lista=origen?[familia(origen,true)]:ramasDe(f.hijos);
    // Una sola generación ancha. Al entrar desde una ficha en móvil,
    // mantener a sus padres en la ventana sin partir a los hermanos en filas.
    const indice=base==='auyanet'&&compacto?f.hijos.indexOf(seleccionado):-1;
    let x=(indice<0?(anchura(lista)-1)/2:Math.min(lista.length-2,Math.max(1,indice)))*paso;
    if(base==='riosMartin'&&compacto){
      // Abrir una pareja en el móvil con los dos padres encima, en el mismo nivel de siempre.
      const i=lista.findIndex(n=>n.grupos.some(k=>k.par===seleccionado||k.par&&n.id===seleccionado));
      if(i>=0)x=(anchura(lista.slice(0,i))+lista[i].pivote+lista[i].grupos[0].lado/2)*paso;
    }
    if(rama==='rios'){
      pareja(...familias.sanchez.padres,x-paso,-fila);
      pareja(...familias.riosMartin.padres,x+paso,-fila);
      hijos(x-paso,-fila,[['anaMari',x-paso/2]]);
      hijos(x+paso,-fila,[['hermanoE',x+paso/2]]);
    }
    if(rama==='abuelos'){
      pareja(...familias.ojeda.padres,x-paso,-fila);
      pareja(...familias.leon.padres,x+paso,-fila);
      hijos(x-paso,-fila,[['bibiano',x-paso/2]]);
      hijos(x+paso,-fila,[['faustina',x+paso/2]]);
    }
    pareja(...f.padres,x,0);
    colocar(lista,0,fila,x,0);
    if(base==='riosMartin'){
      const px=nodos.find(n=>n.id==='juanRioHijo').x;
      const tia=px-paso*.63;
      nodo('rosarioMS',tia,0);
      trazo('tia',[[tia,0],[tia,fila],[px,fila]],['rosarioMS','juanRioHijo']);
    }
  } else if(rama==='musicosLeon'){
    nodo('faustina',0,0);
    nodo('padreLeon',paso,0);
    nodo('juanLeonM',2*paso,0);
    trazo('hermano',[[paso,0],[2*paso,0]],['padreLeon','juanLeonM']);
    trazo('primo',[[0,0],[paso,0]],['faustina','padreLeon']);
    hijos(paso,0,[['luciaLeon',0],['nestor',paso],['carmenLeon',2*paso]]);
    nodo('luciaLeon',0,fila);
    nodo('nestor',paso,fila);
    nodo('carmenLeon',2*paso,fila);
    hijos(paso,fila,[['rayko',paso/2],['hermanaRayko',1.5*paso]]);
    nodo('rayko',paso/2,2*fila);
    nodo('hermanaRayko',1.5*paso,2*fila);
  } else if(rama==='yarena'){
    const centro=paso;
    for(const [i,id] of nivelesIsa[0].entries()){
      const x=centro+(i-.5)*paso;
      nodo(id,x,-fila);
      trazo('hijo',[[x,-fila],[x,-fila/2],[centro,-fila/2]],[id,'javier']);
    }
    trazo('hijo',[[centro,-fila/2],[centro,0]],[...nivelesIsa[0],'javier']);
    const union=centro+paso/2;
    pareja(...familias.yarena.padres,union,0);
    const hijas=[['cristinaIsa',0],['isabel',2*paso],['silviaIsa',3*paso]];
    trazo('hijo',[[union,0],[union,fila/2]],[...nivelesIsa[1],...nivelesIsa[2]]);
    for(const [id,x] of hijas){
      nodo(id,x,fila);
      trazo('hijo',[[union,fila/2],[x,fila/2],[x,fila]],[...nivelesIsa[1],id]);
    }
    filaHijos(0,fila,['pedroCris','juliaCris']);
    filaHijos(2*paso,fila,['silviaHija','daniIsa']);
  } else if(rama==='doble'){
    // A la izquierda desciende la rama de Faustina. En el centro, los dos
    // hermanos Ríos. A la derecha, el hijo de Paco y los cuatro primos.
    const raiz=1.5*paso;
    pareja(...familias.leon.padres,raiz,0);
    hijos(raiz,0,[['faustina',0],['paco',3*paso]]);
    nodo('faustina',0,fila);
    nodo('paco',paso*3,fila);
    trazo('hijo',[[0,fila],[0,2*fila]],['faustina','anaMari']);
    trazo('hijo',[[3*paso,fila],[3*paso,2*fila]],['paco','alberto']);
    pareja('anaMari','hermanoE',paso/2,2*fila);
    pareja('estela','alberto',paso*2.5,2*fila);
    pareja(...familias.riosMartin.padres,1.5*paso,fila);
    hijos(1.5*paso,fila,[['hermanoE',paso],['estela',2*paso]]);
    hijos(paso/2,2*fila,familias.rios.hijos.map((id,i)=>[id,i*paso]));
    familias.rios.hijos.forEach((id,i)=>nodo(id,i*paso,3*fila));
    hijos(paso*2.5,2*fila,familias.estela.hijos.map((id,i)=>[id,(i+2)*paso]));
    familias.estela.hijos.forEach((id,i)=>nodo(id,(i+2)*paso,3*fila));
  } else if(rama==='carmela'){
    pareja(...familias.ojeda.padres,paso/2,0);
    hijos(paso/2,0,[['marcos',paso]]);
    nodo('padreC',paso*2,0);
    trazo('hijo',[[2*paso,0],[2*paso,fila]],['carmela','padreC']);
    pareja('marcos','carmela',1.5*paso,fila);
    hijos(1.5*paso,fila,familias.carmela.hijos.map((id,i)=>[id,i*paso]));
    familias.carmela.hijos.forEach((id,i)=>nodo(id,i*paso,2*fila));
  } else if(rama==='vivos'){
    pareja('marcos','carmela',paso/2,0);
    hijos(paso/2,0,[['lidia',paso]]);
    pareja('lidia','josePedro',1.5*paso,fila);
  } else if(rama==='felix'){
    nodo('felix',paso,0);
    nodo('lali',0,fila);
    trazo('primo',[[paso,0],[0,0],[0,fila]],['felix','lali']);
    trazo('hijo',[[paso,0],[paso,fila]],['felix','juanFelix']);
    pareja('juanFelix','lolaLeon',1.5*paso,fila);
    hijos(1.5*paso,fila,[['robertoO',paso],['eugeniaO',paso*2]]);
    nodo('robertoO',paso,2*fila);
    nodo('eugeniaO',paso*2,2*fila);
  } else if(['ojedaR','ventura'].includes(rama)){
    const [lateral,centro,parejaId]=rama==='ventura'?['faustina','marina','ventura']:['faustina','carmen','pepeO'];
    pareja(...familias['leon'].padres,paso/2,0);
    hijos(paso/2,0,[[lateral,0],[centro,paso]]);
    nodo(lateral,0,fila);
    pareja(centro,parejaId,1.5*paso,fila);
    if(rama==='ojedaR'){
      hijos(1.5*paso,fila,[['lali',paso],['juanA',2*paso]]);
      nodo('lali',paso,2*fila);
      nodo('juanA',2*paso,2*fila);
    }
  } else if(rama==='maestrosLeon'){
    nodo('joseLL',0,0);
    nodo('pedroLL',paso,0);
    trazo('hermano',[[0,0],[paso,0]],['joseLL','pedroLL']);
  } else if(rama==='primos'){
    // Los dos enlaces de primos son testimonios independientes. No unir
    // al alcalde con José León del Pino sin una fuente de filiación.
    const izq=paso/2, der=2.5*paso;
    pareja('ramos','magdalena',izq,0);
    nodo('juan',2*paso,0);
    nodo('alcalde',3*paso,0);
    trazo('hermano',[[paso,0],[2*paso,0]],['juan','magdalena']);
    trazo('primo',[[2*paso,0],[3*paso,0]],['juan','alcalde']);
    pareja('bibiano','faustina',izq,fila);
    hijos(izq,0,[['faustina',paso]]);
    filaHijos(izq,fila,['juanS','anaMari']);
    for(const [id,x] of [['joseLeonP',der-paso/2],['luisaSosa',der+paso/2]]){
      nodo(id,x,fila);
      trazo('hijo',[[x,fila],[x,1.5*fila],[der,1.5*fila]], [id,'javier']);
    }
    nodo('javier',der,2*fila);
    trazo('hijo',[[der,1.5*fila],[der,2*fila]],['joseLeonP','luisaSosa','javier']);
    trazo('primo',[[paso,2*fila],[der,2*fila]],['anaMari','javier']);
    filaHijos(paso,2*fila,['diego']);
    filaHijos(der,2*fila,['isabel']);
  } else if(rama==='legado'){
    const x=.75*paso;
    nodo('barrionuevoPadre',x+paso/2,0);
    trazo('hijo',[[x+paso/2,0],[x+paso/2,fila]],['barrionuevoPadre','ana']);
    pareja('paco','ana',x,fila);
    hijos(x,fila,[['hector',0],['lorenza',1.5*paso]]);
    nodo('hector',0,2*fila);
    nodo('lorenza',1.5*paso,2*fila);
    hijos(0,2*fila,[['cronista',-.5*paso],['santiago',.5*paso]]);
    for(const [hijo,cx] of [['cronista',-.5*paso],['santiago',.5*paso],['carlos',1.5*paso]])nodo(hijo,cx,3*fila);
    trazo('hijo',[[1.5*paso,2*fila],[1.5*paso,3*fila]],['lorenza','carlos']);
  } else if(movil) {
    // Los grupos plegados usan el espacio entre generaciones. Así, en un
    // teléfono se leen tres columnas de personas, en lugar de cuatro.
    const {diaz,leon,barrionuevo}=familias;
    const x=paso/2, derecha=paso*2;
    pareja(...diaz.padres,x,0);
    hijos(x,0,[['ramos',0]]);
    pareja(...leon.padres,x,fila);
    nodo('juan',derecha,fila);
    trazo('hermano',[[paso,fila],[derecha,fila]],['juan','magdalena']);
    hijos(x,fila,[['faustina',0],['paco',paso]]);
    for (const [id,y,nombre,sub] of [['+diaz',fila/2,'2 hermanas','Ramos Díaz'],['+leon',fila*1.5,(leon.hijos.length-2)+' hermanos','Ramos León']]){
      trazo('hijo',[[x,y],[derecha-30,y]],[id]);
      grupo(id,derecha-30,y,nombre,sub,161,39);
    }
    nodo('faustina',0,fila*2);
    trazo('hijo',[[0,2*fila],[0,2*fila+93]],['faustina','+sanchez']);
    grupo('+sanchez',0,2*fila+93,'6 hijos','Sánchez Ramos',151,54);
    pareja(...barrionuevo.padres,paso+x,2*fila);
    trazo('hijo',[[paso+x,2*fila],[paso+x,2*fila+93]],['+barrionuevo']);
    grupo('+barrionuevo',paso+x,2*fila+93,'12 hijos','Ramos Barrionuevo',203,54);
  } else if(rama==='general') {
    // De izquierda a derecha, los hermanos colaterales y el matrimonio.
    const [a,b,c,d]=[0,paso,2*paso,3*paso];
    const {diaz,leon,barrionuevo}=familias;
    pareja(...diaz.padres,b,0);
    hijos(b,0,[['+diaz',a],['ramos',b]]);
    grupo('+diaz',a,fila,'2 hermanas','Ramos Díaz',w-24);
    pareja(...leon.padres,(b+c)/2,fila);
    nodo('juan',d,fila);
    trazo('hermano',[[c,fila],[d,fila]],['juan','magdalena']);
    hijos((b+c)/2,fila,[['+leon',a],['faustina',b],['paco',c]]);
    grupo('+leon',a,fila*2,(leon.hijos.length-2)+' hermanos','Ramos León',w-24);
    nodo('faustina',b,fila*2);
    trazo('hijo',[[b,2*fila],[b,3*fila-15]],['faustina','+sanchez']);
    grupo('+sanchez',b,3*fila-15,'6 hijos','Sánchez Ramos',w+22);
    pareja(...barrionuevo.padres,(c+d)/2,2*fila);
    trazo('hijo',[[(c+d)/2,2*fila],[(c+d)/2,3*fila-15]],['+barrionuevo']);
    grupo('+barrionuevo',(c+d)/2,3*fila-15,'12 hijos','Ramos Barrionuevo',w+36);
  } else {
    const {padres,hijos:lista}=familias[rama==='llarena'?'leon':rama];
    const x=(lista.length-1)*paso/2;
    pareja(...padres,x,0);
    if(rama==='llarena'){
      const dest=x+1.5*paso;
      nodo('juan',dest,0);
      trazo('hermano',[[x+paso/2,0],[dest,0]],['magdalena','juan']);
    }
    filaHijos(x,0,lista);
    if(rama==='ojeda'){
      // La crónica identifica al hermano de Bibiano, sin asignarle progenitores.
      nodo('antonioS',-paso,fila);
      trazo('hermano',[[-paso,fila],[0,fila]],['antonioS','bibiano']);
    }
  }
  // En la vista general las ramas se extienden a ambos lados de la pareja
  // central. Los hermanos siempre comparten la misma altura.
  if(rama==='general'&&abiertas.size){
    const ficha=id=>nodos.find(n=>n.id===id);
    const posicion=ficha('faustina').x;
    const sant=ficha('+sanchez'), barr=ficha('+barrionuevo');
    const aporta=(id,x,y,parejaId)=>{
      nodo(parejaId,x,y);
      const otro=ficha(id);
      trazo('pareja',[[otro.x,y],[x,y]],[id,parejaId]);
      uniones.push({x:(otro.x+x)/2,y});
    };
    if(abiertas.has('sanchez')){
      aporta('faustina',posicion-paso,2*fila,'bibiano');
      sant.x-=paso/2;
      if(!movil){
        ficha('+leon').x-=paso;
        const lateral=lineas.find(l=>l.ids.length===1&&l.ids[0]==='+leon');
        for(const p of lateral.puntos.slice(1))p[0]-=paso;
      }
      const tronco=lineas.find(l=>l.ids.includes('+sanchez'));
      tronco.ids.push('bibiano');
      tronco.puntos=[[sant.x,2*fila],[sant.x,sant.y]];
    }
    for(const [clave,excepto,nivel] of [['diaz',['ramos'],1],['leon',['faustina','paco'],2]]){
      if(!abiertas.has(clave))continue;
      const grupo=ficha('+'+clave);
      const faltan=familias[clave].hijos.filter(id=>!excepto.includes(id));
      const izq=Math.min(...nodos.filter(n=>n.y===nivel*fila).map(n=>n.x));
      const y=nivel*fila;
      const tronco=familias[clave].padres.map(ficha).reduce((s,n)=>s+n.x/2,0);
      const cruce=y-fila/2;
      for(const [i,id] of faltan.entries()){
        const x=izq-(faltan.length-i)*paso;
        nodo(id,x,y);
        trazo('hijo',[[tronco,cruce],[x,cruce],[x,y]],[id,grupo.id]);
      }
    }
    for(const [clave,grupo] of [['sanchez',sant],['barrionuevo',barr]]){
      if(!abiertas.has(clave))continue;
      const descendencia=ramasDe(familias[clave].hijos);
      const ancho=descendencia.reduce((s,n)=>s+n.ancho,0);
      const inicio=clave==='sanchez'?posicion-(ancho-1)*paso:posicion+paso;
      colocar(descendencia,inicio,grupo.y+fila-12,grupo.x,grupo.y);
    }
  }
  if(['abuelos','rios','yarena'].includes(rama)){
    for(const n of [...nodos,...uniones])n.y+=fila;
    for(const l of lineas)for(const p of l.puntos)p[1]+=fila;
  }
  const izq=Math.min(...nodos.map(n=>n.x-n.w/2),...lineas.flatMap(l=>l.puntos.map(p=>p[0])));
  const der=Math.max(...nodos.map(n=>n.x+n.w/2));
  const bajo=Math.max(...nodos.map(n=>n.y+n.h/2));
  return {nodos,lineas,uniones,ancho:der-izq,alto:bajo+h/2,x:-izq,y:h/2};
}
