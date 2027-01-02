'use strict';

function documento(ref,historia,ids,tipo,lugar,titulo,origen,nota,url){
  const personas=ids.split(' ').filter(Boolean);
  archivo.fuentes[ref]=[titulo,origen,nota,url];
  archivo.documentos.push({ref,historia,personas,tipo,lugar,nota});
  historiaDe(historia).fuentes.push(ref);
  for(const id of personas)archivo.personas[id].fuentes.push(ref);
}

function imagenPublicada(archivoLocal,ref,pagina,historia,titulo,fecha,autor,texto,tipo='De época'){
  const id=archivoLocal.split('.')[0];
  originales[id]=archivo.fuentes[ref][3];
  foto(id,titulo,fecha,autor,texto,'Sin licencia abierta indicada',tipo);
  Object.assign(archivo.fotos[id],{src:'photos/'+archivoLocal,ref,pagina,historia});
}

function recorteDeArchivo(fichero,ref,historia,ids,pie,pendiente=false){
  const c={fichero,ref,historia,personas:ids.split(' ').filter(Boolean),pie,pendiente};
  archivo.recortes.push(c);
  return c;
}

function recorteEnAlbum(c,historia,titulo,fecha,pagina,primerPlano=[]){
  const id=c.fichero;
  const nombreArchivo=id+'.'+(c.ext||'png');
  const autor=archivo.fuentes[c.ref][1].replace(/ · (?:págs?\.|folio|fila |imagen ).*$/i,'');
  imagenPublicada(nombreArchivo,c.ref,pagina,historia,titulo,fecha,autor,c.pie,'Recorte');
  archivo.fotos[id].src='documentos/'+nombreArchivo;
  c.foto=id;
  for(const persona of c.personas){
    const fotos=archivo.personas[persona].fotos;
    if(!fotos.includes(id))fotos.splice(primerPlano.includes(persona)?0:fotos.length,0,id);
  }
  const relato=historiaDe(historia);
  if(!relato.fotos.includes(id))relato.fotos.push(id);
}

function facsimil(fichero,ref,historia,ids,pie,completa='',pendiente=false){
  const c=recorteDeArchivo(fichero,ref,historia,ids,pie,pendiente);
  c.ext='jpg';
  if(completa)c.completa=completa;
  return c;
}

// Las cabeceras de la ULL numeran sus hojas por ejemplar. Una misma hoja
// puede contener varias noticias, o varias partes de una sola noticia.
function prensaAbierta(historia,registros){
  const piezas={};
  for(const [ejemplar,pag,fichero,ref,ids,lugar,titulo,edicion,pie,pendiente=false] of registros){
    const url='https://veda.bbtk.ull.es/pdf.raw?lang=es&page='+pag+'&query=id%3A'+ejemplar+'&view=hemeroteca';
    documento(ref,historia,ids,'registro',lugar,titulo,edicion+' · Hemeroteca ULL',pie,url);
    piezas[ref]=Object.assign(recorteDeArchivo(fichero,ref,historia,ids,pie,pendiente),
      {completa:'ull-'+ejemplar+'-p'+pag,formatoPagina:'jpg'});
  }
  return piezas;
}

function otroRecorte(c,nombre,pie){
  return Object.assign(recorteDeArchivo(nombre,c.ref,c.historia,c.personas.join(' '),pie,c.pendiente),
    {completa:c.completa,formatoPagina:c.formatoPagina});
}

function vincularHistoria(id,otros){
  const h=historiaDe(id);
  h.relacionados=[...new Set([...otros,...(h.relacionados||[])])];
}

function enPortada(h,c,titulo,fecha,pie,personas=[]){
  recorteEnAlbum(c,h.id,titulo,fecha,pie,personas);
  h.fotos=[c.fichero,...h.fotos.filter(k=>k!==c.fichero)];
}

// Cada referencia se consulta desde el relato, las fichas y el índice de documentos.
{
  const P=archivo.personas;

  relato('elLasso','Gloria y Carmen en el colegio León','El Lasso · Las Palmas de Gran Canaria','barrio paseo','gloriaS carmenLeon','leonFamilia colegioLeon maestrosCasa',[
    'Diego recuerda que su tía Gloria Sánchez Ramos y Carmen León trabajaron juntas en el colegio León. Gloria era la quinta de los seis hijos de Bibiano y Faustina. Carmen era hija de Miguelito León, el de la horchatería de La Aldea.',
    'En una misma página del BOE de 1991 se leen dos nombres muy parecidos. Uno es el colegio León y Castillo. El otro, el que recuerda la familia, figura como León, con el código 35002901. En aquellos años se impartía la Educación General Básica, conocida como EGB.',
    'Ese mismo código permite seguir la historia del centro. En 1994, el Gobierno de Canarias autorizó al colegio León a impartir el segundo ciclo de Educación Infantil a partir del curso 1994–95.',
    'En marzo de 2018 el edificio volvió a aparecer en los documentos municipales. Al debatir su futuro, los representantes del Ayuntamiento hablaron de lo que suponía para el barrio de El Lasso el traslado del alumnado al colegio Pintor Manolo Millares.'
  ],'El recuerdo de que Gloria y Carmen fueron compañeras procede de la familia. Estos documentos identifican el colegio y su trayectoria. Queda por precisar en qué cursos coincidieron.');
  documento('leonEgb','elLasso','gloriaS carmenLeon','registro','Las Palmas · 1991','Dos centros distintos en el listado de EGB','BOE · 29 de noviembre de 1991 · suplemento, pág. 149','El anexo distingue el colegio León, código 35002901, del León y Castillo, código 35001301. La lista es de centros.','https://www.boe.es/boe/dias/1991/11/29/pdfs/D00147-00164.pdf#page=3');
  documento('leonInfantil','elLasso','gloriaS carmenLeon','registro','Curso 1994–95','Educación Infantil en el colegio León','BOC · 23 de mayo de 1994 · orden de 27 de abril','El anexo de Las Palmas recoge al C. P. León entre los centros autorizados para el segundo ciclo de Infantil.','https://www.gobiernodecanarias.org/boc/1994/063/pda/004.html');
  documento('leonLasso','elLasso','gloriaS carmenLeon','registro','El Lasso · 2018','El colegio León en la vida del barrio','Ayuntamiento de Las Palmas de Gran Canaria · 6 de marzo de 2018 · punto 5.1.2','La comisión trata la situación del inmueble del CEIP León en El Lasso y el traslado de los alumnos.','https://www.laspalmasgc.es/export/sites/laspalmasgc/.galleries/documentos-actas-comisiones/180306-CP_OFRG-DS-20180306-34-O.pdf#page=10');
  P.gloriaS.biografia='Gloria Sánchez Ramos nació en 1954. Fue la quinta de los seis hermanos, entre Ana María y Teresa. Era maestra. Según recuerda Diego, trabajó con Carmen León en el colegio León de El Lasso, en Las Palmas de Gran Canaria. Entre sus tíos paternos estaban Pedro Sánchez Ojeda y Marcos Sánchez Ojeda. A Marcos lo llamaban Pepito Sánchez y desde Londres se ocupaba de la venta de tomates de la familia. La familia recuerda dos posibles años para el fallecimiento de Gloria, 1991 y 2001. La fecha sigue pendiente de cotejo.';
  P.carmenLeon.biografia='Carmen León es hija de Miguelito León y hermana de Néstor y Lucía. Diego recuerda que trabajó con su tía Gloria Sánchez Ramos en el colegio León de El Lasso, en Las Palmas de Gran Canaria.';

  documento('diario1918','reina','paco','registro','La Habana · agosto de 1918','Francisco Ramos León al frente del colegio','Diario de la Marina · 27 de agosto de 1918 · pág. 12','Bajo el anuncio de la Academia de La Salle aparece el Gran Colegio Santo Tomás. Al pie figuran Francisco Ramos León como director y la dirección de Reina, 78.','https://prensahistorica.mcu.es/es/catalogo_imagenes/grupo.do?path=2001093231#page=12&zoom=145,220,925');
  documento('diario1919','reina','paco','registro','La Habana · septiembre de 1919','Otra matrícula en la calle Reina','Diario de la Marina · 1 de septiembre de 1919 · pág. 10','En la parte inferior de la sección de enseñanzas el Gran Colegio Santo Tomás anuncia sus 25 años y vuelve a nombrar a Francisco Ramos León como director.','https://prensahistorica.mcu.es/latinoamerica/eu/catalogo_imagenes/grupo.do?path=2001093877#page=10&zoom=145,370,1340');
  historiaDe('reina').parrafos.splice(1,0,'El martes 27 de agosto de 1918, el Diario de la Marina anunciaba que el curso del Gran Colegio Santo Tomás empezaría el 2 de septiembre. Al pie del anuncio se lee el nombre del director, Francisco Ramos León. El colegio ofrecía estudios de comercio, taquigrafía y mecanografía. Hasta invitaba a las familias a visitar los dormitorios de los internos.',
    'El 1 de septiembre de 1919, día de comienzo de las clases, otro anuncio celebraba los veinticinco años del colegio. Sus doce profesores enseñaban, entre otras materias, inglés y francés. La dirección seguía siendo Reina, 78, y el director seguía siendo Paco.');
  P.paco.biografia+=' Los anuncios del Diario de la Marina de 1918 y 1919 lo sitúan como director en Reina, 78.';
  P.paco.enlaces=[['diario1918','Anuncio del colegio · 1918'],['diario1919','Anuncio del colegio · 1919']];
  hito(1918,0,'El anuncio de Reina, 78','El 27 de agosto, el Diario de la Marina de La Habana publica un anuncio que identifica al director Francisco Ramos León.','paco','habana','diario1918','reina','Prensa histórica');
  hito(1919,0,'Otro curso en La Habana','El 1 de septiembre, el director Francisco Ramos León vuelve a figurar en los anuncios de enseñanza de la calle Reina.','paco','habana','diario1919','reina','Prensa histórica');

  documento('ojosAlberto','alberto','alberto','registro','Madrid · BOL/17688','Mis ojos brillarán','Archivo SGAE · Orquestina · BOL/17688','Alberto Ramos Barrionuevo figura como compositor y letrista de este foxtrot. La ficha describe un manuscrito para voz y piano.','https://archivo.sgae.es/heritageobject/mis-ojos-brillaran/');
  documento('feAlberto','alberto','alberto','registro','Madrid · BOL/12787','La negrita Fé','Archivo SGAE · Orquestina · BOL/12787','El catálogo atribuye a Alberto Ramos Barrionuevo la letra y la música de este chachachá para voz y orquesta.','https://archivo.sgae.es/heritageobject/la-negrita-fe/');
  historiaDe('alberto').parrafos.splice(1,0,'En Madrid, el Archivo de la SGAE conserva otros dos manuscritos en la colección Orquestina. Para Mis ojos brillarán, un foxtrot, la ficha indica voz y piano. Para La negrita Fé, un chachachá, indica voz y orquesta. En los dos casos Alberto Ramos Barrionuevo firma tanto la música como la letra. Las fichas no dan fecha de composición.');
  P.alberto.biografia=P.alberto.biografia.replace('en Madrid en 1954.','en Madrid en 1954. El Archivo de la SGAE lo acredita también como compositor y letrista de Mis ojos brillarán y La negrita Fé.');
  P.alberto.alias+=' · Furel · Mis ojos brillarán · La negrita Fé';

  documento('retratoBanda','fiestas','juan','foto','La Aldea · pág. 15','Juan León Llarena y el primer director de la banda','Francisco Suárez Moreno · Banda de Música Aires de La Aldea, 2001–2021 · pág. 15','El retrato superior es el del párroco Juan León Llarena. En la parte inferior aparece José Quintana Bautista, primer director.','https://www.bienmesabe.org/uploads/publicaciones/libro_banda_musica/libro.pdf#page=15');
  historiaDe('fiestas').parrafos.splice(2,0,'El libro del aniversario de la banda reúne dos retratos en una página. Arriba aparece Juan León Llarena, que impulsó la agrupación. Debajo está José Quintana Bautista, su primer director.');
  P.juan.biografia+=' En el libro de la banda aparece su retrato junto al de su primer director, José Quintana Bautista.';

  documento('librosAldea','faustina','ramos magdalena paco','registro','San Nicolás de Tolentino · 1780–1900','Los libros parroquiales de La Aldea','Francisco Suárez Moreno · La recolección de la orchilla · fuentes manuscritas, pág. 65','El autor identifica los libros de matrimonios, nacimientos y defunciones consultados para 1780–1900. Es una guía de fondos, sin transcripción de la boda de 1892.','https://mdc.ulpgc.es/files/original/ed956e52b4c513bba73a839bd1a51b3a0cf613cc.pdf#page=65');
  historiaDe('faustina').parrafos.push('Para cotejar la boda hay una pista concreta. Francisco Suárez Moreno identifica los libros parroquiales de San Nicolás de Tolentino que consultó para el periodo de 1780 a 1900. En esos años caben tanto la boda de 1892 como las dos fechas atribuidas al nacimiento de Paco, 1891 y 1893. Seguimos sin una imagen de las partidas que resuelva la duda.');
  archivo.hitos.find(h=>h.inicio===1892&&h.fuente==='registro').otras=['librosAldea'];
  documento('librosMoya','fiestas','juan','registro','Moya y Las Palmas · archivos','Los primeros libros sacramentales de Gran Canaria','Pedro C. Quintana Andrés · Historia de los archivos de Canarias · pág. 511','El cuadro de las parroquias fecha en Moya los primeros libros de bautismos, matrimonios y defunciones en 1593, 1598 y 1631. Son fechas de inicio de los fondos. La carta de 1920 sitúa a Juan en Moya, sin fijar allí su nacimiento.','https://dialnet.unirioja.es/descarga/libro/674313.pdf#page=510');
  documento('escuelaPedro','faustina','magdalena juan','registro','La Aldea · escuela de La Plaza','Pedro León Llarena, maestro en La Plaza','Francisco Suárez Moreno · El maestro de obras Simeón Rodríguez · pág. 84','La biografía sitúa a Pedro como maestro titular de La Plaza. Sigue pendiente determinar si Pedro y su hermano José eran parientes de María Magdalena y Juan León Llarena.','https://mdc.ulpgc.es/files/original/8d92963298f39335719d0d15826b9426de29b23c.pdf#page=84');
  documento('prensaPedro','faustina','magdalena juan','registro','Canarias · 1922','Pedro León Llarena en la prensa del magisterio','La Voz del Magisterio Canario · noticias, pág. 8 · Universidad de La Laguna','El nombre aparece en una relación de maestros. La noticia no identifica a sus padres.','https://pandora02.bbtk.ull.es/pdf.raw?lang=en&page=8&query=id%3A0000294896&view=hemeroteca#page=1');
  historiaDe('faustina').parrafos.push('En la historia de la Escuela Normal aparecen dos hermanos de apellidos León Llarena, José y Pedro. A Pedro se le puede seguir hasta la escuela de La Plaza y la prensa del magisterio de 1922. Aún falta una partida que permita emparentarlos con María Magdalena y Juan.');
  historiaDe('faustina').nota='La fecha de la boda procede de un árbol colaborativo. La familia recuerda que Francisco Ramos Díaz era maestro. La historia de la Escuela Normal cita a un alumno de ese nombre en 1887.';

  documento('elenaGaceta','faustina','elena','registro','Las Palmas · 1932','Una maestra llamada Elena Ramos León','Gaceta de Madrid · 16 de agosto de 1932 · pág. 1245','En Las Palmas, Elena Ramos León es la tercera en la lista de once maestras. Falta un dato familiar para identificarla con la hermana de Faustina.','https://www.boe.es/gazeta/dias/1932/08/16/pdfs/GMD-1932-229.pdf#page=29');
  documento('elenaPlantilla','faustina','elena','registro','Las Palmas · 1942','Elena Ramos León en las plantillas del magisterio','BOE · 15 de julio de 1942 · pág. 5154 · n.º 10.116','La sexta categoría de maestras del Magisterio Nacional Primario incluye ese nombre en Las Palmas. La lista no indica la filiación.','https://www.boe.es/gazeta/dias/1942/07/15/pdfs/BOE-1942-196.pdf#page=10');
  historiaDe('faustina').parrafos.push('También Elena, la hermana de Faustina, fue maestra. En casa se habla de Lanzarote o Fuerteventura. En las listas de Las Palmas, una maestra con el mismo nombre y los dos apellidos aparece destinada a Firgas en 1933.');

  documento('tesisNestor','pianos','nestor','registro','Gran Canaria · 2003','La tesis doctoral de Néstor José León Ojeda','Universidad de Murcia · ficha de tesis · 10 de julio de 2003','Néstor estudió la relación entre literatura y música en las canciones de Silvio Rodríguez dentro de la Nueva Trova cubana. La ficha incluye el resumen de la investigación.','https://portalinvestigacion.um.es/documentos/6393e034a88bbe44501dadea');
  documento('tesisUlpgc','pianos','nestor','registro','ULPGC · 2003','El doctorado en la memoria de la ULPGC','Universidad de Las Palmas de Gran Canaria · Memoria de investigación 2003 · tesis doctorales','La universidad incluye el trabajo de N. León Ojeda sobre la obra de Silvio Rodríguez entre las tesis del año.','https://www.ulpgc.es/sites/default/files/ArchivosULPGC/vinvestigacion/Archivos%20grupo%20Vicerrectorado%20de%20Investigacion%20Desarrollo%20e%20Innovacion/memoria_investigacion_2003.pdf#page=196');
  documento('salseros','pianos','rayko padreLeon','registro','La Aldea · noviembre de 2024','Salseros de La Aldea, con Rayko al piano','Ayuntamiento de La Aldea de San Nicolás · 19 de noviembre de 2024','El anuncio atribuye a Rayko León el piano y la dirección musical. Recuerda también a Miguel León Martín entre los músicos de los años cincuenta.','https://laaldeasanicolas.es/el-ayuntamiento-de-la-aldea-presenta-el-proyecto-cultural-salseros-de-la-aldea/');
  P.nestor.biografia=P.nestor.biografia.replace('Fue padre de Rayko y de una hija que estudió con Daniel.','Sus hijos son Rayko e Ithaysa, que estudió con Daniel. El 10 de julio de 2003 defendió en la Universidad de Las Palmas de Gran Canaria su tesis doctoral sobre la literatura y la música en la obra de Silvio Rodríguez.');
  P.nestor.alias+=' · tesis · Nueva Trova cubana';
  P.rayko.biografia+=' En 2024 asumió el piano y la dirección musical de Salseros de La Aldea, un proyecto que recupera el repertorio de varias generaciones de músicos del municipio.';
  P.padreLeon.biografia+=' En 2024, al presentar Salseros de La Aldea, el Ayuntamiento recordó la música de Miguel en los años cincuenta. Su nieto Rayko dirigió el proyecto al piano.';
  historiaDe('pianos').parrafos.push('Néstor unió sus dos oficios en la universidad. El 10 de julio de 2003 defendió una tesis doctoral sobre la obra de Silvio Rodríguez. Estudió cómo se relacionan los sonidos, las palabras y la música en las canciones del autor cubano.','En noviembre de 2024, cuando el Ayuntamiento presentó Salseros de La Aldea, volvió a recordar a Miguel León Martín entre los músicos de los años cincuenta. Al piano y al frente de los arreglos estaba su nieto Rayko León.');
  hito(2003,0,'La tesis de Néstor sobre la Nueva Trova','El 10 de julio Néstor José León Ojeda defendió en la ULPGC su estudio literario y musical de la obra de Silvio Rodríguez.','nestor','palmas','tesisNestor','paseo','Tesis doctoral');
  hito(2024,0,'Rayko dirige Salseros de La Aldea','El 19 de noviembre el Ayuntamiento anunció el proyecto. El programa reúne a varias generaciones de músicos canarios.','rayko','aldea','salseros','laaldea','Programa municipal');

  documento('hectorPasodoble','estrenos','hector','registro','Madrid · 1953','No te olvido, mi España','BOE · 17 de enero de 1956 · pág. 458 · asiento 108.291','El registro describe un manuscrito de dos hojas de 1953. Atribuye la música y la letra del pasodoble a José Antonio Ramos Barrionuevo.','https://www.boe.es/gazeta/dias/1956/01/17/pdfs/D00457-00480.pdf#page=2');
  documento('campillo','estrenos','hector','registro','Madrid y Campillo de la Jara · 1956','El estreno de Campillo','El Alcázar · 10 de julio de 1956 · Biblioteca Digital de Castilla-La Mancha · pág. 21 del archivo','La noticia del estreno en Madrid reúne el nombre civil y el artístico de José Antonio Ramos Barrionuevo. Cita como coautor a Carlos Valerio Delgado López.','https://patrimoniodigital.castillalamancha.es/bidicam/en/catalogo_imagenes/grupo.do?path=1554255&registrardownload=0#page=21');
  P.hector.biografia+=' El registro del pasodoble No te olvido, mi España fecha el manuscrito en 1953. En 1956, El Alcázar recogió el estreno de Campillo, obra suya y de Carlos Valerio Delgado López.';
  P.hector.alias+=' · Campillo · No te olvido, mi España';
  historiaDe('estrenos').fecha='Madrid, Barcelona y Las Palmas · 1953–1970';
  historiaDe('estrenos').parrafos.splice(2,0,'Unos años antes, el nombre de José Antonio ya aparecía en el registro del pasodoble No te olvido, mi España, fechado en Madrid en 1953. Y el 10 de julio de 1956 una noticia de Campillo de la Jara dio una clave para buscarlo en la prensa. Al contar el estreno en Madrid del pasodoble Campillo, el corresponsal puso juntos su nombre completo y su nombre artístico, Héctor Cubaldo.');
  hito(1953,0,'Un pasodoble de Héctor Cubaldo','El registro de No te olvido, mi España atribuye a José Antonio Ramos Barrionuevo tanto la letra como la música. El manuscrito está fechado en Madrid en 1953.','hector','','hectorPasodoble','madrid','Registro de obras');
  historiaDe('maestros').fuentes.push('escuela43');
  archivo.documentos.push({ref:'escuela43',historia:'maestros',personas:['bibiano'],tipo:'registro',lugar:'La Aldea · 1943',nota:'La fila de Bibiano Sánchez Ojeda nombra Los Espinos tanto en la columna de procedencia como en la de destino.'});
  relato('cuentas','Las cuentas de José León del Pino','La Aldea y Mogán · Años cuarenta y cincuenta','epoca11 plaza','joseLeonP luisaSosa javier cristinaIsa isabel marina','padresJavier ramaIsabel marinita plazaAntes',[
    'En el casco de La Aldea había quien aprendía a llevar los libros de un negocio en las clases particulares de Contabilidad de José León del Pino. Años después, su nombre encabeza una lista de corresponsales bancarios. Junto a él aparecen dos pueblos, La Aldea y Mogán.',
    'José y Luisa Sosa Suárez son los padres de Javier León Sosa. Sus tres nietas por esta rama son las hijas de Javier y Chari Ponte. A Cristina la llaman Cris y a Isabel, Isa. El nombre de Silvia se repite en dos generaciones. Lo llevan la hermana de Cris e Isa y la hija de Isa.',
    'En los años cuarenta las plazas escolares del valle eran escasas. Francisco Suárez Moreno cuenta que muchos de los alumnos de José se ocuparon después de la administración de las empresas de La Aldea. En el mismo párrafo recuerda a Marinita y sus clases de labores y costura. La familia la identifica con Marina Ramos León, hermana de Faustina.',
    'El cuadro de corresponsales del Banco de Bilbao sitúa a José en La Aldea en 1958. El dato más curioso está en un asterisco. Para fijar la comisión de cobro se tenía en cuenta la distancia desde donde vivía el corresponsal hasta la casa de quien debía pagar.',
    'En el plano comercial del pueblo figura la Ferretería León Sosa en el número 24 de la calle Real entre 1961 y 1965. En 1965 aparece allí el supermercado de Juan Delgado. La guía recoge el rótulo de la ferretería, pero deja abierta la pregunta de quién la llevaba.'
  ],'Diego confirma los dos oficios de José y la filiación de Javier. Ni el nombre de la ferretería ni la mención de Marinita en la historia escolar acreditan un parentesco con los Ramos León.');
  documento('contabilidad','cuentas','joseLeonP marina','registro','El Casco · años cuarenta','Las clases de José y las de Marinita','Francisco Suárez Moreno · El Colegio Libre Adoptado de San Nicolás de Tolentino (1954–1975) · 2004 · págs. 42–43','En el capítulo dedicado a la enseñanza de posguerra aparecen José León del Pino, profesor de Contabilidad, y Marina León, Marinita, profesora de costura. El pasaje continúa al volver la página.',colegioAldea+'#page=39');
  documento('bancoBilbao','cuentas','joseLeonP','registro','La Aldea y Mogán · 1958','José León del Pino, corresponsal del Banco de Bilbao','Manuel Rebollo López · Anuario de Estudios Atlánticos, 61 (2015) · pág. 14, cuadro VIII','La primera fila del cuadro de Las Palmas indica la residencia de José en La Aldea y su zona de cobro en La Aldea y Mogán. El título del cuadro indica 1958 y al pie se citan las memorias de 1960. No consta la fecha de su nombramiento.','https://www.redalyc.org/pdf/2744/274432938010.pdf#page=15');
  historiaDe('academia').fuentes.push('contabilidad');
  historiaDe('academia').personas.push('joseLeonP');
  historiaDe('academia').parrafos.push('Al escribir la historia del colegio, Francisco Suárez Moreno dejó otro nombre para la misma maestra. La llama Marina León, Marinita, al recordar las clases de costura de la posguerra. Unas líneas antes cuenta quién enseñaba a llevar las cuentas en el pueblo, José León del Pino.');
  P.marina.biografia+=' En su historia de la enseñanza en La Aldea, el cronista menciona las clases de costura de Marinita junto a las clases de Contabilidad de José León del Pino.';
  P.joseLeonP.enlaces=[['bancoBilbao','Ver a José en la primera fila del cuadro VIII'],['contabilidad','Leer sobre sus clases y las de Marinita']];
  hito(1958,0,'José entre los corresponsales del Banco de Bilbao','El cuadro de 1958 recoge a José León del Pino como corresponsal para La Aldea y Mogán. Su nombre figura en la primera fila.','joseLeonP','aldea','bancoBilbao','epoca11','Registro bancario');

  const escuelaJavier=historiaDe('javier');
  escuelaJavier.parrafos.splice(2,0,
    'Hasta 1959 los profesores organizaban los viajes para examinarse fuera del pueblo. Carmen Afonso Armas recordaba que salían de La Aldea a las cinco de la mañana para empezar los exámenes a las nueve. Una vez se soltó el tubo de escape en la pista de Tirma y consiguieron sujetarlo con alambre para seguir el viaje.',
    'La foto de agosto es anterior a la apertura del nuevo edificio. El colegio de La Palmilla se inauguró el 19 de noviembre de 1959 con la planta alta aún en obras. Cuando coincidían varias clases, algunas se daban en los patios. Para Educación Física se usaba el llano de Los Calixtos, donde también se jugaba al fútbol.');
  escuelaJavier.parrafos.splice(5,0,
    'En el plano de La Aldea se pueden localizar las dos sedes. El número 6 señala el Ayuntamiento y el 17, el colegio de La Palmilla. En el camino, frente al Cinema X, había carrillos de dulces donde también se conseguían cuentos y novelas.',
    'La Orden de 7 de julio de 1961 puso el colegio municipal bajo la tutela académica del instituto de Las Palmas. La misma disposición creó dos cátedras, una de Ciencias y otra de Letras.');
  documento('viajeExamen','javier','javier','foto','Gáldar · junio de 1958','Los exámenes fuera de La Aldea','Francisco Suárez Moreno · El Colegio Libre Adoptado · pág. 70','Dos profesores cuentan cómo organizaban los viajes. La fotografía del 15 de junio de 1958 muestra la espera en Gáldar. La anécdota del tubo de escape procede de Carmen Afonso y no identifica a los alumnos del coche.',colegioAldea+'#page=67');
  documento('aperturaPalmilla','javier','javier','registro','La Palmilla · 1959','El colegio abre con el piso alto en obras','Francisco Suárez Moreno · El Colegio Libre Adoptado · pág. 73','El nuevo edificio se inauguró el 19 de noviembre de 1959. Las clases también se repartían entre los patios, la segunda planta y el campo de Los Calixtos.',colegioAldea+'#page=70');
  documento('guiaColegio','javier','javier','foto','La Aldea · paradas 6 y 17','Del Ayuntamiento al colegio de La Palmilla','Ayuntamiento de La Aldea · Ruta cultural · ortofoto de GRAFCAN','El plano señala el Ayuntamiento y la nueva sede. La guía recoge la apertura de noviembre de 1959. Para la fecha de la orden de adopción se sigue el BOE.','https://laaldeasanicolas.es/wp-content/uploads/Ruta-Cultural-1.pdf#page=1');
  documento('cinePalmilla','javier','javier','foto','La Palmilla · hacia 1960','Los carrillos frente al Cine Viejo','Ayuntamiento de La Aldea · La Plaza, El Barrio y La Palmilla II · lámina 2','Fotografía de los puestos de dulces frente al cine y descripción del camino hacia el colegio. En la misma lámina puede verse el supermercado Juan Delgado en 1965.','https://laaldeasanicolas.es/wp-content/uploads/la-plaza2.pdf#page=2');
  documento('adopcionColegio','javier','javier','registro','San Nicolás de Tolentino · 1961','El colegio de Javier en el BOE','Ministerio de Educación Nacional · BOE de 22 de agosto de 1961 · pág. 12363 · BOE-A-1961-16050','La orden de 7 de julio de 1961 aparece en la columna izquierda, bajo la tabla. Dispone la adopción del colegio municipal y la creación de las dos cátedras. El texto se refiere al centro educativo y no enumera alumnos.','https://www.boe.es/boe/dias/1961/08/22/pdfs/A12363-12363.pdf');
  // El grupo procede del documento 49, sin las flechas de la copia familiar.
  originales['magisterio-aldea']=archivo.fuentes.doc49[3];
  foto('magisterio-aldea','Francisco y Bibiano, los dos maestros de la derecha','Años treinta',
    'Autor sin identificar · Gobierno de Canarias, La escuela depurada, doc. 49, pág. 128',
    'Diego señala a su abuelo Bibiano Sánchez Ojeda en el extremo derecho. Junto a él, con sombrero, está Francisco Ramos Díaz, padre de Faustina. El pie del Gobierno de Canarias fecha la escena en 1936. La historia escolar sitúa al grupo hacia 1934–1935.',
    'Documento histórico · identificación familiar','De época');
  Object.assign(archivo.fotos['magisterio-aldea'],{historia:'maestros',publicacion:archivo.fuentes.doc49[3],pagina:'Documento 49 · pág. 128'});
  archivo.fuentes.fotoMaestros=['Dos generaciones en la misma fotografía','Identificación de Diego Javier Ríos Sánchez','Diego reconoce a su abuelo Bibiano Sánchez Ojeda en el extremo derecho y a su bisabuelo Francisco Ramos Díaz, padre de Faustina, junto a él. El pie educativo llama D. Ramos al hombre del sombrero.'];
  const maestros=historiaDe('maestros');
  maestros.fuentes.push('fotoMaestros','calleMaestro');
  for(const id of ['bibiano','ramos','faustina']){
    P[id].fotos.unshift('magisterio-aldea');
    P[id].fuentes.push('fotoMaestros');
  }
  P.faustina.fuentes.push('doc49');
  P.faustina.biografia+=' En la fotografía de los maestros aparecen juntos el padre de Faustina, Francisco Ramos Díaz, y su marido, Bibiano Sánchez Ojeda, según los identifica su nieto Diego.';
  P.bibiano.biografia+=' Diego reconoce a su abuelo a la derecha del grupo de maestros, al lado de Francisco Ramos Díaz, su suegro. En 2011 el Ayuntamiento dio el nombre de Maestro don Bibiano Sánchez Ojeda a una vía perpendicular a la Subida de Carmita Díaz. El callejero la recoge como calle Bibiano Sánchez Ojeda.';
  P.ramos.biografia+=' En la fotografía del magisterio de La Aldea, Diego lo reconoce con sombrero junto a Bibiano Sánchez Ojeda. El pie de la historia escolar sitúa a Francisco en El Barrio. La Gaceta de 1934 recoge la propuesta de traslado de un Francisco Ramos Díaz desde Hoyo a esa escuela.';
  documento('elBarrio34','maestros','ramos','registro','El Barrio · 1934','Francisco Ramos Díaz, de Hoyo a El Barrio','Gaceta de Madrid · 23 de agosto de 1934 · pág. 1669 · segundo escalafón, n.º 3.167','La propuesta provisional identifica al maestro con los dos apellidos y da el destino de El Barrio, San Nicolás. La coincidencia con el pie de foto apoya la identificación de Diego. El anuncio no acredita por sí solo la toma de posesión.','https://www.boe.es/gazeta/dias/1934/08/23/pdfs/GMD-1934-235.pdf#page=21');
  documento('postalBibiano','maestros','bibiano','registro','La Aldea · 35470','La calle Bibiano Sánchez Ojeda en el callejero postal','Directorio de códigos postales · La Aldea de San Nicolás','El directorio recoge la calle con los dos apellidos del maestro. La noticia del acuerdo municipal de 2011 aporta además el nombre por el que lo conocían sus alumnos.','https://www.codigospostal.es/las-palmas/la-aldea-de-san-nicolas-bibiano-sanchez-ojeda.html');
  maestros.parrafos.splice(1,0,'Un anuncio ayuda a distinguir a Francisco de su hijo Paco, que también era maestro. La Gaceta de 1934 recoge, con el número 3.167 del segundo escalafón, una propuesta de traslado desde Hoyo a El Barrio. Allí se leen los dos apellidos del padre de Faustina, Ramos Díaz. El hijo, que había enseñado en La Habana, se apellidaba Ramos León.');
  maestros.parrafos.push('En julio de 2011 la prensa dio cuenta del acuerdo municipal para que una vía perpendicular a la Subida de Carmita Díaz llevara el nombre de Maestro don Bibiano Sánchez Ojeda. La noticia recoge también el nombre que usaban sus alumnos, don Juan Sánchez. En el callejero postal se encuentra como calle Bibiano Sánchez Ojeda.');
  P.bibiano.enlaces=[...(P.bibiano.enlaces||[]),['calleMaestro','El homenaje a don Juan en 2011'],['postalBibiano','La calle en el directorio postal']];
  historiaDe('excursion').fuentes.push('postalBibiano');
  documento('actaCalles','maestros','bibiano padreLeon','registro','La Aldea · 28 de diciembre de 2023','Las dos calles en el acta municipal','Ayuntamiento de La Aldea de San Nicolás · Junta de Gobierno Local · JGL/2023/38 · pág. 54','En la misma página constan la calle Maestro Bibiano Sánchez Ojeda y la calle Don Miguel León Martín. El acta acredita el uso de los nombres en 2023. El acuerdo de denominación es anterior.','https://transparencia.laaldeasanicolas.es/storage/uploads/1710319656Acta%20JGL%202023%2038%20ordinaria%20%28transparencia%29.pdf#page=54');
  maestros.parrafos.push('En la página 54 del acta municipal del 28 de diciembre de 2023 vuelven a encontrarse dos nombres de la familia. En la misma tabla se leen la calle Maestro Bibiano Sánchez Ojeda y la calle Don Miguel León Martín, el músico al que en casa llamaban Miguelito.');
  maestros.personas.push('padreLeon');
  P.bibiano.enlaces.push(['actaCalles','Su calle en el acta del Ayuntamiento']);
  P.padreLeon.enlaces.push(['actaCalles','La calle Don Miguel León Martín']);
  historiaDe('pianos').fuentes.push('actaCalles');
  hito(1934,0,'De Hoyo a la escuela de El Barrio','El 23 de agosto se publica la propuesta provisional para Francisco Ramos Díaz. Coinciden el nombre y la escuela con los que da el cronista al identificar a los maestros.','ramos','aldea','elBarrio34','magisterio-aldea','Propuesta provisional');

  originales['cafe-agaete']='https://commons.wikimedia.org/wiki/File:Almuerzo_en_el_campo._Papas_arrugadas_y_caf%C3%A9_de_Agaete_(1930-1940).jpg';
  originales['vega-san-mateo']='https://commons.wikimedia.org/wiki/File:San_mateo_luis_ojeda_perez_1890_gran_canaria.jpg';
  originales['puntilla-1885']='https://commons.wikimedia.org/wiki/File:Paisaje_istmo_guanarteme_1885_luis_ojeda_perez_las_palmas_gran_canaria.jpg';
  foto('cafe-agaete','Papas y café de Agaete en el campo','1930–1940','Ricardo Pavón · Biblioteca Virtual del Patrimonio Bibliográfico','Un grupo se reúne en torno a la comida. La escena permite conocer una jornada en el campo en la época de los correístas. No hay identificación familiar.','CC BY 4.0');
  foto('vega-san-mateo','La Vega de San Mateo','1890','Luis Ojeda Pérez','Las fincas rodean el caserío de la Vega. La vista es anterior al nombramiento de 1965 que menciona a un maestro llamado Juan Ríos Martín.');
  foto('puntilla-1885','La Puntilla antes del paseo','1885','Luis Ojeda Pérez','El istmo de Guanarteme visto desde la zona de La Puntilla, décadas antes de los locales que la familia recuerda junto a Las Canteras.');
  P.alberto.fotos.push('puntilla-1885');
  P.estela.fotos.push('puntilla-1885');
  historiaDe('oliver').fotos.push('puntilla-1885');
  historiaDe('oliver').parrafos.push('En la vista de La Puntilla de 1885, Luis Ojeda Pérez fotografió el istmo mucho antes de que el paseo se llenara de locales. Al compararla con las imágenes de los años setenta se aprecia cuánto cambió el frente de la playa.');
  P.juanRios.fotos.push('vega-san-mateo');
  historiaDe('jose').fotos.push('vega-san-mateo');
  documento('juanMayo46','jose','juanRios','registro','Las Palmas · mayo de 1946','La nota de Juan Ríos Martín en mayo de 1946','BOE de 10 de mayo de 1946 · pág. 4006, n.º 1.461','En la relación provisional del tribunal de Las Palmas obtuvo 10,89 puntos. El nombre, tribunal y puntuación coinciden en junio. Queda por saber si era el abuelo de Diego.','https://www.boe.es/gazeta/dias/1946/05/10/pdfs/BOE-1946-130.pdf#page=22');
  documento('juanEscalafon59','jose','juanRios','registro','Las Palmas · diciembre de 1959','El número 47.112-38 del escalafón','BOE de 4 de diciembre de 1959 · pág. 15495','Los tres nombres inmediatamente anteriores coinciden en el mismo orden con la lista de volantes de junio de 1958. La coincidencia apunta al maestro nacido en 1934. La lista no da el nombre de su familia.','https://www.boe.es/gazeta/dias/1959/12/04/pdfs/BOE-1959-290.pdf#page=15');
  historiaDe('jose').parrafos.push('Una manera de distinguirlos es leer también las filas vecinas. En mayo y junio de 1946 se repite la nota de 10,89 del opositor de Las Palmas. En la lista de 1958 el otro Juan viene después de tres compañeros que vuelven a precederlo, en el mismo orden, en el escalafón de diciembre de 1959.');
  relato('cartero','Papá Juan y el camino del cartero','La Aldea · Tirma · Agaete','jinete-anden-1922 cafe-agaete anden balcon','bibiano faustina','caminoCartero viaAldea nuevaVia',[
    'El jinete va de espaldas. A la derecha se levanta la pared de roca y, un poco más allá, el camino desaparece en una curva. Al ver al hombre a caballo en el Andén Verde, Diego se acuerda de un viaje que su abuelo hacía a pie. Papá Juan acompañaba al cartero hasta Agaete.',
    'Para seguir los pasos de Bibiano Sánchez Ojeda hay que dejar la costa de la fotografía y subir hacia Tirma.',
    'Por allí pasaba el antiguo camino entre La Aldea y El Risco. Durante una época, los carteros de los dos pueblos se daban cita en Tirma. Cada uno entregaba al otro su valija y volvía por donde había venido, esta vez con las cartas de los vecinos.',
    'En la historia local aparecen dos correístas, como se llamaba a los que llevaban el correo a pie. El primero fue Andrés Segura Navarro, Andrés Muda. Después llegó Cecilio el Correísta. Vicente García cuenta que salía de madrugada y volvía con periódicos, medicinas y encargos. Cuando el tiempo lo permitía, podía aprovechar una embarcación hasta el Puerto de las Nieves.',
    'Aquella valija era también una forma de conseguir medicinas en un pueblo al que aún no llegaba la carretera. El día en que un desprendimiento hirió a Cecilio, fueron otros los que tuvieron que transportarlo a él, a lomos de un mulo.',
    'El camino a pie, la travesía por mar y las primeras obras de la carretera convivieron durante años. Para los agricultores, la nueva vía abrió la posibilidad de sacar las cosechas en camión. Para quien llevaba el correo, significó poder hacer parte del trayecto en un vehículo.'
  ],'OldPik sitúa la fotografía en el Andén Verde en 1922. El nombre del jinete y el del cartero que acompañó Bibiano se desconocen. Diego recordaba también una imagen de un hombre con un burro. La escena de la comida en el campo es de Ricardo Pavón.');
  documento('anden1922','cartero','bibiano','foto','Andén Verde · atribuida a 1922','El jinete en el risco del Andén Verde','OldPik · Andén Verde · ficha de 1922 publicada en 2024','La imagen muestra una montura clara de espaldas en una senda del risco. La familia recuerda un burro. OldPik emplea la etiqueta «Caballo». El fotógrafo y el jinete siguen sin identificar.','https://oldpik.com/es/foto/uBcwDw_z8-s');
  documento('correistas','cartero','bibiano','registro','La Aldea · desde 1920','El correo a pie desde Agaete','Francisco Suárez Moreno · Infonortedigital · 14 de julio de 2025','El cronista sitúa las carterías rurales en 1920. Nombra a Andrés Segura Navarro y, después, a Cecilio Suárez Afonso. No dice quién caminó con Bibiano.','https://infonortedigital.com/art/183947/la-comunicacion-tradicional-en-el-oeste-de-gran-canaria-pregoneros-silbos-y-campanas-como-vinculo-social');
  documento('correistaViaje','cartero','bibiano','voz','Entre La Aldea y Agaete','La valija de Cecilio','Vicente García Rodríguez · El Correista · 15 de abril de 2007','Sitúa el comienzo del servicio de Cecilio en 1934. Recuerda los encargos y el accidente. Da el nombre Antonio Suárez Alonso, que difiere del que publica el cronista.','https://miplayadelascanteras.com/2007/04/15/el-correista/');
  documento('rutaTirma','cartero','bibiano','foto','El Risco · Tirma · La Aldea','La ruta y el intercambio de las valijas','Wikiloc · reconstrucción del 9 de octubre de 2021','El recorrido ilustrado explica cómo los dos carteros llegaron a intercambiar el correo en Tirma. Reconstruye un itinerario posible a partir de testimonios.','https://es.wikiloc.com/rutas-senderismo/el-risco-la-aldea-camino-del-cartero-85852590');
  documento('cafeAgaete','cartero','bibiano','foto','Agaete · 1930–1940','Un almuerzo en el campo','Ricardo Pavón · Biblioteca Virtual del Patrimonio Bibliográfico · CC BY 4.0','La foto de época muestra un grupo reunido en torno a las papas y el café de Agaete. No se identifica a las personas con la familia.',originales['cafe-agaete']);
  const viajerosAgaete='https://infonortedigital.com/upload/files/10_2025/2291_exploradores-agaete_merged_removed_compressed.pdf#page=';
  documento('puertoNieves','cartero','bibiano','foto','Puerto de las Nieves · 1925–1930','La bahía y el puerto de Agaete','Teodoro Maisch · FEDAC · estudio de Antonio J. Cruz y Saavedra, pág. 6','La imagen permite ver el lugar de desembarco de quienes viajaban entre La Aldea y Agaete por mar.',viajerosAgaete+'6');
  documento('arrieros','cartero','bibiano','foto','Gran Canaria · 1923–1926','Arrieros junto a la carretera en obras','Teodoro Maisch · Biblioteca Virtual del Patrimonio Bibliográfico · Antonio J. Cruz y Saavedra, pág. 10','En el camino entre el Roque de Chapín y La Cruz Chiquita se ven arrieros y obras de la carretera. Es otra zona de la isla.',viajerosAgaete+'10');
  P.bibiano.fotos.push('cafe-agaete','anden');
  P.bibiano.biografia+=' En casa se recuerda que Papá Juan acompañaba al cartero a pie por la montaña hasta Agaete.';
  historiaDe('anden').fuentes.push('anden1922','rutaTirma');
  historiaDe('anden').nota='Las cinco vistas actuales muestran la costa. La senda del cartero iba por el interior y la carretera se abrió por el litoral.';

  originales['puerto-habana-1921']='https://commons.wikimedia.org/wiki/File:Habana_-_Entrada_al_puerto_desde_La_Fuerza.jpg';
  foto('puerto-habana-1921','La entrada al puerto desde La Fuerza','1921','Carlos Jordi · editor, La Habana','Postal de la entrada al puerto de La Habana. Ilustra el destino de los vapores que salían de Canarias. No identifica al barco en el que viajaba Faustina.');
  P.faustina.fotos.push('puerto-habana-1921');
  P.paco.fotos.push('puerto-habana-1921');
  archivo.fuentes.viajeFaustina=['El viaje interrumpido de Faustina','Testimonio de Diego Javier Ríos Sánchez','Diego confirma que era su abuela Faustina Ramos León. Recuerda que de niña iba en un barco rumbo a Cuba que tuvo que dar la vuelta y que los pusieron en cuarentena. Quedan por determinar la fecha, el barco y los acompañantes.'];
  P.faustina.fuentes.push('viajeFaustina');
  P.faustina.biografia+=' De niña iba camino de Cuba cuando el barco tuvo que regresar y los pasajeros quedaron en cuarentena, según recuerda Diego. La historia de un vapor que volvió a Tenerife en enero de 1920 se parece al relato familiar. Falta encontrar a Faustina en una lista de pasajeros.';
  relato('cuarentena','El barco de Faustina tuvo que volver','Entre Canarias y Cuba · Recuerdo de infancia','bahia puerto-habana-1921 muelle','faustina paco','viajeFaustina registro testimonio diario1919',[
    'Faustina Ramos León era una niña cuando embarcó rumbo a Cuba. Del viaje se recuerdan en casa dos cosas. El barco tuvo que dar la vuelta y los pusieron en cuarentena. Diego, su nieto, recuerda el episodio. En los periódicos de Canarias hay un viaje que se parece al de su abuela. ¿Pudo ser el suyo?',
    'El 12 de enero de 1920 un vapor que había pasado por Las Palmas fondeó de madrugada en Santa Cruz de Tenerife. A bordo del Roger de Lluria iban 428 pasajeros en tránsito a La Habana. Otros esperaban en tierra para embarcar. La Gaceta de Tenerife del día 13 daba el buque por salido la noche anterior.',
    'El Progreso cuenta dos movimientos en la tarde del 13. El barco puso rumbo a Santa Cruz de La Palma y, al poco de salir, tuvo que volver. Fallaba la máquina de las cadenas. El día 16 regresó otra vez, ahora desde La Palma. Se había averiado el condensador. Al subir a bordo, los médicos encontraron veintiséis casos de gripe.',
    'Mientras el barco seguía aislado, la mayoría del pasaje firmó una petición para que les dejaran bajar a tierra. Lo primero que pudo salir fueron las cartas. El 18 de enero, después de desinfectarlas, las trasladaron a un vapor francés, el Caroline.',
    'El día 26, después de dos días sin casos nuevos, la Junta de Sanidad autorizó el desembarco. Al día siguiente bajaron unas doscientas personas. La Prensa contó que muchos emigrantes se quedaron a bordo porque no podían pagarse la estancia en tierra.',
    'El 28 de enero, el periódico creía que todos querían seguir viaje. La noche del 29 el vapor salió por fin hacia Cuba. A la mañana siguiente el mismo diario daba otra cifra. En la lista había 34 bajas, entre quienes habían desistido y quienes seguían en el lazareto, el hospital donde se aislaba a los enfermos.',
    'Las noticias del 5 de marzo llegaron de dos orillas. El Progreso publicó un cable de la naviera. Tras hacer escala en Santiago de Cuba, el buque había llegado a La Habana el 17 de febrero. Y en Tenerife, La Prensa contaba que el día anterior había salido del lazareto el último pasajero enfermo.',
    'Si se confirma el nacimiento de Faustina en 1912, tendría siete u ocho años en enero de 1920. Su hermano Francisco Ramos León, Paco, ya dirigía el colegio Santo Tomás en La Habana. En el periódico de 1919 se anunciaba otro curso. El colegio y la edad ayudan a situar la historia en su tiempo. No sabemos si ella iba a reunirse con él.',
    'El Archivo Nacional de Cuba conserva libros de pasajeros de la aduana de La Habana y registros de ingreso en Triscornia. Una lista de llegada solo resolvería parte del misterio. Si la familia se quedó en Canarias al dar la vuelta, habría que buscarla en los embarques y desembarques de las islas.'
  ],'El regreso y la cuarentena de Faustina proceden de la memoria familiar. El Roger de Lluria es una hipótesis. Las imágenes de los puertos muestran el entorno de la época.');
  documento('vueltaRoger','cuarentena','faustina','registro','La Habana · 12 de marzo de 1920','El regreso del vapor y el aislamiento en Tenerife','Diario de la Marina · pág. 6 · crónica fechada en Las Palmas el 30 de enero','El corresponsal relata una avería y el aislamiento por gripe. La noticia describe los contratiempos en dos etapas. No identifica a Faustina.','https://prensahistorica.mcu.es/latinoamerica/eu/catalogo_imagenes/grupo.do?path=2001094232#page=6');
  documento('prensaRoger','cuarentena','faustina','registro','Santa Cruz de Tenerife · enero de 1920','Las noticias del 16 y el 17 de enero','Miguel Leal Cruz · Universidad de La Laguna · Cuba en la prensa canaria · págs. 130–131','La transcripción de La Prensa sitúa un regreso el 16 de enero. Menciona unos 600 emigrantes canarios y unos 26 casos de gripe. La petición para desembarcar y el traslado de la correspondencia figuran en la misma página.','https://riull.ull.es/xmlui/bitstream/handle/915/9833/cs230.pdf?isAllowed=y&sequence=1#page=131');
  documento('barcoFoto','cuarentena','faustina','foto','Barcelona y Tenerife · hacia 1919–1920','El Roger de Lluria en imágenes','Vida Marítima · J. Jover Serra y Roger de Llúria · colección de Jaume Cifré Sánchez','La historia del vapor incluye una postal de Barcelona y transcribe el despacho de El Sol de 28 de enero. Las fotografías del incendio corresponden al viaje de regreso de abril, distinto del incidente de enero.','https://vidamaritima.com/2013/11/j-jover-serra-y-roger-de-lluria/');
  documento('llegadaRoger','cuarentena','faustina','registro','La Habana · 18 de febrero de 1920','La llegada tras la escala en Santiago de Cuba','Diario de la Marina · edición de la tarde · portada','La nota titulada «El Roger de Lluria» distingue a los pasajeros para La Habana de los que seguían a Nueva Orleans. No contiene una relación nominal.','https://prensahistorica.mcu.es/latinoamerica/gl/catalogo_imagenes/grupo.do?interno=S&path=2001094190&posicion=1#page=1');
  documento('aduanaHabana','cuarentena','faustina paco','registro','Archivo Nacional de Cuba','Listas de pasajeros y libros de ingreso de Triscornia','Ministerio de Cultura · PARES · Movimientos Migratorios Iberoamericanos','La guía describe las entradas por el puerto de La Habana de 1865 a 1959 y 13 tomos de Triscornia de 1909 a 1935. Es un inventario de las series, no un registro individual de Faustina.','https://pares.cultura.gob.es/MovimientosMigratorios/staticContent.form?viewName=fuentes10');
  historiaDe('faustina').parrafos.push('Diego recuerda que el barco en que su abuela iba a Cuba de niña tuvo que volver y que los pasajeros quedaron en cuarentena. La historia se puede comparar con las crónicas del Roger de Lluria, pero aún no hay prueba de que Faustina viajara en él.');
  historiaDe('faustina').fuentes.push('viajeFaustina','prensaRoger');
  archivo.lugares.tenerife=['Santa Cruz de Tenerife',-16.245,28.468];
  hito(1920,0,'El vapor que regresó a Tenerife','En enero el Roger de Lluria volvió a puerto con gripe a bordo. El episodio se parece al viaje infantil que la familia recuerda de Faustina Ramos León. No se ha encontrado su nombre entre los pasajeros.','faustina','tenerife','prensaRoger','bahia','Contexto · barco sin confirmar');
  Object.assign(archivo.hitos.at(-1),{historia:'cuarentena',otras:['viajeFaustina','vueltaRoger','llegadaRoger']});
  hito(1920,0,'El correo a pie desde Agaete','Con las carterías rurales llegó el servicio a pie desde Agaete. La familia recuerda que Bibiano acompañó al cartero en otra ocasión, sin fecha conocida.','bibiano','aldea','correistas','anden','Historia local');
  Object.assign(archivo.hitos.at(-1),{historia:'cartero',otras:['caminoCartero']});
  originales['carta-isleta-1879']='https://commons.wikimedia.org/wiki/File:Isleta_Confital_Puerto_de_la_Luz_Las_Palmas_Gran_Canaria_1879.jpg';
  foto('carta-isleta-1879','La Isleta entre dos bahías','1879','Dirección de Hidrografía · J. M. Riudavets y Monjo, M. Rodríguez y S. Bregante y Martínez · BNE · detalle de Pepelopex','La carta náutica dibuja la franja de tierra que une La Isleta con Gran Canaria. Al oeste se lee Puerto del Arrecife y al este, Puerto de la Luz. El muelle figura todavía en proyecto.');
  archivo.fuentes.istmoFamilia=['Cuando La Isleta se quedaba separada','Recuerdo de Bibiano Sánchez Ojeda, transmitido por su nieto Diego','Papá Juan contaba que el istmo era un arenal y que, al subir el mar, el agua podía cubrirlo. Diego no atribuye el recuerdo a un temporal concreto.'];
  relato('istmo','Cuando el mar cruzaba el arenal','Guanarteme · Un recuerdo de Papá Juan','puntilla-1885 carta-isleta-1879 istmo bahia canteras isleta paseo','bibiano diego','istmoFamilia',[
    'Papá Juan le contaba a su nieto Diego que entre la ciudad y La Isleta se extendía un arenal. Cuando subía el mar, el agua llegaba a cubrirlo y La Isleta se quedaba separada. Hoy, entre las calles de Santa Catalina, cuesta imaginar que allí se juntaran las aguas de las dos orillas.',
    'En la carta náutica de 1879 se entiende enseguida el recuerdo de Bibiano Sánchez Ojeda. Basta seguir con el dedo la delgada franja de tierra que baja desde La Isleta. A la izquierda está la bahía del Confital. A la derecha, el Puerto de La Luz. Al año siguiente Luis Ojeda Pérez fotografió ambas orillas en una misma panorámica.',
    'La ficha de Santa Catalina y Las Canteras del Ministerio de Fomento describe un arenal que el mar invadía en ocasiones. En las grandes mareas, con oleaje de fondo, el agua podía cruzar por las zonas más bajas. Era un episodio excepcional.',
    'El Diario de Las Palmas del 14 de enero de 1895 contó cómo el mar avanzó más de cien metros por la zona del Arrecife. Dejó lagunas y entró en algunas casas. Aquella noticia permite imaginar lo que la crecida significaba para quienes vivían junto a la playa.',
    'Otro vecino, el pescador Chano Ceballos, conservó la historia de la noche en que nació. El 29 de mayo de 1922, durante un temporal, el agua habría cruzado desde la playa del Arrecife hasta la de San Rafael. Papá Juan tenía entonces doce años. No sabemos si hablaba de aquella noche ni si lo vio personalmente.',
    'Las casas fueron frenando el paso de la arena. Al crecer el barrio y cambiar la orilla del puerto, también cambió el camino entre La Isleta y la ciudad. En las fotos de 1880 y 1925 se puede seguir esa transformación. El paseo de Las Canteras ocupa hoy uno de los bordes de aquel arenal.'
  ],'El recuerdo es de Papá Juan. La fecha de 1922 corresponde al testimonio de Chano Ceballos. La carta y las fotografías muestran el paisaje, sin representar el momento de una inundación.');
  documento('istmoFomento','istmo','bibiano','registro','Santa Catalina · Las Canteras','El arenal que invadía la marea','Ministerio de Fomento · Catálogo de barrios vulnerables de 2001 · Canarias · pág. 126 del PDF','La sección sobre el origen del barrio describe el istmo antes de su urbanización y el avance ocasional de la marea.','https://cdn.mitma.gob.es/portal-web-drupal/vivienda/barrios_vunerables/bbvv_2001_05_canarias.pdf#page=126');
  documento('istmoCronicas','istmo','bibiano','registro','Las Palmas · 1895 y 1922','El temporal que recordaba Chano Ceballos','Mi Playa de Las Canteras · 26 de octubre de 2024','La recopilación incluye una noticia del Diario de Las Palmas de 1895, el recuerdo de las mareas del Pino de Luis García de Vegueta y el testimonio de Chano Ceballos recogido en 2007.','https://miplayadelascanteras.com/2024/10/26/cuando-fue-la-ultima-vez-que-las-olas-atravesaron-el-istmo-de-poniente-a-naciente/');
  documento('istmoBarrio','istmo','bibiano','registro','Las Palmas · Santa Catalina','Cómo se fue poblando el istmo','José Barrera Artiles · Mi Playa de Las Canteras','Historia del tránsito por la arena y de la construcción de las primeras viviendas del barrio.','https://miplayadelascanteras.com/2004/04/11/el-istmo-de-guanarteme-por-jose-barrera-artiles/');
  documento('istmoCarta','istmo','bibiano','foto','Bahías del Confital y de La Luz · 1879','El istmo en la carta náutica','Dirección de Hidrografía · Biblioteca Nacional de España · detalle de Pepelopex','El mapa sitúa el castillo de Santa Catalina y el de La Luz en extremos distintos del arenal.',originales['carta-isleta-1879']);
  archivo.fotos['carta-isleta-1879'].historia='istmo';
  archivo.fotos.istmo.historia='istmo';
  archivo.fotos['puntilla-1885'].historia='istmo';
  P.bibiano.fotos.splice(1,0,'puntilla-1885','carta-isleta-1879','istmo','canteras');
  P.bibiano.fuentes.push('istmoFamilia');
  P.diego.fuentes.push('istmoFamilia');
  P.bibiano.biografia+=' Papá Juan le contaba a Diego que el istmo de Guanarteme era un arenal. Cuando el mar lo cubría, La Isleta se quedaba separada. Las crónicas de Las Canteras recogen otros recuerdos de aquellas mareas.';
  P.bibiano.enlaces.push(['istmoCronicas','Las mareas que cruzaban el istmo']);
  hito(1922,0,'El mar cruza el istmo de Guanarteme','Chano Ceballos situó el cruce del agua entre las playas del Arrecife y San Rafael durante el temporal del 29 de mayo, la noche en que nació. Bibiano contaba a su nieto que a veces La Isleta quedaba aislada. Su recuerdo no tiene fecha.','bibiano','palmas','istmoCronicas','carta-isleta-1879','Contexto · testimonio de un vecino');
  Object.assign(archivo.hitos.at(-1),{historia:'istmo',otras:['istmoFamilia','istmoFomento','istmoCarta']});
  const marciega='https://www.bienmesabe.org/uploads/publicaciones/GUIA-PATRIMONIO-LA-MARCIEGA-A-LA-MAR-20-6754a8cfe865a.pdf';
  documento('valsMiguel','pianos','padreLeon','registro','La Aldea · 1959','El vals marinero de Miguel y Tomás','F. Suárez Moreno y A. Suárez Pérez · Guía de La Marciega · Ayuntamiento de La Aldea, 2024 · pág. 66','La guía fecha la composición en 1959, identifica a ambos autores y a su primera intérprete y explica la diferencia de ritmo entre la versión local y la grabada.',marciega+'#page=68');
  documento('retratoMiguel','pianos','padreLeon','foto','La Aldea · página 67','Miguel León Martín y Tomás Fernández Trelles','Guía de La Marciega · edición municipal de 2024 · pág. 67','Al pie de la página aparecen los retratos y los nombres de los dos autores. Miguel está a la izquierda, con gafas.',marciega+'#page=69');
  archivo.portraits.padreLeon=['Retrato de Miguelito junto a Tomás · pág. 67',marciega+'#page=69'];
  P.padreLeon.fecha='1914–1986 · compositor';
  P.padreLeon.biografia+=' Miguel y Tomás Fernández Trelles son los autores de Playa de La Aldea. La guía de La Marciega reproduce sus retratos y recuerda que la primera intérprete fue Faustina Suárez. Los dos hermanos León Martín tienen calles en La Hoya del Viejo.';
  P.padreLeon.enlaces.push(['valsMiguel','La historia de Playa de La Aldea']);
  P.juanLeonM.biografia+=' En 2011 el Ayuntamiento anunció que las calles A y B de La Hoya del Viejo llevarían respectivamente el nombre de su hermano Miguel y el suyo.';
  for(const id of ['padreLeon','juanLeonM'])P[id].fuentes.push('calleMaestro');
  historiaDe('pianos').fuentes.push('calleMaestro');
  historiaDe('pianos').parrafos.splice(2,0,
    'Del repertorio de Miguelito hay una pieza que habla de salir a pescar y de comer junto al mar. En los años cincuenta compuso con Tomás Fernández Trelles el vals marinero Playa de La Aldea. Lo cantó por primera vez Faustina Suárez en las galas del Moderno Cinema, a comienzos de los sesenta.',
    'Cuando Atis Tirma lo llevó al disco, Miguel preparó los arreglos. La guía de La Marciega señala una diferencia que los vecinos podían reconocer de oído. En el pueblo se cantaba más despacio que en la grabación. Al pie de la página siguiente se ven los retratos de los dos compositores.');
  historiaDe('pianos').parrafos.push('La noticia del 18 de julio de 2011 que anunciaba una calle para Papá Juan también nombraba a los dos hermanos de la rondalla. En La Hoya del Viejo, las calles A y B pasaron a llevar los nombres de Miguel y Juan León Martín.');
  hito(1959,0,'Miguelito y la canción de la playa','La guía municipal fecha en 1959 el vals de Miguel León Martín y Tomás Fernández Trelles. Rayko lo sitúa hacia 1954. Falta precisar el año.','padreLeon','aldea','valsMiguel','puerto','Fecha discutida · 1954 o 1959');
  Object.assign(archivo.hitos.at(-1),{historia:'pianos',otras:['retratoMiguel']});
  documento('tenderete84','pianos','padreLeon rayko','voz','Las Palmas · 1984','Miguel León Martín en Tenderete','TVE · actuación con Bentayga · canal de Rayko León Music, 22 de septiembre de 2023','Rayko identifica a su abuelo y atribuye la composición con Tomás al entorno de 1954. El vídeo se consulta en el canal del nieto.','https://www.youtube.com/watch?v=Rd6JjdniRCQ');
  documento('legados25','pianos','padreLeon rayko','registro','Octubre de 2025','El nieto de Miguel arregla nueve de sus obras','Solar Latin Club · 16 de octubre de 2025','Créditos de Herencias y Legados, de Sergio Cabrera y Rayko León. La reseña fecha Playa de La Aldea en 1954.','https://www.solarlatinclub.com/sergio-cabrera-rayko-leon-herencias-y-legados/');
  historiaDe('pianos').parrafos.splice(4,0,'Miguel aparece en Tenderete con el grupo Bentayga en 1984. El vídeo lo publicó su nieto Rayko. La fecha de composición del vals tiene dos versiones. La guía municipal propone 1959. Rayko lo sitúa hacia 1954, el mismo año que se lee en los créditos de Herencias y Legados, el disco en el que arregló nueve obras de su abuelo para la voz de Sergio Cabrera.');
  P.rayko.biografia+=' En su canal publicó la actuación de su abuelo Miguel en Tenderete. Con el cantante Sergio Cabrera recuperó nueve composiciones de Miguel en Herencias y Legados, con sus propios arreglos y piano eléctrico.';
  P.padreLeon.enlaces.unshift(['tenderete84','Ver a Miguelito en Tenderete, 1984']);
  P.rayko.enlaces=[...(P.rayko.enlaces||[]),['tenderete84','La actuación de su abuelo en TVE'],['legados25','Nueve canciones de su abuelo']];
  archivo.hitos.at(-1).otras.push('tenderete84','legados25');
  hito(1984,0,'Miguelito con Bentayga en Tenderete','Miguel León Martín interpreta su obra en el programa de TVE. Su nieto Rayko publicó la actuación en 2023.','padreLeon','palmas','tenderete84','charco','Grabación · fecha según Rayko');
  archivo.hitos.at(-1).historia='pianos';
  hito(2025,0,'El repertorio del abuelo al piano','Sergio Cabrera y Rayko León reúnen nueve obras de Miguel León Martín en Herencias y Legados. Rayko prepara los arreglos y toca el piano eléctrico.','rayko','','legados25','charco','Publicación musical');
  archivo.hitos.at(-1).historia='pianos';
  const homenaje=archivo.hitos.find(h=>h.fuente==='calleMaestro');
  Object.assign(homenaje,{historia:'maestros',otras:['actaCalles','postalBibiano']});
  hito(2011,0,'Dos calles para los hermanos León Martín','El Ayuntamiento anuncia que las calles A y B en La Hoya del Viejo llevarán los nombres de Miguel y Juan. La misma noticia incluye el homenaje al maestro Bibiano Sánchez Ojeda.','padreLeon juanLeonM','aldea','calleMaestro','pueblo','Prensa local');
  Object.assign(archivo.hitos.at(-1),{historia:'pianos',otras:['actaCalles','galasLeon']});
  documento('aspirantes05','oficios','ramos','registro','Canarias · 30 de agosto de 1905','Francisco y dos León Llarena en la misma oposición','Gaceta de Madrid · núm. 242 · pág. 808','En la relación de aspirantes a escuelas elementales de niños de Canarias figuran Pedro y José de León y Llarena, números 4 y 5, y Francisco Ramos Díaz, número 9. La lista acredita candidaturas.','https://www.boe.es/gazeta/dias/1905/08/30/pdfs/GMD-1905-242.pdf#page=8');
  historiaDe('oficios').parrafos.splice(2,0,'El verano de 1905 reunió en una misma lista tres nombres del magisterio aldeano. En la Gaceta del 30 de agosto, los aspirantes a las escuelas elementales de niños de Canarias caben en un solo párrafo. Pedro y José de León y Llarena ocupan los puestos cuarto y quinto. Cierra la lista, con el nueve, Francisco Ramos Díaz. Los dos hermanos llevaban los mismos apellidos que María Magdalena.');
  P.ramos.biografia='Francisco Ramos Díaz era maestro. La familia sitúa su boda con María Magdalena León Llarena el 18 de mayo de 1892, en La Aldea. Su hijo Paco siguió sus pasos en La Habana, donde dirigió el colegio Santo Tomás. En casa cuentan que Francisco era aventurero, que vivió en el molino y que tuvo problemas con la inspección de enseñanza. Recordaban también sus dos casas, una junto a la carretera y otra cerca de la plaza. Dos publicaciones atribuyen la construcción del molino de Los Majanos en 1905 a un Francisco Ramos Díaz. Ese mismo año, en la Gaceta del 30 de agosto, figura un aspirante a maestro con su nombre. En 1934 se propuso el traslado de Hoyo a El Barrio. En el retrato de los maestros, Diego reconoce a Francisco por el sombrero, junto a su yerno Bibiano.';
  historiaDe('faustina').fuentes.push('aspirantes05');
  hito(1905,0,'Tres nombres en una oposición','En agosto, Francisco Ramos Díaz, Pedro de León y Llarena y José de León y Llarena figuran en la lista de aspirantes a escuelas de niños de Canarias.','ramos','','aspirantes05','epoca11','Gaceta · coincidencia de nombre');
  archivo.hitos.at(-1).historia='oficios';
  documento('pedro38','almacen','pedroO','registro','La Aldea · 11 de septiembre de 1938','El exportador número 466','BOE · núm. 73 · anexo 2 · pág. 13','La relación de exportadores identifica a Pedro Sánchez Ojeda, La Aldea de San Nicolás, y el producto, tomates. El asiento no da el nombre ni la ubicación del almacén.','https://www.boe.es/gazeta/dias/1938/09/11/pdfs/BOE-1938-73.pdf#page=25');
  documento('cabecera38','almacen','pedroO','registro','Septiembre de 1938','Qué significan los números del registro','BOE · 11 de septiembre de 1938 · anexo 2 · pág. 9','La cabecera de la relación explica que el número corresponde al Registro provisional de Importadores y Exportadores.','https://www.boe.es/gazeta/dias/1938/09/11/pdfs/BOE-1938-73.pdf#page=21');
  const tomates=historiaDe('almacen');
  tomates.fuentes.unshift(...tomates.fuentes.splice(tomates.fuentes.indexOf('pedro38'),1));
  tomates.titulo='El número 466 y los tomates de Pedro';
  tomates.parrafos.splice(0,2,
    'En casa había dos Pedro Sánchez, padre e hijo. En la lista de almacenes de La Aldea que hizo el cronista solo aparece un apellido. En cambio, el registro de exportadores de 1938 da los dos. En cuatro líneas caben el número 466, Pedro Sánchez Ojeda, su pueblo y lo que vendía, tomates.',
    'El nombre completo coincide con el del hermano de Bibiano. Diego recuerda que Pedro estuvo en los comienzos del negocio familiar y que su abuelo también se dedicó al tomate. Al otro lado de la ruta estaba Marcos, al que llamaban Pepito Sánchez, ocupado en vender la fruta en Londres.',
    'La lista se publicó el 11 de septiembre de 1938, en plena Guerra Civil. Cuatro páginas antes del asiento de Pedro, la cabecera del registro explica qué se anotaba. Eran los nombres de quienes exportaban y sus productos. El edificio donde se preparaban las cajas es otra parte de la historia.');
  tomates.personas.push('marcos');
  P.pedroO.biografia='Pedro Sánchez Ojeda era hermano de Bibiano, Vicente y Marcos. En casa recuerdan que murió joven y que participó en los comienzos de la exportación familiar de tomates. En plena Guerra Civil, el registro de exportadores de 1938 recoge su nombre y sus dos apellidos en La Aldea. Su padre se llamaba también Pedro Sánchez, el nombre que da el cronista al enumerar los primeros almacenes del pueblo.';
  P.pedroO.enlaces=[...(P.pedroO.enlaces||[]),['pedro38','El asiento de Pedro en el registro de 1938']];
  hito(1938,0,'Los tomates de Pedro Sánchez Ojeda','El 11 de septiembre aparece en el registro de exportadores con el número 466. En el mismo asiento se leen La Aldea de San Nicolás y el producto que salía del valle.','pedroO','aldea','pedro38','epoca10','Registro de exportadores');
  Object.assign(archivo.hitos.at(-1),{historia:'almacen',otras:['cabecera38','familiaS']});
  documento('juan55','jose','juanRios','registro','Las Palmas · 11 de octubre de 1955','Juan Ríos Martín entre los hijos de maestros','BOE · 11 de octubre de 1955 · listado de Las Palmas, página 4 del PDF','El nombre figura entre los supernumerarios hijos o huérfanos del Magisterio. La relación no nombra a sus padres. Consta más de un maestro llamado Juan Ríos Martín en Las Palmas.','https://www.boe.es/gazeta/dias/1955/10/11/pdfs/BOE-1955-284.pdf#page=4');
  historiaDe('jose').parrafos.splice(-1,0,'En el boletín de octubre de 1955, un encabezamiento llama la atención. En Las Palmas, entre los hijos o huérfanos de maestros, el cuarto nombre es Juan Ríos Martín. Si fuera el padre de José, habría otra generación de maestros en los Ríos. En la página solo figuran los nombres de los aspirantes.');
  historiaDe('jose').parrafos[4]=historiaDe('jose').parrafos[4].replace(' El año de nacimiento o una escuela del abuelo ayudarían a identificarlo.','');
  hito(1955,0,'El cuarto de los aspirantes de Las Palmas','Juan Ríos Martín cierra el grupo de hijos o huérfanos del Magisterio. En marzo de 1958 vuelven a aparecer los cuatro apellidos. La fecha de nacimiento de la lista de junio coincide con la del inspector Juan Antonio Ríos Martín, el hijo mayor de Juan y Piedad.','juanRioHijo','palmas','juan55','vega-san-mateo','Identificación probable');
  archivo.hitos.at(-1).historia='jose';
  for(const id of ['cuentas','javier']){
    const h=historiaDe(id);
    h.personas=[...new Set([...h.personas,'chari','silviaIsa','silviaHija'])];
    h.fuentes.push('madreIsa');
  }
  const despedida=historiaDe('despedida');
  const libroMuerte='https://www.bienmesabe.org/uploads/publicaciones/libro_muerte_sociedad_tradicional.pdf';
  documento('nota24','despedida','anaR antonioR','registro','La Aldea · página 70','La banda de música y la nota 24','Francisco Suárez Moreno · La muerte en la sociedad tradicional · pág. 70','La nota remite al capítulo «Una tragedia familiar en La Plaza, 1936» del libro de 2010, páginas 161–163. La foto está al volver la página.',libroMuerte+'#page=72');
  documento('bibliografia10','despedida','anaR antonioR','registro','Bibliografía · 2010','La referencia del libro de 2010','Francisco Suárez Moreno · La muerte en la sociedad tradicional · bibliografía','El autor remite a su libro de Anroart de 2010. La bibliografía da el periodo 1800–1970. En la ficha editorial figura 1801–1970.',libroMuerte+'#page=261');
  archivo.fuentes.libro10[2]='La referencia remite a las páginas 161–163 de Accidentes, riesgos laborales y conmociones en la sociedad tradicional. La Aldea (1801–1970). La noticia anuncia la presentación del libro en La Plaza el 5 de septiembre de 2010.';
  despedida.personas.push('marilola','anaMari','alfonsoR','pedroS');
  despedida.fuentes.push('nombresCasa');
  despedida.parrafos.splice(2,0,'El lunes 13 de enero, al pasar los dos féretros por la puerta de la iglesia, la banda estaba allí. Años después, al contar cómo despedía el pueblo a sus muertos, el cronista eligió aquel entierro como ejemplo de las ocasiones en que salían los músicos. En la nota 24 dejó el título de la historia que ya había contado en otro libro, «Una tragedia familiar en La Plaza, 1936».');
  despedida.parrafos[0]='El domingo 12 de enero de 1936 murieron dos hermanos de Faustina Ramos León. Ana tenía 17 años. Antonio, 28. En la foto del día siguiente se ve a la gente del pueblo abriendo un pasillo delante de la iglesia de La Aldea.';
  despedida.parrafos[1]='En el centro sobresalen las dos cajas blancas. A su lado se distinguen las coronas, los ciriales y la cruz alta. Era lo que entonces se llamaba un entierro de primera clase. El cronista Francisco Suárez Moreno señala un detalle que hoy llama la atención en la imagen. Todos los que acompañaban el cortejo eran hombres y niños.';
  despedida.parrafos.push('Otro nombre volvió a la casa de Faustina. El de su hermano Alfonso, que según la familia murió en la guerra, pasó a ser el segundo nombre de Pedro Alfonso Sánchez Ramos.');
  despedida.nota='El pie de foto y la nota 24 documentan las dos muertes y el entierro. El capítulo citado ocupa las páginas 161–163 de la edición de Anroart de 2010, ISBN 978-84-92628-92-6. No se ha localizado una copia pública de esas páginas que permita establecer la causa de las muertes.';
  const enero36=archivo.hitos.find(h=>h.titulo==='La despedida de Ana y Antonio');
  Object.assign(enero36,{historia:'despedida',otras:['nota24','libro10']});
  P.alfonsoR.biografia='Faustina tuvo un hermano llamado Alfonso. En casa cuentan que murió en la guerra. Años después, cuando nació el tercer hijo de Faustina y Bibiano, le pusieron Pedro Alfonso. Pedro era el nombre de su abuelo y de un tío paterno. Alfonso recordaba a su tío materno.';
  const viaje=historiaDe('cuarentena');
  viaje.personas.push('ramos','magdalena');
  viaje.parrafos.splice(-2,2,
    'Por entonces, en la calle Reina de La Habana, su hermano Paco dirigía el colegio Santo Tomás. En septiembre de 1919 lo anunciaba la prensa habanera. Si nació en 1912, como recoge el árbol familiar, Faustina habría tenido siete u ocho años en aquel invierno.',
    'Al buscar a una niña en los papeles de un viaje, también cuentan los nombres de los mayores. Los padres de Faustina eran Francisco Ramos Díaz y María Magdalena León Llarena. La solicitud de desembarco tendría sus propias pistas si se conservaran las firmas. En la noticia que cuenta cómo la presentaron no se leen los nombres de Faustina ni de sus padres.');
  viaje.nota='El testimonio de Diego identifica a Faustina. El nombre del vapor sigue abierto. Las fechas y los recuentos del Roger de Lluria proceden de la prensa de 1920. Las cifras de Tenerife y La Habana corresponden a escalas distintas. Los registros de la aduana de La Habana y de Triscornia sirven para buscar a quienes desembarcaron en Cuba.';
  archivo.fuentes.busquedaPadres=['Los nombres en la búsqueda del viaje','Familia Ramos León · fuentes consultadas','En la prensa digitalizada se contrastaron Faustina Ramos León, Francisco Ramos Díaz y María Magdalena León Llarena y variantes de esos nombres. No se dispone de una lista nominal completa del pasaje.'];
  viaje.fuentes.push('busquedaPadres');
  for(const id of ['faustina','ramos','magdalena'])P[id].fuentes.push('busquedaPadres');
  for(const id of ['ramos','magdalena'])P[id].fuentes.push('prensaRoger','aduanaHabana');
  documento('canciones09','pianos','nestor padreLeon rayko','registro','La Aldea · septiembre de 2009','Tres generaciones de autores en un disco','Radio Municipal de La Aldea · noticia recogida en Amigos de Santa María de Guía','Entre los autores de las once piezas aparecen Miguel León, Néstor José León y Rayko León. La noticia da cuenta de la presentación del primer volumen.','https://nuestrasislascanarias.blogspot.com/2009/09/nestor-leon-y-oscar-valencia-presentan.html');
  documento('cancionero22','pianos','nestor','registro','La Aldea · 29 de julio de 2022','El cancionero de Néstor y Óscar','Ayuntamiento de La Aldea de San Nicolás · homenaje a Óscar Valencia','La reseña municipal recuerda el disco Canciones de La Aldea y la colaboración de ambos músicos en el Cancionero de La Aldea.','https://laaldeasanicolas.es/oscar-valencia-un-aldeano-que-lleva-a-su-pueblo-por-bandera/');
  historiaDe('pianos').parrafos.push('En septiembre de 2009, Néstor y Óscar Valencia presentaron el primer volumen de Canciones de La Aldea. La relación de autores de aquellas once piezas reunía en un solo disco al padre de Néstor, al propio Néstor y a su hijo Rayko. Los dos compañeros trabajaron también en el Cancionero de La Aldea.');
  P.nestor.biografia+=' En 2009 presentó junto a Óscar Valencia el primer disco de Canciones de La Aldea. En las once piezas se leen los nombres de tres generaciones de su familia. Los dos músicos también colaboraron en el Cancionero de La Aldea.';
  hito(2009,0,'Tres generaciones en el mismo disco','Al presentar Canciones de La Aldea, Néstor y Óscar Valencia reunieron composiciones de Miguel, Néstor y Rayko en una misma colección.','nestor rayko','aldea','canciones09','charca','Prensa local');
  Object.assign(archivo.hitos.at(-1),{historia:'pianos',otras:['cancionero22']});
  // Fragmentos del facsímil oficial. El testimonio sobre las compañeras
  // se conserva aparte de las relaciones administrativas de centros.
  imagenPublicada('jinete-anden-1922.webp','anden1922','Ficha de OldPik','cartero',
    'El jinete del Andén Verde','1922, según OldPik','Autor sin identificar · OldPik',
    'Un hombre a caballo se acerca a un recodo del risco. La copia lleva escrito el lugar y el año en el margen superior. OldPik publicó esta imagen el 7 de enero de 2024. Se desconoce el nombre del jinete.');
  archivo.anden.unshift('jinete-anden-1922');
  P.bibiano.fotos.splice(1,0,'jinete-anden-1922');
  historiaDe('anden').fotos.push('jinete-anden-1922');
  historiaDe('anden').nota='El rótulo de la foto antigua sitúa al jinete en el Andén Verde en 1922. Las otras vistas muestran la costa en tiempos recientes.';

  imagenPublicada('javier-colegio-1959.jpg','javierColegio','Crónica y pie de foto','javier',
    'La primera promoción de Javier','15 de agosto de 1959','Autor sin identificar · Infonortedigital',
    'Javier León es el segundo de pie por la izquierda, entre Ricardo León y Román Segura. El grupo acababa de terminar el Bachillerato. Francisco Suárez Moreno incluyó la foto en la página 66 de su libro sobre el colegio.');
  imagenPublicada('javier-colegio-2024.jpg','javierColegio','Crónica y pie de foto','javier',
    'De vuelta en el Ayuntamiento','22 de noviembre de 2024','Marcos Afonso Suárez · Infonortedigital',
    'Javier León Sosa es el segundo por la derecha. Los antiguos alumnos entraron en el salón de actos del Ayuntamiento. Setenta años antes, cuando abrió el colegio, aquel era su salón de estudio.');
  P.javier.fotos.unshift('javier-colegio-1959','javier-colegio-2024');
  historiaDe('javier').fotos.unshift('javier-colegio-2024','javier-colegio-1959');
  historiaDe('javier').parrafos[0]+=' Al entrar en el salón de actos del Ayuntamiento volvieron a la sala donde estudiaban de muchachos.';

  imagenPublicada('miguel-leon-martin.png','retratoMiguel','Guía de La Marciega · pág. 67','pianos',
    'Miguelito León Martín','Guía de 2024','Fotógrafo sin identificar · Ayuntamiento de La Aldea de San Nicolás',
    'El retrato ovalado de Miguel León Martín aparece junto al de Tomás Fernández Trelles. La guía de Francisco Suárez Moreno y Amanhuy Suárez Pérez los reúne como autores de Playa de La Aldea.','Retrato');
  P.padreLeon.retrato='miguel-leon-martin';
  P.padreLeon.fotos.unshift(P.padreLeon.retrato);
  historiaDe('pianos').fotos.unshift(P.padreLeon.retrato);

  imagenPublicada('juan-leon-llarena.jpg','retratoBanda','Aires de La Aldea · pág. 15','fiestas',
    'Juan León Llarena, el cura León','Retrato sin fecha','Fotógrafo sin identificar · Aires de La Aldea, 2021',
    'El libro de Francisco Suárez Moreno presenta al párroco Juan León Llarena, hermano de María Magdalena, en la parte superior de la página. Debajo aparece José Quintana Bautista, el primer director de la banda.','Retrato');
  P.juan.retrato='juan-leon-llarena';
  P.juan.fotos.unshift(P.juan.retrato);
  historiaDe('fiestas').fotos.unshift(P.juan.retrato);

  // La edición completa de BienMeSabe conserva la cubierta. Pág. 42 del libro y del PDF.
  archivo.fuentes.bandaFoto[3]='https://www.bienmesabe.org/uploads/publicaciones/libro_banda_musica/libro.pdf#page=42';
  imagenPublicada('museo-musica-2008.jpg','bandaFoto','Aires de La Aldea · pág. 42','pianos',
    'Néstor dirige la banda en la calle','29 de noviembre de 2008','Fotógrafo sin identificar · Aires de La Aldea, 2021',
    'La fotografía está tomada desde las filas de la banda. Frente a los músicos, con los vecinos alrededor, Néstor José León dirige el concierto de inauguración del Museo de la Música del Proyecto Comunitario.');
  P.nestor.fotos.unshift('museo-musica-2008');
  historiaDe('pianos').fotos.splice(1,0,'museo-musica-2008');
  historiaDe('pianos').parrafos.shift();
  historiaDe('pianos').parrafos.splice(1,0,'A principios de los sesenta, Néstor se fue a vivir fuera de La Aldea. El 29 de noviembre de 2008, la calle se llenó de atriles. Se inauguraba el Museo de la Música y le tocó a él dirigir a la banda Aires de La Aldea. En la foto se ve lo que veían los músicos desde sus sillas.');
  historiaDe('pianos').nota='El alumno de Los Espinos recordaba a un sustituto llamado Néstor León en 1958. El libro de la banda sitúa el nacimiento de Néstor José León Ojeda en 1946. La coincidencia del nombre no basta para atribuirle aquella excursión.';
  hito(2008,0,'La banda toca en la calle','El 29 de noviembre, Néstor dirigió a los músicos de Aires de La Aldea en la inauguración del Museo de la Música del Proyecto Comunitario.','nestor','aldea','bandaFoto','museo-musica-2008','Fotografía fechada');
  archivo.hitos.at(-1).historia='pianos';

  relato('helados','Dos pesetas detrás de la iglesia','La Aldea · años cincuenta','iglesia miguel-leon-martin plaza museo-musica-2008','padreLeon nestor juanLeonM luciaLeon carmenLeon','leonFamilia plazaHelados galasLeon retratoMiguel bandaFoto',[
    'Era Viernes Santo y en La Aldea todavía se empaquetaban tomates por la mañana. Por la tarde, la madre del pequeño Francisco Suárez Moreno vistió al niño para ir a la iglesia. A Fefo Casas y a Pepe Luis Moreno, que se lo llevaban al sermón de las Siete Palabras, les dio dos pesetas por el encargo.',
    'Con aquel dinero podían comprar caramelos en la Alameda o dar la vuelta a la iglesia. Allí estaba la horchatería de Miguelito León. En casa preparaban mantecados de vainilla y de coco, y polos de limón y de fresa. Medio siglo después, cuando Francisco escribió el recuerdo, aún se acordaba de los cuatro sabores.',
    'Diego situaba la heladora de aquel primo de Faustina cerca del almacén de los Ramos, a la salida del casco. El niño que iba a la iglesia nos da la otra referencia para encontrarla. Era justo detrás del templo.',
    'Al llegar las fiestas del Charco, los León se repartían el trabajo de otra manera. Miguelito dirigía la rondalla y hasta le puso el nombre, Alas del Nublo. Su hermano Juan preparaba los bailes. Entre las canciones canarias que arreglaba Miguelito se abrían paso obras de Beethoven, Mozart y Verdi.',
    'Néstor José León, hijo de Miguelito, recordaba que él y Buenaventura Araujo tocaban la Marcha turca a dos acordeones con doña Carmen, la profesora de piano. Néstor también cantaba a dúo con Marilola Suárez y en un cuarteto con Carlos Ojeda, Juanito Ramírez y Expedito Suárez. Una noche el público le pidió a Expedito que repitiera Popotitos. Acabó cantándola tres veces.'
  ],'El título de la crónica de Francisco Suárez Moreno sitúa la Semana Santa en 1953. En el cuerpo del relato el autor duda entre fechas y menciona 1954. Néstor evoca varias galas sin fechar las actuaciones.');
  documento('semanaSanta','helados','padreLeon nestor luciaLeon carmenLeon','voz','La Plaza · años cincuenta','La Semana Santa del cincuenta y tres','Francisco Suárez Moreno · Artevirgo · 31 de marzo de 2007','El autor recuerda los puestos de golosinas, la ubicación de la horchatería de Miguelito detrás de la iglesia y los sabores que preparaba la familia.','https://artevirgo.blogia.com/2007/033101-paisajes-en-el-recuerdo-la-semana-santa-del-cincuenta-y-tres.php');
  historiaDe('pianos').fuentes.push('semanaSanta');
  P.padreLeon.biografia+=' Francisco Suárez Moreno recuerda que la familia vendía detrás de la iglesia mantecados de vainilla y coco y polos de fresa y limón.';
  P.nestor.biografia+=' En las primeras galas del Charco, él y Buenaventura Araujo tocaron a dos acordeones la Marcha turca de Mozart con doña Carmen, la profesora de piano.';
  P.padreLeon.enlaces.unshift(['semanaSanta','Dos pesetas para los helados']);

  const carnaval='https://revistaelpajar.com/wp-content/uploads/2025/05/Revista_El_Pajar_30-comp.pdf';
  relato('carnaval','El día que los niños salían de cabras','Cuermeja y Los Espinos · 1993','carnaval-cencerras carnaval-marcos carnaval-tortillas carnaval-baile','marcos lidia josePedro','inicioVivos hijosMarcos pepitoFoto',[
    'En 1993, los alumnos de Lidia Sánchez González y José Pedro Suárez Espino salieron a hacer una pregunta a los mayores. ¿Cómo se corría el carnaval en La Aldea? Entre las voces que recogió el aula de etnografía del colegio de Cuermeja estaba la de Marcos Sánchez, de Los Espinos. Diego ha reconocido en la fotografía de la revista a Pepito Sánchez Ojeda, el padre de Lidia.',
    'Marcos había sido una de las cabras. A los niños les tiznaban la cara y les echaban por los hombros una piel de cabra o de cordero. Después venían los cuernos y las cencerras. Así bajaban al pueblo, veinte o treinta juntos. Cerraba la marcha Cho Caetano, con un garrote y un perro.',
    'Otras veces, Marcos y los demás recorrían las casas con una cesta. Pedían huevos para hacer tortillas. El artículo que Lidia y José Pedro publicaron en El Pajar conserva una foto de las mujeres junto a la sartén y otra del baile de piñata.',
    'En Los Espinos también había hecho de pastor José García. Para averiguar cómo lo hacía, los investigadores buscaron a su hijo. Los niños que un día habían corrido detrás de las cencerras eran ahora quienes explicaban a los escolares cómo se preparaba la fiesta.',
    'En 1996 más de trescientos vecinos llevaron los oficios y las costumbres de La Aldea al Teatro Guiniguada. En El ciclo del año, los pastores, las sembradoras y las loceras representaban en el escenario el trabajo que conocían de primera mano. El proyecto de Lidia y José Pedro llegó también a Las Tunas, en Cuba, donde recibió la Insignia de Oro del Cucalambé.'
  ],'El Pajar identifica al entrevistado como Marcos Sánchez, de Los Espinos. La identificación de la fotografía como la de Marcos Sánchez Ojeda, Pepito, procede de Diego Javier Ríos Sánchez.');
  const autores='Lidia Sánchez González y José Pedro Suárez Espino · El Pajar, n.º 30, tomo I · agosto de 2014';
  documento('cuermeja93','carnaval','lidia josePedro','voz','Cuermeja · 1993','Carnaval tradicional de La Aldea de San Nicolás',autores+' · págs. 109–113','En la página 109 los autores describen el trabajo del aula. En la 112 habla Marcos y en la 113 se identifica a las personas grabadas.',carnaval+'#page=109');
  documento('cencerras','carnaval','marcos lidia josePedro','foto','Los Espinos · pág. 111','Un entrevistado y una escena de carnaval',autores+' · pág. 111','La ilustración 8 lleva el nombre de Marcos Sánchez. La 9 es una escena del museo. Las fotos se acreditan al archivo de los autores.',carnaval+'#page=111');
  documento('tortillas','carnaval','lidia josePedro','foto','La Aldea · pág. 113','Las tortillas y el baile de piñata',autores+' · pág. 113','Al final del artículo aparecen las dos escenas y la lista de testimonios conservados en audio.',carnaval+'#page=113');
  documento('guiniguada96','carnaval','lidia josePedro','registro','Gran Canaria y Las Tunas','Un pueblo en el escenario del Guiniguada','José Pedro Suárez Espino y Lidia Sánchez González · X Jornadas Nacionales de Ludotecas · págs. 87–88','Los dos maestros narran la representación de 1996 y la distinción que recibió el proyecto en Cuba.','https://dialnet.unirioja.es/descarga/libro/708331.pdf#page=88');
  const creditoCarnaval='Archivo de los autores · Lidia Sánchez González y José Pedro Suárez Espino';
  for(const [id,ref,pagina,titulo,detalle] of [
    ['carnaval-cencerras','cencerras',111,'El rebaño del carnaval','En la calle, los participantes vuelven a representar la salida de las cabras. La revista identifica esta escena con el museo.'],
    ['carnaval-marcos','cencerras',111,'Pepito Sánchez, el padre de Lidia','En la ilustración 8, Marcos Sánchez se acerca a un participante vestido de cabra. Su recuerdo de la infancia aparece en la página siguiente. La revista lo identifica como Marcos Sánchez. Diego reconoce a Pepito Sánchez Ojeda.'],
    ['carnaval-tortillas','tortillas',113,'Las tortillas de carnaval','Delante de las mujeres, la bandeja se llena de tortillas. Los vecinos recuerdan que se recorrían las casas para reunir los huevos.'],
    ['carnaval-baile','tortillas',113,'El baile de piñata','Las parejas se reúnen para bailar. Esta escena cierra el reportaje sobre el carnaval de La Aldea.']
  ]){
    imagenPublicada(id+'.jpg',ref,'El Pajar · pág. '+pagina,'carnaval',titulo,'Publicada en 2014',creditoCarnaval,detalle);
    for(const persona of [P.lidia,P.josePedro])persona.fotos.push(id);
  }
  archivo.fuentes.pepitoFoto=['Pepito en la fotografía de El Pajar','Identificación de Diego Javier Ríos Sánchez','Diego reconoce a Marcos Sánchez Ojeda, Pepito, padre de Lidia, en la ilustración 8 de la página 111. El testimonio se distingue del pie impreso, que recoge un solo apellido.'];
  for(const persona of [P.marcos,P.lidia])persona.fuentes.push('pepitoFoto');
  P.marcos.fotos.unshift('carnaval-marcos');
  P.marcos.biografia+=' Cuando era niño, Pepito salía en carnaval vestido de cabra. Recordó las cencerras, el perro de Cho Caetano y los huevos que pedían por las casas. Su hija Lidia y José Pedro publicaron su testimonio en El Pajar.';
  historiaDe('pepito').fotos.push('carnaval-marcos');
  historiaDe('pepito').fuentes.push('cencerras','pepitoFoto');
  historiaDe('pepito').parrafos.push('Antes de ir a Londres, Pepito había recorrido las calles de La Aldea vestido de cabra en carnaval. Su hija Lidia y José Pedro recogieron aquel recuerdo de infancia. En una fotografía de su artículo se ve a Pepito junto a uno de los participantes con la piel y los cuernos puestos.');
  P.lidia.biografia+=' En 1993 sus alumnos de Cuermeja entrevistaron a los mayores sobre el carnaval. Lidia y José Pedro publicaron los recuerdos y las fotografías en El Pajar.';
  P.josePedro.biografia+=' Con Lidia publicó los recuerdos del carnaval que recogieron sus alumnos. Los dos contaron también cómo más de trescientos vecinos se subieron al escenario del Guiniguada en 1996.';
  hito(1993,0,'Los escolares preguntan por el carnaval','El aula de etnografía de Cuermeja recoge las voces de los mayores. Marcos Sánchez, de Los Espinos, recuerda sus carnavales de niño.','lidia josePedro','aldea','cuermeja93','carnaval-cencerras','Testimonios publicados');
  Object.assign(archivo.hitos.at(-1),{historia:'carnaval',otras:['cencerras','tortillas']});
  hito(1996,0,'Más de trescientos vecinos en el Guiniguada','En El ciclo del año cada intérprete representaba un trabajo o una función que había desempeñado en la vida cotidiana.','lidia josePedro','palmas','guiniguada96','vivos','Testimonio de los maestros');
  archivo.hitos.at(-1).historia='carnaval';

  persona('antonioS','Antonio','Sánchez','m',3,'† 10 ago 1920 · 5 años','aldea',
    'El cronista Francisco Suárez Moreno identifica a Antonio Sánchez como hermano del maestro Bibiano Sánchez Ojeda, don Juan. Tenía cinco años cuando murió en El Charco. Había ido con otros niños a recoger hierba en la orilla.',
    'charca manchas','alumno','Hermano de Papá Juan');
  archivo.hermandad.push(['bibiano','antonioS','alumno']);
  P.bibiano.biografia+=' Francisco Suárez Moreno cuenta que un hermano pequeño de don Juan, Antonio Sánchez, murió en El Charco en agosto de 1920.';
  archivo.fuentes.hermanosS[0]='Los hermanos que recuerda la familia Sánchez Ojeda';
  archivo.fuentes.alumno[2]='Suárez Moreno identifica a don Juan como Bibiano Sánchez Ojeda. Al explicar la prohibición de bañarse, cuenta la muerte de Antonio Sánchez, de cinco años, hermano del maestro titular, el 10 de agosto de 1920.';
  const excursion=historiaDe('excursion');
  excursion.personas.push('antonioS');
  excursion.parrafos.splice(4,0,'Para jugar podían meterse entre los tarahales. Para bañarse en El Charco, el maestro había dicho que no. Al contar aquella excursión de 1958, Francisco recordó lo que le había pasado allí a un hermano pequeño de don Juan.',
    'El 10 de agosto de 1920, poco después del mediodía, un grupo de niños llegó a la orilla con una burra para recoger hierba. Uno de ellos entró en el agua a refrescarse y se ahogó. Se llamaba Antonio Sánchez. Tenía cinco años.');
  excursion.nota+=' El cronista identifica al hermano de Bibiano por el nombre y un solo apellido. Cita a las familias de Pedro Segura Almeida y Pedro Sánchez Rodríguez sin precisar la filiación de Antonio.';
  hito(1920,0,'Antonio Sánchez en El Charco','El 10 de agosto murió en El Charco Antonio, de cinco años. En su crónica sobre la excursión de 1958, Francisco Suárez Moreno lo identifica como hermano de don Juan.','antonioS bibiano','aldea','alumno','charca','Crónica de 2006');
  archivo.hitos.at(-1).historia='excursion';
  documento('alumnoCronista','excursion','bibiano','voz','Los Espinos · años cincuenta','El alumno que escribió la historia de su colegio','Juan Antonio Quintana · Artevirgo · 11 de diciembre de 2010','La biografía identifica al maestro de Francisco Suárez Moreno por los dos nombres que recuerda la familia, don Juan y Bibiano. A los diez años, el futuro cronista pasó al colegio Sagrado Corazón de Jesús.','https://artevirgo.blogia.com/2010/121101-francisco-suarez-moreno-historiador-y-maestro-aldea-de-san-nicolas-.php');
  excursion.parrafos.push('A los diez años, aquel niño que había llevado el bocadillo a Las Manchas pasó al colegio Sagrado Corazón de Jesús. Javier León acababa de terminar allí el Bachillerato en 1959. En 2004 el antiguo alumno de don Juan publicó la historia del colegio. En sus páginas dejó la foto de la promoción de Javier.');
  excursion.personas.push('javier');
  excursion.fuentes.push('javierPromocion','javierColegio');
  excursion.fotos.push('javier-colegio-1959');

  documento('vamosSGAE','doce','estrella','registro','Archivo de la SGAE · BOL/13344','Vamos, de Estrella Ramos Barrionuevo','SGAE · Archivo Histórico de Pequeño Derecho','El catálogo identifica a Estrella como autora de la letra y la música del bailable. Se conserva un manuscrito para voz y piano.','https://archivo.sgae.es/heritageobject/vamos/');
  documento('rosasSGAE','doce','juanB','registro','Archivo de la SGAE · AS-4795','Rosas, de Juan Ramos Barrionuevo y Gustavo León Sosa','SGAE · registro AS-4795','El catálogo registra una partitura impresa para sintetizador y da los nombres de los dos compositores.','https://archivo.sgae.es/heritageobject/rosas-751d/');
  P.estrella.biografia+=' En el archivo de la SGAE se conserva un manuscrito de Vamos, un bailable para el que Estrella escribió la letra y la música.';
  P.juanB.biografia+=' Con Gustavo León Sosa compuso Rosas, una obra para sintetizador.';
  historiaDe('doce').parrafos.push('Entre los papeles de la SGAE aparecen dos maneras de escribir música en la familia. En un manuscrito para voz y piano, Estrella figura como autora de la letra y la música del bailable Vamos. En una partitura impresa para sintetizador, su hermano Juan comparte con Gustavo León Sosa la autoría de Rosas.');
  documento('occidente19','reina','paco','registro','La Habana · 23 de octubre de 1919','Otra dirección para el director del colegio','Diario de la Marina · n.º 296 · pág. 18','El anuncio del Gran Colegio Occidente, en Calzada de la Víbora, 652, nombra al doctor Francisco Ramos León. Indica que vivía junto al colegio con su esposa y familia.','https://prensahistorica.mcu.es/es/catalogo_imagenes/grupo.do?path=2001093972#page=18');
  documento('occidente24','reina','paco','registro','La Habana · 24 de octubre de 1919','El anuncio de Occidente vuelve a aparecer','Diario de la Marina · n.º 297 · pág. 18','Repetición del anuncio del día anterior. No identifica al resto de la familia.','https://prensahistorica.mcu.es/latinoamerica/eu/catalogo_imagenes/grupo.do?path=2001093974#page=18');
  documento('donativos19','reina','paco','registro','La Habana · 28 de marzo de 1919','Los donativos para el submarino Habana','Diario de la Marina · n.º 87 · pág. 16','Aviso de Francisco Ramos León, director del Colegio Santo Tomás, sobre la devolución del dinero que habían aportado otros colegios.','https://prensahistorica.mcu.es/latinoamerica/eu/catalogo_imagenes/grupo.do?path=2001093597#page=16');
  historiaDe('reina').parrafos.splice(2,0,'El 28 de marzo de 1919, Paco pidió al periódico que diera una noticia a otros colegios. Había devuelto íntegros los donativos que le habían enviado para la compra del submarino Habana. Firmaba como director del Santo Tomás.');
  historiaDe('reina').parrafos.splice(4,0,'Siete semanas después, el 23 de octubre, el nombre de Francisco Ramos León aparece en un anuncio de otro centro, el Gran Colegio Occidente. Esta vez la dirección es Calzada de la Víbora, 652. A los padres que pensaban dejar allí a sus hijos internos se les decía que el director vivía al lado con su mujer y su familia.');
  historiaDe('reina').nota='El anuncio de Occidente se repite el 24 de octubre. Los textos no explican el vínculo entre los dos colegios ni nombran a los familiares que vivían junto al de la Víbora.';
  viaje.fuentes.push('occidente19','occidente24');
  viaje.parrafos.splice(-1,0,'En octubre de 1919 un anuncio del Gran Colegio Occidente de La Habana decía que su director, Francisco Ramos León, vivía con su esposa y familia junto al colegio. Ni aquel anuncio ni su repetición al día siguiente dan los nombres de quienes vivían con él.');

  archivo.fuentes.tasarteMemoria=['¿Tasarte o Tasartico?','Recuerdo de Diego Javier Ríos Sánchez','Diego recuerda que su abuelo paterno, el maestro Juan Ríos Martín, pudo dar clase en Tasarte o en Tasartico. La localidad y los años siguen abiertos.'];
  P.juanRios.fuentes.push('tasarteMemoria');
  P.juanRios.biografia='Juan Ríos Martín fue maestro de escuela. Con Piedad Martín Sosa tuvo a José y Estela. A través de José es abuelo de Diego y Daniel. Por Estela es abuelo de Alberto, Paco, Estela Marina y Piedad Desire. Su hijo José también fue maestro. Diego recuerda que su abuelo pudo enseñar en Tasarte o en Tasartico, en La Aldea de San Nicolás.';
  originales['valle-tasarte']='https://commons.wikimedia.org/wiki/File:Tasarte_as_seen_from_GC200_road_-_panoramio.jpg';
  foto('valle-tasarte','El valle de Tasarte desde la GC-200','1 jul 2012','Jarek Prokop','Al fondo del barranco asoman las casas de Tasarte, uno de los dos lugares que Diego recuerda al hablar de la escuela de su abuelo Juan.','CC BY 3.0','Del lugar');
  P.juanRios.fotos.unshift('valle-tasarte','laaldea');
  relato('juanRios','Juan, Piedad y el oficio de maestro','Familia Ríos Martín · Las Palmas','valle-tasarte laaldea bahia canteras vega-san-mateo','juanRios piedadM hermanoE estela diego daniel alberto','padresRios hijosRios familiaRios tasarteMemoria boeJose joseConfirmado juanMayo46 juan1946 juan55 juanVolante juanAscenso juanEscalafon59 juanGarachico juan1964 juanSanMateo',[
    'En casa de Diego, los dos abuelos respondían a Juan. Al padre de Ana María lo llamaban Papá Juan, aunque se llamaba Bibiano. El padre de José sí se llamaba Juan. Era Juan Ríos Martín, maestro de escuela, y formó con Piedad Martín Sosa la familia de la que vienen José y Estela.',
    'Los nietos de Piedad se encontraban por dos caminos. José y Ana María tuvieron a Diego y Daniel. Estela y el músico Alberto Ramos Barrionuevo tuvieron a Alberto, Paco, Estela Marina y Piedad Desire. Una de las nietas lleva el nombre de su abuela. Y Alberto, el marido de Estela, era a su vez primo de Ana María.',
    'Cuando Diego intenta recordar la escuela de su abuelo paterno, le vienen a la memoria dos nombres, Tasarte y Tasartico. Son dos pueblos distintos de La Aldea de San Nicolás. En abril de 1950, una orden provisional propuso crear en Tasarte una escuela para los niños y reservar para las niñas la que hasta entonces era mixta.',
    'En la otra columna de la misma página, la escuela mixta de Tasartico figuraba entre las que se proponía suprimir. Había treinta días para reclamar. Cinco años después se podía leer otra vez el nombre de la escuela en el boletín, ahora entre las plazas de un concurso para maestros rurales.',
    'En marzo de 1955 la lista provisional daba la plaza de Tasartico a Carmen Macías Martín. Al salir la definitiva en julio, el nombre de la maestra había cambiado. Carmen Macías figuraba en El Mudo, en La Palma, y la escuela de Tasartico le correspondía a Carmen Chinea Negrín. En 1959 el boletín confirmó a esta última en propiedad.',
    'En la unitaria de niños de Tasarte aparece Fernando Poch Galcerán en 1957. En 1978 el boletín distingue tres escuelas en esta parte de La Aldea. Una en Tasarte, otra en Playa de Tasarte y la tercera en Tasartico.',
    'Ángela María Suárez Espino recuerda cómo era enseñar en Tasartico. En la misma aula recibía a niños de tres años y a los mayores de sexto de primaria. El 30 de junio de 2009, cuando la escuela cerró por falta de alumnos para el curso siguiente, recorrió de memoria los siete cursos que había pasado allí. El edificio se convirtió en el centro de interpretación de Guguy.',
    'José siguió el oficio de su padre. El 9 de enero de 1975, su nombre salió publicado en el BOE entre los profesores de EGB de Las Palmas. Al buscar a Juan en los boletines anteriores aparece una dificultad. Dos maestros de Las Palmas compartían el nombre y los dos apellidos.',
    'Para seguir a uno de ellos hay que fijarse en el número 986. En junio de 1946, aquel Juan Ríos Martín llevaba más de seis años como interino. En septiembre le adjudicaron provisionalmente una escuela en Pelúgano, en el concejo asturiano de Aller. Once días después, el 1 de octubre, volvió a salir la lista.',
    'El nombre, la procedencia y el número seguían en la misma fila. Había cambiado la escuela. En la columna de destinos, la lista definitiva decía Sobrefoz, en el concejo de Ponga. Allí la escuela y la casa del maestro compartían edificio. La orden daba hasta el 7 de octubre para tomar posesión y permitía, en ciertas condiciones, seguir en la escuela que ya se atendía. La pregunta de si aquel maestro llegó a viajar a Asturias sigue abierta.',
    'El otro Juan nació en 1934. Cuando el primero llevaba seis años de servicio, este aún era un niño. En marzo de 1958 su nombre aparece junto a los de otros tres maestros que figuraban en una lista de Las Palmas de 1955. En junio vuelve a aparecer, esta vez con su fecha de nacimiento.',
    'Queda otra pista en Gran Canaria. En julio de 1965, un maestro de San Mateo llamado Juan Ríos Martín consiguió plaza en una escuela aneja de Las Palmas. La convocatoria pedía una hoja de servicios. En ella podrían leerse, uno detrás de otro, los pueblos donde había enseñado.'
  ],'Diego recuerda a su abuelo Juan y a su abuela Piedad. Las vistas de Tasarte y del cruce de Tasartico las tomó Jarek Prokop en julio de 2012.');
  documento('juanSep46','juanRios','juanRios','registro','20 de septiembre de 1946','La escuela provisional de Pelúgano','BOE n.º 263 · pág. 7091 · fila 986','Juan Ríos Martín, Las Palmas, número 986, oposición de 1944. La escuela de San Martín del Rey Aurelio pertenece a la fila anterior, la 985.','https://www.boe.es/gazeta/dias/1946/09/20/pdfs/BOE-1946-263.pdf#page=15');
  documento('juanOct46','juanRios','juanRios','registro','1 de octubre de 1946','La adjudicación definitiva de Sobrefoz','BOE n.º 274 · pág. 7387 · fila 986','La lista definitiva mantiene nombre, procedencia y número. Ahora figura la escuela unitaria de Sobrefoz, en Ponga, entonces provincia de Oviedo.','https://www.boe.es/gazeta/dias/1946/10/01/pdfs/BOE-1946-274.pdf#page=19');
  documento('escuelaPonga','juanRios','juanRios','registro','Ponga · Asturias','La escuela y la casa del maestro','El Fielato · 16 de diciembre de 2022','La noticia describe el antiguo edificio de Sobrefoz y sus dos usos. Es una fuente sobre el lugar.','https://www.elfielato.es/comarca-picos-europa/ponga/sentencia-parroquia-sobrefoz-escuela/20221216114223044891.html');
  documento('orden55','juanRios','juanRios','registro','10 de octubre de 1955','Las convocatorias de los maestros volantes','BOE n.º 283 · pág. 6127','Las órdenes de noviembre de 1954 y enero de 1955 que se citan aquí vuelven a aparecer en los listados de 1958.','https://www.boe.es/gazeta/dias/1955/10/10/pdfs/BOE-1955-283.pdf#page=7');
  documento('juanMar58','juanRios','juanRios','registro','8 de marzo de 1958','Cuatro nombres en la promoción de Las Palmas','BOE n.º 58 · págs. 2157–2158','La orden de 17 de febrero relaciona a los maestros volantes de la promoción de 1954. Los mismos cuatro aspirantes aparecen en el grupo de hijos o huérfanos del Magisterio en 1955. Es un indicio para distinguir expedientes.','https://www.boe.es/gazeta/dias/1958/03/08/pdfs/BOE-1958-58.pdf#page=22');
  documento('hoja64','juanRios','juanRios','registro','6 de enero de 1964','La hoja de servicios del aspirante','BOE · pág. 234 · apartado tercero','La convocatoria de las escuelas anejas exigía presentar la hoja de servicios certificada en la delegación provincial. Se conserva aquí la convocatoria, no la hoja personal.','https://www.boe.es/boe/dias/1964/01/06/pdfs/A00234-00235.pdf#page=1');
  documento('actasNormal','juanRios','juanRios','registro','Archivo de la ULPGC','Actas de toma de posesión y cese','Escuela Normal de Maestros de Las Palmas · EN-2-2.2','La descripción de Recursos Humanos acota las actas de posesión y cese a 1915–1964. El nombramiento para la Aneja en 1965 queda fuera de ese tramo.','https://archivo.ulpgc.es/index.php/en-2-2');

  documento('posesion46','juanRios','juanRios','registro','1 de octubre de 1946','¿Había que mudarse a Asturias?','BOE n.º 274 · pág. 7378 · apartados 7.º y 8.º','La orden fija el plazo de posesión y contempla que, bajo ciertas condiciones, un maestro siga en la escuela que ya atendía provisionalmente.','https://www.boe.es/gazeta/dias/1946/10/01/pdfs/BOE-1946-274.pdf#page=10');
  documento('tasarte35','juanRios','juanRios','registro','San Nicolás · 1935','Dos vacantes distintas en San Nicolás','Gaceta de Madrid · 11 de mayo de 1935 · pág. 1268','En las listas de escuelas mixtas, Tasarte aparece en el número 34 para maestros. En el 65 para maestras, la Gaceta imprime Tasartica.','https://www.boe.es/gazeta/dias/1935/05/11/pdfs/GMD-1935-131.pdf#page=28');
  documento('tasarte50','juanRios','juanRios','registro','Tasarte y Tasartico · 1950','Dos escuelas en la misma página','BOE de 9 de abril de 1950 · pág. 1534','En la columna izquierda se propone desdoblar la escuela de Tasarte. En la derecha se propone suprimir la mixta de Tasartico. La orden abre un plazo de treinta días para reclamar.','https://www.boe.es/gazeta/dias/1950/04/09/pdfs/BOE-1950-99.pdf#page=10');
  documento('tasartico55','juanRios','juanRios','registro','Tasartico · 1955','La propuesta provisional para Tasartico','BOE de 12 de marzo de 1955 · pág. 1664','La escuela mixta de Tasartico figura en la fila de Carmen Macías Martín. Es la lista provisional del concurso rural.','https://www.boe.es/gazeta/dias/1955/03/12/pdfs/BOE-1955-71.pdf#page=32');
  documento('tasarticoJul55','juanRios','juanRios','registro','Tasartico · 1955','El cambio de maestra en la lista definitiva','BOE de 17 de julio de 1955 · págs. 4360 y 4361','La orden de 16 de junio resuelve las reclamaciones. En la tercera fila, Carmen Chinea Negrín figura en Tasártico. Dos filas más abajo, Carmen Macías Martín aparece en El Mudo, en Garafía.','https://www.boe.es/gazeta/dias/1955/07/17/pdfs/BOE-1955-198.pdf#page=25');
  documento('tasartico59','juanRios','juanRios','registro','Tasartico · 1959','La confirmación de Carmen Chinea Negrín','BOE de 24 de marzo de 1959 · págs. 4587 y 4592','La orden de 2 de marzo confirma en propiedad a maestros rurales de la promoción de 1954. En Las Palmas, Carmen Chinea Negrín figura en la mixta de Tasartico.','https://www.boe.es/gazeta/dias/1959/03/24/pdfs/BOE-1959-71.pdf#page=24');
  documento('tasarte57','juanRios','juanRios','registro','Tasarte · 1957','La escuela de niños de Tasarte','BOE de 26 de abril de 1957 · pág. 715','La plaza de la unitaria masculina figura junto al nombre de Fernando Poch Galcerán.','https://www.boe.es/gazeta/dias/1957/04/26/pdfs/BOE-1957-113.pdf#page=7');
  documento('tasarte78','juanRios','juanRios','registro','San Nicolás · 1978','Tasarte, Playa de Tasarte y Tasartico','BOE de 11 de enero de 1978 · pág. 614','El boletín distingue tres centros. En Tasarte figura una escuela graduada de dos unidades. Playa de Tasarte y Tasartico tienen sendas unitarias mixtas.','https://www.boe.es/boe/dias/1978/01/11/pdfs/A00613-00615.pdf#page=2');
  documento('guguyEscuela','juanRios','juanRios','registro','Tasartico','De la escuela al centro de interpretación de Guguy','Ayuntamiento de La Aldea de San Nicolás','El Ayuntamiento identifica el edificio de la antigua escuela unitaria de Tasartico al contar su transformación.','https://laaldeasanicolas.es/abre-las-puertas-el-centro-de-interpretacion-de-guguy-en-tasartico/');
  documento('tasartico09','juanRios','juanRios','voz','Tasartico · 2009','Siete cursos en la unitaria de Tasartico','Ángela María Suárez Espino · Más Nosotras','La maestra cuenta cómo trabajaba con niños de distintas edades y recuerda el cierre de la escuela el 30 de junio de 2009.','https://masnosotras.com/una-maestra-de-vocacion-por-angela-maria-suarez-espino-la-aldea-de-san-nicolas');
  historiaDe('jose').parrafos.splice(5,2,'Diego recuerda dos posibles destinos de su abuelo Juan, Tasarte y Tasartico. Los boletines permiten seguir la historia de ambas escuelas. Para distinguir a los maestros del mismo nombre hay otra pista, el número de la oposición.');
  archivo.cotejos=[
    {estado:'familiar',titulo:'La familia de Juan y Piedad',texto:'Diego identifica a sus dos abuelos paternos y recuerda el oficio de Juan. El nombramiento de José se cotejó con la familia.',fuentes:['padresRios','hijosRios','joseConfirmado','boeJose']},
    {estado:'pendiente',titulo:'Tasarte o Tasartico',texto:'Las dos escuelas están documentadas. El recuerdo aún no permite elegir una ni fechar el destino de Juan.',fuentes:['tasarteMemoria','tasarte35','tasarte50','tasarte57','tasarte78','tasartico09','guguyEscuela']},
    {estado:'documentado',titulo:'Dos maestras para una plaza',texto:'La propuesta de marzo de 1955 cambió en julio. En 1959, el BOE volvió a identificar a Carmen Chinea Negrín en la misma escuela de Tasartico.',fuentes:['tasartico55','tasarticoJul55','tasartico59']},
    {estado:'documentado',titulo:'El maestro n.º 986',texto:'La procedencia y el número unen las listas de junio, septiembre y octubre de 1946. Sobrefoz sustituyó a Pelúgano. El expediente no nombra a Piedad.',fuentes:['juanMayo46','juan1946','juanSep46','juanOct46','posesion46','escuelaPonga']},
    {estado:'probable',titulo:'El grupo de maestros volantes',texto:'Cuatro nombres y las convocatorias enlazan las listas de 1955 y 1958. El año de nacimiento descarta que sea el maestro n.º 986. No conocemos el nombre de sus padres.',fuentes:['orden55','juan55','juanMar58','juanVolante','juanAscenso','juanEscalafon59']},
    {estado:'pendiente',titulo:'Garachico y San Mateo',texto:'La convocatoria de la Aneja exigía una hoja de servicios. El inventario de actas de la Escuela Normal termina en 1964, un año antes del nombramiento. La serie de expedientes de personal sí abarca 1965.',fuentes:['juanGarachico','hoja64','juan1964','juanSanMateo','actasNormal','inventarioNormal','expedientesNormal']}
  ];
  hito(1950,0,'Las escuelas de Tasarte y Tasartico','La misma orden propone desdoblar la escuela de Tasarte y suprimir la de Tasartico. Diego recuerda uno de los dos lugares como posible destino de su abuelo paterno.','juanRios','aldea','tasarte50','valle-tasarte','Historia local · destino sin confirmar');
  Object.assign(archivo.hitos.at(-1),{historia:'juanRios',otras:['tasarte35','tasarte78']});
  hito(1955,0,'Dos listas para la escuela de Tasartico','En marzo, la plaza figura junto a Carmen Macías Martín. En la lista definitiva de julio se adjudica a Carmen Chinea Negrín.','juanRios','aldea','tasarticoJul55','laaldea','Historia de la escuela');
  Object.assign(archivo.hitos.at(-1),{historia:'juanRios',otras:['tasartico55','tasartico59']});
  hito(2009,0,'La última clase en Tasartico','Ángela María Suárez Espino recuerda el día en que cerró la escuela. En el edificio se instalaría el centro de interpretación de Guguy.','juanRios','aldea','tasartico09','laaldea','Memoria de la escuela');
  Object.assign(archivo.hitos.at(-1),{historia:'juanRios',otras:['guguyEscuela']});
  archivo.hitos.find(h=>h.fuente==='juan55').historia='juanRios';

  // Las fechas de una publicación, una adjudicación y una toma de posesión se conservan por separado.
  relato('servicios','Papá Juan, maestro de Los Espinos','La Aldea · 1924–1961','magisterio-aldea epoca11 plaza','bibiano donPedro doloresO faustina ramos','familiaS hermanosS nombresCasa doc49 fotoMaestros espinos titulo44 titulo42 aspirante31 gaceta36 negrin depura expediente40 escuela43 escalafon54 reingreso61 alumnoCronista alumno',[
    'En casa era Papá Juan. Sus alumnos lo llamaban don Juan Sánchez. Para seguir su rastro en las páginas de la Gaceta hay que buscar a Bibiano Sánchez Ojeda. En la fotografía de los maestros de La Aldea es el último de la derecha. A su lado está Francisco Ramos Díaz, el padre de Faustina.',
    'Pedro Sánchez y María Dolores Ojeda son los padres que recuerda la familia. En casa se siguió contando cómo Bibiano quiso que su primera hija se llamara como su madre. A María Dolores Sánchez Ramos, la niña, todos la llamaron Mari Lola.',
    'En 1924, cuando a Bibiano aún le faltaban unas semanas para cumplir quince años, el Gobierno creó definitivamente tres escuelas en San Nicolás. El Hoyo, Los Espinos y Tasarte ocuparon tres renglones seguidos. En Los Espinos, una maestra se haría cargo de niños y niñas juntos.',
    'Años después el aula se desdobló. Bibiano fue el primer titular de la escuela de niños. Uno de sus alumnos, Francisco Suárez Moreno, acabó escribiendo la historia de aquel colegio. En su libro cuenta que el maestro volvió a Los Espinos después de la suspensión y sitúa su cambio de destino en 1958.',
    'En la lista de traslados de 1943 hay que recorrer el renglón de Bibiano de izquierda a derecha. Pasados los dos apellidos se lee Los Espinos. Al otro lado de las puntuaciones, otra vez Los Espinos.'
  ],'El parentesco procede de la familia. La documentación permite reconstruir etapas de la carrera de Bibiano. La hoja de servicios individual y la partida de nacimiento siguen sin localizar.');
  const servicio=historiaDe('servicios');
  const referenciaServicio=(ref,ids,lugar,titulo,origen,nota,url)=>documento(ref,'servicios',ids,'registro',lugar,titulo,origen,nota,url);
  referenciaServicio('espinos24','bibiano juanRios','San Nicolás · 1924','Tres escuelas en tres renglones','Gaceta de Madrid · 16 nov 1924 · pág. 770','La orden de 8 de noviembre recoge la creación definitiva de las escuelas mixtas de El Hoyo y Tacademán, Los Espinos y Tasarte. Los números de orden son 130, 131 y 132.','https://www.boe.es/gazeta/dias/1924/11/16/pdfs/GMD-1924-321.pdf#page=10');
  referenciaServicio('espinos25','bibiano juanRios','San Nicolás · 1925','La primera escuela mixta de Los Espinos','Gaceta de Madrid · 13 oct 1925 · anexo 1, pág. 92','La relación de vacantes asigna a una maestra la escuela mixta de Los Espinos. El dato de 577 corresponde a los habitantes de la localidad. En la primera columna figuran El Hoyo y Tasarte.','https://www.boe.es/gazeta/dias/1925/10/13/pdfs/C00089-00096.pdf#page=4');
  referenciaServicio('ascenso54','bibiano','Magisterio · 1954','Cuándo entró en vigor el ascenso','BOE · 9 abr 1954 · pág. 2261','La orden de 12 de marzo de 1954 fija la antigüedad y los efectos económicos desde el 1 de enero. La lista se publicó por entregas. La de Bibiano apareció el 24 de abril.','https://www.boe.es/gazeta/dias/1954/04/09/pdfs/BOE-1954-99.pdf#page=25');
  referenciaServicio('negrinDepura','bibiano','Los Espinos · 1936–1942','Bibiano en el estudio de la depuración','Olegario Negrín Fajardo · Tebeto 20 · 2012 · pág. 161','El número 66 del listado de docentes depurados identifica a Sánchez, Bibiano, en la escuela de niños de Los Espinos.','https://oai.e-spacio.uned.es/server/api/core/bitstreams/0493bbe3-543d-4bae-b741-ba418c85de02/content#page=37');
  referenciaServicio('negrinFete','bibiano','San Nicolás · Magisterio','El nombre completo de Bibiano','Olegario Negrín Fajardo · Tebeto 20 · 2012 · págs. 163–166','En la relación de Trabajadores de la Enseñanza, el autor sitúa a Bibiano Sánchez Ojeda en Aldea San Nicolás. La fuente que cita es un trabajo de J. Medina de 1998.','https://oai.e-spacio.uned.es/server/api/core/bitstreams/0493bbe3-543d-4bae-b741-ba418c85de02/content#page=42');
  referenciaServicio('espinos78','bibiano','San Nicolás · 1978','Los Espinos en la reorganización escolar','BOE · 11 ene 1978 · pág. 615','La disposición sobre el colegio nacional de San Nicolás de Tolentino menciona expresamente la supresión de las unitarias de Los Espinos.','https://www.boe.es/boe/dias/1978/01/11/pdfs/A00615-00616.pdf#page=1');
  for(const ref of ['aspirante31','gaceta36','escalafon54','reingreso61']){
    const [,lugar,nota]=archivo.fuentes[ref];
    archivo.documentos.push({ref,historia:servicio.id,personas:['bibiano'],tipo:'registro',lugar,nota});
  }
  historiaDe('juanRios').fuentes.push('espinos24','espinos25');
  historiaDe('sancion').fuentes.push('negrinDepura','negrinFete','ascenso54');
  P.bibiano.biografia=P.bibiano.biografia.replace('Era el mayor de los hijos de Pedro Sánchez y María Dolores Ojeda.','La familia lo recuerda como el hijo mayor de Pedro Sánchez y María Dolores Ojeda. Su título de maestro lleva fecha de 3 de diciembre de 1930.').replace('Su hija Ana María recuerda','En 1954 ascendió a quinta categoría del Magisterio. Su hija Ana María recuerda');
  hito(1924,0,'Tres escuelas para San Nicolás','Los Espinos, El Hoyo y Tasarte figuran en la misma orden de creación definitiva. Bibiano tenía catorce años.','bibiano','aldea','espinos24','pueblo','Historia escolar');
  Object.assign(archivo.hitos.at(-1),{historia:servicio.id,otras:['espinos25']});
  hito(1978,0,'La reorganización de las escuelas','El BOE recoge la supresión de las unitarias de Los Espinos al reorganizar la enseñanza en San Nicolás.','bibiano','aldea','espinos78','plaza','Historia escolar');
  archivo.hitos.at(-1).historia=servicio.id;
  for(const h of archivo.hitos)if(['titulo44','aspirante31','gaceta36','escuela43','escalafon54','reingreso61'].includes(h.fuente)){
    h.historia=servicio.id;
    if(h.fuente==='escalafon54')h.otras=['ascenso54'];
  }
  servicio.carrera=[
    ['1924–1925','La escuela antes de don Juan','La primera plaza de Los Espinos era para una maestra. El anuncio de 1925 cuenta 577 habitantes en el lugar.','espinos24 espinos25'],
    ['1930–1931','Dos días después de cumplir veintiún años','El asiento 133 de la lista definitiva de 1944 repite las dos fechas de la de 1942. Bibiano nació el 1 de diciembre de 1909 y obtuvo el título el 3 de diciembre de 1930. En mayo de 1931 ya figuraba entre los admitidos a las oposiciones libres.','titulo44 aspirante31'],
    ['1935–1936','El segundo nombre de Las Palmas','La Gaceta de marzo de 1936 lo sitúa entre los maestros propuestos para ocupar plaza tras los cursillos de selección de 1935.','gaceta36'],
    ['1940','El maestro y el juzgado','En agosto un anuncio de apertura de expediente lo describe como maestro nacional, casado, natural y vecino de San Nicolás. Tenía treinta años.','expediente40'],
    ['1943','La misma escuela en dos columnas','En el concurso de traslados de 1943, Los Espinos era tanto la escuela de procedencia de Bibiano como su destino provisional. La puntuación total fue de 4,91082.','escuela43'],
    ['1954','Un ascenso con efecto desde enero','El 4.612 indica el orden de la lista. El 15.079 es el número de escalafón. Para la quinta categoría, la orden fijaba 15.500 pesetas anuales y dos pagas extraordinarias.','escalafon54'],
    ['1958–1959','Otro nombre en Los Espinos','El cronista sitúa en 1958 el cambio de destino de don Juan. En el verano de 1959, la unitaria de Los Espinos aparece adjudicada a Santiago Sosa Pérez, que venía de Gáldar. Esta vez el nombre de don Juan desaparece de la fila. ¿Adónde fue después de Los Espinos?','escuela59'],
    ['1961','El número 28.662 bis','Bibiano figura en Las Palmas con el número 28.662 bis. Junto al nuevo sueldo de 27.600 pesetas se lee «reingresado». El 6 de septiembre corresponde a la vacante de sueldo. El asiento deja abierta la fecha de su vuelta y el nombre de la escuela.','reingreso61']
  ];
  // Los inventarios identifican series y colecciones, no expedientes individuales.
  const archivosMaestro=[
    ["parroquiaSanN","bibiano donPedro doloresO","San Nicolás de Tolentino","Los libros parroquiales de La Aldea","Guía de los archivos de la Iglesia en España · Diócesis de Canarias · pág. 9","El inventario indica que los bautismos y los matrimonios comienzan en 1742 y las defunciones en 1743. El registro de diciembre de 1909 permitiría cotejar la filiación de Bibiano si se conserva el asiento.","https://archivisticayarchivos.wordpress.com/wp-content/uploads/2012/11/dic3b3cesisdecanarias.pdf#page=9"],
    ["registroAldea","bibiano donPedro doloresO","Registro Civil · Gran Canaria","La oficina de La Aldea de San Nicolás","Gobierno de Canarias · Directorio de registros civiles","El directorio identifica el Registro Civil del Juzgado de Paz de La Aldea. El dato de partida es el nacimiento de Bibiano Sánchez Ojeda el 1 de diciembre de 1909.","https://www.gobiernodecanarias.org/justicia/registrocivil/RegistroCivilCercano/GranCanaria/"],
    ["archivoDiocesano","bibiano donPedro doloresO","Diócesis de Canarias","Archivo Histórico Diocesano de Las Palmas","Diócesis de Canarias · Archivos","Contacto, normas y solicitud de cita para consultar los fondos. Falta determinar si custodia el libro del año de nacimiento de Bibiano o si permanece en la parroquia.","https://www.diocesisdecanarias.es/es/archivos-diocesanos"],
    ["indiceNormal","bibiano","Escuela Normal · 1853–1931","Los siete libros de registro de la Escuela Normal","Archivo Universitario de la ULPGC · ES 35017 AULPGC / EN-3-3.4","Los registros del alumnado cubren el año del título de Bibiano. Pueden orientar la búsqueda de su expediente de estudios.","https://archivo.ulpgc.es/index.php/en-3-4"],
    ["alumnosNormal","bibiano","Escuela Normal · 1853–1989","Los expedientes de estudios de Magisterio","Archivo Universitario de la ULPGC · ES 35017 AULPGC / EN-3-3.5","La serie de la Escuela Normal de Maestros de Las Palmas reúne 361 cajas de expedientes de alumnado. El inventario no individualiza un expediente de Bibiano.","https://archivo.ulpgc.es/index.php/en-3-5"],
    ["hojasDocentes","bibiano","Dirección Territorial de Educación","La hoja de servicios y los destinos de Primaria","Gobierno de Canarias · Personal Docente","La sección tramita hojas de servicios, tomas de posesión y ceses. Es la primera vía para averiguar dónde quedó el expediente de personal de Bibiano.","https://www.gobiernodecanarias.org/educacion/web/contacto/datos_consejeria/direcciones_territoriales_insulares/servicios_direcciones_territoriales/index.html"],
    ["direccionLP","bibiano","Las Palmas · Educación","Personal Docente de Las Palmas","Gobierno de Canarias · Directorio de Educación","La Dirección Territorial publica los datos de contacto de la sección competente en Las Palmas.","https://www.gobiernodecanarias.org/educacion/web/contacto/datos_consejeria/direcciones_territoriales_insulares/"],
    ["agaMaestros","bibiano","Depuración del Magisterio","El inventario nominal de maestros nacionales","Archivo General de la Administración · IDD (05)001.030","La descripción del inventario permite buscar expedientes de depuración por nombre, provincia y localidad. El código corresponde al inventario general.","https://www.cultura.gob.es/cultura/areas/archivos/mc/archivos/aga/consultas-e-investigacion/consultas-frecuentes/depuracion.html"],
    ["politicasLP","bibiano","Tribunal Regional de Las Palmas","Los expedientes de responsabilidades políticas","Censo-Guía de Archivos · ES.35016.AHPLP/21","El código corresponde al fondo del Tribunal Regional en el Archivo Histórico Provincial de Las Palmas. El edicto de 1940 es colectivo y la numeración al pie no identifica por sí sola el expediente de Bibiano.","https://censoarchivos.cultura.gob.es/CensoGuia/fondoDetail.htm?id=91778"],
    ["indiceEscalafon","bibiano","Las Palmas · Documentos impresos","El boletín del Ministerio en el archivo provincial","Archivo Histórico Provincial de Las Palmas · 3.1 · Inventario 413","La colección del Boletín Oficial del Ministerio de Educación Nacional abarca 1957–1981. El número 413 identifica la colección. Hay que comprobar las entregas del escalafón y sus suplementos.","https://www.gobiernodecanarias.org/cultura/archivo_historico_lp/fondos/"],
    ["escalas58","bibiano","Escalafones de 1958 y 1960","Las listas de maestros que precedieron al cambio","BOE · 9 ene 1961 · pág. 344","La orden de 29 de diciembre de 1960 remite a las listas cerradas el 1 de enero de 1958 y publicadas en los números 57 a 79 del boletín ministerial de 1959. Ordena la publicación del escalafón de 1960.","https://www.boe.es/boe/dias/1961/01/09/pdfs/A00342-00344.pdf#page=3"],
    ["escalas62","bibiano","Escalafón de 1962","Cómo localizar el escalafón siguiente","BOE · 9 oct 1962 · pág. 14215","El escalafón cerrado a 1 de enero de 1962 se publicó en el boletín ministerial del 10 de mayo. Es una fecha de búsqueda para comparar con la lista de 1960.","https://www.boe.es/boe/dias/1962/10/09/pdfs/A14215-14215.pdf#page=1"],
    ["escuela59","bibiano","Los Espinos · 1959","El concurso de traslados del curso siguiente","BOE · 14 ago 1959 · págs. 10948 y 10954","La cuarta relación de nuevos destinos adjudica la unitaria de Los Espinos a Santiago Sosa Pérez, procedente de Gáldar. La fila identifica a ese maestro. El nuevo destino de Bibiano queda abierto.","https://www.boe.es/gazeta/dias/1959/08/14/pdfs/BOE-1959-194.pdf#page=10"],
    ["fondosMuseo","bibiano lidia josePedro","La Aldea · Archivo fotográfico","El álbum familiar y el Museo de la Escuela","Inventario de Fondos y Colecciones de Fotografía de Canarias · pág. 1","El Proyecto Cultural de Desarrollo Comunitario de La Aldea conserva colecciones familiares y del Museo de la Escuela. La ficha identifica como responsable a José Pedro Suárez Espino. El catálogo no enumera retratos de Bibiano.","https://ifcanarias.com/files/gran-canaria/archivo-del-proyecto-cultural--de-desarrollo-comunitario-la-aldea.pdf#page=1"]
  ];
  for(const ficha of archivosMaestro)referenciaServicio(...ficha);
  historiaDe('sancion').fuentes.push('politicasLP','agaMaestros','escuela59');
  historiaDe('dolores').fuentes.push('parroquiaSanN','registroAldea','archivoDiocesano');
  historiaDe('vivos').fuentes.push('fondosMuseo');
  historiaDe('sancion').parrafos.splice(2,0,'Al final del pasaje sobre Bibiano, el cronista dejó una llamada a pie de página. La nota 4 de la página 40 remite a la sentencia 216 de 1941 del Tribunal Regional de Responsabilidades Políticas de Las Palmas. La cita da un número que se puede seguir en el archivo. Para saber a quién se refiere la sentencia y qué resolvió el tribunal hace falta leer el original.');
  servicio.consultas=[
    ['La familia de Bibiano','Pedro Sánchez y María Dolores Ojeda son los nombres que recuerda la familia. En la partida de nacimiento o de bautismo de diciembre de 1909 buscamos los apellidos completos de los dos y los nombres de los abuelos.','hermanosS titulo44 registroAldea parroquiaSanN archivoDiocesano'],
    ['La hoja de servicios','La sección de Personal Docente de Las Palmas puede orientar la búsqueda del historial de destinos. En la Escuela Normal hay otra pista, el registro de los años en que Bibiano estudió Magisterio.','hojasDocentes direccionLP indiceNormal alumnosNormal'],
    ['El cambio de escuela de 1958','La colección 413 del archivo provincial permite buscar los escalafones de 1958, 1960 y 1962. El BOE remite al boletín del Ministerio de 26 de enero de 1961. El número de Bibiano es el 28.662 bis.','indiceEscalafon escalas58 reingreso61 escalas62 escuela59'],
    ['Dos procedimientos distintos','Una orden de abril de 1940, reproducida en Escuela Azul, habla de dos años de inhabilitación. El pie de la foto publicada por el Gobierno de Canarias dice cinco. Para averiguar el tiempo de separación hay que cotejar la resolución docente y las fechas de cese y regreso. La sentencia 216 de 1941 citada en la nota 4 del cronista pertenece a otra vía, la de responsabilidades políticas. Su titular y el fallo siguen por comprobar.','depura doc49 negrinDepura negrinFete agaMaestros expediente40 espinos politicasLP'],
    ['El álbum de la escuela','Diego identificó a su abuelo y a su bisabuelo en la foto de los maestros. El archivo del Proyecto Comunitario de La Aldea conserva una colección del Museo de la Escuela.','fotoMaestros fondosMuseo']
  ];
  hito(1959,0,'Una nueva adjudicación en Los Espinos','El 14 de agosto el BOE publica el destino de Santiago Sosa Pérez en la unitaria. El dato es posterior al cambio de escuela que el cronista atribuye a Bibiano.','bibiano','aldea','escuela59','pueblo','Historia escolar');
  archivo.hitos.at(-1).historia=servicio.id;
  relato('padresBibiano','Pedro y María Dolores, los padres de Papá Juan','La Aldea · Los Sánchez Ojeda','ermita-aldea charca','donPedro doloresO bibiano antonioS pedroO marcos vicente anaMari marilola pedroS','hermanosS nombresCasa casaAldea dosAnos alumno titulo44 registroAldea parroquiaSanN archivoDiocesano molinoLadera ermitaFoto pepito consejos pedro38',[
    'En casa de Bibiano Sánchez Ojeda y Faustina Ramos León, los nombres de los abuelos volvieron a oírse cuando nacieron los nietos. A la primera hija, Mari Lola, le pusieron María Dolores por su abuela María Dolores Ojeda. Pedro Alfonso Sánchez Ramos llevaba el nombre de su abuelo Pedro Sánchez y de su tío Pedro Sánchez Ojeda.',
    'Ana María Sánchez Ramos conoció bien a su abuela. Vivió con ella dos años en La Isleta y, cuando recuerda la casa de La Aldea, todavía habla del olor a romero de las sábanas. Su padre pasaba temporadas allí cuando iba al almacén de tomates.',
    'En casa se hablaba de cuatro hermanos. Bibiano era el mayor. Pedro Sánchez Ojeda se ocupó de la exportación, Vicente Sánchez Ojeda vivió en Las Palmas y Marcos Sánchez Ojeda, el pequeño, vendió los tomates en Londres. En La Aldea, a Marcos lo llamaban Pepito.',
    'A Francisco Suárez Moreno, alumno de Bibiano, le debemos el nombre de otro hermano. En una excursión de 1958, el maestro que sustituía a Bibiano prohibió a los niños bañarse en El Charco. Al evocar aquella mañana, Francisco contó que allí había muerto Antonio Sánchez, hermano de su maestro.',
    'El 10 de agosto de 1920, los niños de dos familias habían llevado una burra a la orilla para recoger hierba. Antonio entró en el agua y se ahogó. Tenía cinco años. A Bibiano todavía le faltaban unos meses para cumplir once.',
    'En ese pasaje Francisco nombra a las familias de Pedro Segura Almeida y de Pedro Sánchez Rodríguez. ¿Era este último el padre de Bibiano? La crónica da el nombre de Antonio y el de su hermano, pero deja sin decir de quién era hijo.',
    'En La Ladera había además dos molinos de viento muy cerca el uno del otro. Un inventario cuenta que los hijos de un Pedro Sánchez Rodríguez explotaron uno de ellos hasta mediados de los años cincuenta. El texto deja a los hijos sin nombrar. La historia de ese molino y la de la familia se cruzan, por ahora, en un nombre.',
    'Hay dos fechas para buscar los apellidos de Pedro y María Dolores en los libros de La Aldea. El 1 de diciembre de 1909 nació Bibiano. Casi once años después, el 10 de agosto de 1920, murió Antonio. Si los dos asientos recogen los nombres de los padres, podremos leerlos juntos.'
  ],'Los nombres de los padres proceden de la memoria familiar. La mención de Pedro Sánchez Rodríguez se conserva como pista. El registro de nacimiento y el de bautismo de Bibiano permitirían cotejar la filiación y, en su caso, remontarse a sus abuelos. La foto de la ermita corresponde al pueblo de aquella época y la de El Charco es de 2015.');
  const padresBibiano=historiaDe('padresBibiano');
  documento('archivoAPSNT','padresBibiano','bibiano donPedro doloresO antonioS','registro','San Nicolás de Tolentino · La Aldea','El archivo parroquial de San Nicolás de Tolentino','Ministerio de Cultura · Censo-Guía · ES. 35020. APSNT','El código identifica el archivo parroquial. Falta averiguar dónde se conservan hoy los libros de bautismos de 1909 y de entierros de 1920.','https://censoarchivos.cultura.gob.es/CensoGuia/archivodetail.htm?id=56942');
  documento('molinosVecinos','padresBibiano','donPedro','registro','La Ladera · siglo XX','Dos molinos de viento en La Ladera','Manuel Poggio Capote y Antonio Lorenzo Tena · Revista de Folklore, n.º 402 · 2015','En el apartado sobre La Aldea de San Nicolás se describen dos molinos vecinos. Uno pasó a los hijos de Pedro Sánchez Rodríguez. Sus nombres no figuran en el inventario.','https://www.funjdiaz.net/folklore/07ficha.php?ID=4023');
  historiaDe('molino').fuentes.push('molinosVecinos');
  historiaDe('dolores').fuentes.push('archivoAPSNT');
  P.donPedro.fuentes.push('alumno','pedro38');
  P.antonioS.fuentes.push('registroAldea','parroquiaSanN');
  const noticiaAntonio=archivo.documentos.find(d=>d.ref==='alumno');
  noticiaAntonio.personas.push('antonioS','donPedro');
  noticiaAntonio.nota='El antiguo alumno identifica a Bibiano al principio del relato. En el pasaje sobre el baño en El Charco recuerda a Antonio, hermano del maestro, y menciona a las familias de Pedro Segura Almeida y Pedro Sánchez Rodríguez.';
  archivo.fuentes.alumno[2]+=' En la orilla se habían reunido niños de las familias de Pedro Segura Almeida y Pedro Sánchez Rodríguez.';
  servicio.fuentes.push('archivoAPSNT');
  servicio.consultas[0][1]+=' Otra pista es la defunción de Antonio Sánchez, hermano del maestro, el 10 de agosto de 1920.';
  servicio.consultas[0][2]+=' alumno archivoAPSNT';
  documento('guiaZorLP','padresBibiano','bibiano','registro','Las Palmas · Reclutamiento','El fondo de la zona de reclutamiento de Las Palmas','Archivo General Militar de Guadalajara · cuadro de clasificación de julio de 2022 · pág. 13','El apartado 2.2.35 abarca de 1880 a 2000. La guía describe el conjunto del fondo, sin individualizar a Bibiano.','https://patrimoniocultural.defensa.gob.es/sites/default/files/2022-11/01_agmg_cuadro_c__h_y_fondos_julio_2022.pdf#page=13');
  documento('reemplazo1909','padresBibiano','bibiano','registro','Quintas · 1909 y 1930','Cómo se agrupaba a los nacidos en 1909','Archivo Municipal de Marbella · cuaderno estadístico de revistas anuales · instrucciones','Las instrucciones impresas del modelo B 79 vinculan a los nacidos en 1909 con el reemplazo de 1930. El impreso ayuda a determinar el año de búsqueda y no contiene un asiento personal de Bibiano.','https://archivo.marbella.es/images/media/attachments/fondo-historico/4-servicios/4-07-asuntos-militares/4-07-06-servicios-revistas/caja-551/661_4-07-06-ammb-551-01/AMMB_551_01_1_de_3.pdf#page=14');
  documento('tropaLasPalmas','padresBibiano','bibiano','registro','Las Palmas · índice parcial','El índice de Las Palmas procedente de Segovia','Archivo General Militar de Guadalajara · ES.191305.AGMG/2.2.35 · junio de 2020','En el índice de estas 69 cajas, Sánchez Morales va seguido de Sánchez Peña. No se localizó a Bibiano Sánchez Ojeda. La relación de Artillería llega al reemplazo de 1919 y la de Ingenieros al de 1930. El resultado solo se refiere a esta parte del fondo.','https://patrimoniocultural.defensa.gob.es/sites/default/files/2023-04/011_2.2.35%20ZOR.%20Las%20Palmas%20%28AGMS%29.%20Web.pdf#page=2');
  servicio.fuentes.push('guiaZorLP','reemplazo1909','tropaLasPalmas');
  servicio.consultas.splice(1,0,['Otra pista sobre los padres','El año de nacimiento de Bibiano orienta la búsqueda hacia el reemplazo de 1930. El índice de Artillería e Ingenieros de Las Palmas procedente de Segovia no incluye su nombre. Queda por comprobar el resto del fondo de reclutamiento.','reemplazo1909 guiaZorLP tropaLasPalmas']);
  padresBibiano.nota+=' En los índices de reclutamiento se buscó otra posible fuente de filiación. El índice parcial de Las Palmas procedente de Segovia no da una coincidencia. El fondo general abarca más unidades.';
  const publicacionesLocales=[
    ["toponimiaFotos","servicios","bibiano donPedro doloresO pedroO marcos faustina","foto","La Aldea · imágenes de contexto","La Aldea, la plaza y los cultivos","Francisco Suárez Moreno · BienMeSabe n.º 121 · 10 sep 2006","El artículo sobre los nombres del municipio reúne vistas de la población, la iglesia en fiestas, un molino y un rebaño en la zona de cultivo.","https://www.bienmesabe.org/noticia/2006/Septiembre/la-toponimia-historica-y-vicisitudes-del-nombre-de-la-aldea-de-san-nicolas"],
    ["ermitaFoto","fiestas","juan ramos bibiano doloresO donPedro","foto","La Aldea · principios del siglo XX","La ermita que conocieron los mayores","Francisco Suárez Moreno · BienMeSabe n.º 97 · 26 mar 2006","Una comitiva a la salida de la antigua ermita de San Nicolás. La imagen sitúa la plaza en la época de Juan León Llarena.","https://www.bienmesabe.org/noticia/2006/Marzo/breve-historia-de-la-aldea-de-san-nicolas-i"],
    ["pastorFoto","cartero","bibiano faustina","foto","Andén Verde · 1951–1952","El pastor de Las Arenas en los cantiles","Francisco Suárez Moreno · BienMeSabe n.º 195 · 8 feb 2008","El pie identifica el cortijo de Las Arenas y fecha la foto en 1951–1952. El pastor sostiene un garrote junto al precipicio.","https://www.bienmesabe.org/noticia/2008/Febrero/la-tradicion-ganadera-en-la-aldea"],
    ["museoRancho","panderos","juan lidia josePedro","foto","La Aldea · Museo de la Música","El rincón del Rancho de Ánimas","Francisco Suárez Moreno · BienMeSabe n.º 291 · 7 dic 2009","El cronista documenta la recuperación del Rancho en 1991 y el encuentro de diciembre de 1992. En la fotografía se conservan los instrumentos en el museo.","https://www.bienmesabe.org/noticia/2009/Diciembre/el-culto-a-la-muerte-y-los-ranchos-de-animas-en-la-sociedad-tradicional-de-gran-canaria-y-ii"],
    ["perfilJazz26","pianos","rayko","foto","Teatro Guiniguada · 2026","Rayko León y su sexteto en el Guiniguada","Redacción · BienMeSabe n.º 1146 · 27 abr 2026","Retrato del pianista. La semblanza recoge también su docencia y su trabajo de acompañamiento al piano en el Conservatorio Profesional de Música de Las Palmas.","https://www.bienmesabe.org/noticia/2026/abril/rayko-leon-celebra-el-dia-internacional-del-jazz"],
    ["nestorRed","pianos","nestor","registro","Perfil profesional","Néstor José León Ojeda en LinkedIn","LinkedIn · Perfil público","El nombre completo, la referencia a la Universidad de Las Palmas de Gran Canaria y la enseñanza del acordeón coinciden con la trayectoria de Néstor.","https://es.linkedin.com/in/n%C3%A9stor-jos%C3%A9-le%C3%B3n-ojeda-45152545"],
    ["nestorLibros","pianos","nestor","registro","Libros · 2012–2014","Los libros de Néstor José León Ojeda","Apple Books · Catálogo de autor","El catálogo reúne sus libros sobre Silvio Rodríguez y Pablo Milanés, además de Musicoterapia. Las fechas son las de estas ediciones digitales.","https://books.apple.com/mx/author/n%C3%A9stor-jos%C3%A9-le%C3%B3n-ojeda/id569265774"],
    ["nestorJornada","pianos","nestor","registro","Universidad · octubre de 2004","Profesor de Didácticas Especiales","ULPGC · Programa de jornadas · 22 oct 2004","En el programa de la Universidad de Las Palmas de Gran Canaria, Néstor José León Ojeda figura como profesor de Didácticas Especiales.","https://www.ulpgc.es/sites/default/files/ArchivosULPGC/actosacademicos/file00020168.pdf#page=1"],
    ["arreglosBanda","pianos","padreLeon nestor rayko","registro","Repertorio de la banda · pág. 51","Dos obras de Miguel en la banda de su hijo","Francisco Suárez Moreno · Aires de La Aldea · 2021 · pág. 51","El repertorio atribuye a Néstor J. León la adaptación para banda de Aldea de San Nicolás y Playa de La Aldea, de su padre Miguel León Martín.","https://www.bienmesabe.org/uploads/publicaciones/libro_banda_musica/libro.pdf#page=51"],
    ["rtvcOrigenes","vivos","lidia josePedro","registro","La Aldea · marzo de 2025","Los dos maestros en Orígenes","RTVC · Televisión Canaria · 20 mar 2025","La presentación del programa anuncia una conversación de José Manuel Ramos con Lidia Sánchez y José Pedro Suárez Espino sobre la historia del Proyecto Comunitario.","https://rtvc.es/origenes-jose-manuel-ramos-desde-la-aldea-de-san-nicolas/"],
    ["primerasGalas","felix","felix pepeO ventura","voz","La Aldea · recuerdos de 1950–1951","Paco Ventura y la primera Subida de la Rama","Francisco Suárez Moreno · Actas del III Congreso Internacional de la Bajada de la Virgen · 2023 · págs. 595–596","En una entrevista de 2004, Francisco Valencia del Pino recordó a Paco Ventura, Pepe Ojeda y Félix Ojeda. El pasaje no precisa los parentescos entre quienes compartieron la fiesta.","https://dialnet.unirioja.es/descarga/articulo/9045907.pdf#page=17"]
  ];
  for(const ficha of publicacionesLocales)documento(...ficha);
  const albumLocal=[
    ["aldea-panoramica","toponimiaFotos","servicios","El casco de La Aldea entre cultivos","Sin fecha","Una vista antigua del valle y de las primeras calles del casco. El artículo se publicó en 2006.","De época","bibiano donPedro doloresO"],
    ["aldea-fiestas-plaza","toponimiaFotos","servicios","La plaza en fiestas","Publicada en 2006","Las calles del casco, con banderines ante la iglesia de San Nicolás.","Del lugar","bibiano faustina"],
    ["molino-aldea","toponimiaFotos","servicios","Un molino en el valle","Publicada en 2006","Una torre de piedra entre bancales. El pie de la publicación deja sin identificar el molino y su propietario.","Del lugar","bibiano donPedro"],
    ["rebanos-tomates","toponimiaFotos","servicios","Tomates para el rebaño","Publicada en 2006","Un rebaño come tomates por encima del caserío. Al fondo se distingue el Teide.","Del lugar","bibiano pedroO marcos donPedro"],
    ["ermita-aldea","ermitaFoto","fiestas","La antigua ermita de San Nicolás","Principios del siglo XX","Salida de una comitiva en la plaza. Es la época en la que Juan León Llarena era párroco del pueblo.","De época","juan ramos bibiano doloresO donPedro"],
    ["pastor-arenas","pastorFoto","cartero","Con el garrote por el Andén Verde","1951–1952","Un pastor del cortijo de Las Arenas en los cantiles del Andén Verde. Es otra escena del camino que Papá Juan recorría con el cartero.","De época","bibiano faustina"],
    ["rayko-guiniguada","perfilJazz26","pianos","Rayko León","Publicada en 2026","Retrato que acompaña el anuncio de la actuación de su sexteto en el Teatro Guiniguada.","Retrato","rayko"],
    ["rancho-museo","museoRancho","panderos","Los instrumentos del Rancho de Ánimas","Publicada en 2009","El rincón del Rancho en el Museo de la Música de La Aldea, con los panderos que acompañaban las coplas.","Del lugar","juan lidia josePedro"],
    ["rayko-ivan","familiaMusical","pianos","Iván Montesdeoca y Rayko León","Publicada en 2010","El cantante y el pianista en la reseña de su colaboración en el disco Eternamente.","Retrato","rayko"]
  ];
  for(const [id,ref,historia,titulo,fecha,texto,tipo,ids] of albumLocal){
    const h=historiaDe(historia);
    imagenPublicada(id+'.jpg',ref,'Artículo original',historia,titulo,fecha,'BienMeSabe · Fotografía sin firma individual',texto,tipo);
    archivo.fotos[id].licencia='CC BY-NC 4.0';
    h.fotos.push(id);
    for(const ruta of ids.split(' '))P[ruta].fotos.push(id);
  }
  archivo.anden.splice(1,0,'pastor-arenas');
  P.rayko.retrato='rayko-guiniguada';
  P.rayko.fotos=['rayko-guiniguada','rayko-ivan',...P.rayko.fotos.filter(id=>!id.startsWith('rayko-'))];
  P.rayko.biografia+=' En 2026 compaginaba los conciertos con las clases y el acompañamiento al piano en el Conservatorio Profesional de Música de Las Palmas.';
  P.nestor.enlaces.unshift(['nestorRed','LinkedIn'],['nestorLibros','Sus libros en Apple Books']);
  P.nestor.biografia+=' Para la banda adaptó dos obras de su padre, Aldea de San Nicolás y Playa de La Aldea. También publicó libros sobre Silvio Rodríguez, Pablo Milanés y musicoterapia.';
  for(const id of ['lidia','josePedro']) (P[id].enlaces??=[]).push(['rtvcOrigenes','La entrevista de Orígenes · RTVC']);
  const mostrarEnRelato=(historia,id)=>{
    const fotos=historiaDe(historia).fotos;
    fotos.splice(fotos.indexOf(id),1);
    fotos.splice(1,0,id);
  };
  mostrarEnRelato('servicios','aldea-panoramica');
  mostrarEnRelato('fiestas','ermita-aldea');
  mostrarEnRelato('panderos','rancho-museo');
  mostrarEnRelato('cartero','pastor-arenas');
  historiaDe('cartero').parrafos.splice(2,0,'En otra foto de este camino se ve a un pastor que se apoya en un largo garrote, con el mar al fondo. Venía del cortijo de Las Arenas. La imagen, tomada en 1951 o 1952, da una idea de lo que suponía moverse por aquellos cantiles.');
  historiaDe('panderos').parrafos.push('El Rancho de La Aldea volvió a reunirse en 1991. En diciembre del año siguiente llegaron al pueblo otros ranchos de Canarias para un primer encuentro. Los instrumentos de la ronda tienen hoy su rincón en el Museo de la Música.');
  historiaDe('pianos').parrafos.push('En la página 51 del repertorio de la banda se leen dos veces juntos los nombres de padre e hijo. Miguel León Martín compuso Aldea de San Nicolás y Playa de La Aldea. Néstor preparó las dos para que las tocara la banda. Años después, Rayko volvió a la música de su abuelo al piano.',
    'En 2010 Rayko apareció junto a Iván Montesdeoca en la reseña de Eternamente. En 2026, al anunciarse el concierto de su sexteto en el Teatro Guiniguada, seguía repartiendo el tiempo entre los ensayos, el estudio y las aulas del conservatorio.');
  historiaDe('pianos').ilustraciones=['rayko-guiniguada','rayko-ivan'];
  historiaDe('vivos').parrafos.push('En marzo de 2025, Televisión Canaria presentó a Lidia Sánchez y José Pedro Suárez Espino como invitados de Orígenes. El programa de José Manuel Ramos volvía sobre los más de cuarenta años del Proyecto Comunitario en el pueblo.');
  historiaDe('felix').fuentes.push('galasLeon');
  P.felix.fuentes.push('galasLeon');
  historiaDe('felix').parrafos.push('Entre los nombres de las galas del Charco aparecen Carlín y Benjamín Ojeda. Néstor León los recuerda como hijos de Félix, el dueño del Bar de La Plaza. Aquel nombre convive en las crónicas con el del cafetín de Alfonso XIII y con el de otro bar, el Ojeda de la calle Real.');
  historiaDe('felix').nota='El plano comercial distingue el Cafetín de Félix Ojeda del Bar Ojeda. Está pendiente averiguar si el Félix al que se refiere Néstor era también el padre de Juan Ojeda Valencia. Los nombres de la entrevista sobre la Rama se conservan como pistas, sin atribuirles un parentesco.';
  historiaDe('fiestas').parrafos.push('Al recordar la primera Subida de la Rama, Francisco Valencia del Pino calculaba que habría sido en 1950 o 1951. Atribuía la idea a Paco Ventura. Mencionó a Pepe Ojeda y a Félix Ojeda, y se acordó del clarinete y los platillos. Subieron hasta la Montañeta y regresaron por Los Cardones. Cuando cayó la noche tuvieron que encender teas.');
  historiaDe('fiestas').fuentes.push('primerasGalas');
  hito(1991,0,'Vuelve el Rancho de Ánimas','El grupo de La Aldea retomó sus rondas. Al año siguiente el pueblo acogió un encuentro de ranchos canarios.','juan lidia josePedro','aldea','museoRancho','rancho-museo','Historia local');
  archivo.hitos.at(-1).historia='panderos';
  hito(2025,0,'Dos maestros en Orígenes','RTVC anunció una conversación con Lidia y José Pedro sobre la historia del Proyecto Comunitario.','lidia josePedro','aldea','rtvcOrigenes','ganania','Programación de RTVC');
  archivo.hitos.at(-1).historia='vivos';
  hito(2026,0,'El sexteto de Rayko en el Guiniguada','La prensa musical recoge el programa del Día Internacional del Jazz y la trayectoria de Rayko León como pianista y profesor.','rayko','palmas','perfilJazz26','rayko-guiniguada','Programa de concierto');
  archivo.hitos.at(-1).historia='pianos';

  // Los Espinos. Las fotografías del paisaje tienen su propia fecha y procedencia.
  for(const [id,titulo,fecha,autor,nota,licencia,enlace] of [
    ['inagua-ojeda','Un pino centenario en Ojeda','16 dic 2014','Juan Carlos Morata Martín','El pinar de Ojeda, en la reserva de Inagua. Pepito recordaba las vigas de tea de la casa familiar.','CC BY-SA 3.0 ES','https://commons.wikimedia.org/wiki/File:Ojeda_-_Pino_centenario.JPG'],
    ['inagua-agua','El agua entre los riscos de Ojeda','10 dic 2014','Juan Carlos Morata Martín','La cascada de Ojeda, en la reserva de Inagua. En sus excursiones, Pepito y sus amigos buscaban agua en un barranco. La fotografía muestra el paisaje de la reserva.','CC BY-SA 3.0 ES','https://commons.wikimedia.org/wiki/File:Ojeda_-_El_principal_ingrediente_de_la_vida.JPG'],
    ['orilla-aldea','El Charco y la orilla del mar','7 jul 2012','Jarek Prokop','El agua de El Charco junto a la playa de La Aldea. La fotografía se tomó noventa y dos años después del verano en que murió Antonio.','CC BY 3.0','https://commons.wikimedia.org/wiki/File:Playa_La_Aldea_V_(GPS)_-_panoramio.jpg']
  ]){
    originales[id]=enlace;
    foto(id,titulo,fecha,autor,nota,licencia,'Del lugar');
  }
  for(const id of ['marcos','donPedro'])P[id].fotos.push('inagua-ojeda','inagua-agua');
  P.antonioS.fotos.unshift('orilla-aldea');
  P.bibiano.fotos.push('orilla-aldea');
  relato('antonioCharco','Antonio, el hermano pequeño de Papá Juan','El Charco · 10 de agosto de 1920','orilla-aldea charca','antonioS bibiano','alumno alumnoCronista titulo44 archivoAPSNT registroAldea parroquiaSanN',[
    'Los niños habían llevado una burra a El Charco. Allí había crecido hierba en abundancia y habían ido a recogerla. Entre ellos iba Antonio Sánchez, hermano de Bibiano. Tenía cinco años.',
    'Era el 10 de agosto de 1920. Pasado el mediodía, Antonio entró en el agua para refrescarse. Nadó hasta el centro de El Charco. Los demás niños lo vieron agitar los brazos. No pudieron salvarlo.',
    'Bibiano tenía entonces diez años. En casa acabarían llamándolo Papá Juan. En la escuela de Los Espinos, donde muchos años después enseñó a leer y a escribir, era don Juan Sánchez.',
    'En 1958, una mañana de excursión, los alumnos de aquella escuela volvieron a la orilla. El maestro que sustituía a don Juan les dejó jugar entre los tarahales. Bañarse en El Charco estaba prohibido.',
    'Uno de los niños de la excursión se llamaba Francisco Suárez Moreno. De mayor se hizo maestro y cronista de La Aldea. Al escribir lo que recordaba de aquel día de 1958, dejó también escrito el nombre del hermano de su maestro.',
    'Francisco cuenta que en 1920 habían ido a buscar hierba los niños de dos familias, la de Pedro Segura Almeida y la de Pedro Sánchez Rodríguez. De Antonio da un solo apellido.'
  ],'El relato procede de Las Manchas del Charco, publicado en 2006. El autor fue alumno de Bibiano. El accidente ocurrió décadas antes de aquella excursión. La inscripción de defunción aún no se ha localizado. Las fotografías muestran el lugar en fechas distintas.');
  const antonioCharco=historiaDe('antonioCharco');
  antonioCharco.acceso='alumno';
  P.antonioS.biografia='Antonio Sánchez era hermano de Bibiano Sánchez Ojeda, Papá Juan. El 10 de agosto de 1920, con cinco años, murió ahogado en El Charco. Había ido a recoger hierba con otros niños. Sabemos su nombre por un alumno de Bibiano, el cronista Francisco Suárez Moreno.';
  P.antonioS.alias+=' · El Charco · Las Manchas · 1920';
  archivo.hitos.find(h=>h.fuente==='alumno'&&h.ids.includes('antonioS')).historia='antonioCharco';
  documento('charcoTresEpocas','antonioCharco','antonioS bibiano','foto','La Marciega · c. 1900, c. 1928 y 1971','El Charco antes y después de 1920','Francisco Suárez Moreno y Amanhuy Suárez Pérez · Guía de La Marciega · pág. 40','La vista superior es anterior a la pesca. Abajo, la de la izquierda se fecha hacia 1928. En la de 1971 la fiesta ya se celebraba en una charca artificial. Créditos de FEDAC, Archivo Tyldet y Paco Rivero.','https://www.bienmesabe.org/uploads/publicaciones/GUIA-PATRIMONIO-LA-MARCIEGA-A-LA-MAR-20-6754a8cfe865a.pdf#page=42');
  documento('charcoVeinte','antonioCharco','antonioS bibiano','foto','La Aldea · años veinte','La pesca en El Charco hacia 1926','Programa de fiestas de La Aldea · 2018 · págs. 8 y 11','Imagen del álbum Suárez Hernández, cedida por Tyldet. Los autores proponen hacia 1926 y, con cautela, la posible autoría de Teodor Maisch. Es una fiesta, no una imagen del suceso.','https://laaldeasanicolas.es/wp-content/uploads/2018/programa2018.pdf#page=8');
  documento('cementerioLlanos','antonioCharco','antonioS','foto','Los Llanos · 1861–1929','El cementerio que conocieron los vecinos de La Aldea','Francisco Suárez Moreno · La muerte en la sociedad tradicional · pág. 183','La recreación del recinto y una vista de 1925–1927 sitúan el antiguo camposanto. La página no señala la sepultura de Antonio.','https://www.bienmesabe.org/uploads/publicaciones/libro_muerte_sociedad_tradicional.pdf#page=185');
  documento('defuncionesAPSNT','antonioCharco','antonioS donPedro doloresO','registro','San Nicolás de Tolentino · Archivo parroquial','Los libros de defunciones de San Nicolás','Francisco Suárez Moreno · La muerte en la sociedad tradicional · pág. 250','El autor enumera varios libros de defunciones del archivo parroquial de San Nicolás de Tolentino y distingue el archivo del Juzgado de Paz. La relación no especifica el tomo de 1920.','https://www.bienmesabe.org/uploads/publicaciones/libro_muerte_sociedad_tradicional.pdf#page=252');
  documento('inscripcion1870','antonioCharco','antonioS donPedro doloresO','registro','Registro Civil · 1870','Qué puede contar la inscripción de Antonio','Gaceta de Madrid · 20 jun 1870 · artículos 75, 79 y 86','El artículo 79 preveía anotar, cuando fuera posible, nombres, apellidos y oficios de los padres. El 86 explica por qué las circunstancias de una muerte violenta podían quedar fuera de la inscripción.','https://www.boe.es/gazeta/dias/1870/06/20/pdfs/GMD-1870-171.pdf#page=2');
  documento('literalAntonio','antonioCharco','antonioS','registro','Juzgado de Paz de La Aldea','Solicitud de una certificación literal de defunción','Ministerio de Justicia · Registro Civil','Referencia para la consulta de Antonio Sánchez, cinco años, fallecido el 10 de agosto de 1920. El enlace abre el trámite. Se desconoce el tomo y el folio del asiento.','https://www.mjusticia.gob.es/es/ciudadania/tramites/solicitud-certificado-defuncion-presencial');
  documento('peticionParroquial','antonioCharco','antonioS bibiano','registro','Archivo Histórico Diocesano de Las Palmas','Bautismos y defunciones de la parroquia','Diócesis de Canarias · Petición de documentos parroquiales','El impreso distingue entre bautismo, matrimonio y defunción. Detalla la autorización o acreditación que pide el archivo. Para Antonio, además de agosto de 1920, interesa el libro de bautismos de 1914 o 1915 si la edad de la crónica es exacta.','https://www.diocesisdecanarias.es/es/cmsAdmin/uploads/o_1htpn0sjknedgtqh80fke1uafb.pdf');
  antonioCharco.consulta={
    titulo:'La partida de Antonio',
    texto:'Para dar con sus padres falta localizar la inscripción de defunción del 10 de agosto de 1920 o de los días siguientes, en San Nicolás de Tolentino. El artículo 79 de la ley de 1870 preveía anotar los nombres, apellidos y oficios de los padres cuando se conocieran.',
    enlaces:[['inscripcion1870','Leer el artículo 79'],['literalAntonio','Consultar el trámite del Registro Civil'],['peticionParroquial','Consultar el archivo diocesano']]
  };
  const indagacionAntonio=['inscripcion1870','defuncionesAPSNT','literalAntonio','peticionParroquial'];
  padresBibiano.fuentes.push(...indagacionAntonio);
  servicio.consultas[0][2]+=' '+indagacionAntonio.join(' ');
  servicio.fuentes.push(...indagacionAntonio);
  excursion.fuentes.push('charcoTresEpocas');
  documento('canaAldea','excursion','bibiano','foto','Los Caserones · años cincuenta','La caña y las botellas del Ron del Charco','Fiestas de La Aldea · 2025 · pág. 27 · Gerardo Quevedo','La recolección de caña y el envasado de ron ayudan a situar los montones de bagazo que los niños encontraron al bajar a El Charco.','https://laaldeasanicolas.es/wp-content/uploads/programa-2025-VERSION-FINAL-R-1.pdf#page=27');
  relato('linagua','Las vigas que enterraron en casa de Pepito','Los Espinos · 5 de junio de 2001','carnaval-marcos inagua-ojeda inagua-agua','marcos donPedro bibiano doloresO','pepitoFoto cencerras hermanosS',[
    'Una vez, en casa de Pepito, quitaron las vigas del techo y las enterraron. Cuando terminó la inspección, las desenterraron y las colocaron otra vez en su sitio. Así lo contó Marcos Sánchez Ojeda a unos estudiantes de La Aldea.',
    'Las vigas eran de tea. Su padre iba a buscarlas al pinar de Linagua, como llamaban allí a Inagua. Cortaban la madera de día. Para evitar la multa del guardamontes esperaban a la noche para bajarla, con sogas o al hombro.',
    'Los muchachos que se sentaron con Pepito el 5 de junio de 2001 eran alumnos de segundo de ESO. Su profesor, Francisco Suárez Moreno, había sido alumno de Bibiano, el hermano mayor de Pepito. Esta vez eran los escolares quienes hacían las preguntas.',
    'Pepito también subía al pinar de cacería con sus amigos. Llevaban en las yeguas comida para una semana y buscaban agua en un barranco. A la altura de Los Piñones, recordaba, un gato blanco los acompañaba a la ida y volvía a aparecer cuando regresaban.',
    'En una de aquellas noches de cueva, un amigo se despertó a gritos. Algo le había rozado la cara. Al levantar la pinocha encontraron una camada de ratones. Lo que había pasado sobre la cara del muchacho era la madre, que iba a dar de mamar a sus crías.',
    'Los alumnos explicaron que habían grabado las entrevistas en vídeo. Su trabajo, Siete historias de antes, se publicó en marzo de 2002. Dedicaron el artículo a los mayores de Los Espinos.'
  ],'Los estudiantes identifican al narrador como Marcos Sánchez Ojeda, Pepito Sánchez, y hablan de su padre sin nombrarlo. El nombre de Pedro Sánchez lo aporta la familia. En la página 122 el retrato es de Josefa Rodríguez. La foto de Pepito que abre este relato procede de otro número de El Pajar.');
  documento('linaguaVigas','linagua','marcos donPedro','voz','Los Espinos · entrevista de 2001','Pepito recuerda a su padre en el pinar','El Pajar · n.º 11, marzo de 2002 · pág. 122','En la columna central, en Historias del pinar, Marcos Sánchez Ojeda cuenta cómo su padre traía la madera del monte y cómo guardaron las vigas durante una inspección.','https://veda.bbtk.ull.es/pdf.raw?lang=es&page=122&query=id%3A0005995130&view=hemeroteca#page=1');
  documento('linaguaNota','linagua','marcos','registro','Los Espinos · 5 jun 2001','La fecha de la entrevista y dos edades','El Pajar · n.º 11 · pág. 123 · nota 4','La nota fecha la entrevista el 5 de junio de 2001. La relación de informantes da a Marcos 76 años y la nota 4 le atribuye 78.','https://veda.bbtk.ull.es/pdf.raw?lang=es&page=123&query=id%3A0005995130&view=hemeroteca#page=1');
  documento('linaguaAutoria','linagua','marcos bibiano','voz','IES San Nicolás de Tolentino · 2002','Seis estudiantes de Los Espinos','Bernardo Gordillo Díaz, Davinia Montesdeoca Afonso, Oribel Díaz Valencia, Ágora Suárez Sánchez, Yasmina y Aruma Suárez Godoy · El Pajar · pág. 119','El trabajo, coordinado por Francisco Suárez Moreno, obtuvo el tercer premio del certamen de investigación de la revista.','https://veda.bbtk.ull.es/pdf.raw?lang=es&page=119&query=id%3A0005995130&view=hemeroteca#page=1');
  documento('linaguaVideo','linagua','marcos','voz','Trabajo escolar · curso de segundo de ESO','Los alumnos grabaron los testimonios en vídeo','El Pajar · n.º 11 · introducción, pág. 120','Los autores explican cómo prepararon y grabaron las entrevistas. Es una pista para localizar la voz de Marcos. La publicación no indica dónde se custodian hoy las cintas.','https://veda.bbtk.ull.es/pdf.raw?lang=es&page=120&query=id%3A0005995130&view=hemeroteca#page=1');
  historiaDe('linagua').acceso='linaguaVigas';
  historiaDe('linagua').fuentes.push('alumnoCronista');
  historiaDe('pepito').fuentes.push('aniversarioMarcos','esquelaMarcos');
  historiaDe('padresBibiano').parrafos.splice(-1,0,'El 5 de junio de 2001, en Los Espinos, unos escolares preguntaron a Pepito por la vida en el pinar. Habló de su padre y de la madera de tea que traía de noche para techar la casa. Los alumnos conservaron la historia de las vigas, aunque en el texto publicado el padre quedó sin nombre.');
  padresBibiano.fuentes.push('linaguaVigas','linaguaNota');
  P.donPedro.biografia+=' Su hijo Pepito contó a unos escolares que su padre bajaba del pinar de Linagua la madera de tea para el techo de la casa.';
  hito(2001,0,'Pepito recuerda las vigas del techo','El 5 de junio, los alumnos del instituto recogieron en Los Espinos los recuerdos de Marcos Sánchez Ojeda sobre su padre y el pinar.','marcos donPedro','aldea','linaguaNota','inagua-ojeda','Entrevista');
  Object.assign(archivo.hitos.at(-1),{historia:'linagua',otras:['linaguaVigas','linaguaVideo']});
  // La prensa de 2002 a 2004 se cita a partir de los extractos públicos del catálogo.
  const disf=historiaDe('disa');
  documento('esquelaMarcos','disa','marcos','registro','La Aldea · 30 ago 2003','Marcos Sánchez Ojeda, concesionario de la estación Cepsa','La Provincia · 4 sep 2003 · pág. 60 · índice público de la ULL','El extracto de la esquela da el nombre de Marcos Sánchez Ojeda, la concesión de la estación Cepsa de San Nicolás de Tolentino y la fecha de fallecimiento. La reproducción de la página es de consulta restringida.','https://veda.bbtk.ull.es/results.vm?o=&w=%22Marcos+S%C3%A1nchez+Ojeda%22&lang=es&view=general&f=');
  documento('aniversarioMarcos','disa','marcos','registro','Primer aniversario · 30 ago 2004','El primer aniversario de Pepe Sánchez','Canarias 7 · 30 ago 2004 · pág. 58 · índice público de la ULL','El extracto se refiere a Marcos Antonio Sánchez Ojeda, Pepe Sánchez. Sitúa su fallecimiento en San Nicolás de Tolentino el 30 de agosto de 2003, a los 79 años. Solo se ha consultado el texto del índice.','https://veda.bbtk.ull.es/results.vm?o=&w=%22S%C3%A1nchez+Ojeda%22+%22San+Nicol%C3%A1s+de+Tolentino%22&lang=es&view=general&f=');
  documento('nietosGonzalez','disa','marcos lidia pedrin loli carmela','registro','San Nicolás · 20 dic 2002','Una hija, un yerno y tres nietos','Canarias 7 · 20 dic 2002 · pág. 82 · índice público de la ULL','Un mismo fragmento identifica a Carmen González Auyanet como hija, a Marcos Sánchez Ojeda como yerno y a Pedro, Lidia y Dolores Sánchez González como nietos. La transcripción de las cabeceras intercala dos esquelas.','https://veda.bbtk.ull.es/details.vm?q=id:0000539653&lang=es&view=hemeroteca');
  documento('hijosGonzalez03','disa','marcos carmela lidia pedrin loli','registro','San Nicolás · 4 sep 2003','La mujer y los tres hijos de Pepe Sánchez','Canarias 7 · 4 sep 2003 · pág. 66 · índice público de la ULL','El nombre de la esposa, Carmen González Auyanet, precede a la lista de hijos. Pedro, Lidia y Dolores siguen el mismo orden que en 2002. Entre los hijos políticos se lee José Pedro Suárez, el marido de Lidia.','https://veda.bbtk.ull.es/details.vm?q=id:0000565720&lang=es&view=hemeroteca');
  documento('auyanet98','carmela','carmela padreC','registro','Gran Canaria · 20 ene 1998','Carmen, Antonia y Mariano Auyanet Padrón','Canarias 7 · 20 ene 1998 · pág. 71 · índice público de la ULL','Los tres figuran como hermanos en la esquela de Asunción Auyanet Padrón. En 2002 reaparecen Antonia y Mariano a continuación de los nietos de una de las esquelas.','https://veda.bbtk.ull.es/details.vm?q=id:0000349342&lang=es&view=hemeroteca');
  const familiaCarmela=historiaDe('carmela');
  familiaCarmela.fuentes.push('nietosGonzalez','hijosGonzalez03');
  familiaCarmela.personas.push('lidia','pedrin','loli');
  familiaCarmela.parrafos.push('En la familia todos la llamaban Carmela. En el periódico aparece como Carmen González Auyanet. En diciembre de 2002, su nombre y el de Marcos Sánchez Ojeda preceden a los de tres nietos. Nueve meses después, cuando murió Pepito, los tres vuelven a aparecer en el mismo orden, esta vez como hijos del matrimonio. Son Pedro Sánchez González, Lidia Sánchez González y Dolores Sánchez González. En casa, Pedrín, Lidia y Loli.');
  familiaCarmela.consulta={titulo:'Dos nombres en la generación anterior',texto:'Una cabecera de diciembre de 2002 dice Carmen Auyanet Padrón, viuda de Juan González Pérez. Entre los familiares de Carmela se leen Antonia y Mariano Auyanet Padrón. Cuatro años antes los dos figuraban como hermanos junto a Carmen. El índice mezcla dos columnas. Ver la página impresa permitiría comprobar a qué cabecera corresponde la familia y una partida de Carmen González Auyanet podría dar el nombre de su padre, el cambullonero.',enlaces:[['auyanet98','Los hermanos Auyanet Padrón en 1998'],['nietosGonzalez','La generación de los nietos en 2002'],['hijosGonzalez03','La familia de Pepito en 2003']]};
  P.padreC.fuentes.push('nietosGonzalez');
  for(const id of ['pedrin','lidia','loli'])archivo.familias.carmela.porHijo[id]='hijosGonzalez03';
  vincularHistoria('carmela',['disa','pepito']);
  disf.parrafos[2]='Francisco Suárez Moreno recordaba las tardes de tertulia con Pepito en la Disa, al abrigo del viento. Hablaban de Londres, de los barcos y de los mercados del tomate.';
  disf.parrafos.splice(3,0,'La esquela del 4 de septiembre de 2003 le pone nombre a su oficio en La Aldea. Marcos Sánchez Ojeda había sido concesionario de la estación Cepsa de San Nicolás de Tolentino. Murió el 30 de agosto. Al año siguiente, en el primer aniversario, aparece como Marcos Antonio Sánchez Ojeda, Pepe Sánchez.',
    'En el anuncio de Canarias 7, junto al nombre de Pepito, se lee el de su mujer, Carmen González Auyanet. Una esquela de diciembre de 2002 ya los había nombrado a los dos. En ambas, los tres hijos guardan el mismo orden. Primero Pedro, después Lidia y por último Dolores. En casa se les conoce por Pedrín, Lidia y Loli.');
  disf.nota='El recuerdo de la propuesta de Bibiano procede de la familia. La crónica sitúa las tertulias en la Disa y la esquela menciona la concesión de Cepsa. Falta saber si se trataba del mismo establecimiento. Los anuncios se han cotejado en los extractos públicos de la hemeroteca de la ULL. Las páginas completas son de consulta restringida.';
  disf.fotos.unshift('carnaval-marcos');
  disf.acceso='esquelaMarcos';
  disf.fuentes.push('pepitoFoto','cencerras');
  disf.personas.push('carmela','lidia','pedrin','loli');
  P.marcos.nombre='Marcos Antonio';
  P.marcos.nombreFamiliar='Marcos';
  P.marcos.alias+=' · Marcos Sánchez Ojeda · Pepe Sánchez · Cepsa · concesionario';
  P.marcos.fecha='Pepito · † 2003';
  P.marcos.biografia+=' Fue concesionario de la estación Cepsa de San Nicolás de Tolentino. Murió el 30 de agosto de 2003. En su primer aniversario figura como Marcos Antonio Sánchez Ojeda, Pepe Sánchez, y se indica que tenía 79 años.';
  P.marcos.enlaces=[['esquelaMarcos','Su esquela en La Provincia · 2003'],['linaguaVigas','La historia que contó a los escolares']];
  for(const [id,nombre,apellidos,apodo] of [['pedrin','Pedro','Sánchez González','Pedrín'],['loli','Dolores','Sánchez González','Loli'],['carmela','Carmen','González Auyanet','Carmela']]){
    const p=P[id];
    Object.assign(p,{nombre,apellidos,nombreFamiliar:nombre+' ('+apodo+')',alias:[apodo,apodo+' '+apellidos,p.alias].join(' · ')});
    p.biografia+=id==='carmela'?' En las esquelas de 2002 y 2003 figura como Carmen González Auyanet.':' En el anuncio de 2002 figura como '+nombre+' Sánchez González. En el de su padre, en 2003, se lee de nuevo su nombre junto a los de sus hermanos.';
  }
  P.pedroO.fecha='Exportador · 1938';
  P.vicente.fecha='Las Palmas · años 60';
  P.vicente.lugar='palmas';
  hito(2003,0,'El 30 de agosto murió Pepito Sánchez','La esquela lo recuerda como concesionario de la estación Cepsa de San Nicolás. En su primer aniversario se lee Marcos Antonio Sánchez Ojeda.','marcos','aldea','esquelaMarcos','carnaval-marcos','Esquela · índice público');
  Object.assign(archivo.hitos.at(-1),{historia:'disa',otras:['aniversarioMarcos']});
  documento('pesadorLloret','almacen','pedroO marcos bibiano','voz','Gran Tarajal · hacia 1959','El pesador de tomates del almacén de Sánchez Ojeda','Carmelo Torres entrevista a Ginés Lloret Padrón · El Enfoque de Fuerteventura · julio de 2021 · págs. 30–31','Ginés, nacido en febrero de 1943, recuerda que trabajó para una empresa de La Aldea cuando tenía unos dieciséis años. El nombre coincide con los dos apellidos de los hermanos. La entrevista no da los nombres de los dueños ni precisa la dirección del almacén.','https://elenfoque.es/wp-content/uploads/2020/07/El-Enfoque-de-Fuerteventura-julio-2021_compressed.pdf#page=31');
  documento('ganadoCormeja','almacen','pedroO marcos bibiano vicente','registro','Lomo de Cormeja · 1950–1960','Los Sánchez Ojeda y las vacas del lomo de Cormeja','Francisco Suárez Moreno · La tradición ganadera en La Aldea · pág. 8','El apartado sobre el vacuno menciona a los Sánchez-Ojeda entre las explotaciones grandes de la época. No especifica el nombre de quien llevaba la finca.','https://www.saltodelpastorcanario.org/web/wp-content/uploads/2011/09/La-Tradici%C3%B3n-Ganadera-en-La-Aldea..pdf#page=8');
  historiaDe('almacen').parrafos.splice(5,0,
    'En Gran Tarajal, Ginés Lloret Padrón contó cómo pasó de la pesca a la báscula de un almacén de tomates. Tenía unos dieciséis años, hacia 1959. Al recordar para quién trabajaba, dio los dos apellidos de la empresa de La Aldea, Sánchez Ojeda.',
    'Los mismos apellidos aparecen en la historia del ganado vacuno del pueblo. Francisco Suárez Moreno sitúa a los Sánchez Ojeda en el lomo de Cormeja, entre las explotaciones grandes de los años cincuenta. La pareja de vacas servía al agricultor para arar y el estiércol volvía a la tierra.');
  historiaDe('almacen').nota+=' El pesador y el cronista recuerdan nombres colectivos. Falta identificar quiénes eran los titulares de cada negocio.';
  documento('cursillos31','servicios','bibiano','registro','Las Palmas · 2 nov 1931','El número 51 en los cursillos de selección','Las Noticias · 2 nov 1931 · pág. 2 · Biblioteca de la Universidad de La Laguna','En la lista de maestros de Las Palmas, entre Santiago Rosas y Juan Santana, se lee el número 51 junto a Sánchez Ojeda, Bibiano. El índice automático lee 54, que en la imagen corresponde a Antonio Sánchez Sánchez.','https://veda.bbtk.ull.es/pdf.raw?lang=es&page=2&query=id%3A0000293028&view=hemeroteca#page=1');
  servicio.carrera.splice(2,0,['Noviembre de 1931','De nuevo en una lista de maestros','El 2 de noviembre, Las Noticias publicó los nombres de los admitidos a los cursillos convocados en agosto. En la columna de Las Palmas, a Bibiano le correspondió el 51. En la lista de las oposiciones de mayo había aparecido con el 44.','cursillos31']);
  hito(1931,0,'Bibiano en los cursillos de selección','El 2 de noviembre figura con el número 51 entre los maestros admitidos de la provincia de Las Palmas.','bibiano','palmas','cursillos31','magisterio-aldea','Prensa de 1931');
  archivo.hitos.at(-1).historia='servicios';
  for(const [relatoId,rutas] of Object.entries({
    excursion:['antonioCharco'],padresBibiano:['antonioCharco','linagua'],servicios:['antonioCharco'],
    disa:['linagua'],pepito:['linagua'],carnaval:['linagua'],romero:['linagua'],
    linagua:['disa','padresBibiano'],antonioCharco:['excursion','padresBibiano']
  })){
    const entrada=historiaDe(relatoId);
    entrada.relacionados=rutas;
  }
  // Los originales que ha aportado Diego conservan la paginación del ejemplar digital.
  archivo.fuentes.casaDetalle[3]=libroSimeon+'#page=130';
  const libroCasa='Francisco Suárez Moreno · El maestro de obras Simeón Rodríguez · edición electrónica de 2003';
  const creditoCasa='Fotógrafo sin identificar · '+libroCasa;
  relato('casaColumnas','La última obra de Simeón, la Casa de las Columnas','Barranquillo Hondo · 1929','casa-columnas-1929 casa-columnas-fachada casa-columnas-detalle prensa-de-bloques simeon-rodriguez','faustina bibiano paco anaMari marilola','casaFoto casaDetalle rutaColumnas simeon sociedad columnasVoz ventaCasa',[
    'En una foto de 1929 hay un hombre en el andamio. La casa aún no tiene verja. El hombre es Simeón Rodríguez Navarro y está levantando en el Barranquillo Hondo la vivienda de Antonio Rosas, que sería alcalde de La Aldea.',
    'A Simeón y a los Ramos se les habían cruzado los caminos mucho antes, en Cuba. Cuando Pepe, el hijo mayor del constructor, llegó a La Habana, su padre lo matriculó en el colegio de Francisco Ramos León, el hermano de Faustina.',
    'En 1928, Simeón regresó a La Aldea. Pepe se quedó en Cuba. Aquel mismo año volvieron Paco y Ana María Barrionuevo con tres hijos. En la tienda de don Basilio y en la fonda de las Narcisas, Paco, Simeón y Abel Hernández empezaron a hablar de crear una sociedad donde reunirse, leer y bailar.',
    'A Gran Canaria llegó también una máquina que Simeón había empleado en Las Villas. Prensaba a mano el cemento en moldes. Al sacar cada bloque, una de sus caras ya tenía relieve. En la foto de la casa terminada se aprecian las hileras de bloques a los lados del pórtico.',
    'Simeón murió el 15 de marzo de 1929, diez meses después de volver. Su hijo Francisco, a quien llamaban Pancho Rosales, siguió con el oficio en La Aldea. En Cuba lo continuó Pepe.',
    'La casa de Antonio Rosas pasó después a la familia de Faustina. Su hija Ana María Sánchez Ramos todavía cuenta cómo su padre, don Juan, decidió comprarla. Y su hermana Mari Lola quiso quedársela cuando llegó el momento de vender.'
  ],'Las figuras 6 y 7 del libro muestran la obra y la fachada terminada. La segunda fotografía carece de fecha. El detalle en color figura en la última lámina, página 130 del archivo digital. La familia conserva la historia de la compra y de la venta.');
  documento('ultimaObra','casaColumnas','faustina bibiano paco','registro','La Aldea · 1928–1929','Los diez meses que siguieron al regreso de Simeón',libroCasa+' · págs. 59–60','Suárez Moreno sitúa en el Barranquillo Hondo la casa que construyó para Antonio Rosas. La nota 15 recoge el testimonio de su hija Primitiva.','https://mdc.ulpgc.es/files/original/8d92963298f39335719d0d15826b9426de29b23c.pdf#page=60');
  documento('simeonRetrato','casaColumnas','paco faustina','foto','Cuba · 1910–1917','Simeón Rodríguez Navarro en Cuba',libroCasa+' · pág. 52 · fig. 3','Retrato del maestro de obras que construyó la Casa de las Columnas. Su hijo Pepe fue alumno de Francisco Ramos León.','https://mdc.ulpgc.es/files/original/8d92963298f39335719d0d15826b9426de29b23c.pdf#page=52');
  documento('maquinaColumnas','casaColumnas','faustina bibiano anaMari','foto','Las Villas y La Aldea','La máquina que hacía los bloques de cemento',libroCasa+' · págs. 65 y 109 · fig. 30','La prensa manual permitía moldear la cara exterior de los bloques. Simeón la utilizó en Cuba y después en Gran Canaria.','https://mdc.ulpgc.es/files/original/8d92963298f39335719d0d15826b9426de29b23c.pdf#page=109');
  documento('planColumnas','casaColumnas','faustina bibiano','registro','Barranquillo Hondo · patrimonio arquitectónico','La casa en el inventario del municipio','Gobierno de Canarias · Plan General supletorio de La Aldea · informe de sostenibilidad ambiental · pág. 157','El informe destaca la Casa de las Columnas en el apartado sobre la arquitectura del municipio.','https://www.gobiernodecanarias.org/planificacionterritorial/descargas/Vice_Politica_Territorial/SJAP_Urb_ORI/PGOS/00Transparencia/PGOS_Aldea/3_ISA/ISA_PGOS_LaAldea.pdf#page=165');
  imagenPublicada('casa-columnas-1929.jpg','casaFoto','Pág. 61 · fig. 6','casaColumnas','Simeón en el andamio de la Casa de las Columnas','1929',creditoCasa,'En el Barranquillo Hondo, Simeón Rodríguez trabaja en la casa de Antonio Rosas. Es la última obra que le atribuye su biógrafo.');
  imagenPublicada('casa-columnas-fachada.jpg','casaFoto','Pág. 61 · fig. 7','casaColumnas','La Casa de las Columnas terminada','Sin fecha',creditoCasa,'La fachada vista desde la calle, con la verja, el pórtico y las ventanas rematadas en arco.');
  imagenPublicada('casa-columnas-detalle.jpg','casaDetalle','Lámina final · pág. 130 del PDF','casaColumnas','Las columnas y la cornisa del pórtico','Sin fecha',creditoCasa,'Detalle en color de la entrada de la casa de Antonio Rosas. La fotografía permite ver desde abajo el vuelo de la cornisa.');
  imagenPublicada('prensa-de-bloques.jpg','maquinaColumnas','Pág. 109 · fig. 30','casaColumnas','La prensa de bloques de Simeón','Sin fecha',creditoCasa,'Máquina manual para fabricar bloques de cemento que Simeón trajo de Cuba.');
  imagenPublicada('simeon-rodriguez.jpg','simeonRetrato','Pág. 52 · fig. 3','casaColumnas','Simeón Rodríguez Navarro','1910–1917',creditoCasa,'Retrato en Cuba del maestro de obras. Su hijo mayor estudió en el colegio de Paco.','Retrato');
  imagenPublicada('camioneta-los-machitos.jpg','repostaje','Pág. 83 · fig. 15','disa','Pancho Rosales en Los Machitos','Principios de los años treinta',creditoCasa,'Al volante, Pancho Rosales, hijo de Simeón. Suárez Moreno identifica el surtidor junto al molino con Juan María Sánchez.');
  historiaDe('disa').fotos.splice(1,0,'camioneta-los-machitos');
  P.marcos.fotos.push('camioneta-los-machitos');
  const fotografiasCasa=historiaDe('casaColumnas').fotos;
  for(const id of ['faustina','bibiano','marilola','anaMari','paco']){
    const p=P[id];
    p.fotos.splice(['anaMari','marilola'].includes(id)?0:1,0,...fotografiasCasa);
    p.fuentes=[...new Set([...p.fuentes,'casaFoto','casaDetalle','maquinaColumnas','simeonRetrato'])];
  }
  historiaDe('columnas').fotos=['casa-columnas-fachada','casa-columnas-1929','casa-columnas-detalle'];
  historiaDe('casaColumnas').acceso='ultimaObra';
  hito(1929,0,'La Casa de las Columnas en obras','Simeón Rodríguez aparece en el andamio de la vivienda de Antonio Rosas. Mucho después, Ana María recordaría la compra de aquella casa por su padre.','faustina bibiano anaMari','aldea','casaFoto','casa-columnas-1929','Fotografía de obra');
  Object.assign(archivo.hitos.at(-1),{historia:'casaColumnas',otras:['ultimaObra','columnasVoz']});

  // El anuncio del colegio se conserva como recorte y se abre desde el álbum.
  const anuncio='colegio-santo-tomas-1919';
  imagenPublicada(anuncio+'.png','diario1919','Diario de la Marina · pág. 10','reina','El colegio de Paco en la calle Reina','1 sep 1919','Diario de la Marina · La Habana · Biblioteca Virtual de Prensa Histórica','Sección de enseñanzas. El Gran Colegio Santo Tomás anuncia los veinticinco años del centro. Al pie se lee el nombre de su director, Francisco Ramos León.','Recorte');
  archivo.fotos[anuncio].src='documentos/'+anuncio+'.png';
  for(const id of ['paco','faustina','cronista'])P[id].fotos.splice(id==='paco'?0:2,0,anuncio);
  const matricula=historiaDe('reina');
  matricula.fecha='La Habana · 1918–1926';
  matricula.acceso='diario1919';
  matricula.fotos.unshift(anuncio);
  matricula.parrafos[3]='El 1 de septiembre de 1919, el día que empezaban las clases, el colegio anunciaba sus veinticinco años de vida. En el anuncio se ofrecían desde primeras letras hasta preparación para el comercio. Los alumnos podían aprender taquigrafía en dos sistemas y practicar en máquinas de escribir. Abajo, junto al teléfono A-6568, aparece el nombre del director, Francisco Ramos León.';
  matricula.parrafos[5]='Entre los alumnos del colegio estuvo Pepe, el hijo mayor de Simeón Rodríguez Navarro. Su madre lo mandó desde La Aldea a Cuba al cuidado del albañil Pancho Evarista. Al llegar, Simeón lo matriculó en el centro de Paco. En La Aldea, Simeón construiría la Casa de las Columnas. Años más tarde la compraría el marido de Faustina, la hermana de Paco.';
  historiaDe('cuarentena').fotos.push(anuncio);
  historiaDe('cuarentena').relacionados=['reina'];
  archivo.fuentes.diario1919[2]='Aquí se conserva el anuncio del colegio, en la parte inferior de la página de enseñanzas. El edificio de la foto superior pertenece a otro centro, el colegio San Agustín. El anuncio de Santo Tomás identifica a Francisco Ramos León al pie.';
  archivo.documentos.find(d=>d.ref==='diario1919').nota=archivo.fuentes.diario1919[2];
  relato('callePaco','Los tres Franciscos y la calle de don Paco','La Aldea de San Nicolás · años ochenta','epoca11 colegio-santo-tomas-1919 magisterio-aldea','paco faustina ramos gonzalez cronista ana','testimonio orquestas diario1919 registro sociedad',[
    'En el pueblo bastaba decir don Paco Ramos. En el árbol de la familia hay tres Franciscos seguidos. Para saber a cuál le dedicaron la calle hay que escuchar a un nieto que escribió sobre su abuelo.',
    'El primero es Francisco Ramos González. Su hijo Francisco Ramos Díaz fue maestro de escuela en Gran Canaria. En la fotografía de los docentes de La Aldea, la familia lo reconoce por el sombrero. Junto a él está su yerno Bibiano.',
    'El tercero, Francisco Ramos León, era hermano de Faustina. En septiembre de 1919 su nombre se leía en la prensa cubana al pie del anuncio de un colegio de La Habana. Dirigía el Santo Tomás, en el número 78 de la calle Reina.',
    'Volvió a La Aldea con Ana María Barrionuevo Roig y sus tres hijos mayores. Allí presidió La Sociedad y llegó a ser alcalde. En el programa de las fiestas de 2025, el cronista vuelve a llamarlo don Paco Ramos al hablar de las clases de música de Ana María.',
    'El 1 de noviembre de 2012, su nieto José Antonio Ramos dejó un recuerdo al pie de un artículo sobre música. Escribió que en los años ochenta el pueblo puso el nombre de su abuelo a una calle. En las actas del Ayuntamiento se puede leer el rótulo completo, calle Don Paco Ramos.'
  ],'El nieto identifica al homenajeado y sitúa la dedicatoria en los años ochenta. El acta de 2024 acredita el nombre de la calle. Falta localizar el acuerdo de rotulación para precisar el año.');
  documento('donPacoCalle','callePaco','paco cronista','registro','La Aldea · 2024','La calle Don Paco Ramos en un acta del Ayuntamiento','Junta de Gobierno Local de La Aldea de San Nicolás · JGL/2024/19 · pág. 56','El nombre aparece en la identificación de una finca. El expediente trata de urbanismo y no incluye el acuerdo de denominación de la calle.','https://transparencia.laaldeasanicolas.es/storage/uploads/1729756587ACTA%20JGL%202024%2019%20%28transparencia%29.pdf#page=56');
  const callePaco=historiaDe('callePaco');
  callePaco.acceso='testimonio';
  archivo.fuentes.testimonio[2]+=' En su comentario del 1 de noviembre de 2012, José Antonio Ramos identifica a su abuelo Francisco Ramos León como el homenajeado en la calle Paco Ramos.';
  P.paco.biografia+=' Según dejó escrito su nieto José Antonio, en los años ochenta le dedicaron la calle Don Paco Ramos en La Aldea.';
  P.cronista.biografia+=' El hijo, José Antonio Ramos, dejó por escrito que la calle Don Paco Ramos llevaba el nombre de su abuelo.';
  hito(1980,1989,'Una calle para don Paco Ramos','Su nieto José Antonio sitúa en esta década la dedicación de una calle de La Aldea a Francisco Ramos León.','paco cronista','aldea','testimonio','epoca11','Testimonio del nieto');
  Object.assign(archivo.hitos.at(-1),{historia:'callePaco',otras:['donPacoCalle','orquestas']});
  for(const [id,destinos] of Object.entries({
    casaColumnas:['columnas','reina','regreso'],columnas:['casaColumnas'],callePaco:['reina','regreso','casaColumnas'],
    regreso:['callePaco','casaColumnas'],reina:['casaColumnas','callePaco'],disa:['casaColumnas']
  })){
    const entrada=historiaDe(id);
    entrada.relacionados=[...new Set([...(entrada.relacionados||[]),...destinos])];
  }
  documento('laDiscusion24','beneficencia','paco','registro','La Habana · 29 jul 1924','La voz de Paco en el Conservatorio Falcón','La Discusión · 29 jul 1924 · pág. 4 · Biblioteca Digital de la Universidad de Florida','La crónica de un homenaje a tres canarios presenta a Francisco Ramos León como educador y le atribuye el discurso dedicado a José Pérez Galbán. El retrato de la página corresponde a María Adams.','https://ufdcimages.uflib.ufl.edu/AA/00/09/82/08/00194/1924072901.pdf#page=4');
  const homenajePaco='paco-conservatorio-1924';
  imagenPublicada(homenajePaco+'.png','laDiscusion24','La Discusión · pág. 4','beneficencia','Paco toma la palabra en el Conservatorio Falcón','29 jul 1924','La Discusión · La Habana · University of Florida Digital Collections','La crónica del homenaje identifica a Francisco Ramos León como orador y al fallecido José Pérez Galbán como primer presidente de la Asociación Canaria de Beneficencia y Protección Agrícola de Cuba. El retrato de la crónica es el de María Adams.','Recorte');
  archivo.fotos[homenajePaco].src='documentos/'+homenajePaco+'.png';
  P.paco.fotos.splice(1,0,homenajePaco);
  const beneficencia=historiaDe('beneficencia');
  beneficencia.fotos.splice(1,0,homenajePaco);
  beneficencia.parrafos.splice(2,0,'En julio de 1924, en el Conservatorio Falcón de La Habana, a Paco le tocó recordar a uno de aquellos compañeros. José Pérez Galbán, el primer presidente de la asociación, había muerto. El periódico La Discusión contó el homenaje y dejó el nombre de quien habló de él en el acto, el maestro Francisco Ramos León.');
  beneficencia.relacionados=['callePaco','reina'];
  callePaco.relacionados.push('beneficencia');
  callePaco.fuentes.push('laDiscusion24');
  callePaco.parrafos.splice(3,0,'También se leía su nombre en las crónicas de la comunidad canaria. En julio de 1924, en el Conservatorio Falcón, Paco tomó la palabra para recordar al primer presidente de la Beneficencia Canaria.');
  P.paco.biografia+=' En 1924 pronunció en el Conservatorio Falcón de La Habana un discurso en recuerdo de José Pérez Galbán.';
  hito(1924,0,'El discurso de Paco en el Conservatorio Falcón','La Discusión recoge el homenaje a José Pérez Galbán en el que intervino el maestro.','paco','habana','laDiscusion24',homenajePaco,'Prensa cubana');
  archivo.hitos.at(-1).historia='beneficencia';
  documento('impresoAntonio','antonioCharco','antonioS','registro','Registro Civil · defunción','Impreso para solicitar la certificación de Antonio','Ministerio de Justicia · modelo de solicitud de certificado de defunción','El impreso pide los nombres de los progenitores o el tomo y la página. La oficina local puede orientar la búsqueda del asiento antes de presentar la solicitud.','https://www.mjusticia.gob.es/documents/d/asset-library-280867/1292428235694-modelo_de_solicitud_de_certificado_de_defuncion');
  documento('impresoBibiano','padresBibiano','bibiano donPedro doloresO','registro','Registro Civil · nacimiento','Impreso para solicitar el nacimiento de Bibiano','Ministerio de Justicia · modelo de solicitud de certificado de nacimiento','Para el 1 de diciembre de 1909, la familia aporta los nombres de Pedro Sánchez y María Dolores Ojeda. El modelo permite indicar el tomo y la página si se conocen.','https://www.mjusticia.gob.es/documents/d/asset-library-280867/1292428235421-modelo_de_solicitud_de_certificado_de_nacimiento_');
  antonioCharco.consulta.enlaces.push(['impresoAntonio','Ver el impreso de defunción']);
  servicio.consultas[0][2]+=' impresoAntonio impresoBibiano';
  servicio.fuentes.push('impresoAntonio','impresoBibiano');
  documento('patria26','reina','paco','registro','La Habana · marzo de 1926','Paco, director y propietario del Gran Colegio Santo Tomás','Patria Isleña · n.º 1 · marzo de 1926 · pág. 2 · Biblioteca de la Universidad de La Laguna','El anuncio identifica a Francisco Ramos León, la dirección Simón Bolívar (Reina), 78, y el teléfono A-6568. Ofrece enseñanza para internos y externos.','https://veda.bbtk.ull.es/pdf.raw?lang=es&page=2&query=id%3A0004986380&view=hemeroteca#page=1');
  const patria26='santo-tomas-1926';
  imagenPublicada(patria26+'.png','patria26','Patria Isleña · pág. 2','reina','Francisco Ramos León, director y propietario','Marzo de 1926','Patria Isleña · La Habana · Biblioteca de la Universidad de La Laguna','El director aparece ahora también como propietario. Se mantienen el número de la calle y el teléfono del anuncio publicado en 1919.','Recorte');
  archivo.fotos[patria26].src='documentos/'+patria26+'.png';
  P.paco.fotos.splice(1,0,patria26);
  P.paco.biografia+=' En marzo de 1926, Patria Isleña lo presentó como director y propietario del Santo Tomás.';
  matricula.fotos.push(patria26);
  matricula.parrafos.splice(5,0,'En marzo de 1926, el Santo Tomás volvió a anunciarse, esta vez en Patria Isleña. El 78 de Reina y el teléfono A-6568 seguían siendo los mismos. Junto al nombre de Francisco Ramos León se lee ahora «director-propietario».');
  matricula.nota+=' En 1919 el colegio anunciaba veinticinco años de existencia y en marzo de 1926, treinta. Las dos cifras no permiten fijar el año de fundación.';
  hito(1926,0,'Paco, director y propietario del Santo Tomás','El anuncio de Patria Isleña reúne el nombre del maestro, la dirección del colegio y el teléfono publicado en 1919.','paco','habana','patria26',patria26,'Anuncio');
  Object.assign(archivo.hitos.at(-1),{historia:'reina',otras:['diario1919']});
  // Cada pieza lleva su propia ficha, aunque se extrajera junto con otras de la misma página.
  archivo.fuentes.alambique[3]=archivo.fuentes.alambique[3].replace('#page=42','#page=45');
  archivo.fuentes.alambique[1]='Guía de La Marciega · 2024 · págs. 42–43';
  const copiasDePublicaciones=[
    ["charco-1900.jpg","charcoTresEpocas","El Charco antes de la pesca","Hacia 1900","FEDAC · Cabildo de Gran Canaria","Los vecinos se reúnen en la orilla de El Charco antes de que empiece la pesca. Al fondo se recorta la silueta de las montañas.","Guía de La Marciega · pág. 40"],
    ["charco-1928.jpg","charcoTresEpocas","La pesca en El Charco","Hacia 1928","Archivo Tyldet","Los participantes recorren el agua con cañas y redes. La vista está tomada hacia el este.","Guía de La Marciega · pág. 40"],
    ["charco-1971.jpg","charcoTresEpocas","La fiesta en la charca del parque","1971","Paco Rivero · Guía","El público rodea la charca artificial donde se celebraba la fiesta en 1971. La panorámica mira hacia el noreste.","Guía de La Marciega · pág. 40"],
    ["cementerio-llanos-dibujo.jpg","cementerioLlanos","El antiguo cementerio de Los Llanos","1861–1929 · recreación","Francisco Suárez Moreno · La muerte en la sociedad tradicional","Reconstrucción del recinto, con el camino central, las cruces y la puerta de entrada.","La muerte en la sociedad tradicional · pág. 183"],
    ["cementerio-llanos-1925.jpg","cementerioLlanos","Los Llanos y el antiguo cementerio","Hacia 1925–1927","Fotógrafo sin identificar · Francisco Suárez Moreno","El recinto amurallado del cementerio se distingue a la derecha, entre las parcelas de cultivo. La vista también muestra el antiguo calvario de El Barrio.","La muerte en la sociedad tradicional · pág. 183"],
    ["destileria-san-nicolas.jpg","alambique","La Destilería San Nicolás","Publicada en 2024","Francisco Suárez Moreno","La fachada conserva los rótulos de los molinos y las cubas de fermentación. En la torre se lee Destilería San Nicolás.","Guía de La Marciega · pág. 43"],
    ["jose-quintana-bautista.jpg","retratoBanda","José Quintana Bautista, primer director de la banda","Sin fecha","Aires de La Aldea, edición de 2021 · Fotógrafo sin identificar","José Quintana Bautista posa de pie junto a una mesa, con una mano sobre unos papeles. El pie de foto lo identifica como primer director de la banda municipal.","Pág. 15"],
    ["tomas-fernandez-trelles.png","retratoMiguel","Tomás Fernández Trelles","Sin fecha","Guía de La Marciega a la mar, edición de 2024 · Fotógrafo sin identificar","Retrato ovalado de Tomás Fernández Trelles, a la derecha de Miguel León Martín bajo la letra de Playa de La Aldea. La guía fecha la canción en 1959.","Pág. 67"],
    ["torre-aldea.jpeg","torreFoto","Un molino en La Aldea","Hacia 1950","Francisco Rojas (Fachico)","Una torre de piedra con aspas se alza junto a un cercado de cañas. El pie no identifica el molino.","Pág. 46"],
    ["molino-ladera.jpeg","molinoLadera","El molino de La Ladera","Sin fecha","Francisco Rojas (Fachico)","Las aspas se alzan sobre el cuerpo de piedra del molino de Francisco Sánchez Segura y Pedro Sánchez Rodríguez.","Pág. 339"],
    ["flintstones.jpeg","grupo","The Flintstones","Sin fecha","Autor sin identificar · Grandes éxitos","Cinco músicos posan en dos filas. El pie identifica al grupo.","Pág. 28"],
    ["flintstones-cartel.jpeg","grupo","El anuncio de The Flintstones","Sin fecha","Autor sin identificar · Grandes éxitos","Un dibujo de un tocadiscos con patas acompaña el nombre del grupo.","Pág. 28"],
    ["cascajos.jpeg","cascajosPlan","El acceso a Los Cascajos","2009","Gesplan","Una curva de la carretera entre dos muros, con la ladera al fondo.","Pág. 5"],
    ["puerto-nieves.jpeg","puertoNieves","La bahía y el puerto de Las Nieves","1925–1930","Teodoro Maisch · FEDAC","Vista desde el mar de las casas del puerto de Agaete y el risco que domina la bahía.","Pág. 4"],
    ["arrieros.jpeg","arrieros","Arrieros junto a la carretera en obras","1923–1926","Teodoro Maisch · BVPB-MECD","Los arrieros avanzan entre el Roque de Chapín y La Cruz Chiquita.","Pág. 8"],
    ["zafra-1934.jpeg","zafra34","La zafra tomatera en el puerto de La Aldea","1934–1935","La historia de La Aldea de San Nicolás, de Francisco Suárez Moreno","Cajas, camiones y embarcaciones en el muelle durante la campaña de exportación.","Pág. 206"],
    ["aneja-1972.jpeg","anejaFotos","La visita de Zoltan Paul Dienes","Octubre de 1972","Autor sin identificar · Hernández, Morales y Hernández","Un grupo posa al aire libre durante la visita de Dienes a Las Palmas para impartir talleres de matemáticas.","Pág. 286"],
    ["fotopuntilla.jpeg","fotoPuntilla","La Puntilla y los quioscos de Ferreras","1973","Josip Ciganovio · Ministerio de Información y Turismo","Las barcas ocupan parte de la arena. Al fondo se ven las casetas y los quioscos de Ferreras.","Mi Playa de Las Canteras"],
    ["fotopelayo.jpeg","fotoPelayo","El paseo y la calle Pelayo","Principios de los años setenta","Autor sin identificar · Mi Playa de Las Canteras","Un grupo se sienta junto al paseo en la esquina donde estaba el Veramar.","Mi Playa de Las Canteras"],
    ["fotoreina.jpeg","fotoReina","El paseo frente al Reina Isabel","1976","Eva María","Dos jóvenes junto a las jardineras del paseo, con la playa al fondo.","Mi Playa de Las Canteras"],
    ["cuevasfoto.jpeg","cuevasFoto","El rótulo de Las Cuevas","1965","Autor sin identificar · Mi Playa de Las Canteras","El cartel del bar restaurante sobresale sobre la acera, a la derecha del paseo.","Mi Playa de Las Canteras"],
    ["nestordocente.jpeg","nestorDocente","Néstor José León Ojeda","Sin fecha","Perfil de Néstor José León Ojeda · Udemy","Retrato del profesor en su perfil docente.","Perfil de Udemy"],
    ["estrenocicca.webp","estrenoCicca","El saludo final en el CICCA","14 de julio de 2016","Si los peces hablaran…","El elenco saluda al público desde el escenario del Teatro CICCA.","Crónica del estreno"],
    ["cicca-1.webp","estrenoCicca","Cartel del estreno en el CICCA","14 de julio de 2016","Si los peces hablaran…","El cartel anuncia el estreno del musical en Las Palmas de Gran Canaria.","Crónica del estreno"],
    ["cicca-2.webp","estrenoCicca","Lili Quintana y parte del elenco","14 de julio de 2016","Si los peces hablaran…","Lili Quintana posa con parte del elenco en el escenario.","Crónica del estreno"],
    ["aneja-1976-94.jpeg","anejaFotos","Dos escenas del cursillo","Diciembre de 1976","Autor sin identificar · Hernández, Morales y Hernández","Dos imágenes en blanco y negro muestran una explicación junto a la pizarra y un retrato.","Pág. 287"],
    ["aneja-1976-95.jpeg","anejaFotos","Una práctica de matemáticas","Diciembre de 1976","Autor sin identificar · Hernández, Morales y Hernández","Escolares y docentes forman un corro en el aula.","Pág. 287"],
    ["aneja-1976-96.jpeg","anejaFotos","Una explicación en la pizarra","Diciembre de 1976","Autor sin identificar · Hernández, Morales y Hernández","Tres adultos junto a la pizarra, con material didáctico sobre la mesa.","Pág. 287"],
    ["aneja-1976-97.jpeg","anejaFotos","Alumnos y docentes en el aula","Diciembre de 1976","Autor sin identificar · Hernández, Morales y Hernández","Alumnos y adultos observan una actividad en grupo junto a la pizarra.","Pág. 287"],
    ["aneja-1976-98.jpeg","anejaFotos","Trabajo en grupo","Diciembre de 1976","Autor sin identificar · Hernández, Morales y Hernández","Los escolares trabajan alrededor de una mesa en una fotografía en blanco y negro.","Pág. 287"],
    ["fedac0.jpeg","fedacVivos","La deshojada de las piñas","14 de junio de 2002","Arcadio Suárez · FEDAC","Un grupo deshoja piñas de millo en el interior de una choza de cañas.","Museos vivos de La Aldea"],
    ["fedac1.jpeg","fedacVivos","El aula de los museos vivos","Sin fecha","FEDAC · Proyecto Comunitario de La Aldea","Pupitres de madera, mapas y vitrinas en una antigua aula.","Museos vivos de La Aldea"],
    ["fedac2.jpeg","fedacVivos","La habitación con el telar","14 de junio de 2002","Arcadio Suárez · FEDAC","Un telar, un armario y una cama de hierro en una habitación de la casa.","Museos vivos de La Aldea"],
    ["fedac3.jpeg","fedacVivos","Los aperos del campo","14 de junio de 2002","Arcadio Suárez · FEDAC","Yugos, herramientas y un trillo apoyado en la pared.","Museos vivos de La Aldea"],
    ["fedac4.jpeg","fedacVivos","La visita de la FEDAC a La Aldea","14 de junio de 2002","Arcadio Suárez · FEDAC","Dos personas junto a un haz de cañas en el patio de los museos vivos.","Museos vivos de La Aldea"],
    ["roger1.jpeg","barcoFoto","El Roger de Lluria en Barcelona","Hacia 1919","Postal · Colección Jaume Cifré Sánchez","Miniatura de la postal del vapor en Barcelona.","Vida Marítima"],
    ["roger2.jpeg","barcoFoto","El vapor Roger de Lluria","Sin fecha","Jaume Cifré Sánchez","Miniatura de una fotografía del barco en Barcelona.","Vida Marítima"]
  ];
  for(const [fichero,ref,titulo,fecha,autor,texto,pagina] of copiasDePublicaciones){
    const ficha=archivo.documentos.find(d=>d.ref===ref);
    const id=fichero.split('.')[0];
    const tipo=['nestorDocente','retratoBanda','retratoMiguel'].includes(ref)?'Retrato':['fedacVivos','cascajosPlan','alambique'].includes(ref)?'Del lugar':'De época';
    imagenPublicada(fichero,ref,pagina,ficha.historia,titulo,fecha,autor,texto,tipo);
    const rel=historiaDe(ficha.historia);
    rel.fotos.push(id);
    for(const persona of ficha.personas)P[persona].fotos.push(id);
    if(ref==='barcoFoto')archivo.fotos[id].miniatura=true;
    if(ref==='anejaFotos'&&pagina.includes('287'))archivo.fotos[id].paginaPdf=35;
  }
  archivo.fotos['zafra-1934'].otrasFuentes=['muelle34'];
  if(!historiaDe('muelle').fuentes.includes('muelle34'))historiaDe('muelle').fuentes.push('muelle34');
  archivo.fotos['javier-colegio-1959'].otrasFuentes=['javierPromocion'];
  for(const id of ['pedroO','bibiano','marcos'])P[id].fotos=[...new Set([...P[id].fotos,'zafra-1934'])];
  P.nestor.retrato='nestordocente';
  P.nestor.fotos=['nestordocente',...P.nestor.fotos.filter(id=>id!=='nestordocente')];
  for(const [relatoId,fotoId] of [['antonioCharco','charco-1928'],['cuevas','cuevasfoto'],['flintstones','flintstones'],['muelle','zafra-1934']]){
    const rel=historiaDe(relatoId);
    rel.fotos=rel.fotos.filter(k=>k!==fotoId);
    rel.fotos.splice(relatoId==='antonioCharco'||relatoId==='pianos'?1:0,0,fotoId);
  }
  Object.assign(archivo.hitos.find(h=>h.fuente==='diario1919'),{foto:anuncio,historia:'reina'});
  relato('escuelasPaco','Los libros que Paco quería llevar a La Habana','La Habana · 1920–1924','manzana reina2','paco ana','diario1919 laDiscusion24 patria26',[
    'En el puerto de La Habana se despedía a Domingo León, que iba a embarcar en el vapor Espagne. Entre los que bajaron al muelle estaba Francisco Ramos León. La noticia de agosto de 1920 lo presenta como presidente de la Sección de Cultura de la Asociación Canaria.',
    'Un mes después, una crónica de la misma sección agradecía a los socios que hubieran regalado libros para la biblioteca. Quienes todavía no habían contestado a la primera carta iban a recibir otra.',
    'Había prisa. Septiembre era el mes en que empezaban las clases y la sección quería abrir escuelas de enseñanza elemental y superior. Paco conocía de cerca el comienzo de curso. El septiembre anterior había anunciado en la prensa la matrícula de su colegio de la calle Reina.',
    'En diciembre, la Asociación acababa de mudarse a un edificio de tres plantas en el paseo de Martí. Seguía en pie la idea de las escuelas para los hijos de los socios. A los adultos recién llegados a Cuba querían ofrecerles clases de formación técnica.',
    'En 1924 aparece el nombre de Paco en la directiva de otra entidad, la Sociedad Canarias. Desde allí, él y Cayetano Bethencourt firmaron una circular para poner en marcha El Libro Canario. Cada mes querían publicar un tomo de entre trescientas y cuatrocientas páginas.',
    'Un lector de La Habana podía encargar el primer volumen por un peso. Para las bibliotecas, ateneos y otros centros culturales se apartarían cien ejemplares. Entre los autores elegidos estaban José de Viera y Clavijo y Agustín Millares Torres.'
  ],'Los periódicos describen el proyecto de las escuelas y los planes de la colección. Para conocer qué se llegó a inaugurar y qué volúmenes se imprimieron falta seguir las actas de las dos asociaciones.');
  relato('magisterioPaco','Antes de Cuba, un nombre en la Escuela Normal','Canarias · 1906–1914','magisterio-aldea epoca11','paco ramos faustina','aspirantes05 registro testimonio colegio diario1919',[
    'El nombre de Francisco se repite en los papeles de la escuela. En 1905 y en 1906 las listas de aspirantes a las escuelas de niños de Canarias terminan con el mismo nombre, Francisco Ramos Díaz. Así se llamaba el padre de Faustina y de Paco.',
    'Al pasar a las notas de segundo curso de 1910 cambia el segundo apellido. Un Francisco Ramos León obtuvo sobresaliente en Trabajos manuales y notable en Pedagogía.',
    'En abril de 1911, la Gaceta de Tenerife anunció tres nombramientos de maestros interinos. El primero, para un lugar de Las Palmas que el periódico escribe «Marsagán», recayó en Francisco Ramos León.',
    'En julio de 1913 llegó a la Escuela Normal un título de maestro de primera enseñanza elemental con ese nombre. Y en la primavera siguiente aparece un Francisco Ramos León entre quienes pidieron examinarse para ser secretarios de juzgados municipales.',
    'El nieto de Paco recordaba 1915 como el año del viaje a Cuba. En La Habana podemos seguir a su abuelo por el nombre del colegio, por el teléfono y hasta por el portal de la calle Reina. Las noticias canarias de estos primeros años nos dejan una pregunta. ¿Era aquel estudiante el futuro director del Santo Tomás?'
  ],'Las noticias escolares y la solicitud de examen se conservan como pistas. Para asignarlas a Paco falta un documento con su origen o filiación. La fotografía de los docentes corresponde a la generación de su padre en La Aldea en los años treinta.');
  const prensaEscuelas=[
    ["aspirante06","oficios","ramos","memoria-francisco-1906","Canarias · 21 jul 1906","Otra convocatoria de escuelas para Francisco Ramos Díaz","Gaceta de Madrid · 21 jul 1906 · n.º 202 · pág. 309","El rector firmó la relación en Sevilla el 12 de julio. Francisco Ramos Díaz es el séptimo y último aspirante de la lista de escuelas elementales de niños de Canarias. La convocatoria no da el resultado.","boe",21,1],
    ["notasPaco10","magisterioPaco","paco","defensor-1910-05-30-p05-notas","Magisterio · mayo de 1910","Dos calificaciones de segundo curso","El Defensor del Magisterio · 30 may 1910 · pág. 5","Francisco Ramos León obtuvo sobresaliente en Trabajos manuales y notable en Pedagogía. El recorte no indica de dónde era el alumno.","0000020872",5,1],
    ["interinoPaco11","magisterioPaco","paco","gaceta-1911-04-25-p02-marsagan","Las Palmas · abril de 1911","Un nombramiento interino en «Marsagán»","Gaceta de Tenerife · 25 abr 1911 · pág. 2","La primera de tres interinidades corresponde a Francisco Ramos León. El periódico imprime «Marsagán (Las Palmas)». Falta cotejar la escuela con el expediente personal.","0003948740",2,1],
    ["tituloPaco13","magisterioPaco","paco","gaceta-1913-07-24-p02-titulo","Escuela Normal · julio de 1913","Un título en la Escuela Normal","Gaceta de Tenerife · 24 jul 1913 · pág. 2","La Normal había recibido el título de maestro de primera enseñanza elemental a nombre de Francisco Ramos León para entregárselo. El aviso no permite saber si ya lo había recogido.","0003952058",2,1],
    ["secretarioPaco14","magisterioPaco","paco","prensa-1914-04-28-p01-oposicion","Canarias · abril de 1914","Una solicitud de examen para secretario","La Prensa · 28 abr 1914 · portada","Francisco Ramos León aparece entre los solicitantes de un examen para secretarios de juzgados municipales. No hay resultado ni dato familiar que identifique al candidato.","0004217800",1,1],
    ["culturaAgosto20","escuelasPaco","paco","prensa-1920-08-18-p01-cultura","La Habana · agosto de 1920","Una despedida en el puerto","La Prensa · 18 ago 1920 · portada","Francisco Ramos León figura como presidente de Cultura de la Asociación Canaria entre quienes despidieron a Domingo León, que viajaba a Europa en el Espagne.","0004224145",1],
    ["escuelasCuba20","escuelasPaco","paco","progreso-1920-09-18-p01-escuelas","La Habana · septiembre de 1920","El proyecto de escuelas de la Asociación Canaria","El Progreso · 18 sep 1920 · portada","La sección presidida por Ramos León solicitaba que se estudiara pronto el proyecto de enseñanza elemental y superior. También agradecía las donaciones de libros para la biblioteca.","0003845623",1],
    ["culturaOctubre20","escuelasPaco","paco","prensa-1920-10-20-p01-paisano","La Habana · octubre de 1920","Francisco Ramos León, presidente de Cultura","La Prensa · 20 oct 1920 · portada","La nota «Paisano enfermo» identifica al responsable de la sección con nombre y dos apellidos.","0004224266",1],
    ["marti20","escuelasPaco","paco","prensa-1920-12-03-p01-escuelas","Paseo de Martí · diciembre de 1920","Las clases para hijos de socios y recién llegados","La Prensa · 3 dic 1920 · portada","La mudanza de la Asociación al número 107 del paseo de Martí da pie a describir el trabajo de la sección que presidía Ramos León.","0004224345",1],
    ["sociedadCanarias24","escuelasPaco","paco","prensa-1924-05-17-p02-sociedad","La Habana · mayo de 1924","La primera directiva de la Sociedad Canarias","La Prensa · 17 may 1924 · pág. 2","Francisco Ramos León aparece al frente de Cultura y Cayetano Bethencourt Apolinario en la presidencia general.","0004774990",2],
    ["pilarSaavedra24","carta","paco","gaceta-1924-05-21-p01-viuda","San Nicolás y La Habana · mayo de 1924","Pilar Saavedra Benítez, la vecina de San Nicolás","Gaceta de Tenerife · 21 may 1924 · portada","La carta de Ernesto Cabrera y Tomás González Rodríguez da el nombre de la viuda y menciona las gestiones de Francisco Ramos León. Dos periódicos publicaron la carta. Se trata de un mismo testimonio.","0003967757",1],
    ["libroCanario24","escuelasPaco","paco","gaceta-1924-06-12-p01-libro-canario","La Habana · febrero de 1924","Un proyecto editorial para acercar las islas a Cuba","Gaceta de Tenerife · 12 jun 1924 · portada","La circular lleva las firmas de Cayetano Bethencourt y Francisco Ramos León y está fechada en febrero en La Habana. Anuncia una colección de obras de autores canarios, El Libro Canario.","0003967852",1]
  ];
  const recortesEscuelas=[];
  for(const [ref,relatoId,persona,fichero,lugar,titulo,origen,nota,ejemplar,pagina,pendiente] of prensaEscuelas){
    const url=ejemplar==='boe'?'https://www.boe.es/gazeta/dias/1906/07/21/pdfs/GMD-1906-202.pdf#page=21':
      'https://veda.bbtk.ull.es/pdf.raw?lang=es&page='+pagina+'&query=id%3A'+ejemplar+'&view=hemeroteca#page=1';
    documento(ref,relatoId,persona,'registro',lugar,titulo,origen,nota,url);
    recortesEscuelas.push({fichero,ref,pendiente:!!pendiente,personas:[persona],historia:relatoId,pie:titulo+'. '+nota});
  }
  const prensaEscuela=historiaDe('magisterioPaco');
  prensaEscuela.fuentes.unshift('aspirante06');
  prensaEscuela.acceso='tituloPaco13';
  prensaEscuela.relacionados=['oficios','reina','callePaco'];
  const cultura=historiaDe('escuelasPaco');
  cultura.acceso='libroCanario24';
  cultura.relacionados=['reina','beneficencia','carta','regreso'];
  matricula.relacionados.push('magisterioPaco','escuelasPaco');
  callePaco.relacionados.push('magisterioPaco','escuelasPaco');
  beneficencia.relacionados.push('escuelasPaco','carta');
  historiaDe('oficios').parrafos.splice(3,0,'Un año después, en la convocatoria de julio de 1906, Francisco Ramos Díaz volvió a cerrar la lista. Eran siete aspirantes. Las plazas ofrecían un sueldo inferior a dos mil pesetas.');
  historiaDe('oficios').relacionados=['magisterioPaco'];
  P.ramos.biografia+=' En julio de 1906 volvió a aparecer un Francisco Ramos Díaz en una lista de aspirantes a las escuelas de Canarias. La convocatoria no identifica el municipio del candidato.';
  const cartaPilar=historiaDe('carta');
  cartaPilar.titulo='Pilar Saavedra, la viuda de San Nicolás';
  cartaPilar.fecha='Cuba y Canarias · 19 y 21 de mayo de 1924';
  cartaPilar.parrafos[0]='El 19 de mayo de 1924, El Progreso publicó una carta que los emigrantes canarios en Cuba querían hacer llegar a los alcaldes y a los párrocos de las islas. Dos días después apareció en la Gaceta de Tenerife. La vecina de San Nicolás de la que hablaban se llamaba Pilar Saavedra Benítez.';
  cartaPilar.relacionados=['escuelasPaco','beneficencia'];
  cartaPilar.acceso='pilarSaavedra24';
  Object.assign(archivo.hitos.find(h=>h.fuente==='aviso'),{historia:'carta',otras:['pilarSaavedra24'],texto:'El Progreso y la Gaceta de Tenerife publicaron una carta sobre las gestiones de Paco en favor de Pilar Saavedra Benítez, viuda de San Nicolás.'});
  P.paco.biografia+=' En 1920 presidía Cultura en la Asociación Canaria de La Habana. Cuatro años después, ya en la Sociedad Canarias, firmó con Cayetano Bethencourt el proyecto de El Libro Canario.';
  hito(1920,0,'Las escuelas que propuso la Asociación Canaria','La sección presidida por Paco preparaba clases para los hijos de los socios y para los recién llegados.','paco','habana','escuelasCuba20','manzana','Prensa de época');
  Object.assign(archivo.hitos.at(-1),{historia:'escuelasPaco',otras:['culturaAgosto20','marti20']});
  hito(1924,0,'Cien ejemplares para bibliotecas y ateneos','Paco y Cayetano Bethencourt firman en febrero la circular de El Libro Canario. En junio se publica en la Gaceta de Tenerife.','paco','habana','libroCanario24','reina2','Circular');
  Object.assign(archivo.hitos.at(-1),{historia:'escuelasPaco',otras:['sociedadCanarias24']});
  // El mismo viaje, desde la llegada a la playa hasta la lectura en la plaza.
  const creditoSorriba='Fotógrafo sin identificar · P. Suárez · La Sorriba, n.º 15, abril de 1984';
  imagenPublicada('camino-galo-ponte.png','sorriba','Pág. 7 · fotografía superior','gaceta',
    'Desde la playa con Galo Ponte','14 feb 1927',creditoSorriba,
    'El ministro y el alcalde, a lomos de un camello, emprenden el camino desde la playa hasta el casco de La Aldea.');
  imagenPublicada('peticion-aldea-1927.png','sorriba','Pág. 7 · fotografía inferior','gaceta',
    'Un niño lee la petición de La Aldea','14 feb 1927',creditoSorriba,
    'Entre el público de la plaza, un niño de ocho años lee ante Galo Ponte la petición de los vecinos por el pleito de las tierras.');
  const visitaPonte=['camino-galo-ponte','peticion-aldea-1927'];
  historiaDe('gaceta').fotos.unshift(...visitaPonte);
  historiaDe('pleito').fotos.push(...visitaPonte);
  P.juan.fotos.push(...visitaPonte);
  Object.assign(archivo.hitos.find(h=>h.fuente==='sorriba'),{historia:'gaceta',foto:'peticion-aldea-1927'});

  const destinosFotos={
    cambu:['carmela',['carmela','padreC']],
    fotosGanania:['vivos',['lidia','josePedro']],
    inmemoriam:['galdar',['lorenza','carlos'],'Retrato','Gáldar · 2022'],
    raykoBanda:['pianos',['rayko'],'Retrato'],
    coral:['gloria',['juanB'],'De época','Guanarteme · 2019 · pág. 14'],
    mirador:['mirador',['hector']],
    nuevaVia:['anden',['bibiano','faustina'],'Del lugar']
  };
  for(const [fichero,ref,titulo,fecha,autor,texto,pagina] of [
    ["cambulloneros-puerto-luz.jpg","cambu","Cambulloneros en el Puerto de La Luz","Sin fecha · Publicada el 22 de mayo de 2010","Caridad Rodríguez Pérez-Galdós, FEDAC","Un hombre sube por una escalera de cuerda al costado de un buque. Otros hombres esperan en las barcas y varios pasajeros miran desde la cubierta.","BienMeSabe, n.º 314 · Foto de portada del artículo"],
    ["ganania-mayores-ninos.jpg","fotosGanania","Mayores y niños en La Gañanía","Publicada el 20 de agosto de 2026","Redacción BienMeSabe · Fotógrafo sin identificar","Un grupo de niños escucha a los mayores en el patio, ante la fachada de piedra del museo.","BienMeSabe, n.º 1162 · Foto de portada del artículo"],
    ["ganania-tostando-millo.jpg","fotosGanania","Tostando millo en La Gañanía","Publicada el 20 de agosto de 2026","Redacción BienMeSabe · Fotógrafo sin identificar","Una mujer remueve el millo en un tostador al aire libre mientras otra observa sentada.","BienMeSabe, n.º 1162 · Foto interior del artículo"],
    ["lorenza.jpeg","inmemoriam","Lorenza Ramos Barrionuevo","Publicada el 7 de febrero de 2022","Radio Faro del Noroeste · Fotógrafo sin identificar","Retrato de la profesora de la Escuela de Música Pedro Espinosa de Gáldar, con gafas de sol.","In memoriam"],
    ["rayko.jpeg","raykoBanda","Rayko León al piano","Sin fecha","Perinké Big Band · Fotógrafo sin identificar","El pianista toca un piano blanco en una fotografía en blanco y negro.","Perfil de Rayko León"],
    ["coral-alcaravan.jpeg","coral","Coral Alcaraván – Sagrada Familia","Programa de 2019","IV Semana Canaria de la Música Coral · Fotógrafo sin identificar","La coral ante el altar, con el director y el pianista en primer plano. El programa identifica al director como Juan Ramos Barrionuevo.","Pág. 14"],
    ["hotel-costa-del-sol.jpeg","mirador","El Hotel Costa del Sol de Torremolinos","Sin fecha · Hotel inaugurado en 1954","Archivo CTI-UMA","La entrada del hotel con su rótulo y una escalinata. En su sala Mirador del Barco actuaba la orquesta Héctor-Cubaldo.","Pág. 190"],
    ["viaPortada.jpeg","nuevaVia","La inauguración del tramo de El Risco","7 de abril de 2017","Galería de Infonortedigital · Fotógrafo sin identificar","Escolares y adultos reunidos al pie del risco durante la apertura del nuevo tramo de carretera entre El Risco y el Andén Verde.","Portada de la galería"]
  ]){
    const [historia,personas,tipo,lugar]=destinosFotos[ref];
    const id=fichero.split('.')[0];
    imagenPublicada(fichero,ref,pagina,historia,titulo,fecha,autor,texto,tipo);
    const relato=historiaDe(historia);
    if(ref==='inmemoriam')relato.fotos.unshift(id);
    else relato.fotos.push(id);
    if(!relato.fuentes.includes(ref))relato.fuentes.push(ref);
    if(!archivo.documentos.some(d=>d.ref===ref)){
      archivo.documentos.push({ref,historia,personas,tipo:'foto',lugar,nota:archivo.fuentes[ref][2]});
    }
    for(const persona of personas){
      P[persona].fotos.push(id);
      if(!P[persona].fuentes.includes(ref))P[persona].fuentes.push(ref);
    }
  }
  P.lorenza.retrato='lorenza';
  P.lorenza.fotos=['lorenza',...P.lorenza.fotos.filter(x=>x!=='lorenza')];
  // Un único ejemplar cuando el mismo retrato o foto aparece en varias obras.
  archivo.fotos['juan-leon-llarena'].otrasFuentes=['retrato','rancho'];
  archivo.fotos.mary.otrasFuentes=['tarjeta'];
  archivo.fotos.pregon2.otrasFuentes=['pregonVivos'];
  archivo.fotos.ganania.otrasFuentes=['fotosGanania'];
  historiaDe('panderos').fotos.unshift('juan-leon-llarena');

  archivo.recortes=[
    ...recortesEscuelas,
    {fichero:patria26,ref:'patria26',foto:patria26,personas:['paco'],historia:'reina',pie:'Patria Isleña, marzo de 1926. Junto al nombre de Francisco Ramos León se lee director-propietario.'},
    {fichero:anuncio,ref:'diario1919',foto:anuncio,personas:['paco'],historia:'reina',pie:'Anuncio del Gran Colegio Santo Tomás, dirigido por Francisco Ramos León. Diario de la Marina, 1 de septiembre de 1919.'},
    {fichero:homenajePaco,ref:'laDiscusion24',foto:homenajePaco,personas:['paco'],historia:'beneficencia',pie:'Homenaje en el Conservatorio Falcón de La Habana. La Discusión, 29 de julio de 1924.'},
    {fichero:'bibiano-cursillos-1931',ref:'cursillos31',personas:['bibiano'],pie:'Las Noticias, 2 de noviembre de 1931. Bibiano figura con el 51, entre el 50 y el 52.'},
    {fichero:'espinos-1959',ref:'escuela59',personas:['bibiano'],pie:'Santiago Sosa Pérez, de Gáldar a la unitaria de Los Espinos. La columna central recoge el 834 de la oposición de 1957.'},
    {fichero:'aldea-escuelas-1924',ref:'espinos24',personas:['bibiano','juanRios'],pie:'En las filas 130, 131 y 132 se leen El Hoyo, Los Espinos y Tasarte. El 1 cambia de columna según se asigne la escuela a un maestro o a una maestra.'},
    {fichero:'aldea-espinos-1925',ref:'espinos25',personas:['bibiano'],pie:'En octubre de 1925, Los Espinos aparece entre las plazas vacantes.'},
    {fichero:'bibiano-1931',ref:'aspirante31',personas:['bibiano'],pie:'N.º 44. Bibiano Sánchez Ojeda, admitido a las oposiciones.'},
    {fichero:'bibiano-1936',ref:'gaceta36',personas:['bibiano'],pie:'N.º 2 de los maestros propuestos en Las Palmas.'},
    {fichero:'bibiano-1940',ref:'expediente40',personas:['bibiano'],pie:'El anuncio judicial de agosto de 1940 recoge la edad y el pueblo de Bibiano.'},
    {fichero:'bibiano-1944',ref:'titulo44',personas:['bibiano'],pie:'Fila 133. Primero aparece la fecha de nacimiento y a la derecha la del título.'},
    {fichero:'bibiano-1954',ref:'escalafon54',personas:['bibiano'],pie:'Bibiano en la relación de ascensos a quinta categoría.'},
    {fichero:'bibiano-1961',ref:'reingreso61',personas:['bibiano'],pie:'En el apartado del día 6 de septiembre, junto a su nombre se lee «reingresado, Las Palmas».'},
    {fichero:'juan-sep46',ref:'juanSep46',personas:['juanRios'],pendiente:true,pie:'20 de septiembre de 1946. En la fila 986, destino provisional en Pelúgano, Aller.'},
    {fichero:'juan-oct46',ref:'juanOct46',personas:['juanRios'],pendiente:true,pie:'1 de octubre de 1946. En la misma fila 986, destino definitivo en Sobrefoz, Ponga.'},
    {fichero:'tasarte-1950',ref:'tasarte50',personas:['juanRios'],pie:'Tasarte. Se propone crear una escuela para niños y transformar la mixta en escuela de niñas.'},
    {fichero:'tasartico-1950',ref:'tasarte50',personas:['juanRios'],pie:'Tasartico, bajo el epígrafe de supresiones de la misma orden provisional.'},
    {fichero:'tasartico-mar55',ref:'tasartico55',personas:['juanRios'],pie:'Marzo de 1955. En la propuesta provisional, Carmen Macías Martín figura en la misma línea que Tasartico.'},
    {fichero:'tasartico-jul55',ref:'tasarticoJul55',personas:['juanRios'],pie:'Julio de 1955. En la lista definitiva, Carmen Chinea Negrín figura en Tasartico y Carmen Macías Martín en El Mudo.'},
    {fichero:'tasarte-1957',ref:'tasarte57',personas:['juanRios'],pie:'Abril de 1957. En Tasarte, la escuela unitaria figura junto al nombre de Fernando Poch Galcerán.'},
    {fichero:'tasartico-mar59',ref:'tasartico59',personas:['juanRios'],pie:'Marzo de 1959. Carmen Chinea Negrín y la mixta de Tasartico, bajo el epígrafe de Las Palmas.'},
    {fichero:'juan-mar58',ref:'juanMar58',personas:['juanRios'],pendiente:true,pie:'Marzo de 1958. El maestro volante n.º 4 del grupo de Las Palmas.'},
    {fichero:'ramos-1905',ref:'aspirantes05',personas:['ramos'],pie:'Los dos León Llarena y Francisco Ramos Díaz en una lista de nueve aspirantes a maestro.'},
    {fichero:'pedro-1938',ref:'pedro38',personas:['pedroO'],pie:'El asiento 466 identifica a Pedro Sánchez Ojeda en La Aldea y la mercancía que exportaba.'},
    {fichero:'juan-1955',ref:'juan55',personas:['juanRios'],pendiente:true,pie:'Juan Ríos Martín cierra este grupo en la provincia de Las Palmas. El listado no distingue a los homónimos.'},
    {fichero:'ramos-1934',ref:'elBarrio34',personas:['ramos'],pie:'Francisco Ramos Díaz en la propuesta de 1934 para El Barrio.'},
    {fichero:'juan-1946',ref:'juan1946',personas:['juanRios'],pendiente:true,pie:'Tribunal de Las Palmas, 10,89 puntos y más de seis años de servicios. Falta identificar al abuelo.'},
    {fichero:'juan-1959',ref:'juanEscalafon59',personas:['juanRios'],pendiente:true,pie:'Otro Juan Ríos Martín en el escalafón de 1959. No se conoce su filiación.'},
    {fichero:'colegio-la-aldea-1961',ref:'adopcionColegio',personas:['javier'],pie:'La orden de 1961 sobre el colegio de Javier, publicada el 22 de agosto.'},
    {fichero:'colegio-leon',ref:'leonEgb',personas:['gloriaS','carmenLeon'],pie:'El colegio León figura con el código 35002901.'},
    {fichero:'bibiano-1943',ref:'escuela43',personas:['bibiano'],pie:'Bibiano Sánchez Ojeda en la escuela de Los Espinos.'},
    {fichero:'jose-1975',ref:'boeJose',personas:['hermanoE'],pie:'José Ríos Martín, número 10 del primer tribunal de Las Palmas.'},
    {fichero:'ana-maria-1979',ref:'boeAnaPedro',personas:['anaMari'],pie:'Ana María Sánchez Ramos, en Matemáticas y Ciencias Naturales.'},
    {fichero:'pedro-1979',ref:'boeAnaPedro',personas:['pedroS'],pie:'Pedro Alfonso Sánchez Ramos, en Ciencias Sociales.'},
    {fichero:'gloria-1979',ref:'boeGloria',personas:['gloriaS'],pendiente:true,pie:'Gloria Esther Sánchez Ramos figura en Filológicas. Falta confirmar si es la hermana de Ana María.'},
    {fichero:'elena-1932',ref:'elenaGaceta',personas:['elena'],pendiente:true,pie:'Elena Ramos León en una lista de maestras. Su parentesco con Faustina está por comprobar.'},
    {fichero:'elena-1942',ref:'elenaPlantilla',personas:['elena'],pendiente:true,pie:'Diez años después, el mismo nombre figura en Las Palmas con el número 10.116.'},
    {fichero:'furel',ref:'furel',personas:['alberto'],pie:'Alberto Ramos Barrionuevo, compositor del tango Furel.'},
    {fichero:'hector-1953',ref:'hectorPasodoble',personas:['hector'],pie:'José Antonio Ramos Barrionuevo, autor de No te olvido, mi España.'}
  ];
  // Solo el testimonio de Diego une a Javier con Ana María. La escuela y los
  // partidos explican el entorno, pero no dan el grado de parentesco.
  archivo.fuentes.futbolJavier=['Javier, primo de Ana María, y los partidos con Juan','Testimonio de Diego Javier Ríos Sánchez',
    'Diego recuerda que Javier León Sosa, el padre de Isa, era primo de su madre, Ana María Sánchez Ramos. Cuando era joven jugaba al fútbol con Juan Sánchez Ramos, hermano de Ana María. Diego no precisa el grado, el campo ni el equipo.'];
  archivo.primos.push(['anaMari','javier','futbolJavier']);
  P.anaMari.biografia+=' Entre sus primos, Diego recuerda a Javier León Sosa, el padre de Isa.';
  P.javier.biografia+=' En casa de Diego lo recuerdan como primo de Ana María Sánchez Ramos. De joven jugaba al fútbol con Juan, el hermano mayor de Ana María.';
  P.juanS.biografia+=' De joven jugaba al fútbol con Javier León Sosa, el padre de Isa.';
  P.isabel.biografia+=' Diego recuerda que el padre de Isa y su madre, Ana María Sánchez Ramos, eran primos.';
  for(const id of ['anaMari','javier','juanS','isabel'])P[id].fuentes.push('futbolJavier');
  relato('futbolJavier','Javier y Juan, compañeros de fútbol','La Aldea · Los años del colegio',
    'javier-colegio-1959 imperio cascajosc javier-colegio-2024','javier juanS anaMari isabel magdalena faustina diego joseLeonP luisaSosa',
    'futbolJavier javierColegio javierPromocion padresJavier seis familia',[
      'En casa de Diego, al hablar de Javier León Sosa, salen dos recuerdos. Era primo de Ana María Sánchez Ramos. Y de jovencito jugaba al fútbol con Juan Sánchez Ramos, el hermano mayor de Ana María. Al cabo de los años, Javier sería el padre de Isa.',
      'En la fotografía del 15 de agosto de 1959, Javier está de pie, el segundo por la izquierda. Acababa de terminar el bachillerato con la primera promoción del Sagrado Corazón de Jesús. Juan, nacido en 1942, tenía por entonces unos diecisiete años.',
      'En La Aldea había un llano junto a La Sociedad que servía para las clases de Educación Física y para jugar al fútbol. Francisco Suárez Moreno recordaba el gentío que acudió allí a ver al San Nicolás enfrentarse al Imperio. Era un niño y aún se acordaba del gol del empate, obra de Fefo Navarro Casas.',
      'En 1960, los domingos del llano de Los Calixtos se los repartían los Estudiantes, del colegio, y los Aparceros, con jugadores del resto del pueblo. En una foto sin fecha, los jugadores del Imperio posan en dos filas. El pie de foto solo da el nombre del equipo.',
      'Del lado de Ana María, la rama León pasa por su madre, Faustina Ramos León, y por su abuela, María Magdalena León Llarena. Del lado de Javier están sus padres, José León del Pino y Luisa Sosa Suárez. En el árbol, la línea de primos reúne a Ana María y Javier.'
    ],'El parentesco procede de Diego. El grado y los antepasados comunes siguen abiertos. La fotografía del Imperio carece de nombres y fecha. No tenemos identificado el equipo ni el campo de Javier y Juan.');
  historiaDe('futbolJavier').relacionados=['leonLlarena','javier','cuentas'];
  historiaDe('futbolJavier').ilustraciones=['cascajosc','javier-colegio-2024'];
  documento('imperioAldea','futbolJavier','javier juanS','foto','La Aldea · sin fecha','Los jugadores del Imperio','Artevirgo · 29 de marzo de 2006',
    'Una formación del Imperio. El pie identifica el equipo y deja sin identificar a los jugadores.','https://artevirgo.blogia.com/2006/032902-el-equipo-imperio.php');
  documento('cascajosFutbol','futbolJavier','javier juanS','foto','La Aldea · hacia 1957–1958','El San Nicolás frente al Imperio','Francisco Suárez Moreno · Artevirgo · 25 de septiembre de 2006',
    'El cronista recuerda un empate a un gol en el llano de Los Calixtos. La foto que acompaña el texto es del campo de Los Cascajos. Son dos escenarios distintos.','https://artevirgo.blogia.com/2006/092501-paisajes-en-el-recuerdo-iii-los-cascajos-el-san-nicolas-y-el-imperio.php');
  documento('estudiantesAparceros','futbolJavier','javier juanS','registro','Los Calixtos · 1960','Los domingos de los Estudiantes y los Aparceros','Francisco Suárez Moreno · El Colegio Libre Adoptado · 2004 · pp. 152–153',
    'Suárez Moreno describe los partidos de 1960 y el origen de la Unión Deportiva San Nicolás. La foto de la página siguiente no identifica a Javier ni a Juan.','https://mdc.ulpgc.es/files/original/93ab10e57acb40e53ec9c63d7a4bea1f44e43537.pdf#page=149');
  imagenPublicada('imperio.jpg','imperioAldea','Artevirgo · 29 de marzo de 2006','futbolJavier','El equipo Imperio de La Aldea','Sin fecha · Publicada en 2006','Artevirgo · Fotógrafo sin identificar',
    'Los jugadores del Imperio posan en dos filas. El pie de la foto no da los nombres. Imagen de contexto del fútbol aldeano.');
  imagenPublicada('cascajosc.jpg','cascajosFutbol','Artevirgo · 25 de septiembre de 2006','futbolJavier','La Aldea y el campo de Los Cascajos','Publicada en 2006','Artevirgo · Fotógrafo sin identificar',
    'Desde Los Cascajos, con el campo en primer plano, el cronista vuelve en su relato a los partidos de Los Calixtos.','Del lugar');
  for(const id of ['javier','juanS'])P[id].fotos.push('imperio','cascajosc');
  historiaDe('javier').relacionados=[...new Set(['futbolJavier',...(historiaDe('javier').relacionados||[]),'cuentas'])];
  hito(1960,0,'Los domingos de fútbol en Los Calixtos','Los Estudiantes y los Aparceros se enfrentaban cada domingo. La familia recuerda a Javier y Juan jugando juntos, sin precisar el año ni el equipo.','javier juanS','aldea','estudiantesAparceros','imperio','Contexto histórico');
  Object.assign(archivo.hitos.at(-1),{historia:'futbolJavier',otras:['futbolJavier','cascajosFutbol']});

  // José y Pedro son hermanos entre sí. No se asignan padres ni se enlazan
  // como hermanos de Magdalena y Juan solo por coincidir los dos apellidos.
  persona('joseLL','José','León Llarena','m',0,'Maestro · Moya','moya',
    'José y su hermano Pedro estudiaron en la Escuela Normal de Las Palmas. En la lista de aspirantes de 1905 aparecen seguidos. En 1919 la Gaceta computó a José León Llarena más de tres años como interino. En 1923 el periódico de los maestros lo sitúa en Caboverde, en Moya. En el anuario de 1927 el nombre del maestro está justo debajo del del cura, Juan León Llarena.',
    'moya villa','normal aspirantes05','José de León y Llarena · maestro de Caboverde');
  persona('pedroLL','Pedro','León Llarena','m',0,'Maestro · La Plaza','aldea',
    'Pedro y José León Llarena eran hermanos. En el curso de 1890 a 1891, Pedro tuvo que dejar la escuela de Mogán. Después de varios meses sin cobrar, volvió a casa de sus padres en La Aldea. Más tarde enseñó en la escuela de La Plaza. El anuario de 1927 lo sitúa en San Nicolás como maestro nacional.',
    'plaza pueblo','normal aspirantes05 escuelaPedro prensaPedro','Pedro de León y Llarena · maestro de Mogán');
  archivo.hermandad.push(['joseLL','pedroLL','normal']);
  archivo.fuentes.normal[3]=archivo.fuentes.normal[3].replace('#page=30','#page=31');
  archivo.fuentes.prensaPedro[2]='La noticia enumera a los maestros de los que aún no se había recibido el oficio de apertura de las clases de adultos. Pedro León Llarena está en esa relación. El aviso trata del trámite administrativo.';
  archivo.documentos.find(d=>d.ref==='prensaPedro').nota=archivo.fuentes.prensaPedro[2];
  for(const [ref,ids] of [['aspirantes05',['joseLL','pedroLL']],['prensaPedro',['pedroLL']],['escuelaPedro',['pedroLL']]]){
    archivo.documentos.find(d=>d.ref===ref).personas.push(...ids);
  }
  archivo.recortes.find(c=>c.ref==='aspirantes05').personas.push('joseLL','pedroLL');
  archivo.documentos.push({ref:'normal',personas:['joseLL','pedroLL','magdalena','juan','ramos'],historia:'leonLlarena',tipo:'registro',lugar:'Las Palmas · 1887–1888',nota:archivo.fuentes.normal[2]});
  relato('leonLlarena','Los hermanos León Llarena','La Aldea, Mogán y Moya · 1888–1927',
    'juan-leon-llarena moya plaza villa','magdalena juan joseLL pedroLL ramos alcalde faustina anaMari javier joseLeonP',
    'familia registro normal aspirantes05 escuelaPedro prensaPedro librosAldea archivoAPSNT futbolJavier tierras',[
      'En la familia de Faustina, los León Llarena eran su madre y su tío. María Magdalena León Llarena era sastre. Juan León Llarena, el cura León, formó la primera banda de música del pueblo. A los dos los recuerda la familia como hermanos.',
      'Al pasar las páginas de la historia del colegio aparecen otros dos hermanos con los mismos apellidos. Francisco Suárez Moreno los llama José y Pedro y los sitúa en la Escuela Normal de Las Palmas en 1888, un año después de Francisco Ramos Díaz, el hombre con quien se casaría Magdalena.',
      'Pedro salió de La Aldea para enseñar en Mogán. En el curso de 1890 a 1891, el Ayuntamiento estaba tan endeudado que dejó de pagar al maestro. Pasaron los meses y Pedro acabó por volver a casa de sus padres en La Aldea. Años después enseñó en la escuela de La Plaza.',
      'En 1905, los dos hermanos volvieron a coincidir en una lista de nueve aspirantes a escuelas de niños en Canarias. Pedro tenía el número cuatro y José el cinco. Cerraba la relación, con el nueve, Francisco Ramos Díaz.',
      'La primera vez que encontramos juntos los nombres de Juan y José en estos documentos es en un acta de San Nicolás del 8 de mayo de 1910. Los dos figuran como interventores. Diecisiete años después basta abrir el anuario por Moya. Debajo del nombre de Juan León Llarena, el cura, se lee el de José León Llarena, el maestro. Cuatro páginas más adelante, el maestro de San Nicolás es Pedro.',
      'En la historia de la familia, el hilo sigue por Faustina y por su hija Ana María. Diego recuerda que su madre y Javier León Sosa eran primos. Para remontar la otra rama, el nombre que nos lleva una generación más atrás es el del padre de Javier, José León del Pino.'
    ],'La familia identifica a Magdalena y Juan como hermanos. El cronista identifica a José y Pedro como hermanos. Para reunir a los cuatro hace falta cotejar los nombres de sus padres. La boda de Magdalena y Francisco, situada el 18 de mayo de 1892 por la genealogía familiar, es una pista para buscarlos.');
  historiaDe('leonLlarena').relacionados=['futbolJavier','cuentas','pleito','callePaco'];
  historiaDe('leonLlarena').ilustraciones=['plaza','villa'];
  documento('magdalenaFS','leonLlarena','magdalena ramos','registro','La Aldea · 18 de mayo de 1892',
    'María Magdalena León Llarena en el árbol colaborativo','FamilySearch · GPZL-BZK',
    'La ficha recoge la boda con Francisco Ramos Díaz y cinco hijos. En la consulta pública no figuran padres ni hermanos y el contador de fuentes está a cero. La fecha es una pista para buscar la partida.','https://ancestors.familysearch.org/es/GPZL-BZK/mar%C3%ADa-magdalena-le%C3%B3n-llarena-');
  documento('pedroMogan','leonLlarena','pedroLL','registro','Mogán · 1890–1891','El regreso de Pedro a casa de sus padres',
    'Francisco Suárez Moreno · Mogán, de pueblo aislado a cosmopolita · 1997 · pág. 108',
    'La crisis de las cuentas municipales dejó a Pedro León Llarena sin cobrar. Volvió con sus padres a La Aldea. La página no los nombra.','https://www.saltodelpastorcanario.org/web/wp-content/uploads/2026/05/Mog%C3%A1ndPuebloAisladoaCosmopolita-FranciscoSu%C3%A1rezMoreno-EdAytodMog%C3%A1n-MemoriaDigitCanariasULPGC-Mog%C3%A1nLAldeaSN-GC-ArchDocFSPC1997..pdf#page=110');
  documento('joseInterino','leonLlarena','joseLL','registro','Gran Canaria · 9 de mayo de 1919','José encabeza la relación de maestros interinos',
    'Gaceta de Madrid · anexo 1 · pág. 480',
    'Se computan tres años, cuatro meses y diecisiete días de servicios interinos a José León Llarena. La lista recoge solicitudes de plaza en propiedad.','https://www.boe.es/gazeta/dias/1919/05/09/pdfs/C00473-00488.pdf#page=8');
  documento('joseTelde','leonLlarena','joseLL','registro','Partido de Telde · 1918','Las cuentas de las clases de adultos',
    'La Voz del Magisterio Canario · 16 de noviembre de 1922 · pág. 8',
    'En una relación sobre el segundo semestre de 1918 figuran Francisco Ramos y José León Llarena en el partido de Telde. A Francisco le falta el segundo apellido.','https://pandora02.bbtk.ull.es/pdf.raw?lang=es&page=8&query=id%3A0000294865&view=hemeroteca#page=1');
  for(const [ref,ids,lugar,titulo,origen,nota,pagina,numero] of [
    ['leonActa10','juan joseLL','San Nicolás · 8 de mayo de 1910','Dos interventores con los mismos apellidos','Boletín Oficial de Canarias · 18 de mayo de 1910 · pág. 3','En el acta de San Nicolás aparecen seguidos Juan León Llarena y José León Llarena. No indica su filiación ni sus oficios.',3,'0002129494'],
    ['leonLista11','alcalde gonzalez ramos joseLL','San Nicolás · 1911','Dos Franciscos en la misma lista','Boletín Oficial de Canarias · 24 de marzo de 1911 · pág. 2','José León Martín figura entre los concejales. Entre los mayores contribuyentes se leen Francisco Ramos González, Francisco Ramos Díaz, José León Llarena, Nicolás Sosa Suárez y Pedro Sosa Suárez. La relación no especifica parentescos.',2,'0002130169'],
    ['leonEdicto11','alcalde joseLL','San Nicolás · 27 de marzo de 1911','El alcalde y el secretario de San Nicolás','Boletín Oficial de Canarias · 21 de abril de 1911 · pág. 2','El edicto distingue al alcalde José León Martín del secretario José León Llarena. La identidad del secretario con el maestro del mismo nombre está por cotejar.',2,'0002130224'],
    ['joseMoya23','joseLL','Caboverde · Moya','Los papeles del maestro de Caboverde','El Eco del Magisterio Canario · 22 de marzo de 1923 · pág. 9','La sección administrativa de Primera Enseñanza pidió documentos para completar el expediente personal de José León Llarena, en Caboverde.',9,'0000018506'],
    ['leonMoya27','juan joseLL','Moya · 1927','Juan y José en dos renglones consecutivos','Anuario General de las Islas Canarias · 1927 · pág. 373','El anuario identifica al cura Juan León Llarena y al maestro nacional José León Llarena en Moya. La cercanía en la página corresponde a los cargos.',373,'0000295634'],
    ['pedroAldea27','pedroLL','San Nicolás · 1927','Pedro, maestro nacional de San Nicolás','Anuario General de las Islas Canarias · 1927 · pág. 377','En el mismo anuario que recoge los nombres de Juan y José en Moya, la ficha de San Nicolás identifica al maestro Pedro León Llarena.',377,'0000295634']
  ])documento(ref,'leonLlarena',ids,'registro',lugar,titulo,origen+' · Biblioteca de la ULL',nota,
    'https://veda.bbtk.ull.es/pdf.raw?lang=es&page='+pagina+'&query=id%3A'+numero+'&view=hemeroteca#page=1');
  for(const [fichero,ref,pendiente=false,pie=archivo.fuentes[ref][2]] of [
    ['leon-llarena-pedro-mogan-1890','pedroMogan'],
    ['san-nicolas-1910-05-18-interventores','leonActa10',true],
    ['san-nicolas-1911-03-24-concejales','leonLista11',true],
    ['san-nicolas-1911-04-21-autoridades','leonEdicto11',true],
    ['leon-llarena-jose-1919','joseInterino'],
    ['leon-llarena-jose-1922-encabezado','joseTelde',false,'Primera columna. La Sección de Primera Enseñanza de Gran Canaria enumera las cuentas de material recibidas.'],
    ['leon-llarena-jose-1922','joseTelde'],
    ['leon-llarena-pedro-1922','prensaPedro'],
    ['eco-magisterio-1923-03-22-moya','joseMoya23'],
    ['moya-1927-anuario-p373-leon','leonMoya27'],
    ['san-nicolas-1927-anuario-p377-pedro-leon','pedroAldea27']
  ]){
    const personas=ref==='prensaPedro'?['pedroLL']:archivo.documentos.find(d=>d.ref===ref).personas;
    archivo.recortes.push({fichero,ref,personas,historia:'leonLlarena',pie,pendiente});
  }
  P.juan.biografia+=' En el anuario de Moya de 1927, justo debajo de su nombre figura un maestro llamado José León Llarena.';
  P.alcalde.biografia+=' En 1911 firmó otro edicto junto al secretario José León Llarena.';
  const calle=historiaDe('callePaco');
  calle.parrafos.splice(2,0,'En marzo de 1911, el boletín oficial reunió en una sola columna a dos vecinos llamados Francisco Ramos González y Francisco Ramos Díaz. Los dos figuraban entre los mayores contribuyentes de San Nicolás. El documento recoge sus nombres, pero no dice si eran padre e hijo.');
  calle.fuentes.push('leonLista11');
  calle.relacionados=[...new Set(['leonLlarena',...(calle.relacionados||[])])];
  hito(1890,1891,'Pedro regresa a casa de sus padres','Tras meses sin cobrar en la escuela de Mogán, Pedro León Llarena regresa a La Aldea.','pedroLL','aldea','pedroMogan','pueblo','Crónica local');
  archivo.hitos.at(-1).historia='leonLlarena';
  hito(1927,0,'Los León Llarena en el anuario','En Moya, Juan es el cura y José el maestro. En San Nicolás enseña Pedro.','juan joseLL','moya','leonMoya27','moya','Anuario');
  Object.assign(archivo.hitos.at(-1),{historia:'leonLlarena',otras:['pedroAldea27']});
  hito(1927,0,'Pedro en la escuela de San Nicolás','El anuario de las islas recoge el nombre de Pedro León Llarena en la ficha del municipio.','pedroLL','aldea','pedroAldea27','plaza','Anuario');
  archivo.hitos.at(-1).historia='leonLlarena';
  documento('escorialJavier','javier','javier','registro','Playa del Inglés · recuerdo publicado en 2026','El cartel del futuro Hotel Escorial','Pedro José Franco López · testimonio de Rafael Vicente Armas Rodríguez · 14 de marzo de 2026',
    'Rafael Vicente Armas Rodríguez atribuye a un Javier León Sosa su entrada en la hostelería. Su primer encargo fue preparar y colgar el anuncio de la futura construcción del hotel. El artículo no nombra a sus familiares.','https://pedrojosefrancolopez.blogspot.com/2026/03/rafael-vicente-armas-rodriguez.html');
  historiaDe('javier').parrafos.push('En otro recuerdo, esta vez en Playa del Inglés, el nombre de Javier León Sosa aparece ligado a una farola. Rafael Vicente Armas Rodríguez cuenta que un hombre de ese nombre le abrió las puertas de la hostelería. Su primer encargo fue diseñar y colgar allí un cartel que anunciaba la construcción del Hotel Escorial.');
  historiaDe('javier').nota='Los pies de foto identifican a Javier en las dos reuniones del colegio. El relato sobre el Hotel Escorial coincide en nombre y apellidos. Falta una segunda referencia para saber si era el padre de Isa.';

  // Cada recorte conserva la referencia y el recorte original, incluso cuando
  // aparece también en la galería. No se crean dos ficheros para la misma pieza.

  // La fuente dice «Viviano». La coincidencia se conserva en el documento,
  // sin convertir la relación de arrendamiento en un vínculo de filiación.
  documento('finca24','padresBibiano','donPedro bibiano','registro','La Aldea · 25 ago 1959',
    'La finca 24 de la carretera al puerto','BOE n.º 203 · Jefatura de Obras Públicas de Las Palmas · págs. 11350–11352',
    'El anuncio de expropiaciones sitúa en una misma fila a Pedro Sánchez Rodríguez, propietario, y a «Viviano Sánchez Ojeda y hermanos», arrendatarios. La columna de superficie indica media fanegada. La relación no especifica el parentesco.',
    'https://www.boe.es/gazeta/dias/1959/08/25/pdfs/BOE-1959-203.pdf#page=31');
  const finca24=recorteDeArchivo('finca-24-puerto-1959','finca24','padresBibiano','donPedro bibiano',
    'En la fila 24, Pedro Sánchez Rodríguez aparece a la izquierda. A la derecha se lee «Viviano Sánchez Ojeda y hermanos». La grafía del nombre es la del impreso.',true);
  recorteEnAlbum(finca24,'padresBibiano','Dos apellidos en la finca 24','25 ago 1959','Pág. 11351 · finca 24',['donPedro']);
  const casaSanchez=historiaDe('padresBibiano');
  casaSanchez.parrafos.splice(7,0,
    'Casi cuarenta años después del accidente de Antonio, la carretera que bajaba de La Aldea al puerto reunió dos de esos nombres en un mismo papel. Para construirla, Obras Públicas enumeró las fincas afectadas. En la número 24, una tierra de regadío de media fanegada, el propietario era Pedro Sánchez Rodríguez.',
    'Al otro extremo de la línea, bajo la palabra «Arrendatario», se lee «Viviano Sánchez Ojeda y hermanos». Así, con dos uves. Si Viviano era el maestro Bibiano, los hermanos arrendaban una tierra de Pedro. El papel registra el arriendo y deja abierta la pregunta de si aquel hombre era su padre.');
  casaSanchez.nota='La familia recuerda los nombres de Pedro Sánchez y María Dolores Ojeda. El segundo apellido de Pedro sigue pendiente de una partida de nacimiento o bautismo de alguno de los hijos.';
  P.donPedro.biografia+=' En 1959 el BOE reunió a un Pedro Sánchez Rodríguez y a «Viviano Sánchez Ojeda y hermanos» en la finca 24 del camino al puerto, como propietario y arrendatarios.';
  P.bibiano.biografia+=' En la carretera de La Aldea al puerto hay una pista sobre el nombre de su padre. El BOE de 1959 cita en la misma finca a «Viviano Sánchez Ojeda y hermanos» y a Pedro Sánchez Rodríguez.';
  hito(1959,0,'La finca 24, camino del puerto','En la relación de Obras Públicas aparecen un Pedro Sánchez Rodríguez y «Viviano Sánchez Ojeda y hermanos». El anuncio describe un arriendo.','donPedro bibiano','aldea','finca24','finca-24-puerto-1959','Identificación pendiente');
  archivo.hitos.at(-1).historia='padresBibiano';

  relato('antesRamos','La generación anterior a los Ramos Díaz','La Aldea · 1838–1911',
    'san-nicolas-1911-03-24-concejales ermita-aldea','gonzalez diaz dolores ramos carmenDiaz magdalena',
    'registro leonLista11 parroquiaSanN archivoAPSNT registrosEN',
    [
      'Tres nombres separan a Francisco Ramos González y Francisco Ramos Díaz en una lista de vecinos de San Nicolás de 1911. Los dos están en la columna de mayores contribuyentes. En el árbol familiar ocupan dos generaciones sucesivas. El mayor figura como padre del maestro que se casó con María Magdalena León Llarena.',
      'Del lado de María Antonia Díaz, la madre del maestro, nos falta incluso el segundo apellido. La genealogía de FamilySearch sitúa el nacimiento de Francisco Ramos González hacia 1838 y el de María Antonia hacia 1842. En la ficha de su hijo no hay partidas adjuntas.',
      'Una de las mejores pistas la da la hermana del maestro, María de los Dolores Ramos Díaz. La misma genealogía la sitúa entre 1864 y 1931. Si la bautizaron en La Aldea, su partida podría nombrar a sus abuelos por ambas ramas. La otra hermana, María del Carmen Ramos Díaz, compartía nombre de pila con una de las hijas del maestro.',
      'Hay otra fecha precisa en la memoria de la familia. El 18 de mayo de 1892 se habrían casado en La Aldea Francisco Ramos Díaz y María Magdalena León Llarena. El asiento de esa boda permitiría contrastar los nombres de los padres y buscar el matrimonio de la generación anterior.',
      'Los libros parroquiales abarcan esos años. La guía de la diócesis sitúa en 1742 el comienzo de las series de bautismos y bodas de San Nicolás de Tolentino y en 1743 el de las defunciones. El cronista Francisco Suárez Moreno describe también dos archivadores de testamentos que llegan hasta 1864, justo el año atribuido a Dolores.'
    ]);
  const origenRamos=historiaDe('antesRamos');
  origenRamos.acceso='parroquiaSanN';
  origenRamos.relacionados=['callePaco','molino','leonLlarena'];
  origenRamos.consulta={titulo:'Los padres de Francisco y María Antonia',
    texto:'El dato que más ayudaría a dar ese salto es el nombre de los abuelos de Dolores. Las fechas orientan la búsqueda. Ninguna de las partidas se ha localizado todavía.',
    enlaces:[['archivoAPSNT','San Nicolás de Tolentino · Archivo parroquial'],['registrosEN','La matrícula del maestro en la Escuela Normal'],['protocolosGuia','Los protocolos de la escribanía de Guía']]};
  documento('padronesCanarias','antesRamos','gonzalez diaz dolores ramos carmenDiaz','registro','Diócesis de Canarias · 1831–1908',
    'Padrones y censos en el archivo diocesano','Guía de los archivos de la Iglesia en España · Diócesis de Canarias · pág. 8',
    'El inventario diocesano recoge una serie de padrones y censos de 1831 a 1908. No desglosa las localidades ni identifica a esta familia.',
    'https://archivisticayarchivos.wordpress.com/wp-content/uploads/2012/11/dic3b3cesisdecanarias.pdf#page=8');
  documento('memoriasTestamentos','antesRamos','gonzalez diaz dolores','registro','San Nicolás de Tolentino · 1721–1864',
    'Los testamentos guardados en la parroquia','Francisco Suárez Moreno · La muerte en la sociedad tradicional · pág. 57, nota 1',
    'El cronista describe 150 memorias testamentarias en los archivadores Testamentos I y II y menciona una copia de 1586. No da el nombre de los testadores en esta nota.',
    'https://www.bienmesabe.org/uploads/publicaciones/libro_muerte_sociedad_tradicional.pdf#page=59');
  documento('protocolosGuia','antesRamos','gonzalez diaz dolores ramos magdalena','registro','Guía · siglo XIX',
    'La escribanía de Guía en el siglo XIX','María Iluminada Cabrera Valenciano · Historia de los archivos de Canarias · págs. 318–319',
    'El inventario sitúa los protocolos de José Hernández y González en 1854–1868 y los de Rafael Velázquez entre 1870 y 1900. Permite buscar escrituras de la época de Dolores y de la boda de su hermano. No consta que la familia otorgara una escritura en Guía.',
    'https://dialnet.unirioja.es/descarga/libro/674313.pdf#page=318');
  const indiceParroquial=archivo.documentos.find(d=>d.ref==='parroquiaSanN');
  for(const id of ['gonzalez','diaz','dolores','ramos','carmenDiaz']){
    indiceParroquial.personas.push(id);
    for(const ref of ['parroquiaSanN','archivoAPSNT'])if(!P[id].fuentes.includes(ref))P[id].fuentes.push(ref);
  }
  recorteDeArchivo('parroquia-aldea-series','parroquiaSanN','antesRamos','gonzalez diaz dolores ramos carmenDiaz',
    'La fila de San Nicolás de Tolentino indica 1742 para los bautismos y los matrimonios y 1743 para las defunciones. Son los años iniciales del inventario.');
  recorteDeArchivo('guia-protocolos-319','protocolosGuia','antesRamos','gonzalez diaz dolores ramos magdalena',
    'Últimos escribanos de la sección de Guía, entre ellos José Hernández y González y Rafael Velázquez. La tabla da los años disponibles para la consulta.');
  recorteEnAlbum(archivo.recortes.find(c=>c.ref==='leonLista11'),'antesRamos',
    'Los dos Franciscos en el boletín de 1911','24 mar 1911','Pág. 2 · San Nicolás',['gonzalez']);
  for(const k of ['callePaco','molino'])historiaDe(k).relacionados=[...new Set(['antesRamos',...(historiaDe(k).relacionados||[])])];
  P.gonzalez.biografia='Francisco Ramos González abre la serie de tres Franciscos de la familia. Junto a María Antonia Díaz figura en la genealogía de su hijo, el maestro Francisco Ramos Díaz. En 1911 el boletín oficial reunió los nombres de los dos Franciscos entre los mayores contribuyentes de San Nicolás, separados por solo tres vecinos.';
  P.diaz.biografia='María Antonia Díaz figura como madre de María de los Dolores, Francisco y María del Carmen Ramos Díaz. Su nieta Faustina fue hija de Francisco. El segundo apellido de María Antonia podría aparecer en el bautismo de alguno de los tres hermanos.';
  P.dolores.biografia='María de los Dolores Ramos Díaz era, según la genealogía familiar, hermana del maestro Francisco Ramos Díaz y de María del Carmen Ramos Díaz. Su año de nacimiento, 1864, es la pista más antigua de los tres hermanos para buscar los nombres de sus abuelos.';
  P.dolores.fecha='1864 – 1931 (?)';
  documento('torreRamos','molino','ramos','registro','El Albercón · La Aldea',
    'La torre y la casa del molinero','El Sistema Ortega · pág. 340, nota 17',
    'Camino de la playa, los autores sitúan un molino de Francisco Ramos a unos cien metros del grupo de tres molinos. En esa nota no figura el segundo apellido.',
    'https://dialnet.unirioja.es/descarga/libro/739182.pdf#page=340');
  recorteDeArchivo('molino-francisco-ramos','torreRamos','molino','ramos',
    'Nota 17. El molino de Francisco Ramos se distinguía por su torre más estrecha arriba y por la casa del molinero, a pocos metros.',true);
  historiaDe('molino').parrafos.splice(3,0,'Hay una indicación para quien haga ese camino hacia la playa. A la izquierda de la carretera, a unos cien metros del grupo de tres molinos de El Albercón, los autores sitúan el de un Francisco Ramos. Lo distinguen por la torre, que se estrechaba hacia arriba, y por la casa del molinero, a unos pasos de allí. En esta descripción solo anotaron el primer apellido.');

  relato('oficiosRios','El piano, la radio y el código','Gran Canaria y Tenerife · 2004–2026',
    'daniel-arona raquel-radio diego-altia','daniel raquel diego',
    'oficiosRios riosTenerife emisorasRaquel diegoLabyrinth diegoPerfil diegoCodigo',
    [
      'El primer ayuntamiento que llamó a Daniel Ríos Sánchez fue el de Arona. En 2004 acababa de terminar la carrera de música y trabajaba de camarero en el bar de una amiga en Santa Brígida. Había mandado su currículum a los ayuntamientos de las siete islas. La primera llamada lo llevó al sur de Tenerife.',
      'Seis años después, en la plantilla del Patronato de Cultura, la fila 82 dice «profesor de piano». Un programa de la Feria del Libro de Arona permite ponerle música a esa línea. Para la inauguración del 11 de abril de 2013 estaban anunciados Daniel al piano y Todor Konstantinov al violín. Los dos aparecían ya en la misma página de la plantilla.',
      'En junio de 2023 un periodista se encontró con Daniel en el centro cultural de El Fraile. El pianista tenía entonces treinta alumnos. En aquella conversación salieron los nombres de los tres lugares donde se repartía la actividad de la escuela, El Fraile, Los Cristianos y Cabo Blanco.',
      'Mientras Daniel empezaba a dar clase, la periodista Raquel Quiñones Pereira, mujer de su hermano Diego, trabajaba en Onda Cero. En 2005 compartió con Fernando Castellano Bello y Gustavo de Dios Domínguez un primer premio por explicar en la radio qué lugar ocupaba Canarias en la Constitución Europea. A finales de 2006 el equipo, esta vez también con Sergio Miró Dévora, recibió un segundo premio por «Canarias en la Onda». El tema era el Estatuto de Autonomía.',
      'En Canarias Radio, Raquel dedicó parte de su trabajo a contar lo que ocurría en la sanidad. El Colegio de Médicos de Las Palmas reconoció en 2016 su trabajo sobre temas sanitarios. En el verano de 2025 presentó «8BITS», seis programas de media hora en los que conversaba con profesionales sobre el uso de la tecnología en la sanidad de las islas.',
      'En 2017, Diego Javier Ríos Sánchez y Ezequiel Abraham Alemán Quintana programaron juntos «Labyrinth», un juego cooperativo. Años después Diego escribió en Altia sobre otro de los problemas que resuelve en su oficio de ingeniero de software. Cuando dos sistemas guardan la información de forma distinta, ¿cómo se llevan los datos de uno al otro? En «NiFi en acción» puso como ejemplo los clics de quienes visitan una web.'
    ]);
  const oficiosDeLosRios=historiaDe('oficiosRios');
  oficiosDeLosRios.juntoAlParrafo={3:'raquel-radio',5:'diego-altia'};
  oficiosDeLosRios.relacionados=['ochoRios','pianos','rios'];
  for(const [ref,id,tipo,lugar,titulo,origen,nota,url] of [
    ['arona23','daniel','foto','El Fraile · 15 jun 2023','Daniel en la escuela de música de Arona','Sol del Sur Tenerife · 15 de junio de 2023','La entrevista en El Fraile recoge cómo llegó en 2004 a la escuela y cuántos alumnos de piano tenía en 2023. Diego ha identificado a su hermano.','https://www.soldelsurtenerife.com/arona/700-alumnos-reciben-clases-musica-arona/20230615212536074825.html'],
    ['arona10','daniel','registro','Arona · 2010','La plaza de piano del Patronato de Cultura','Ayuntamiento de Arona · 4 de enero de 2010 · plantilla, pág. 3 · PDF 21','En la fila 82 figura Daniel Ríos Sánchez como profesor de piano. En la misma página aparece el profesor de violín Todor Konstantinov.','https://www.arona.org/Portals/0/documentos/0_14901_1.PDF#page=21'],
    ['arona13','daniel','registro','Arona · 11 abr 2013','Un violín y un piano abren la Feria del Libro','XXIV Feria del Libro de Arona · programa en Justa Revista Digital · 25 de marzo de 2013','La inauguración del jueves 11 de abril a las siete de la tarde anunciaba a Todor Konstantinov al violín y a Daniel Ríos Sánchez al piano.','https://justarevistadigital.blogspot.com/2013/03/xxiv-feria-del-libro-arona-2013.html'],
    ['raquel05','raquel','registro','Canarias · 2005','Un primer premio para el equipo de Onda Cero','BOC n.º 83 · 28 de abril de 2005 · pág. 7322','Primer premio en radio, modalidad de informaciones o reportajes, para Fernando Castellano Bello, Gustavo de Dios Domínguez y Raquel Quiñones Pereira.','https://www.gobiernodecanarias.org/boc/2005/083/boc-2005-083-003.pdf#page=1'],
    ['raquel07','raquel','registro','Canarias · 2006','Canarias en la Onda y el Estatuto de Autonomía','BOC n.º 14 · 19 de enero de 2007 · pág. 1118','La resolución del 28 de diciembre de 2006 concede al equipo de Onda Cero el segundo premio de radio. Identifica a Raquel con sus dos apellidos.','https://www.gobiernodecanarias.org/boc/2007/014/boc-2007-014-007.pdf#page=1'],
    ['premioRaquel','raquel','registro','Las Palmas · 2016','Raquel y la información sanitaria','Foro Español de Pacientes · Memoria de actividades de 2016 · pág. 58','La crónica de los premios del Colegio de Médicos de Las Palmas identifica a Raquel Quiñones Pereira como ganadora en radio por Canarias Radio La Autonómica.','https://forodepacientes.org/wp-content/uploads/2019/06/2016_MEMORIA-DE-ACTIVIDADES-v3-HD.pdf#page=58'],
    ['r8bits','raquel','registro','Canarias · 19 jul 2025','El estreno de 8BITS','RTVC · La Radio Canaria · 19 de julio de 2025','La emisora anunció una serie de seis espacios sobre salud y tecnología presentada por Raquel Quiñones.','https://rtvc.es/la-radio-canaria-estrena-8bits-salud-y-tecnologia-cada-sabado-prensa-19-de-julio-de-2025/'],
    ['rtvcFoto','raquel','foto','Canarias · 13 jul 2026','Raquel en los boletines de la mañana','RTVC · De la Noche al Día · 13 de julio de 2026','El pie del retrato identifica a la periodista Raquel Quiñones y su participación en los boletines de La Radio Canaria.','https://rtvc.es/absentismo-laboral-conflicto-en-sanidad-y-fiestas-del-carmen-en-de-la-noche-al-dia-prensa-13-julio-2026/'],
    ['raquel26','raquel','registro','Radio · 2026','«Al volante tasa cero», finalista','Fundación Línea Directa · XXIII Premio Periodístico de Seguridad Vial','En la categoría de radio, la fundación incluye el trabajo de Raquel Quiñones en la selección de finalistas.','https://premioperiodistico.fundacionlineadirecta.org/seguridad-vial/finalistas.html'],
    ['altia24','diego','foto','Altia · 31 oct 2024','Diego escribe sobre Apache NiFi','Diego Ríos · NiFi en acción · Altia · 31 de octubre de 2024','El autor explica cómo mover datos entre aplicaciones. En la firma figura como ingeniero de datos de Altia, con su retrato.','https://www.altiacompany.com/es/insights/blog/nifi-en-accion']
  ])documento(ref,'oficiosRios',id,tipo,lugar,titulo,origen,nota,url);

  for(const [persona,fichero,ref,pagina,autor,pie] of [
    ['daniel','daniel-arona.jpg','arona23','Entrevista · 15 jun 2023','Sol del Sur Tenerife','Daniel Ríos Sánchez, pianista y profesor en Arona. La fotografía acompaña la entrevista realizada en el centro cultural de El Fraile.'],
    ['raquel','raquel-radio.jpg','rtvcFoto','De la Noche al Día · 13 jul 2026','Radio Televisión Canaria','Raquel Quiñones Pereira en la fotografía con la que La Radio Canaria presentó a la periodista de sus boletines.'],
    ['diego','diego-altia.png','altia24','NiFi en acción · 31 oct 2024','Altia','Retrato que identifica a Diego Javier Ríos Sánchez en su firma de autor para el blog de Altia.']
  ]){
    const id=fichero.split('.')[0];
    imagenPublicada(fichero,ref,pagina,'oficiosRios',P[persona].nombre+' '+P[persona].apellidos,
      persona==='daniel'?'Junio de 2023':'Sin fecha de toma',autor,pie,'Retrato');
    P[persona].retrato=id;
    P[persona].fotos.unshift(id);
    delete P[persona].contexto;
  }
  archivo.fotos['raquel-radio'].otrasFuentes=['r8bits'];
  recorteDeArchivo('daniel-arona-2010','arona10','oficiosRios','daniel','Daniel Ríos Sánchez en la plantilla del Patronato de Cultura de Arona, en la especialidad de piano.');
  recorteDeArchivo('onda-cero-radio-2005','raquel05','oficiosRios','raquel','El primer premio de radio en 2005, compartido por los tres periodistas de Onda Cero.');
  recorteDeArchivo('canarias-onda-2006','raquel07','oficiosRios','raquel','El segundo premio de 2006 a «Canarias en la Onda», publicado en enero de 2007.');
  recorteDeArchivo('raquel-radio-2016','premioRaquel','oficiosRios','raquel','El nombre de Raquel Quiñones Pereira junto al de Canarias Radio La Autonómica en la modalidad de radio.');
  archivo.lugares.arona=['Arona, Tenerife',-16.681,28.100];
  for(const [anyo,titulo,texto,id,lugar,ref,imagen,tipo] of [
    [2004,'La llamada de Arona','Daniel terminó sus estudios de música en Gran Canaria y empezó a dar clase en el sur de Tenerife.','daniel','arona','arona23','daniel-arona','Entrevista'],
    [2005,'Un primer premio en Onda Cero','Raquel Quiñones y sus compañeros recibieron el primer premio de radio por sus informaciones sobre Canarias en la Constitución Europea.','raquel','','raquel05','raquel-radio','Boletín oficial'],
    [2006,'El Estatuto en la radio','El equipo de «Canarias en la Onda» recibió el segundo premio de su modalidad.','raquel','','raquel07','raquel-radio','Boletín oficial'],
    [2010,'Daniel, profesor de piano','El nombre de Daniel Ríos Sánchez figura en la plantilla del Patronato Municipal de Cultura.','daniel','arona','arona10','daniel-arona','Plantilla municipal'],
    [2013,'Piano y violín en la Feria del Libro','El programa de la XXIV Feria del Libro de Arona anunciaba un dúo de Daniel Ríos Sánchez y Todor Konstantinov.','daniel','arona','arona13','daniel-arona','Programa'],
    [2016,'Un premio de periodismo sanitario','El Colegio de Médicos de Las Palmas reconoció el trabajo de Raquel en Canarias Radio.','raquel','palmas','premioRaquel','raquel-radio','Memoria anual'],
    [2017,'Dos programadores para Labyrinth','Los créditos del juego cooperativo de la Game Jam Talentum reúnen a Diego y a Ezequiel Abraham Alemán Quintana.','diego','','diegoLabyrinth','diego-altia','Créditos'],
    [2024,'Diego firma NiFi en acción','En el blog de Altia explicó cómo transferir datos entre sistemas.','diego','','altia24','diego-altia','Artículo'],
    [2025,'Raquel presenta 8BITS','La Radio Canaria estrenó un espacio sobre tecnología aplicada a la salud.','raquel','','r8bits','raquel-radio','Emisora'],
    [2026,'Al volante tasa cero','La Fundación Línea Directa incluyó el trabajo de Raquel entre los finalistas de su premio periodístico en radio.','raquel','','raquel26','raquel-radio','Finalistas']
  ]){
    hito(anyo,0,titulo,texto,id,lugar,ref,imagen,tipo);
    archivo.hitos.at(-1).historia='oficiosRios';
  }

  documento('base44','juanRios','juanRios','registro','Convocatoria de 1944','La edad de acceso por la vía de Magisterio','BOE · 22 de marzo de 1944 · pág. 2395',
    'Las bases segunda y cuarta pedían 19 años cumplidos a los maestros titulados y preveían los ejercicios en septiembre de 1944. También se admitía a licenciados que reunieran otras condiciones.',
    'https://www.boe.es/gazeta/dias/1944/03/22/pdfs/BOE-1944-82.pdf#page=37');
  documento('basesJose','jose','hermanoE','registro','18 mar 1974','La convocatoria de José para EGB','BOE · 18 de marzo de 1974 · págs. 5562–5564',
    'La base quinta enumera los títulos admitidos. Los apartados 35 y 37 describen la acreditación del nacimiento y contemplan excepciones para quienes ya fueran funcionarios.',
    'https://www.boe.es/boe/dias/1974/03/18/pdfs/A05562-05568.pdf#page=1');
  documento('ingresoJose','jose','hermanoE','registro','23 dic 1974','Cuándo ingresó José en el cuerpo de EGB','BOE · 9 de enero de 1975 · pág. 439 · apartados 4.º a 9.º',
    'La orden reconoce el ingreso con fecha de 23 de diciembre de 1974. Parte de los nuevos profesores podían continuar en la misma escuela en la que ya trabajaban como interinos.',
    'https://www.boe.es/boe/dias/1975/01/09/pdfs/A00438-00464.pdf#page=2');
  documento('listaEGB75','jose','hermanoE','registro','15 jul 1975','La lista definitiva de la promoción de José','BOE · 15 de julio de 1975 · pág. 15254 · apartado cuarto',
    'La orden de junio remite a la lista general publicada el 24 y el 31 de marzo de 1975 en el boletín del Ministerio de Educación y Ciencia. El acta no indica la edad de José.',
    'https://www.boe.es/boe/dias/1975/07/15/pdfs/A15253-15254.pdf#page=2');
  documento('edadEGB','jose','hermanoE','registro','Función pública · 1964','Edad general de admisión a las pruebas','Decreto 315/1964 · artículo 30.1.b · texto original',
    'La ley general exigía haber cumplido 18 años para acceder a las pruebas. Aplicada a 1974, fija 1956 como límite superior orientativo, sin determinar cuándo nació José.',
    'https://www.boe.es/buscar/doc.php?id=BOE-A-1964-2140');
  recorteDeArchivo('juan-bases-1944','base44','juanRios','juanRios',
    'Bases segunda y cuarta de la convocatoria de 1944. Para los titulados en Magisterio se exigían diecinueve años al comienzo de los ejercicios.');
  recorteDeArchivo('juan-volantes-1958','juanVolante','juanRios','juanRios',
    'En la fila número 24 se lee 3 de octubre de 1934. El dato es del expediente, sin asignar a ningún familiar.',true);
  recorteDeArchivo('juan-ascenso-1958','juanAscenso','juanRios','juanRios',
    'Una semana después se vuelve a leer Juan Ríos Martín, de Las Palmas, volante de 1954 con el número 24.',true);
  recorteDeArchivo('jose-requisitos-1974','basesJose','jose','hermanoE','La base quinta de la convocatoria de 1974 enumera los títulos con los que podía presentarse el aspirante.');
  recorteDeArchivo('jose-certificacion-1974','basesJose','jose','hermanoE','En la página 5564, el apartado 35 incluye un extracto de nacimiento entre los documentos solicitados.');
  recorteDeArchivo('jose-ingreso-1974','ingresoJose','jose','hermanoE','La orden de diciembre de 1974 fija el ingreso y explica el destino provisional de los maestros que ya ejercían como interinos.');
  recorteDeArchivo('jose-lista-1975','listaEGB75','jose','hermanoE','La orden de 1975 eleva a definitiva la lista de la promoción y remite al boletín del Ministerio del 24 y el 31 de marzo.');
  historiaDe('jose').parrafos.push('El nombramiento de José lleva fecha del 23 de diciembre de 1974, aunque el boletín llegó en enero. No todos los maestros de aquella lista tuvieron que hacer las maletas al aprobar. La orden permitía que algunos siguieran en el aula que ya atendían como interinos. De ahí que la fecha de ingreso, por sí sola, no diga cuándo empezó José a enseñar.');

  // La profesión de Elena está confirmada por la familia. Los destinos
  // que figuran en los boletines pertenecen a la investigación de homónimos.
  archivo.fuentes.elenaMemoria=['La maestra de la familia Ramos León','Testimonio de Diego Javier Ríos Sánchez',
    'Diego confirma que su tía abuela Elena era maestra. Le suena que pudo enseñar en Lanzarote o Fuerteventura, sin recordar la escuela.'];
  P.elena.fuentes.push('elenaMemoria');
  P.elena.fecha='1896 (?) · maestra';
  P.elena.profesion='Maestra';
  P.elena.alias='Tía abuela Elena · maestra';
  P.elena.biografia='Elena Ramos León era hermana de Faustina e hija de Francisco Ramos Díaz y María Magdalena León Llarena. Fue maestra, como su padre. Diego recuerda que pudo enseñar en Lanzarote o en Fuerteventura. En las listas de la Gaceta se puede seguir a una maestra de su nombre hasta una escuela mixta de Firgas. Ninguna de las listas nombra a sus padres.';
  const faus=historiaDe('faustina');
  faus.fuentes.push('elenaMemoria');
  faus.relacionados=[...new Set(['elenaDocente',...(faus.relacionados||[])])];
  relato('elenaDocente','La maestra y las tres grafías de Cambalud','La Laguna y Firgas · 1923–1959',
    'elena-laguna-1923 elena-cambalud-1936','elena faustina ramos magdalena',
    'elenaMemoria elenaGaceta elenaPlantilla registro',
    [
      'Elena Ramos León, hermana de Faustina, siguió los pasos de su padre, el maestro Francisco Ramos Díaz. A Diego le suena que su tía abuela dio clase en Lanzarote o en Fuerteventura. Siguiendo su nombre en los papeles del magisterio aparece otra pista, esta vez en el norte de Gran Canaria.',
      'En agosto de 1923, entre las aspirantes a maestra que presentaron la documentación ante el tribunal de La Laguna, la sexta se llamaba Elena Ramos León. Nueve años después ese nombre se lee en dos listas de once maestras de Las Palmas. En la de agosto ocupa el tercer lugar y en la de octubre, el segundo.',
      'En febrero de 1933, la Gaceta le asigna a una Elena Ramos León una escuela mixta en «Calatayud-Firgas». En junio el pueblo se llama «Cabalud-Firgas». Hay una manera de saber que estamos leyendo la misma línea. En las dos listas, a la maestra le corresponde el número 53 y se le reconocen cinco años, diez meses y diez días de servicios interinos.',
      'La tercera grafía estaba ya impresa en noviembre de 1932. Al reorganizar las escuelas de Firgas, la Gaceta escribió «Cambalud». Y en septiembre de 1936, al enumerar a los docentes de las islas, volvió a escribir Cambalud al lado del nombre de Elena Ramos. Esta vez omitió el segundo apellido.',
      'En otras dos páginas, la pista es un número. En abril de 1936, al resolver una reclamación sobre la posición de las maestras en el escalafón, se lee Elena Ramos León, 10.116. Pasaron seis años y ese mismo nombre, con el mismo número, volvió a figurar en Las Palmas.',
      'Un ascenso de 1958 publicado en febrero de 1959 recoge de nuevo los dos apellidos, pero con el número 5.137. Para unir la historia de la maestra de los boletines con la hermana de Faustina, el dato que buscamos es el nombre de alguno de sus padres.'
    ]);
  const historiaElena=historiaDe('elenaDocente');
  historiaElena.relacionados=['septiembre36','faustina','servicios'];
  historiaElena.acceso='elenaFirgas';
  const documentosElena=[
    ['elenaLaguna','elena-laguna-1923','La Laguna · 1923','La aspirante número seis','Gaceta de Madrid · 26 de agosto de 1923 · págs. 845–846',
      'Elena Ramos León figura con el expediente completo ante el tribunal de La Laguna. Es una lista de aspirantes y no acredita que diera clase en Tenerife.','https://www.boe.es/gazeta/dias/1923/08/26/pdfs/GMD-1923-238.pdf#page=6'],
    ['elenaVacante','elena-vacante-1931','Firgas · 1931','Una escuela mixta en Cabalud','Gaceta de Madrid · 5 de septiembre de 1931 · pág. 1672',
      'El anuncio de plazas para maestras sitúa una escuela mixta en Cabalud-Firgas, población de 153 habitantes. No se nombra a la titular.','https://www.boe.es/gazeta/dias/1931/09/05/pdfs/GMD-1931-248.pdf#page=24'],
    ['elenaOctubre','elena-octubre-1932','Las Palmas · 1932','Once plazas para maestras','Gaceta de Madrid · 18 de octubre de 1932 · pág. 412',
      'Bajo el epígrafe de Las Palmas se lee el nombre de Elena Ramos León en segunda posición. En agosto aparecía en la tercera.','https://www.boe.es/gazeta/dias/1932/10/18/pdfs/GMD-1932-292.pdf#page=20'],
    ['escuelaCambalud','elena-cambalud-1932','Firgas · 1932','El topónimo Cambalud','Gaceta de Madrid · 20 de noviembre de 1932 · pág. 1264 · fila 51',
      'Al crear una plaza de niños, la tabla indica el paso de la escuela mixta a escuela de niñas. El listado de destinos de 1933 aún dice mixta.','https://www.boe.es/gazeta/dias/1932/11/20/pdfs/GMD-1932-325.pdf#page=21'],
    ['elenaFebrero','elena-destino-1933','Firgas · febrero de 1933','Primera grafía del destino de la maestra','Gaceta de Madrid · 26 de febrero de 1933 · anexo, pág. 561',
      'En la fila 53, junto al nombre de Elena Ramos León, se lee «Calatayud-Firgas». La columna de servicios acredita cinco años, diez meses y diez días.','https://www.boe.es/gazeta/dias/1933/02/26/pdfs/C00553-00576.pdf#page=9'],
    ['elenaFirgas','elena-firgas-1933','Firgas · junio de 1933','El nombramiento definitivo en Firgas','Gaceta de Madrid · 4 de junio de 1933 · anexo, pág. 127',
      'Elena Ramos León conserva el puesto 53 y el tiempo de servicios de febrero. En la columna de destinos se lee «Cabalud-Firgas».','https://www.boe.es/gazeta/dias/1933/06/04/pdfs/C00105-00144.pdf#page=23'],
    ['elenaServicios','elena-servicios-1934','Madrid · 1934','Las hojas de servicios de la promoción','Gaceta de Madrid · 24 de junio de 1934 · pág. 1942',
      'La petición de hojas de servicios incluye a Elena Ramos León entre las maestras con nombramiento definitivo publicado en junio de 1933. El recorte muestra la relación, no la hoja personal.','https://www.boe.es/gazeta/dias/1934/06/24/pdfs/GMD-1934-175.pdf#page=22'],
    ['elenaEscalafon','elena-escalafon-1936','Madrid · abril de 1936','El número 10.116 en el escalafón','Gaceta de Madrid · 11 de abril de 1936 · pág. 339 · apartado quinto, punto 8',
      'La resolución desestima una reclamación sobre la posición en el escalafón. El mismo número y nombre se leen en la plantilla de 1942.','https://www.boe.es/gazeta/dias/1936/04/11/pdfs/GMD-1936-102.pdf#page=19'],
    ['elenaSep36','elena-cambalud-1936','Cambalud · septiembre de 1936','Elena Ramos en la escuela de Cambalud','Gaceta de Madrid · 29 de septiembre de 1936 · pág. 2052',
      'En Firgas, entre las entradas del Cerrillo y de Barranco de la Montaña, se lee Elena Ramos. La relación ofrece un único apellido.','https://www.boe.es/gazeta/dias/1936/09/29/pdfs/GMD-1936-273.pdf#page=12'],
    ['elenaAscenso','elena-ascenso-1958','Las Palmas · octubre de 1958','Un ascenso en Las Palmas','BOE · 23 de febrero de 1959 · pág. 3115',
      'Entre las resultas del 12 de octubre de 1958, Elena Ramos León figura con el número 5.137. En la columna izquierda se encuentra la maestra que lleva el 5.136, Inocencia Alayón Martín.','https://www.boe.es/gazeta/dias/1959/02/23/pdfs/BOE-1959-46.pdf#page=19']
  ];
  for(const [ref,fichero,lugar,titulo,origen,nota,url] of documentosElena){
    documento(ref,'elenaDocente','elena','registro',lugar,titulo,origen,nota,url);
    const c=recorteDeArchivo(fichero,ref,'elenaDocente','elena',nota,!['elenaVacante','escuelaCambalud'].includes(ref));
    if(ref==='elenaLaguna')recorteEnAlbum(c,'elenaDocente',titulo,'26 ago 1923','Pág. 846 · tribunal de La Laguna',['elena']);
    if(ref==='elenaSep36'){
      c.completa='gaceta-1936-2052';
      recorteEnAlbum(c,'elenaDocente',titulo,'29 sep 1936','Pág. 2052 · columna central');
    }
  }
  archivo.recortes.find(c=>c.ref==='elenaGaceta').pie='Una maestra llamada Elena Ramos León ocupa el tercer puesto en la relación de Las Palmas. La lista no menciona a sus padres.';
  for(const ref of ['elenaGaceta','elenaPlantilla'])archivo.recortes.find(c=>c.ref===ref).historia='elenaDocente';
  documento('elenaTebeto','elenaDocente','elena','registro','Gran Canaria · septiembre de 1936','Elena Ramos en el estudio del magisterio canario','Olegario Negrín Fajardo · Tebeto 20 · 2012 · pág. 137, n.º 148',
    'La entrada de Firgas reproduce los datos de la Gaceta de 1936. Es otra edición de la misma relación, sin una segunda identificación independiente.',
    'https://oai.e-spacio.uned.es/server/api/core/bitstreams/0493bbe3-543d-4bae-b741-ba418c85de02/content#page=13');
  documento('normalPracticas','elenaDocente','elena','registro','Archivo de la ULPGC','Las memorias de prácticas de la Escuela Normal','Archivo de la ULPGC · EN-3-3.8',
    'La serie de memorias y calificaciones describe 17 libros y seis cajas. La ficha de catálogo no individualiza a Elena ni establece dónde estudió.','https://atom.ulpgc.es/index.php/practicas-memorias-y-calificaciones-2');
  historiaElena.consulta={titulo:'Lanzarote o Fuerteventura',texto:'El recuerdo familiar conserva dos islas posibles. El nombramiento de Firgas abre otra etapa que cotejar. Las hojas de servicios reunirían los destinos y las fechas de una misma maestra.',enlaces:[['elenaServicios','Petición de hojas de servicios de 1934'],['normalPracticas','Memorias de prácticas en la ULPGC']]};

  relato('septiembre36','Juntos en la foto y en la Gaceta','Los Espinos, El Barrio y Cambalud · septiembre de 1936',
    'magisterio-aldea espinos-barrio-1936','bibiano ramos elena faustina','fotoMaestros negrin negrinDepura elenaSep36 elenaTebeto',
    [
      'El hombre del sombrero es Francisco Ramos Díaz, el padre de Faustina. A su lado, en el extremo derecho de la fotografía, está Bibiano Sánchez Ojeda, a quien en casa llamaban Papá Juan. Así los reconoce Diego. También en los papeles de las escuelas aparecen uno junto al otro.',
      'En la página 2054 de la Gaceta del 29 de septiembre de 1936 hay que buscar la primera columna. En Los Espinos, la escuela de niñas lleva el nombre de Sara Díaz y la de niños, el de Bibiano Sánchez. Justo debajo, en El Barrio, se leen los nombres de Francisco Ramos y Josefa Sosa. Los cuatro figuran también en el pie de la fotografía de los maestros.',
      'Dos páginas antes aparece Firgas. Junto al nombre de Cambalud se lee Elena Ramos. En los nombramientos de 1933, la maestra destinada allí figura con los dos apellidos, Elena Ramos León. Es el nombre de la hermana de Faustina.',
      'La lista se imprimió al comienzo de la Guerra Civil. El 27 de septiembre, el Gobierno de la República había dispuesto la separación colectiva de los maestros nacionales destinados en Canarias. En el segundo artículo del decreto, firmado por Manuel Azaña y Jesús Hernández Tomás, se preveía revisar cada caso si el Gobierno recuperaba el control de las islas.',
      'Por eso conviene leer la primera página del decreto junto con los nombres de las escuelas. El texto se refiere a todo el grupo y no contiene un juicio individual sobre ninguno de aquellos cuatro maestros. La depuración de Bibiano por las autoridades franquistas dejó otro rastro, el que seguimos en los papeles de 1940 y en su regreso al aula.'
    ]);
  const septiembre=historiaDe('septiembre36');
  septiembre.relacionados=['elenaDocente','servicios','sancion','maestros'];
  documento('decretoMaestros36','septiembre36','bibiano ramos elena','registro','Madrid · 27 sep 1936',
    'El decreto sobre las escuelas de Canarias','Gaceta de Madrid n.º 273 · 29 de septiembre de 1936 · pág. 2045',
    'Los artículos primero y segundo explican la separación colectiva y la revisión que preveía el Gobierno de la República. La relación de destinos se extiende por las páginas siguientes.',
    'https://www.boe.es/gazeta/dias/1936/09/29/pdfs/GMD-1936-273.pdf#page=5');
  documento('espinosBarrio36','septiembre36','bibiano ramos','registro','Los Espinos y El Barrio · 1936',
    'Bibiano Sánchez y Francisco Ramos, en dos líneas seguidas','Gaceta de Madrid n.º 273 · 29 de septiembre de 1936 · pág. 2054',
    'La primera columna nombra a Sara Díaz y Bibiano Sánchez en Los Espinos y a Francisco Ramos y Josefa Sosa en El Barrio. Los nombres aparecen con un solo apellido.',
    'https://www.boe.es/gazeta/dias/1936/09/29/pdfs/GMD-1936-273.pdf#page=14');
  const edicto36=recorteDeArchivo('decreto-docentes-1936','decretoMaestros36','septiembre36','bibiano ramos elena',
    'Decreto del Gobierno de la República de 27 de septiembre de 1936. La relación de maestros corresponde a una medida colectiva.');
  edicto36.completa='gaceta-1936-2045';
  const dosDocentes=recorteDeArchivo('espinos-barrio-1936','espinosBarrio36','septiembre36','bibiano ramos',
    'Sara Díaz, Bibiano Sánchez, Francisco Ramos y Josefa Sosa en las escuelas de Los Espinos y El Barrio.');
  dosDocentes.completa='gaceta-1936-2054';
  recorteEnAlbum(dosDocentes,'septiembre36','Los maestros de Los Espinos y El Barrio','29 sep 1936','Pág. 2054 · primera columna');
  septiembre.acceso='espinosBarrio36';
  const serviciosBibiano=historiaDe('servicios');
  serviciosBibiano.fuentes.push('espinosBarrio36','decretoMaestros36');
  serviciosBibiano.carrera.splice(4,0,['Septiembre de 1936','Los Espinos y El Barrio',
    'El Gobierno de la República publicó una relación de los maestros de las islas. En la columna de San Nicolás, Bibiano Sánchez y Francisco Ramos aparecen en dos líneas seguidas. La orden afectaba al conjunto del magisterio canario.',
    'espinosBarrio36 decretoMaestros36']);
  for(const hist of ['servicios','maestros','sancion','faustina']){
    const h=historiaDe(hist);
    h.relacionados=[...new Set(['septiembre36',...(h.relacionados||[])])];
  }
  P.ramos.biografia+=' En septiembre de 1936 la Gaceta sitúa en El Barrio a Francisco Ramos, justo debajo de Bibiano Sánchez, el maestro de Los Espinos.';
  P.bibiano.biografia+=' En la Gaceta de septiembre de 1936, su nombre y el de Francisco Ramos aparecen en dos líneas seguidas, como en la foto de los maestros.';
  hito(1936,0,'Dos escuelas, una misma columna','El 29 de septiembre, en la relación de maestros de Canarias, Bibiano Sánchez y Francisco Ramos aparecen en Los Espinos y El Barrio.','bibiano ramos','aldea','espinosBarrio36','espinos-barrio-1936','Gaceta de Madrid');
  Object.assign(archivo.hitos.at(-1),{historia:'septiembre36',otras:['decretoMaestros36','negrin']});

  documento('inventarioNormal','juanRios','juanRios','registro','Las Palmas · Escuela Normal','Qué años cubren las actas de la Escuela Normal','Servicio de descripción archivística de la ULPGC · EN-2',
    'El inventario acota las actas de toma de posesión y cese a 1915–1964. La fecha final de 1989 corresponde al conjunto de la sección de Recursos Humanos.','https://atom.ulpgc.es/index.php/en-2');
  documento('expedientesNormal','juanRios','juanRios','registro','Las Palmas · Escuela Normal','Expedientes de personal de la Escuela Normal','Servicio de descripción archivística de la ULPGC · EN-2-2.3',
    'Los expedientes abarcan hasta 1989. El inventario no especifica si incluye al profesorado de la Aneja ni ofrece nombres.','https://atom.ulpgc.es/index.php/en-2-3');

  // La fotografía documenta el aula. La adscripción del abuelo a una de las
  // dos escuelas procede de la memoria oral y no se deduce de una vacante.
  relato('aulaTasarte','Una escuela en la sala de una vecina','Tasarte y Tasartico · 1923–1959',
    'tasarte-escuela-mixta tasarte-segundo tasarte-miguel-santiago','juanRios diego','tasarteMemoria espinos24 tasarte35 tasarte50 tasarte57 tasartico59',[
      'Una niña de Tasarte se acordaba del día en que se pusieron todos delante de la cámara. Se llamaba Juana Moreno Alfonso. Años después tuvo delante la foto y, por más que miraba a los escolares, no se encontraba. A Juan Déniz, otro de los niños de la imagen, aún le llamaba la atención lo pequeña que era la máquina que había traído el maestro.',
      'A Diego le quedaron dos nombres al pensar en las clases que daba su abuelo paterno, Juan Ríos Martín. Uno era Tasarte. El otro, Tasartico. En 1941 las dos escuelas ocupaban renglones contiguos en el boletín. El primero daba 316 habitantes para Tasarte. El siguiente, 118 para Tasartico.',
      'En Tasarte, mientras se terminaba el edificio de la escuela, las clases se daban en la sala de una vecina. Allí cabían unos veinte escolares. Para quienes tenían que ayudar a la familia o cuidar el ganado por la mañana, había clase de noche.',
      'Los vecinos recordaban a Miguel Santiago como el primer maestro. Al pie de su retrato se lee 1923. El instituto de La Aldea lo recuerda allí en 1924, el año en que la Gaceta publicó la creación definitiva de la escuela. En la misma página se encuentra la de Los Espinos, donde años más tarde enseñaría Bibiano Sánchez Ojeda, el otro abuelo de Diego.',
      'Cristina Moreno Umpiérrez recordaba los pupitres nuevos con dos tinteros, uno para cada escolar. En cada banco llegaban a sentarse tres. Cuando faltaba sitio, los más pequeños se acomodaban en cajones y otros acababan en el suelo.',
      'El maestro de la fotografía de la escuela mixta era Salvador Piñeiro. En los papeles de Tasartico se puede leer el nombre de Benigna Alejos López en 1934. En los de Tasarte aparece otro Juan en 1959. Basta seguir el renglón para leer el nombre completo del maestro que llegó de La Montaña, Juan Álamo Sosa.'
    ]);
  const escuelaTasarte=historiaDe('aulaTasarte');
  escuelaTasarte.juntoAlParrafo={2:'tasarte-segundo',4:'tasarte-miguel-santiago'};
  escuelaTasarte.relacionados=['juanRios','ochoRios','septiembre36'];
  escuelaTasarte.personas.push('bibiano');
  escuelaTasarte.fuentes.push('espinosBarrio36');
  documento('tasartePajar','aulaTasarte','juanRios','foto','Tasarte · marzo de 2004',
    'Los mayores de Tasarte cuentan cómo era la escuela','Yudeina García Sarmiento, Guayarmina Suárez Miranda y Victoria González García · El Pajar n.º 17 · págs. 163–164',
    'En «Tasarte. A través de la fotografía y de su gente mayor», las autoras recogen la voz de antiguos alumnos y publican tres fotografías de la escuela y de sus maestros.',
    'https://www.saltodelpastorcanario.org/web/wp-content/uploads/2026/06/ElPajarCuadEtnogCanariaN%C2%BA17MuseosEtnogPatrIdent-ACPinolerePryCultVVAA2004-RevistaElPajar.com-II%C3%89poca178Pg-ArchDocFSPC-CanariasMz2004..pdf#page=164');
  documento('tasarteIES','aulaTasarte','juanRios','registro','La Aldea · abril de 2023',
    'Homenaje a Miguel Santiago, maestro de Tasarte','IES La Aldea de San Nicolás · 23 de abril de 2023',
    'La crónica del instituto sitúa a Miguel Santiago en Tasarte en 1924. El pie de la revista lleva la fecha de 1923 y el testimonio de Juan Déniz abarca el curso 1923–1924.','https://www3.gobiernodecanarias.org/medusa/edublog/ieslaaldeadesannicolas/2023/04/23/el-alumnado-de-1o-bachillerato-asiste-al-acto-con-el-que-se-rindio-homenaje-a-d-miguel-santiago-maestro-de-tasarte-y-bibliotecario/');
  imagenPublicada('tasarte-escuela-mixta.png','tasartePajar','Pág. 164 · foto inferior derecha','aulaTasarte','La escuela mixta de Tasarte con don Salvador','Segunda República','Juan Déniz · El Pajar n.º 17',
    'Juan Déniz se reconoce entre los niños. Recuerda que el maestro Salvador Piñeiro llevó una cámara pequeña. Juana Moreno Alfonso se acordaba de posar aquel día.');
  imagenPublicada('tasarte-segundo.png','tasartePajar','Pág. 164 · foto inferior izquierda','aulaTasarte','Las niñas y los niños de Tasarte con don Segundo','Hacia 1930','Postal de autor desconocido · El Pajar n.º 17',
    'La postal original, en cartón y en tono sepia, reúne al párroco Segundo Vega con los escolares de Tasarte. La revista la sitúa a finales de los años veinte o principios de los treinta.');
  imagenPublicada('tasarte-miguel-santiago.png','tasartePajar','Pág. 164 · fotografía superior','aulaTasarte','Miguel Santiago, primer maestro de Tasarte','1923 según el pie','Autor desconocido · El Pajar n.º 17',
    'El retrato que acompaña a los testimonios de «La escuela de antes». Los vecinos de Tasarte recordaban que don Miguel era de Guía.');
  P.juanRios.fotos.splice(1,0,...escuelaTasarte.fotos);
  const registrosTasarte=[
    ['tasartico33','tasartico-1933','San Nicolás · 1933','Las dos escuelas mixtas del anuncio','Gaceta de Madrid · 26 de diciembre de 1933 · pág. 2162','El número 42 dice «Tasartivo», San Nicolás, 118 habitantes. En el mismo anuncio, el número 32 corresponde a Los Espinos.','https://www.boe.es/gazeta/dias/1933/12/26/pdfs/GMD-1933-360.pdf#page=18'],
    ['tasartico34','tasartico-1934','Tasartico · 1934','El nombre de la maestra y la cifra de habitantes','Gaceta de Madrid · 7 de abril de 1934 · pág. 163','La entrada 326 adjudica a Benigna Alejos López la vacante 362. La localidad figura como «Tasártico» y la cifra vuelve a ser de 118 habitantes.','https://www.boe.es/gazeta/dias/1934/04/07/pdfs/GMD-1934-97.pdf#page=19'],
    ['dosEscuelas41','tasarte-tasartico-1941','San Nicolás · 1941','Tasarte y Tasartico, línea por línea','BOE · 21 de septiembre de 1941 · pág. 7295','Dos vacantes distintas en el mismo municipio. Las cifras de 316 y 118 son habitantes de cada población.','https://www.boe.es/gazeta/dias/1941/09/21/pdfs/BOE-1941-264.pdf#page=15'],
    ['tasarte56','tasarte-1956','Tasarte · 1956','Una unitaria en Tasarte','BOE · 13 de junio de 1956 · pág. 3822','El anuncio de la vacante identifica localidad, municipio y tipo de escuela. La línea no da el nombre de quien ocupó la plaza.','https://www.boe.es/gazeta/dias/1956/06/13/pdfs/BOE-1956-165.pdf#page=26'],
    ['tasarte59','tasarte-1959','Tasarte · 1959','El maestro de La Montaña que pasó a Tasarte','BOE · 14 de agosto de 1959 · pág. 10954','El maestro al que se adjudica la unitaria de Tasarte figura como Juan Alamo Sosa. Procedía de La Montaña, en Las Palmas.','https://www.boe.es/gazeta/dias/1959/08/14/pdfs/BOE-1959-194.pdf#page=10']
  ];
  for(const [ref,nombre,lugar,titulo,origen,nota,url] of registrosTasarte){
    documento(ref,'aulaTasarte',ref==='tasartico33'?'juanRios bibiano':'juanRios','registro',lugar,titulo,origen,nota,url);
    recorteDeArchivo(nombre,ref,'aulaTasarte','juanRios',nota);
  }
  recorteDeArchivo('espinos-1933','tasartico33','aulaTasarte','bibiano','La mixta de Los Espinos aparece con el número 32. Se cuentan 377 habitantes en el lugar.');
  const escuelaDeJuan=historiaDe('juanRios');
  escuelaDeJuan.relacionados=['aulaTasarte',...(escuelaDeJuan.relacionados||[])];
  escuelaDeJuan.fuentes.push('tasartePajar',...registrosTasarte.map(([ref])=>ref));
  const destinosJuan=escuelaDeJuan.parrafos.findIndex(t=>t.includes('Fernando Poch'));
  escuelaDeJuan.parrafos[destinosJuan]=escuelaDeJuan.parrafos[destinosJuan].replace('En 1978','Dos años después la plaza se adjudicó a Juan Álamo Sosa. En 1978');
  hito(1941,0,'Dos escuelas, dos pueblos','En el concurso de escuelas aparecen juntas las vacantes de Tasarte y Tasartico, los dos lugares que Diego recuerda al hablar de su abuelo Juan.','juanRios','aldea','dosEscuelas41','tasarte-escuela-mixta','Contexto escolar');
  Object.assign(archivo.hitos.at(-1),{historia:'aulaTasarte',otras:['tasarteMemoria','tasartePajar']});

  const boletinesDeLosHermanos=[
    ['pedroReserva90','pedro-reserva-1990','pedroS','Las Palmas · febrero de 1990','La reserva de plaza de Pedro Alfonso','BOC n.º 25 · 26 de febrero de 1990 · pág. 592',
      'La resolución de 14 de febrero incluye a Pedro-Alfonso Sánchez Ramos en el apartado c) y señala Las Palmas de Gran Canaria.','https://www.gobiernodecanarias.org/boc/1990/025/boc-1990-025-005.pdf#page=1'],
    ['pedroConcurso90','pedro-concurso-1990','pedroS','Canarias · mayo de 1990','La rectificación del concurso','BOC n.º 60 · 14 de mayo de 1990 · pág. 1414 · anexo III A',
      'Al lado de Pedro Alfonso Sánchez Ramos dice «Causa baja en el concurso». El apunte afecta a ese concurso de traslados.','https://www.gobiernodecanarias.org/boc/1990/060/boc-1990-060-005.pdf#page=18'],
    ['anaMusica95','ana-musica-1995','anaMari','Canarias · agosto de 1995','El nombre de Ana María en una lista de Música','BOC n.º 112 · 28 de agosto de 1995 · págs. 9256–9257',
      'En el anexo de los cursos de especialización de Infantil y Primaria, entre quienes superaron Artística-Música figura una Ana María Sánchez Ramos. La lista no indica su centro ni su isla.','https://www.gobiernodecanarias.org/boc/1995/112/boc-1995-112-033.pdf#page=2']
  ];
  for(const [ref,nombre,id,lugar,titulo,origen,nota,url] of boletinesDeLosHermanos){
    documento(ref,'seis',id,'registro',lugar,titulo,origen,nota,url);
    recorteDeArchivo(nombre,ref,'seis',id,nota,ref==='anaMusica95');
  }
  historiaDe('seis').parrafos.push('En 1990 el nombre de Pedro Alfonso Sánchez Ramos volvió a los boletines. En febrero le reservaron plaza en Las Palmas de Gran Canaria. Tres meses después, junto a su nombre se lee «Causa baja en el concurso». El concurso era el de traslados de los maestros.');
  historiaDe('seis').consulta={titulo:'Una coincidencia en la lista de Música',texto:'En agosto de 1995, entre quienes aprobaron el curso de Artística-Música aparece una maestra llamada Ana María Sánchez Ramos. ¿Sería la madre de Diego y Daniel? En la lista solo se imprimieron nombres y apellidos.',enlaces:[['anaMusica95','Consultar la lista de 1995']]};
  recorteDeArchivo('jose-orden-1974','basesJose','jose','hermanoE','La base 43 ordena la lista general con un cálculo por tribunal. Para resolver empates se contaban los servicios docentes y en último término la edad.');
  recorteDeArchivo('jose-destinos-1975','ingresoJose','jose','hermanoE','El apartado séptimo fijó el 20 de enero para la asignación y el 1 de febrero para la toma de posesión, que podía aplazarse un mes.');
  recorteDeArchivo('jose-plazas-1975','ingresoJose','jose','hermanoE','Los apartados octavo y noveno contemplaban el reparto entre provincias y los destinos en propiedad en núcleos de hasta cinco mil habitantes, salvo barrios y anejos de capitales.');
  const promocionJose=historiaDe('jose');
  promocionJose.parrafos.splice(2,0,'A quienes aún esperaban una escuela les interesaba sobre todo el lunes 20 de enero de 1975. Ese día las delegaciones provinciales debían hacer el primer reparto de plazas. La orden fijaba el 1 de febrero para tomar posesión y daba la opción de aplazarla un mes. El número 10 de José indica su puesto en el tribunal de Las Palmas. Para formar la lista de toda la promoción se hacía un cálculo distinto.');

  // Cada cita conserva el enlace a la imagen concreta del original. Una
  // diligencia puede constar de varios recortes y de más de una página.
  const rollo215=(tomo,pagina)=>'https://www3.gobiernodecanarias.org/aplicaciones/publicadoresperia/downResource?id=dV0000000000000000000000000'+(34867+tomo)+'#page='+pagina;

  const nombresDelFolio=historiaDe('padresBibiano');
  const familiaBibiano='bibiano donPedro doloresO';
  documento('padres41','padresBibiano',familiaBibiano,'registro','San Nicolás · 30 de enero de 1941',
    'Pedro y Dolores en el renglón de Bibiano','Ayuntamiento de San Nicolás · folio 105 · fila 3',
    'El Ayuntamiento anotó Pedro y Dolores bajo los encabezados de padre y madre de Bibiano Sánchez Ojeda. Los nombres Pedro Sánchez y María Dolores Ojeda proceden de la memoria familiar. El folio no da los apellidos de los padres. AHPLP, rollo 215/1940, expediente 115, tomo 5, imagen 23.',rollo215(5,23));
  documento('solicitudPadres41','padresBibiano',familiaBibiano,'registro','Las Palmas · 20 de enero de 1941',
    'La pregunta del tribunal','AHPLP · Tribunal Regional de Responsabilidades Políticas de Canarias · rollo 215/1940 · tomo 1, imagen 25',
    'La providencia devuelve el expediente al instructor para que acredite cómo se llamaban los padres de cada encausado.',rollo215(1,25));
  documento('oficioPadres41','padresBibiano',familiaBibiano,'registro','San Nicolás · 30 de enero de 1941',
    'La carta del alcalde de San Nicolás','AHPLP · expediente 115 · folio 104 · tomo 5, imagen 21',
    'El alcalde remite la relación nominal al instructor. El oficio cita tanto el expediente 115 como el rollo 215 de 1940. La tabla que acompaña al escrito se conserva en el folio siguiente.',rollo215(5,21));
  documento('tribunal215','padresBibiano','bibiano','registro','Las Palmas · 1940–1947',
    'El expediente de Bibiano en e-Speria','Archivo Histórico Provincial de Las Palmas · ES.05.AHPLP/TRRPC.AHPLP-0295//003015574 · signatura 000001140/7',
    'El catálogo encabeza el rollo 215/1940 con el nombre de Isidro Sosa Sánchez. En la lista de interesados aparece Bibiano Sánchez Ojeda. La descripción abarca del 30 de abril de 1940 al 20 de octubre de 1947.',
    'https://www3.gobiernodecanarias.org/aplicaciones/publicadoresperia/#/showDescripcion/17edd4b67a40a0000000000000001a95');
  const lineaPadres=facsimil('bibiano-filiacion-1941','padres41','padresBibiano',familiaBibiano,
    'Tercera línea del folio 105. En la columna del padre de Bibiano Sánchez Ojeda se lee Pedro y en la de la madre, Dolores.');
  facsimil('bibiano-filiacion-cabecera','padres41','padresBibiano',familiaBibiano,
    'El encabezamiento del folio 105 distingue el nombre del padre del nombre de la madre. El apellido del hijo se lee en la primera columna.');
  facsimil('bibiano-orden-1941','solicitudPadres41','padresBibiano',familiaBibiano,
    'El 20 de enero de 1941 el tribunal pidió que se completasen los nombres de los padres.','tribunal-215-t1-p25');
  const oficioMunicipal=facsimil('bibiano-alcalde-1941','oficioPadres41','padresBibiano',familiaBibiano,
    'El 30 de enero de 1941 el alcalde de San Nicolás remitió la lista con los nombres.','tribunal-215-t5-p21');
  enPortada(nombresDelFolio,oficioMunicipal,'El alcalde envía la lista de los padres','30 ene 1941','Folio 104 · tomo 5, imagen 21',['donPedro','doloresO']);
  recorteEnAlbum(lineaPadres,'padresBibiano','Bibiano Sánchez Ojeda, hijo de Pedro y Dolores','30 ene 1941','Folio 105 · tomo 5, imagen 23');
  nombresDelFolio.fotos=nombresDelFolio.fotos.filter(k=>k!=='bibiano-filiacion-1941');
  nombresDelFolio.fotos.splice(1,0,'bibiano-filiacion-1941');
  nombresDelFolio.fichaDocumento='bibiano-filiacion-1941';
  nombresDelFolio.acceso='padres41';
  nombresDelFolio.titulo='Pedro y Dolores en el renglón de Papá Juan';
  nombresDelFolio.fecha='San Nicolás · 30 de enero de 1941';
  nombresDelFolio.parrafos.unshift('Al expediente de Bibiano Sánchez Ojeda le faltaban dos nombres. El 20 de enero de 1941 el tribunal devolvió los papeles al instructor. Quería saber cómo se llamaban el padre y la madre de cada una de las seis personas que figuraban en la causa.',
    'Diez días después, el alcalde de San Nicolás firmó la respuesta. A la carta la acompañaba una tabla. En la tercera fila, después de los dos apellidos de Bibiano, el funcionario escribió Pedro en la casilla del padre y Dolores en la de la madre.');
  nombresDelFolio.parrafos[2]=nombresDelFolio.parrafos[2].replace('En casa de Bibiano Sánchez Ojeda y Faustina Ramos León, los nombres de los abuelos volvieron a oírse cuando nacieron los nietos.','En la casa de Bibiano y Faustina Ramos León, los nombres de los abuelos pasaron a la siguiente generación.');
  nombresDelFolio.nota='El folio 105 documenta los nombres de pila. La familia aporta los apellidos Sánchez y Ojeda y recuerda que a Dolores la llamaban María Dolores. La identificación del padre con Pedro Sánchez Rodríguez sigue abierta.';
  P.donPedro.biografia='Pedro es el nombre que dejó escrito el Ayuntamiento de San Nicolás el 30 de enero de 1941 en la casilla del padre de Bibiano. '+P.donPedro.biografia;
  P.doloresO.biografia='En el folio 105 del expediente de su hijo, el Ayuntamiento de San Nicolás escribió Dolores. En la familia se conservó su nombre completo de pila, María Dolores. '+P.doloresO.biografia;
  P.bibiano.biografia=P.bibiano.biografia.replace('La familia lo recuerda como el hijo mayor de Pedro Sánchez y María Dolores Ojeda.','Era el hijo mayor de Pedro Sánchez y María Dolores Ojeda. En la relación que firmó el alcalde de San Nicolás en enero de 1941, sus padres figuran como Pedro y Dolores.');
  archivo.familias.ojeda.porHijo={bibiano:'padres41'};
  archivo.familias.ojeda.fuenteHermanos='hermanosS';
  for(const id of familiaBibiano.split(' ')){
    const p=P[id];
    p.fuentes=['padres41','hermanosS','oficioPadres41','solicitudPadres41',...p.fuentes.filter(k=>!['padres41','hermanosS','oficioPadres41','solicitudPadres41'].includes(k))];
  }
  serviciosBibiano.fuentes.push('padres41','solicitudPadres41','oficioPadres41','tribunal215');
  serviciosBibiano.consultas[0]=['Los padres de Bibiano','En una relación municipal del 30 de enero de 1941 los nombres de los padres son Pedro y Dolores. La partida de nacimiento o el bautismo de diciembre de 1909 podrían añadir sus apellidos y los nombres de los abuelos.','padres41 solicitudPadres41 oficioPadres41 hermanosS titulo44 registroAldea parroquiaSanN archivoDiocesano'];
  hito(1941,0,'El alcalde escribe los nombres de Pedro y Dolores','El 30 de enero, al completar la filiación de Bibiano Sánchez Ojeda, el Ayuntamiento de San Nicolás anota los nombres de sus padres.','bibiano donPedro doloresO','aldea','padres41','bibiano-filiacion-1941','Documento municipal');
  Object.assign(archivo.hitos.at(-1),{historia:'padresBibiano',otras:['oficioPadres41','solicitudPadres41','hermanosS']});

  const datosTribunal=[
    ['firma39','bibiano-junio1939',4,11,'19 de junio de 1939','Un certificado al regresar de la guerra','Folio 57. El alcalde certifica que Bibiano, natural y vecino de San Nicolás, es maestro de primera enseñanza, tiene veintinueve años y es soltero.'],
    ['citacionBibiano','bibiano-citacion',4,3,'9 de mayo de 1940','La citación para las dos de la tarde','Folio 53. El juzgado de San Nicolás cita al maestro para el día siguiente. Al pie se ve la firma B. Sánchez.'],
    ['declaraBibiano','bibiano-declaracion',4,5,'10 de mayo de 1940','Don Juan y Bibiano en dos renglones','Folio 54. Al tomarle declaración el escribiente empieza por Don Juan y corrige a Bibiano Sánchez Ojeda. El maestro, de treinta años, casado, natural y vecino de San Nicolás, declara que en mayo de 1936 era interino y fue nombrado concejal.'],
    ['firmaBibiano','bibiano-firma',4,6,'10 de mayo de 1940','La firma de Papá Juan','Folio 54 vuelto. El maestro ratifica su declaración y firma B. Sánchez.'],
    ['casado40','bibiano-mayo1940',4,17,'Mayo de 1940','Su nombre en la declaración jurada','Folio 60. La declaración jurada vuelve a dar su edad, su estado civil de casado y su profesión de maestro. En el campo del domicilio se lee Los Espinos.'],
    ['sanidadBibiano','bibiano-sanidad',4,9,'10 de agosto de 1937 – 24 de mayo de 1939','El cabo de la Compañía de Sanidad','Folio 56. Copia cotejada del certificado expedido en Córcoles, Guadalajara. Cita el embarque en el Puerto de Las Palmas y el servicio de Bibiano en la Compañía Mixta de Sanidad Militar de la 54.ª División.'],
    ['arucas40','bibiano-arucas',4,53,'11 de junio de 1940','Un mes de detención en Arucas según el informe','Folio 76. El informe de la Guardia Civil se refiere a un mes de detención sin dar fechas. La acusación que recoge sobre los alumnos fue negada por el maestro. El Tribunal Nacional la consideró no probada en noviembre de 1941.'],
    ['fallo216','bibiano-sentencia-216',1,83,'14 de junio de 1941','La sentencia 216 de Las Palmas','El Tribunal Regional impuso a Bibiano cinco años de inhabilitación para la enseñanza, tres años y un día para cargos de mando y confianza y una multa de veinticinco pesetas. La imagen recoge la cabecera. La primera página del recurso reproduce las penas.'],
    ['recursoJuan','bibiano-recurso',1,87,'27 de junio de 1941','Bibiano recurre la sentencia','En el escrito de alzada explica que recibió la notificación el 21 de junio. Reproduce el fallo y detalla las dificultades del viaje desde La Aldea a la capital.'],
    ['repuesto41','bibiano-escuela',1,88,'Junio de 1941','De nuevo en la escuela pública de Los Espinos','En la segunda página del recurso, Bibiano afirma que ya está repuesto en su puesto de maestro. Niega que asistiera con los niños a un mitin y pide que se revoque la condena.'],
    ['firmaRecurso41','bibiano-fecha-recurso',1,89,'27 y 28 de junio de 1941','La fecha del escrito y la de su copia','La solicitud de absolución está fechada en Las Palmas el 27 de junio de 1941. La copia del expediente se expidió un día después.'],
    ['visitaEspinos','bibiano-inspeccion',1,91,'9 de mayo de 1941','Un voto de gracias en el libro de visitas','El notario testimonia el 27 de junio el informe de la inspección de la escuela de niños de Los Espinos. Después del nombre del inspector aparece F. Ramos y el sello del Consejo Local de Primera Enseñanza. Las iniciales no identifican por sí solas a Francisco Ramos Díaz.'],
    ['oficioMadrid41','bibiano-oficio-madrid',2,26,'13 de agosto de 1941','Madrid pide que se compruebe la acusación','El Tribunal Nacional pide averiguar si existía un atestado de la Guardia Civil sobre la supuesta asistencia de los escolares a un mitin y, en su caso, que se lo remitan.'],
    ['sentencia316','bibiano-sentencia-316',2,38,'28 de noviembre de 1941','La salvedad de la sentencia 316','En el texto mecanografiado se añadió la palabra «no» sobre la línea. El tribunal dio por no probado que el maestro hubiera llevado a los niños a un mitin. El razonamiento de la parte inferior de la página lo reitera.'],
    ['fallo316','bibiano-fallo-316',2,39,'28 de noviembre de 1941','Ocho años de inhabilitación para la enseñanza','El Tribunal Nacional desestimó el recurso y fijó la inhabilitación docente en ocho años. Al comienzo de esta página se lee la motivación del tribunal. La certificación es del 29 de noviembre.'],
    ['multa42','bibiano-25-pesetas',2,41,'Marzo de 1942','La carta de pago de veinticinco pesetas','La diligencia consigna que se presentó la carta de pago del ingreso de Bibiano. Permite seguir el pago de la multa, sin fechar su regreso a la escuela.']
  ];
  const asignacionesTribunal={};
  function citasDeExpediente(historia,claves){
    for(const k of claves.split(' ')){
      const [ref,id,tomo,pag,fecha,titulo,nota]=datosTribunal.find(f=>f[0]===k);
      const origen='AHPLP · rollo 215/1940 · imagen '+pag+' del tomo '+tomo;
      documento(ref,historia,'bibiano','registro',fecha,titulo,origen,nota,rollo215(tomo,pag));
      const entera=k==='fallo216'?'':'tribunal-215-t'+tomo+'-p'+pag;
      asignacionesTribunal[k]=facsimil(id,ref,historia,'bibiano',nota,entera);
    }
  }

  relato('firmaJuan','El día que el escribiente puso «don Juan»','San Nicolás · 1937–1940',
    'magisterio-aldea aldea-panoramica','bibiano faustina doloresO','tribunal215 padres41 vozJuan espinos',[
      'En casa lo llamaban Papá Juan. Para los niños de Los Espinos era don Juan Sánchez. También el escribiente del juzgado, al anotar su comparecencia el 10 de mayo de 1940, empezó por poner «Don Juan». Se le acabó el renglón y, al pasar al siguiente, corrigió el nombre. Allí quedó escrito Bibiano Sánchez Ojeda.',
      'La víspera le habían entregado una citación para presentarse a las dos de la tarde. Bibiano tenía treinta años y estaba casado. Cuando le preguntaron por la primavera de 1936, explicó que en mayo, siendo maestro interino del pueblo, lo nombraron concejal.',
      'Entre aquel nombramiento y la tarde del juzgado había pasado la guerra. El 10 de agosto de 1937 Bibiano embarcó en el Puerto de Las Palmas. El certificado que guardó y presentó después lleva la firma de un médico de la Compañía Mixta de Sanidad Militar de la 54.ª División. Bibiano sirvió como cabo.',
      'En la hoja se suceden Teruel, Aragón, el puente de Balaguer, el Segre, Cataluña y el centro de la Península. El recorrido termina en Córcoles, un pueblo de Guadalajara. Allí, el 24 de mayo de 1939, le extendieron el certificado el día que lo licenciaron.',
      'Veintiséis días después, en San Nicolás, el alcalde lo describió como maestro de veintinueve años y soltero. En mayo de 1940 consta dos veces como casado, en la declaración ante el juez y en un formulario que señala Los Espinos como su domicilio. En casa conocemos el nombre de su mujer, Faustina Ramos León. En esos papeles no lo escribieron.',
      'Al pie de la citación y de la declaración se repite una firma breve. Entre los nombres de los funcionarios se reconoce la inicial B y el apellido Sánchez.'
    ]);
  citasDeExpediente('firmaJuan','declaraBibiano citacionBibiano firmaBibiano sanidadBibiano firma39 casado40 arucas40');
  const nombreDeJuan=historiaDe('firmaJuan');
  nombreDeJuan.acceso='declaraBibiano';
  nombreDeJuan.fuentes.push('sentencia316');
  enPortada(nombreDeJuan,asignacionesTribunal.declaraBibiano,'Don Juan, corregido a Bibiano Sánchez Ojeda','10 may 1940','Folio 54');
  nombreDeJuan.fotos.splice(nombreDeJuan.fotos.indexOf('aldea-panoramica'),1);
  nombreDeJuan.juntoAlParrafo={2:'magisterio-aldea'};
  nombreDeJuan.piezas={1:['bibiano-citacion'],3:['bibiano-sanidad'],4:['bibiano-junio1939','bibiano-mayo1940'],5:['bibiano-firma']};
  nombreDeJuan.consulta={titulo:'¿Cuándo se casaron Bibiano y Faustina?',texto:'Si ambos estados civiles estaban al día, la boda se celebró entre el 19 de junio de 1939 y el 10 de mayo de 1940. Es una pista para localizar el acta de matrimonio.',enlaces:[['firma39','El certificado de junio de 1939'],['declaraBibiano','La declaración de mayo de 1940']]};
  P.faustina.fuentes.push('firma39','declaraBibiano','casado40');
  P.faustina.biografia+=' Un certificado de junio de 1939 describe a Bibiano como soltero. En mayo de 1940 ya figura como casado. Son las dos fechas que orientan la búsqueda de su boda.';
  const madreDelMaestro=historiaDe('dolores');
  madreDelMaestro.parrafos.splice(2,0,'El nombre de otra ciudad aparece en el expediente de su hijo. En junio de 1940 la Guardia Civil de San Nicolás informó de que Bibiano había pasado un mes detenido en Arucas. No indicó las fechas. De Gáldar habla la familia y de Arucas, aquel informe.');
  madreDelMaestro.fuentes.push('arucas40','sentencia316');
  vincularHistoria('dolores',['firmaJuan','padresBibiano','sancion']);
  vincularHistoria('firmaJuan',['padresBibiano','dolores','sancion','servicios']);
  vincularHistoria('padresBibiano',['firmaJuan','sancion']);

  const fallo=historiaDe('sancion');
  fallo.titulo='Tres días para defenderse';
  fallo.fecha='Los Espinos y Madrid · 1940–1943';
  fallo.nota='El expediente personal de Magisterio, con los oficios de cese y posesión, permitiría reconstruir cuánto tiempo estuvo separado del aula. En la copia del recurso, el maestro dice que ya había vuelto en junio de 1941.';
  fallo.parrafos=[
    'Tres días. Era el tiempo que tenía Bibiano Sánchez Ojeda para ir de La Aldea a Las Palmas, examinar los papeles de su causa y tomar notas. Disponía de otras cuarenta y ocho horas para escribir su defensa. En el recurso que firmó en junio de 1941 contó lo que significaba entonces ese viaje. Durante mucho tiempo la única comunicación regular con la capital había sido por mar.',
    'Un mes antes, el 9 de mayo, un inspector había entrado en su clase de Los Espinos. Al terminar la visita dejó en el libro de la escuela un voto de gracias por los resultados del curso. Bibiano llevó aquel libro al notario. Gracias a la copia, entre los papeles del tribunal aún se pueden leer las palabras del inspector.',
    'El 14 de junio de 1941 el Tribunal Regional de Responsabilidades Políticas de Las Palmas dictó la sentencia 216. Para el maestro de Los Espinos fueron veinticinco pesetas de multa, tres años y un día sin poder ocupar cargos de mando y confianza y cinco años de inhabilitación para enseñar. Se lo notificaron el día 21.',
    'En su recurso del 27 de junio, Bibiano escribió que ya estaba de nuevo al frente de la escuela. Negó haber llevado a los niños a un mitin y pidió que lo absolvieran. Hacia el final del escrito habló de lo que suponían para su casa cinco años sin dar clase. Le angustiaba, escribió, «que se me prive del pan de mis hijos».',
    'En agosto el Tribunal Nacional pidió que se buscara el atestado. En la sentencia que llegó de Madrid hay una palabra diminuta escrita entre dos líneas. Ese «no» cambia el sentido de la frase. El tribunal dio por no probado que el maestro llevara a los escolares a un mitin.',
    'Aun así, el 28 de noviembre de 1941 desestimó el recurso. Al pasar la hoja se lee la razón que adujo para apartarlo de la enseñanza, su «presunta ideología». En el fallo de la sentencia 316 la inhabilitación docente pasó de cinco a ocho años. En marzo del año siguiente quedó registrado el pago de las veinticinco pesetas.',
    'La cifra de dos años que también aparece en la historia de Bibiano viene de otro expediente. En abril de 1940, durante la depuración del magisterio, la Administración había dictado su propia orden. La ley de entonces permitía tramitar por separado la depuración de los funcionarios y las responsabilidades políticas.',
    'En agosto de 1943 el nombre de Bibiano volvió a aparecer en el boletín, con Los Espinos como escuela de origen y de destino. El concurso se había convocado en abril de 1941, pero en mayo de 1942 aún no se había abierto el plazo. Quienes tenían autorización para reingresar y ocupaban una escuela provisional durante ese plazo estaban obligados a concursar.',
    'La lista se hizo definitiva en diciembre de 1943, con rectificaciones. El boletín deja una pregunta abierta. ¿Qué ocurrió entre la sentencia de Madrid y aquella adjudicación en Los Espinos? En 1954 Bibiano ascendió a la quinta categoría del escalafón. El cronista sitúa su cambio de destino en 1958. En septiembre de 1961 una lista de ascensos lo sitúa en Las Palmas como reingresado.'
  ];
  citasDeExpediente('sancion','recursoJuan visitaEspinos fallo216 repuesto41 firmaRecurso41 oficioMadrid41 sentencia316 fallo316 multa42');
  facsimil('bibiano-pan','repuesto41','sancion','bibiano','La referencia a sus hijos cierra uno de los argumentos con los que Bibiano pide que se revoque la condena.','tribunal-215-t1-p88');
  facsimil('bibiano-razon-316','fallo316','sancion','bibiano','Al dorso, el Tribunal Nacional explica por qué mantuvo la inhabilitación a pesar de que la acusación sobre los escolares no quedó probada.','tribunal-215-t2-p39');
  fallo.acceso='recursoJuan';
  fallo.fotos=[];
  enPortada(fallo,asignacionesTribunal.recursoJuan,'El recurso del maestro de La Aldea','27 jun 1941','Tomo 1 · imagen 87');
  recorteEnAlbum(asignacionesTribunal.visitaEspinos,'sancion','El inspector visita la escuela de Bibiano','9 may 1941','Tomo 1 · imagen 91');
  recorteEnAlbum(asignacionesTribunal.fallo316,'sancion','La sentencia de Madrid','28 nov 1941','Tomo 2 · imagen 39');
  fallo.juntoAlParrafo={2:'bibiano-inspeccion'};
  fallo.piezas={2:['bibiano-sentencia-216'],3:['bibiano-pan'],4:['bibiano-sentencia-316'],5:['bibiano-razon-316','bibiano-fallo-316']};
  fallo.piezas[7]=['magisterio-plazo-1942','magisterio-reingreso-1942'];
  fallo.fuentes.push('tribunal215','arucas40');
  documento('separacion39','sancion','bibiano','registro','13 de febrero de 1939',
    'Dos procedimientos para un mismo funcionario','BOE n.º 44 · 13 de febrero de 1939 · pág. 846 · artículo 86',
    'El artículo 86 de la Ley de Responsabilidades Políticas de 9 de febrero de 1939 establece que las sanciones de esta jurisdicción eran independientes de las impuestas por la depuración administrativa.',
    'https://www.boe.es/gazeta/dias/1939/02/13/pdfs/BOE-1939-44.pdf#page=24');
  documento('inicioConcurso41','sancion','bibiano','registro','2 de abril de 1941',
    'La fecha de convocatoria del concurso','BOE n.º 94 · 4 de abril de 1941 · pág. 2237',
    'El concurso de traslados se convocó antes de las sentencias de junio y noviembre de 1941. El apartado segundo recoge los requisitos generales. No fija cuándo presentó Bibiano su solicitud.',
    'https://www.boe.es/gazeta/dias/1941/04/04/pdfs/BOE-1941-94.pdf#page=7');
  documento('concurso43','sancion','bibiano','registro','30 de julio de 1943',
    'El turno voluntario de 1943','BOE n.º 211 · 30 de julio de 1943 · pág. 7377',
    'Al publicar el turno voluntario provisional, la Dirección General cita la convocatoria de abril de 1941. Para las reclamaciones se abría un plazo de quince días.',
    'https://www.boe.es/gazeta/dias/1943/07/30/pdfs/BOE-1943-211.pdf#page=21');
  documento('definitivas43','sancion','bibiano','registro','4 de diciembre de 1943',
    'Las listas se hacen definitivas','BOE n.º 343 · 9 de diciembre de 1943 · pág. 11769',
    'La orden incluye la relación del 15 de agosto en la que figura Bibiano. Eleva las listas a definitivas con rectificaciones y da un plazo general para tomar posesión. El texto no es un acta de incorporación individual.',
    'https://www.boe.es/gazeta/dias/1943/12/09/pdfs/BOE-1943-343.pdf#page=7');
  vincularHistoria('sancion',['firmaJuan','servicios','padresBibiano','dolores']);
  vincularHistoria('servicios',['sancion','firmaJuan','padresBibiano','aulaTasarte']);
  vincularHistoria('septiembre36',['sancion','firmaJuan']);
  archivo.fuentes.doc49[2]='El pie de la fotografía de 1936 da cinco años de inhabilitación, la pena que impuso el Tribunal Regional en junio de 1941. El Tribunal Nacional la elevó a ocho años en noviembre. La depuración del magisterio siguió un procedimiento distinto.';
  archivo.documentos.filter(d=>d.ref==='doc49').forEach(d=>d.nota=archivo.fuentes.doc49[2]);
  const nuevasCitas='sanidadBibiano declaraBibiano casado40 visitaEspinos repuesto41 recursoJuan sentencia316 fallo316 multa42 separacion39 inicioConcurso41 concurso43 definitivas43'.split(' ');
  serviciosBibiano.fuentes=[...new Set([...serviciosBibiano.fuentes,...nuevasCitas])];
  serviciosBibiano.consultas[serviciosBibiano.consultas.findIndex(c=>c[0]==='Dos procedimientos distintos')]=['La depuración y el tribunal','La orden de abril de 1940 inhabilitaba al maestro por dos años. En las sentencias de responsabilidades políticas, la de Las Palmas fijó cinco en junio de 1941 y la de Madrid elevó la pena a ocho en noviembre. En su recurso de junio el propio Bibiano escribió que había vuelto a Los Espinos.','depura separacion39 recursoJuan repuesto41 sentencia316 fallo316 tribunal215'];
  const fechasServicio=serviciosBibiano.carrera;
  fechasServicio.splice(fechasServicio.findIndex(e=>e[0]==='1940'),0,
    ['1937–1939','De Las Palmas a Córcoles','Bibiano embarcó el 10 de agosto de 1937. Su certificado de Sanidad Militar está fechado en Guadalajara el día en que lo licenciaron, el 24 de mayo de 1939.','sanidadBibiano']);
  fechasServicio.splice(fechasServicio.findIndex(e=>e[0]==='1943'),1,
    ['Mayo y junio de 1941','El libro de visitas','El 9 de mayo el inspector reconoció el trabajo de Bibiano en Los Espinos. En junio, el maestro hizo certificar esa anotación ante notario para incluirla en su defensa.','visitaEspinos'],
    ['Noviembre de 1941','Una palabra entre las líneas','La sentencia 316 declara que no se probó la acusación de llevar a los alumnos a un mitin. El Tribunal Nacional desestimó el recurso de Bibiano y elevó a ocho años la inhabilitación docente.','sentencia316 fallo316'],
    ['1943','La misma escuela en dos columnas','La convocatoria data de abril de 1941. En la lista de agosto de 1943 Los Espinos era tanto la escuela de procedencia de Bibiano como su destino provisional. La puntuación total fue de 4,91082. El 4 de diciembre se elevaron las listas a definitivas con rectificaciones.','escuela43 definitivas43']);
  serviciosBibiano.parrafos[1]=serviciosBibiano.parrafos[1].replace('Pedro Sánchez y María Dolores Ojeda son los padres que recuerda la familia.','El 30 de enero de 1941, el alcalde de San Nicolás remitió los nombres de sus padres. Eran Pedro y Dolores.');

  documento('defensa39','sancion','bibiano','registro','13 de febrero de 1939',
    'El plazo que tenía para leer el expediente','BOE n.º 44 · 13 de febrero de 1939 · págs. 838–839 · arts. 55.d y 56',
    'La ley daba tres días para examinar los autos en la secretaría y cuarenta y ocho horas para la defensa escrita. El recurso de alzada contra una condena era un trámite posterior.',
    'https://www.boe.es/gazeta/dias/1939/02/13/pdfs/BOE-1939-44.pdf#page=16');
  documento('plazo42','sancion','bibiano','registro','5 de mayo de 1942',
    'Las escuelas que quedaban vacantes','BOE n.º 125 · 5 de mayo de 1942 · pág. 3196',
    'La circular de 25 de abril dispone que el plazo para concursar empiece después de publicar las rectificaciones a las vacantes. En mayo de 1942 aún no había empezado ese plazo.',
    'https://www.boe.es/gazeta/dias/1942/05/05/pdfs/BOE-1942-125.pdf#page=14');
  documento('reingreso42','sancion','bibiano','registro','2 de julio de 1942',
    'Quién tenía obligación de concursar','BOE n.º 183 · 2 de julio de 1942 · pág. 4756',
    'El apartado quinto de la orden de 6 de mayo obligaba a concursar a los maestros autorizados a reingresar si regentaban escuela provisional durante el plazo de solicitud. La orden no da nombres.',
    'https://www.boe.es/gazeta/dias/1942/07/02/pdfs/BOE-1942-183.pdf#page=18');
  facsimil('magisterio-plazo-1942','plazo42','sancion','bibiano','La convocatoria de 1941 seguía pendiente de las rectificaciones de vacantes en mayo de 1942.');
  facsimil('magisterio-reingreso-1942','reingreso42','sancion','bibiano','La regla para quienes volvían a dar clase en una escuela provisional.');
  facsimil('bibiano-definitivas-1943','definitivas43','sancion','bibiano','La orden de 4 de diciembre de 1943 incluye las adjudicaciones del 15 de agosto entre las que pasan a ser definitivas con rectificaciones.');
  recorteEnAlbum(asignacionesTribunal.sanidadBibiano,'firmaJuan','Certificado de la Compañía de Sanidad','24 may 1939','Tomo 4 · imagen 9');
  const perfilBibiano=[
    'En casa lo llamaban Papá Juan y en La Aldea, don Juan. Bibiano Sánchez Ojeda nació el 1 de diciembre de 1909. Era el hijo mayor de Pedro Sánchez y María Dolores Ojeda. El alcalde anotó los nombres de sus padres, Pedro y Dolores, en una relación de enero de 1941. En un anuncio de 1959, Pedro Sánchez Rodríguez aparece como propietario de una finca arrendada a «Viviano Sánchez Ojeda y hermanos». Falta saber si el propietario era su padre.',
    'Su hermano pequeño Antonio Sánchez murió en El Charco en agosto de 1920, según Francisco Suárez Moreno. Bibiano ayudaba a los menores de la casa. A Pepito le propuso abrir una gasolinera en La Aldea.',
    'El título de maestro de Bibiano lleva fecha de 3 de diciembre de 1930. Fue el primer titular de la escuela de niños de Los Espinos. Diego lo reconoce a la derecha de la foto de los maestros, al lado de Francisco Ramos Díaz, su suegro. Los nombres de los dos maestros aparecen seguidos en la Gaceta de septiembre de 1936.',
    'En mayo de 1936 entró en el Ayuntamiento como concejal. La familia recuerda su compromiso socialista y republicano, la detención y la intervención de su madre. Entre agosto de 1937 y mayo de 1939 sirvió como cabo de Sanidad Militar.',
    'El 9 de mayo de 1941 el inspector dejó escrito un voto de gracias en el libro de visitas de la escuela. En junio, Bibiano presentó una copia al recurrir la sentencia que le impedía enseñar durante cinco años. En noviembre el Tribunal Nacional elevó la pena a ocho. En el concurso publicado en 1943, Los Espinos figura dos veces junto a su nombre. En 1954 ascendió a la quinta categoría del Magisterio.',
    'Con Faustina Ramos León tuvo seis hijos. Su hija Ana María recuerda que iba al almacén a gestionar los tomates y que pasaba muchos días en casa de su madre. Después de la represión tuvo que pasar a un segundo plano en el negocio de la exportación.',
    'En casa se recuerda que Papá Juan acompañaba al cartero a pie por la montaña hasta Agaete. A Diego le contaba que el istmo de Guanarteme era un arenal. Cuando el mar lo cubría, La Isleta quedaba separada. Las crónicas de Las Canteras recogen otros recuerdos de aquellas mareas.',
    'La familia sitúa su muerte en Las Palmas hacia 1992. En 2011 el Ayuntamiento de La Aldea dio el nombre de Maestro don Bibiano Sánchez Ojeda a una vía perpendicular a la Subida de Carmita Díaz. En el callejero se lee calle Bibiano Sánchez Ojeda.'
  ];
  P.bibiano.biografia=perfilBibiano.join('\n\n');
  for(const [a,b,titulo,cuerpo,ref,imagen,historia,otras] of [
    [1937,1939,'El certificado de Córcoles','El 10 de agosto de 1937 Bibiano embarcó en Las Palmas. El certificado de Sanidad Militar sitúa su licenciamiento en Córcoles, Guadalajara, el 24 de mayo de 1939.','sanidadBibiano','bibiano-sanidad','firmaJuan',[]],
    [1940,0,'Don Juan en el juzgado','En San Nicolás, el 10 de mayo, el escribiente corrigió el nombre de don Juan al tomar declaración a Bibiano Sánchez Ojeda.','declaraBibiano','bibiano-declaracion','firmaJuan',['citacionBibiano','firmaBibiano']],
    [1941,0,'Un voto de gracias en Los Espinos','En la visita del 9 de mayo, la inspección reconoció la labor de Bibiano. El maestro llevó al notario el libro que guardaba aquel informe.','visitaEspinos','bibiano-inspeccion','sancion',[]],
    [1941,0,'El recurso de Bibiano','El 27 de junio Bibiano impugnó la sentencia 216 del Tribunal Regional. En su escrito explicó cómo la distancia a Las Palmas había dificultado su defensa.','recursoJuan','bibiano-recurso','sancion',['fallo216','repuesto41','firmaRecurso41']],
    [1941,0,'La sentencia 316','El 28 de noviembre el Tribunal Nacional desestimó el recurso. Dio por no probado el episodio del mitin y elevó a ocho años la inhabilitación para enseñar.','fallo316','bibiano-fallo-316','sancion',['sentencia316','oficioMadrid41']]
  ]){
    hito(a,b,titulo,cuerpo,'bibiano','aldea',ref,imagen,'Documento de archivo');
    Object.assign(archivo.hitos.at(-1),{historia,otras});
  }

  // Cada recorte del libro de actas conserva su localizador y una copia de la plana.
  const recursoCanario=(n,pg)=>'https://www3.gobiernodecanarias.org/aplicaciones/publicadoresperia/downResource?id=dV'+String(n).padStart(30,'0')+'#page='+pg;
  function piezaMunicipal(libro,pagina,nombre,ref,historia,ids,fecha,titulo,pie,opciones={}){
    const volumen=({35525:1,35551:4,35552:5,35555:11,35564:7,35565:8,35533:26,35535:27,35536:27,35537:28,35538:29,35559:15,35560:16,35561:16})[libro];
    const serie=libro===35555?'Borrador de comunicaciones del Ayuntamiento · libro ':'Libro de actas ';
    const archivoLocal=opciones.origen||'Archivo Municipal de La Aldea de San Nicolás · '+serie+volumen+' · imagen '+pagina;
    documento(ref,historia,ids,'registro',fecha,titulo,archivoLocal,pie,recursoCanario(libro,pagina));
    const rec=recorteDeArchivo(nombre,ref,historia,ids,pie,!!opciones.pendiente);
    if(!opciones.png)rec.ext='jpg';
    rec.completa='acta-'+libro+'-'+pagina;
    rec.formatoPagina='jpg';
    return rec;
  }
  const actasEscuela=[
    [35561,2,'escuelas-inspeccion-1919','tasarteOficio19','6 de agosto de 1919','La carta de la Inspección','En la página 319 se da lectura a la comunicación de la Inspección de Primera Enseñanza sobre la necesidad de abrir escuelas en el municipio.'],
    [35561,3,'escuelas-peticion-1919','tasartePeticion19','6 de agosto de 1919','Tres escuelas para los pagos de La Aldea','En la página 320 se pide una escuela mixta para Tasarte, otra para El Hoyo y Tocodomán y una tercera para Los Espinos.'],
    [35561,42,'escuelas-insistencia-1920','tasarteRecuerdo20','2 de mayo de 1920','El acuerdo de agosto seguía sin respuesta','El pleno vuelve a tratar las tres escuelas mixtas y recuerda su petición del 6 de agosto del año anterior.'],
    [35561,43,'escuelas-otro-oficio-1920','tasarteRepite20','2 de mayo de 1920','Se vuelve a escribir al gobernador','El acuerdo, en la página 360, pide que se insista en la creación de las escuelas. Los Espinos y Tasarte aparecen en la misma petición.'],
    [35535,98,'tasarte-maestras-1940','tasarteMaestras40','14 de agosto de 1940','Los niños que tenían que dejar la escuela','La Junta de Primera Enseñanza pidió el día 12 que siguieran maestras al frente de las aulas mixtas. El escrito explica por qué las niñas podían asistir durante más años.'],
    [35535,99,'tasarte-acuerdo-1940','tasarteAcuerdo40','14 de agosto de 1940','El pleno hizo suya la petición','Los gestores votaron por unanimidad que se enviase el acuerdo sobre las maestras a la Dirección General de Primera Enseñanza.'],
    [35538,21,'tasarte-playa-1957','playaTasarte57','16 de agosto de 1957','Un solar en la playa','El Ayuntamiento aceptó la cesión gratuita de un solar de 480 metros cuadrados en la Playa de Tasarte para un aula mixta y vivienda.'],
    [35538,22,'tasarte-terreno-1957','playaEntrega57','16 de agosto de 1957','Una escuela y una vivienda para el maestro','El Ayuntamiento acordó ofrecer el terreno al Estado. La escuela proyectada estaba junto a la playa, en un lugar distinto de la unitaria del interior.']
  ];
  for(const [libro,pagina,nombre,ref,fecha,titulo,pie] of actasEscuela){
    const escuelaOriginal=libro===35561,ids=escuelaOriginal?'juanRios bibiano':'juanRios';
    piezaMunicipal(libro,pagina,nombre,ref,'aulaTasarte',ids,fecha,titulo,pie,{png:escuelaOriginal});
    if(escuelaOriginal)serviciosBibiano.fuentes.push(ref);
    historiaDe('juanRios').fuentes.push(ref);
  }
  escuelaTasarte.fecha='Tasarte y Tasartico · 1919–1959';
  escuelaTasarte.parrafos.splice(2,0,
    'Mucho antes de aquella fotografía, en agosto de 1919, llegó al Ayuntamiento una carta de la Inspección. Los concejales pidieron tres escuelas para la gente que vivía lejos del casco. Una para Tasarte, otra para El Hoyo y Tocodomán, la tercera para Los Espinos.',
    'Pasó el verano, pasó el invierno y no llegaba la respuesta. El 2 de mayo de 1920 los concejales volvieron a pedirlas. En el libro de actas aún se puede seguir la petición de una página a la siguiente.');
  escuelaTasarte.parrafos.splice(7,0,
    'En agosto de 1940 los vecinos pidieron que las aulas mixtas siguieran a cargo de maestras. Contaban que solían asistir más niñas. Muchos niños tenían que dejar la escuela antes de tiempo porque hacían falta en casa. Las niñas, en cambio, podían seguir hasta la edad reglamentaria. El Ayuntamiento recogió la explicación y apoyó la petición.',
    'Años después, en la playa de Tasarte, un vecino ofreció un solar de 480 metros cuadrados. En él cabrían una escuela y la casa del maestro. El 16 de agosto de 1957 los concejales aceptaron la cesión y acordaron ofrecer el terreno al Estado. En los papeles de las escuelas del valle hay que distinguir también la playa del pueblo situado barranco arriba.');
  escuelaTasarte.juntoAlParrafo={4:'tasarte-segundo',6:'tasarte-miguel-santiago'};
  escuelaTasarte.piezas={2:['escuelas-peticion-1919'],3:['escuelas-insistencia-1920','escuelas-otro-oficio-1920'],7:['tasarte-maestras-1940'],8:['tasarte-playa-1957','tasarte-terreno-1957']};
  escuelaTasarte.acceso='tasartePeticion19';
  serviciosBibiano.carrera.unshift(['1919–1920','Antes de que hubiera escuela','En agosto de 1919 y de nuevo en mayo de 1920 el Ayuntamiento pidió que se crease una escuela mixta para Los Espinos. La misma solicitud incluía Tasarte y El Hoyo con Tocodomán.','tasartePeticion19 tasarteRepite20']);
  for(const [anio,titulo,nota,ref,fotoId,otras] of [
    [1919,'Un aula para cada pago','El 6 de agosto el Ayuntamiento solicitó tres escuelas mixtas para Tasarte, El Hoyo y Tocodomán y Los Espinos. La petición se repitió en mayo de 1920.','tasartePeticion19','tasarte-escuela-mixta',['tasarteOficio19','tasarteRecuerdo20','tasarteRepite20']],
    [1940,'Las familias piden maestras','La Junta de Primera Enseñanza explicó al Ayuntamiento por qué las niñas permanecían más años en la escuela que los niños. El pleno apoyó su petición el 14 de agosto.','tasarteMaestras40','tasarte-segundo',['tasarteAcuerdo40']],
    [1957,'Un aula cerca de la playa','Un vecino cedió al municipio 480 metros cuadrados para que se pudiera construir una escuela y vivienda en la Playa de Tasarte.','playaTasarte57','valle-tasarte',['playaEntrega57']]
  ]){
    hito(anio,0,titulo,nota,anio===1919?'juanRios bibiano':'juanRios','aldea',ref,fotoId,'Historia de la escuela');
    Object.assign(archivo.hitos.at(-1),{historia:'aulaTasarte',otras});
  }

  const despedida36=historiaDe('despedida');
  despedida36.personas=[...new Set([...despedida36.personas,'ramos','bibiano'])];
  despedida36.fuentes=[...new Set(despedida36.fuentes)];
  const familiaEnero='anaR antonioR faustina';
  const prensa36=[
    ['prensa15','ramos-leon-prensa-15','0004791773-p1',familiaEnero,'La primera noticia de Las Palmas','La Prensa · 15 de enero de 1936 · portada',
      'El despacho fechado el 14 menciona a las dos hermanas, Ana y Faustina. La noticia identifica a Faustina como víctima. La información del 17 y el pie de la fotografía del entierro dan el nombre de Ana.',
      'https://veda.bbtk.ull.es/pdf.raw?lang=es&page=1&query=id%3A0004791773&view=hemeroteca'],
    ['gaceta15','ramos-leon-gaceta-15','0003991495',familiaEnero,'El mismo despacho en otro periódico','Gaceta de Tenerife · 15 de enero de 1936 · imagen 5',
      'La crónica coincide casi palabra por palabra con la de La Prensa del mismo día, incluido el nombre de Faustina. Son dos publicaciones de una misma versión.',
      'https://veda.bbtk.ull.es/pdf.raw?lang=es&page=5&query=id%3A0003991495&view=hemeroteca'],
    ['prensa17','ramos-leon-prensa-17','0004791791',familiaEnero+' ramos alfonsoR','La nueva información de La Aldea','La Prensa · 17 de enero de 1936 · pág. 2 · Las Palmas',
      'La segunda crónica nombra a Ana como la hermana que acudió a la habitación de Antonio. Menciona a su padre Francisco Ramos Díaz, a su hermano Alfonso y a una hermana llamada María. También cuenta el regreso de Antonio desde Cuba y su trabajo en Londres.',
      'https://veda.bbtk.ull.es/pdf.raw?lang=es&page=2&query=id%3A0004791791&view=hemeroteca']
  ];
  for(const [ref,id,hemeroteca,ids,titulo,origen,nota,url] of prensa36){
    documento(ref,'despedida',ids,'registro',ref==='prensa17'?'17 de enero de 1936':'15 de enero de 1936',titulo,origen,nota,url);
    facsimil(id,ref,'despedida',ids,nota,'ull-'+hemeroteca);
  }
  facsimil('antonio-padre','prensa17','despedida','antonioR ramos','La crónica del 17 de enero identifica por su nombre y dos apellidos al padre de Antonio, Francisco Ramos Díaz.','ull-0004791791');
  const londresAntonio=facsimil('antonio-cuba-londres','prensa17','despedida','antonioR',
    'El regreso de Cuba en 1934 y la estancia en Londres al año siguiente, según La Prensa de Santa Cruz de Tenerife.','ull-0004791791');
  recorteEnAlbum(londresAntonio,'despedida','Antonio Ramos León entre Cuba y Londres','17 ene 1936','Pág. 2');
  despedida36.parrafos.splice(3,0,
    'El 15 de enero, La Prensa y la Gaceta de Tenerife publicaron un despacho de Las Palmas. Según esa primera versión, la madre había pedido a Ana y a Faustina que fueran a ver a su hermano. Al abrir Faustina la puerta, Antonio le habría disparado a ella y luego se habría quitado la vida. Los dos periódicos reproducen casi el mismo texto. El despacho, fechado el 14, sitúa lo ocurrido el día anterior.',
    'El viernes 17, La Prensa publicó nuevos detalles. Contaba que, a la hora del almuerzo, Antonio había llamado a su hermana María. En su lugar fue Ana. Según el periódico, Antonio habría disparado a Ana. Su padre, Francisco Ramos Díaz, habría acudido al oír los disparos. La crónica dice que Antonio se quitó la vida poco después.',
    'En la fotografía del entierro, Francisco Suárez Moreno identifica a los hermanos como Ana y Antonio Ramos León. El pie sitúa las dos muertes el domingo 12 de enero y la despedida el lunes 13. Faustina sobrevivió a sus hermanos. Años después formó su familia con Bibiano Sánchez Ojeda.',
    'La noticia del 17 permite seguir a Antonio antes de aquel enero. Según el periódico, en Cuba había aprobado hasta cuarto de Derecho. Las dificultades económicas le obligaron a interrumpir la carrera y en 1934 volvió a Canarias.',
    'Al año siguiente estuvo en Londres. Allí recibía la fruta que le enviaban varios exportadores. La Prensa atribuyó el viaje a un pariente suyo, párroco en Gran Canaria, sin dar su nombre.');
  despedida36.piezas={3:['ramos-leon-prensa-15','ramos-leon-gaceta-15'],4:['ramos-leon-prensa-17','antonio-padre'],7:['antonio-cuba-londres']};
  despedida36.acceso='prensa17';
  despedida36.nota='Se conservan aquí las dos versiones periodísticas. La identificación de Ana y las fechas del árbol siguen el pie de la fotografía. La nota 24 remite a las páginas 161–163 del libro de Anroart de 2010, ISBN 978-84-92628-92-6. Siguen sin localizarse el capítulo íntegro, las partidas de defunción y las diligencias judiciales. La prensa solo da un nombre de pila para María.';
  P.antonioR.biografia='Según La Prensa del 17 de enero de 1936, Antonio Ramos León llegó hasta cuarto de Derecho en Cuba. Volvió a Canarias en 1934 y al año siguiente fue a Londres a recibir los envíos de varios exportadores de fruta. El periódico nombra a su padre, Francisco Ramos Díaz, y a su hermano Alfonso. '+P.antonioR.biografia;
  P.anaR.biografia+=' Los primeros despachos del 15 de enero dieron el nombre de Faustina. El día 17 La Prensa identificó a Ana, como hace el pie de la fotografía del entierro.';
  P.alfonsoR.biografia+=' La Prensa del 17 de enero de 1936 menciona a Alfonso como hermano de Antonio Ramos León.';
  P.ramos.biografia+=' En enero de 1936 La Prensa escribió su nombre completo al identificar al padre de Antonio Ramos León.';
  const vocesDeEnero=historiaDe('cuarentena');
  vocesDeEnero.fuentes.push('prensa17');
  vocesDeEnero.personas.push('antonioR');
  vocesDeEnero.parrafos.push('Otro de los hermanos de Faustina, Antonio Ramos León, también vivió en Cuba. La Prensa contó que allí había estudiado Derecho y que volvió a Canarias en 1934. En casa, del viaje de la niña ha quedado sobre todo el momento en que el barco dio la vuelta.');
  vincularHistoria('cuarentena',['despedida']);
  vincularHistoria('despedida',['cuarentena','seis','reina','padresBibiano']);
  for(const [anio,titulo,nota,lugar]of [
    [1934,'Antonio vuelve de Cuba','Según La Prensa, Antonio Ramos León regresó después de haber cursado en Cuba hasta cuarto de Derecho.',''],
    [1935,'Antonio en la ruta de Londres','La Prensa cuenta que en 1935 Antonio Ramos León recibió en Londres fruta de varios exportadores.','londres']
  ]){
    hito(anio,0,titulo,nota,'antonioR',lugar,'prensa17',londresAntonio.foto,'Según la prensa');
    archivo.hitos.at(-1).historia='despedida';
  }
  documento('alfonsoCaidos','despedida','alfonsoR','registro','Catálogo · 1937–1958',
    'Dos segundos apellidos en una misma ficha','Archivo Histórico Provincial de Las Palmas · ES.05.AHPLP/DPELP.AHPLP-0254//003835371',
    'El título de la ficha sobre la inclusión de un vecino de San Nicolás en la relación de caídos da los apellidos Ramos Ramos. El número de expediente, 35-DPELP-CAIDO-RAMOS_LEÓN,_ALFONSO, dice Ramos León. El intervalo es el de la documentación. La identidad sigue pendiente.',
    'https://www3.gobiernodecanarias.org/aplicaciones/publicadoresperia/#/showDescripcion/1b8f52e09e7900000000000000001c8c');
  documento('alfonsoCotejo','despedida','','registro','Catálogo · 1941',
    'El expediente 3.682 de 1941','Archivo Histórico Provincial de Las Palmas · ES.05.AHPLP/TRRPC.AHPLP-0295//003018248',
    'El título es Ramos León, Alfonso. Sin filiación o localidad no se puede atribuir este expediente a un miembro de la familia.',
    'https://www3.gobiernodecanarias.org/aplicaciones/publicadoresperia/#/showDescripcion/17edd5b88cfe90000000000000001a95');
  despedida36.consulta={titulo:'El apellido de Alfonso en el archivo',texto:'La familia recuerda que el hermano de Faustina murió en la guerra. El catálogo provincial nombra a un vecino de San Nicolás en una relación de caídos. El título dice Alfonso Ramos Ramos y el código del expediente, Alfonso Ramos León. Para resolver la diferencia hay que leer los documentos que contiene.',enlaces:[['alfonsoCaidos','Ver las dos grafías en e-Speria'],['alfonsoCotejo','Comparar la segunda ficha del catálogo']]};
  historiaDe('seis').fuentes.push('prensa17','alfonsoCaidos');
  archivo.hitos.find(e=>e.titulo==='La despedida de Ana y Antonio').otras=['prensa15','gaceta15','prensa17','nota24','libro10'];

  relato('circulo36','El maestro que llevaba las cuentas','La Aldea · abril y mayo de 1936',
    'magisterio-aldea','bibiano','doc49 fotoMaestros',[
    'En la esquina inferior derecha de una hoja escrita a máquina aparece una firma corta, B. Sánchez. Arriba, entre dos sellos y el comienzo del texto, se lee el nombre entero de quien firma. Es Bibiano Sánchez Ojeda, el maestro que en casa llamaban Papá Juan.',
    'El domingo 24 de mayo, en San Nicolás, los fundadores del Círculo Socialista La Libertad eligieron a las siete personas que iban a dirigirlo. A Bibiano le correspondió un oficio doble, el de secretario y contador. Tenía veintiséis años.',
    'Entre los elegidos estaba otro maestro, Cecilio Segura Bautista. En la foto de los maestros de La Aldea aparecen los dos. En la lista de aquel domingo, Cecilio era vocal y Manuel Afonso Moreno se ocuparía de la tesorería y la biblioteca.',
    'Una de las primeras cosas que hizo Bibiano fue copiar el acuerdo del libro de actas. El miércoles 27 de mayo lo certificó con su firma. El presidente, Isidro Sosa Sánchez, dio el visto bueno y preparó una carta para enviar la certificación al gobernador civil.',
    'Los estatutos permiten imaginar la mesa de trabajo del maestro. En un libro tenía que anotar los nombres de los socios. En otro, lo que entraba y salía de la caja. Cada tres meses le tocaba hacer balance. También debía redactar las actas y despachar la correspondencia.',
    'En la calle Galán y García Hernández tenía su sede el Círculo. Entre las conferencias públicas y las lecturas en común figuraba, ya en el primer artículo, el propósito de abrir una escuela para los hijos de los socios.',
    'Dos días después de firmar la certificación, Bibiano volvió a tomar la pluma. En el Ayuntamiento lo recibió Manuel Afonso Moreno, cuyo nombre figura junto al cargo de tesorero y bibliotecario en la certificación.'
  ],'El artículo primero habla del proyecto de escuela. El expediente conserva los estatutos y la constitución del comité. No incluye una matrícula de alumnos ni un acta de apertura.');
  const circulo36=historiaDe('circulo36');
  const origenCirculo='Archivo Histórico Provincial de Las Palmas · Gobierno Civil · Sociedades disueltas · 000014598/9';
  const expedienteCirculo='https://www3.gobiernodecanarias.org/aplicaciones/publicadoresperia/downResource?id=1770dbf2adf2e0000000000000001a53';
  documento('fichaCirculo','circulo36','bibiano','registro','San Nicolás · 1936',
    'El expediente del Círculo Socialista La Libertad',origenCirculo,
    'Constitución del comité y estatutos. El expediente de la serie Sociedades disueltas se conserva en el fondo del Gobierno Civil de Las Palmas.',
    'https://www3.gobiernodecanarias.org/aplicaciones/publicadoresperia/#/showDescripcion/1a1f9abd9a2ea0000000000000001bff');
  for(const [pagina,id,fecha,titulo,nota] of [
    [5,'firmaCirculo','24 y 27 de mayo de 1936','La certificación firmada por Bibiano','El acta que transcribe el maestro es del domingo 24. Su firma y el visto bueno del presidente son del miércoles 27. El nombre completo y el cargo de secretario-contador aparecen juntos.'],
    [7,'cartaCirculo','27 de mayo de 1936','La carta que acompañaba al acta','El presidente remite al gobernador la certificación de la constitución del comité. Arriba a la izquierda aparece el membrete del Círculo.'],
    [11,'escuelaCirculo','Estatutos · artículo 1','Una escuela para los hijos de los socios','Los estatutos prevén crear una escuela y proponen organizar conferencias, lecturas y debates.'],
    [13,'librosCirculo','22 de abril de 1936','Los libros del secretario-contador','El artículo 11 describe las obligaciones de Bibiano. Al final de la misma página, el artículo 18 fija la sede del Círculo y debajo está la fecha de los estatutos.']
  ])documento(id,'circulo36','bibiano','registro',fecha,titulo,origenCirculo+' · imagen '+pagina,nota,expedienteCirculo+'#page='+pagina);
  const recortesCirculo={};
  for(const [pagina,fichero,ref,pie] of [
    [5,'bibiano-circulo','firmaCirculo','La elección de Bibiano Sánchez Ojeda como secretario-contador del comité.'],
    [5,'bibiano-comite-firma','firmaCirculo','A la izquierda, el visto bueno del presidente. A la derecha, la firma de Bibiano Sánchez Ojeda.'],
    [7,'circulo-remision','cartaCirculo','La carta de Isidro Sosa lleva la misma fecha que la certificación del maestro.'],
    [11,'circulo-escuela','escuelaCirculo','El proyecto de escuela figura en el apartado b del primer artículo.'],
    [13,'circulo-secretario','librosCirculo','Artículo 11. Correspondencia, actas, registro de afiliados y balances trimestrales.'],
    [13,'circulo-sede','librosCirculo','La calle Galán y García Hernández y la fecha del 22 de abril de 1936.']
  ])recortesCirculo[fichero]=facsimil(fichero,ref,'circulo36','bibiano',pie,'circulo-1936-p'+pagina);
  enPortada(circulo36,recortesCirculo['bibiano-comite-firma'],'El visto bueno y la firma de Papá Juan','27 may 1936','Imagen 5');
  recorteEnAlbum(recortesCirculo['bibiano-circulo'],'circulo36','El comité de La Libertad','24 may 1936','Imagen 5');
  circulo36.acceso='firmaCirculo';
  circulo36.piezas={1:['bibiano-circulo'],3:['circulo-remision'],4:['circulo-secretario'],5:['circulo-escuela','circulo-sede']};
  hito(1936,0,'Papá Juan, secretario y contador','El 24 de mayo el Círculo Socialista La Libertad eligió a Bibiano. Tres días después certificó el acuerdo con su firma.','bibiano','aldea','firmaCirculo','bibiano-comite-firma','Documento firmado');
  Object.assign(archivo.hitos.at(-1),{historia:'circulo36',otras:['cartaCirculo','escuelaCirculo','librosCirculo']});

  relato('gestora36','Las dos firmas de julio','Casa Consistorial de San Nicolás · mayo a julio de 1936',
    'magisterio-aldea','bibiano','doc49 fotoMaestros',[
    'En una hoja del libro de actas, la firma de Bibiano Sánchez Ojeda queda justo debajo de la del alcalde, Cecilio Segura. En la hoja siguiente comienza el acta que los destituyó a los dos. Entre una reunión y otra pasaron cinco días.',
    'La primera firma de Bibiano como vocal de aquella comisión está unas páginas más atrás. El 29 de mayo, a las cuatro de la tarde, se presentó en las Casas Consistoriales. Lo recibió Manuel Afonso Moreno, que aquel día hacía las veces de alcalde. El gobernador civil había firmado el nombramiento el 18.',
    'En el folio 161 se puede seguir la hora por dos renglones. Al abrir el acta, «las diez y seis». Al darla por terminada, «las diez y siete». Justo debajo de esa última línea se ve la rúbrica de Papá Juan.',
    'Al día siguiente, sábado 30, sus compañeros lo eligieron síndico por unanimidad. Dos de los nombres que se leen en esas páginas, los de Manuel Afonso y Bibiano, se repetían en el comité del Círculo La Libertad que acababa de constituirse en La Aldea.',
    'El sábado 18 de julio, la sesión comenzó a las tres de la tarde. Entre los asuntos que se llevaron a la mesa estaba el reglamento de los músicos del pueblo.',
    'El alcalde, el maestro y Nicolás Armas del Pino recibieron el encargo de estudiar los cambios y llevarlos a la primera sesión que se celebrase. La frase empieza al pie de una página y termina al volver la hoja.',
    'El 23 de julio, a las nueve de la mañana, se abrió otra acta. Juan Álamo Sosa, en representación del Gobierno Militar, comunicó la destitución de la comisión que presidía Cecilio Segura y nombró a sus sustitutos.',
    'El secretario puso por escrito quién estaba en la sala. Entre los salientes se lee el nombre de Bibiano Sánchez Ojeda. Unos renglones más abajo, entre los recién nombrados, el de Francisco Ramos León. Al final vuelve a aparecer la firma de Bibiano.',
    'El 28 de julio los nuevos gestores eligieron primer teniente de alcalde a Francisco Ramos León. Así se llamaba también el hermano de Faustina, a quien en casa conocían por Paco. En esas actas no figuran los nombres de sus padres.'
  ],'El libro 26 del Archivo Municipal de La Aldea permite leer en orden la toma de posesión, el acuerdo sobre los músicos y la sustitución de la gestora. La coincidencia con el nombre de Paco se muestra como pista en su ficha.');
  const gestora36=historiaDe('gestora36');
  const actasGestora={};
  for(const [pagina,fichero,ref,fecha,titulo,pie,ids] of [
    [167,'bibiano-posesion-1936','vocal36','29 de mayo de 1936','La toma de posesión de Bibiano Sánchez Ojeda','Folio 161. El acta empieza a las cuatro de la tarde y recoge el nombramiento de Bibiano como vocal por el gobernador civil, fechado el 18 de mayo.'],
    [168,'gestora-mayo-1936','reunion30','30 de mayo de 1936','Los vocales de la sesión del sábado','El acta de la sesión ordinaria identifica a Manuel Afonso Moreno, Nicolás Armas del Pino, Juan Suárez Quintana y Bibiano Sánchez Ojeda.'],
    [170,'bibiano-sindico-1936','sindico36','30 de mayo de 1936','El nuevo síndico de la comisión','Folio 164. En las últimas líneas del acuerdo, los gestores eligen síndico por unanimidad al vocal Bibiano Sánchez Ojeda.'],
    [184,'gestora-dieciocho-1936','reunion18','18 de julio de 1936','Un sábado en la sala capitular','El acta consigna la fecha, la asistencia de Bibiano y la hora de apertura de la sesión presidida por Cecilio Segura.'],
    [185,'bibiano-banda-1936','musicos18','18 de julio de 1936','La comisión que estudiaría el reglamento','El acuerdo comienza al pie de la hoja. La corporación designa al alcalde y a Bibiano Sánchez Ojeda. El tercer nombre queda en la página siguiente.'],
    [186,'reglamento-banda-1936','reglamento18','18 de julio de 1936','Al volver la hoja, el nombre de Nicolás','Nicolás Armas del Pino completa la comisión. Debían presentar en la primera sesión las posibles modificaciones del reglamento de los músicos del pueblo.'],
    [187,'gestora-cese-julio-1936','destitucion23','23 de julio de 1936','La orden de destitución','Folio 181. Juan Álamo Sosa actúa en nombre del Gobierno Militar. La corporación que presidía Cecilio Segura cesa en el acto.'],
    [188,'gestora-dos-nombres-1936','gestores23','23 de julio de 1936','Dos nombres en el folio 182','Bibiano Sánchez Ojeda figura en la relación de los concejales salientes. Francisco Ramos León, entre los que tomaron posesión. El acta incluye a ambos entre los asistentes.','bibiano paco'],
    [189,'gestora-firmas-1936','firma23','23 de julio de 1936','Las firmas al final de la sesión','La relación de firmas continúa en el folio 183. Arriba, a la derecha, se lee B. Sánchez.'],
    [190,'paco-primer-teniente-1936','teniente28','28 de julio de 1936','El primer teniente de alcalde','Folio 184. El acta de la nueva gestora recoge la elección de Francisco Ramos León por mayoría de votos. Los apellidos coinciden con los del hermano de Faustina.','paco']
  ])actasGestora[ref]=piezaMunicipal(35533,pagina,fichero,ref,'gestora36',ids||'bibiano',fecha,titulo,pie,{pendiente:ref==='teniente28'});
  for(const [pagina,fichero,ref,pie,persona] of [
    [167,'bibiano-firma-mayo-1936','vocal36','En la parte inferior se lee la hora de cierre y, a la derecha, la firma de Bibiano.'],
    [186,'bibiano-firma-julio-1936','reglamento18','Las firmas del 18 de julio. A la izquierda, justo debajo de Cecilio Segura, la de Bibiano Sánchez Ojeda.'],
    [187,'bibiano-destitucion-1936','destitucion23','La destitución de los miembros de la gestora y los primeros nombramientos.'],
    [190,'gestora-veintiocho-1936','teniente28','La sesión del martes 28 de julio. Francisco Ramos León figura entre los concejales presentes.','paco']
  ])actasGestora[fichero]=facsimil(fichero,ref,'gestora36',persona||'bibiano',pie,'acta-35533-'+pagina,!!persona);
  enPortada(gestora36,actasGestora['bibiano-firma-julio-1936'],'Las firmas de Cecilio Segura y Bibiano Sánchez','18 jul 1936','Folio 180');
  recorteEnAlbum(actasGestora.vocal36,'gestora36','La toma de posesión de Bibiano','29 may 1936','Folio 161');
  recorteEnAlbum(actasGestora.gestores23,'gestora36','La entrega del Ayuntamiento','23 jul 1936','Folio 182');
  gestora36.piezas={2:['bibiano-posesion-1936','bibiano-firma-mayo-1936'],3:['gestora-mayo-1936','bibiano-sindico-1936'],4:['gestora-dieciocho-1936'],5:['bibiano-banda-1936','reglamento-banda-1936'],6:['gestora-cese-julio-1936','bibiano-destitucion-1936'],7:['gestora-dos-nombres-1936','gestora-firmas-1936'],8:['gestora-veintiocho-1936','paco-primer-teniente-1936']};
  gestora36.acceso='vocal36';
  gestora36.fuentes.push('firmaCirculo');
  circulo36.fuentes.push('vocal36');
  for(const [id,rels] of [
    ['circulo36',['gestora36','maestros','sancion']],
    ['gestora36',['circulo36','sancion','callePaco','septiembre36']],
    ['callePaco',['gestora36']],['sancion',['gestora36','circulo36']],
    ['maestros',['circulo36','gestora36']],['servicios',['gestora36','circulo36']]
  ])vincularHistoria(id,rels);
  const recMunicipal='El 24 de mayo de 1936 lo eligieron secretario-contador del Círculo Socialista La Libertad. El 29 tomó posesión como vocal de la gestora municipal y al día siguiente lo eligieron síndico. El 18 de julio participó en el acuerdo sobre el reglamento de los músicos. El 23, el representante del Gobierno Militar destituyó a la gestora.';
  P.bibiano.biografia=P.bibiano.biografia.replace('En mayo de 1936 entró en el Ayuntamiento como concejal.',recMunicipal);
  for(const [titulo,nota,ref,fotoId,otras] of [
    ['De cuatro a cinco en el Ayuntamiento','El 29 de mayo, Bibiano tomó posesión como vocal de la gestora. El 30 lo eligieron síndico.','vocal36','bibiano-posesion-1936',['reunion30','sindico36']],
    ['El reglamento de los músicos','El 18 de julio la comisión encargó al alcalde, a Bibiano y a Nicolás Armas del Pino estudiar posibles cambios en el reglamento.','reglamento18','bibiano-firma-julio-1936',['reunion18','musicos18']],
    ['La destitución de la gestora','El 23 de julio, por orden del Gobierno Militar, cesó la comisión de la que formaba parte Bibiano. Su firma se conserva al final del acta.','destitucion23','gestora-dos-nombres-1936',['gestores23','firma23']]
  ]){
    hito(1936,0,titulo,nota,'bibiano','aldea',ref,fotoId,'Acta municipal');
    Object.assign(archivo.hitos.at(-1),{historia:'gestora36',otras});
  }

  // Cada página se conserva una vez. Los recortes adicionales apuntan al mismo facsímil.
  function paginasDeActas(historia,registros){
    const referencias={};
    for(const [libro,pagina,nombre,ref,ids,fecha,titulo,pie,opciones] of registros){
      referencias[ref]=piezaMunicipal(libro,pagina,nombre,ref,historia,ids,fecha,titulo,pie,opciones);
    }
    return referencias;
  }
  function otroDetalle(c,nombre,pie){
    return facsimil(nombre,c.ref,c.historia,c.personas.join(' '),pie,c.completa,c.pendiente);
  }
  relato('firmaRamos','Dos Franciscos en renglones contiguos','San Nicolás · 1880–1911',
    'san-nicolas-1911-03-24-concejales','gonzalez diaz ramos','registro leonLista11',[
      'El día de Año Nuevo de 1880, los concejales de San Nicolás se reunieron para hacer una lista. Al terminar la sesión, uno de ellos dibujó una larga raya bajo su nombre. Encima de la rúbrica se lee Francisco Ramos González.',
      'La reunión del primero de enero tenía una razón precisa. La ley electoral del Senado mandaba formar cada año una lista con los miembros del Ayuntamiento y un grupo de vecinos cuatro veces más numeroso. Los vecinos entraban en la lista por la cuantía de sus contribuciones. Unos y otros elegían a los compromisarios que iban a votar a los senadores.',
      'El nombre de Francisco Ramos González está entre los concejales, al comienzo del acta, y de nuevo al pie de la hoja siguiente. Diez días después firmó otra vez en el mismo libro.',
      'En abril de 1881, otra de esas firmas aparece bajo una petición que explica cómo se abastecía el valle. En un pueblo sin carretera, decía el Ayuntamiento, escaseaban los compradores y no había un camino que facilitara la llegada de gente de fuera. El acta cuenta 476 vecinos, la unidad de recuento que empleó el secretario.',
      'El día 20 acordaron pedir permiso a la Diputación para abrir puestos públicos de venta al por menor de vino, aguardiente, aceite y carne. En junio volvieron a reunirse por otro artículo de la despensa. Les correspondía repartir el impuesto sobre la sal.',
      'En 1883 la lista de contribuyentes reunió a dos hombres en líneas consecutivas. Se llamaban Francisco, los dos llevaban González de segundo apellido y solo los separaba una palabra. El primero era Ramos. El segundo, Ramírez. En diciembre de 1884 el secretario volvió a escribirlos en el mismo orden.',
      'En enero de 1910, ya en letra de imprenta, Francisco Ramos González compartía la columna de mayores contribuyentes con Francisco Ramos Díaz. Entre ambos se leen los nombres de tres vecinos. Al pie firmaron José León Martín, alcalde, y José León Llarena, secretario interino.',
      'Los mismos dos nombres se repiten en la relación de 1911. En el árbol, Francisco Ramos González y María Antonia Díaz son los padres del maestro Francisco Ramos Díaz. Queda una pregunta para los libros de la parroquia. ¿Era el padre del maestro aquel concejal que firmaba en 1880?'
    ],'Las actas distinguen a Ramos de Ramírez. Para enlazar al concejal con el árbol faltan los nombres de sus familiares en un documento del mismo vecino. La fecha aproximada de 1838 procede de una genealogía sin partidas adjuntas.');
  const firmasRamos=historiaDe('firmaRamos');
  const porIdentificar={pendiente:true};
  const papelesRamos=paginasDeActas('firmaRamos',[
    [35551,3,'ramos-concejal-1880','ramosActa80','gonzalez','1 de enero de 1880','El concejal de San Nicolás','En el acta extraordinaria la abreviatura del nombre de Francisco va seguida de los dos apellidos, Ramos González.',porIdentificar],
    [35551,4,'ramos-ayuntamiento-1880','ramosLista80','gonzalez','1 de enero de 1880','Los individuos del Ayuntamiento','La relación de miembros de la corporación incluye a Francisco Ramos González en la columna de la derecha.',porIdentificar],
    [35551,6,'ramos-firma-1880','ramosFirma80','gonzalez','1 de enero de 1880','La firma del primero de enero','La rúbrica de Francisco Ramos González cierra la sesión junto a las de los demás concejales. El acta no identifica a su familia.',porIdentificar],
    [35551,7,'ramos-sesion-enero-1880','ramosOtra80','gonzalez','11 de enero de 1880','Otra sesión del mismo mes','El inicio de la segunda sesión permite fechar las firmas que aparecen en la imagen 11.',porIdentificar],
    [35551,11,'ramos-otra-firma-1880','ramosRubrica80','gonzalez','11 de enero de 1880','El trazo bajo el apellido','El nombre abreviado, los dos apellidos y la raya que se prolonga bajo ellos permiten comparar las dos firmas de enero.',porIdentificar],
    [35552,21,'ramos-puestos-1881','puestos81','gonzalez','20 de abril de 1881','Un pueblo de 476 vecinos','El Ayuntamiento justifica su solicitud por el escaso consumo y las comunicaciones del valle. La cifra del acta corresponde a vecinos, sin dar el número de personas que vivían en cada casa.',porIdentificar],
    [35552,35,'ramos-junio-1881','fechaSal81','gonzalez','27 de junio de 1881','La fecha al pie de la página','La reunión sobre la sal empieza en las dos últimas líneas de la imagen 35 del libro quinto.',porIdentificar],
    [35552,36,'ramos-sal-1881','sal81','gonzalez','27 de junio de 1881','El impuesto de la sal','El margen izquierdo nombra a Francisco Ramos González entre los regidores. En la columna principal se lee el acuerdo sobre el reparto.',porIdentificar],
    [35564,51,'ramos-sesion-1883','fecha83','gonzalez','7 de enero de 1883','La sesión de enero de 1883','El encabezamiento fecha la sesión en que se formó la lista de contribuyentes. La relación de nombres aparece dos páginas después.',porIdentificar],
    [35564,53,'ramos-ramirez-1883','dosVecinos83','gonzalez','7 de enero de 1883','Ramos y Ramírez en líneas consecutivas','Francisco Ramos González y Francisco Ramírez González aparecen por separado en la columna de contribuyentes. Ambos siguen a Calixto Espino Afonso.',porIdentificar],
    [35565,104,'ramos-sesion-1884','fecha84','gonzalez','28 de diciembre de 1884','El último domingo de diciembre','La fecha de la sesión ordinaria está al pie de la hoja 104 del archivo digital.',porIdentificar],
    [35565,106,'ramos-ramirez-1884','dosVecinos84','gonzalez','28 de diciembre de 1884','Los mismos dos renglones un año después','Vuelven a aparecer Francisco Ramos González y Francisco Ramírez González. La segunda lista conserva el orden de los nombres.',porIdentificar]
  ]);
  otroDetalle(papelesRamos.puestos81,'ramos-firma-1881','El acuerdo municipal sobre los puestos de venta y, al pie, la firma abreviada de Francisco Ramos González.');
  otroDetalle(papelesRamos.sal81,'ramos-junio-firma-1881','La firma se lee a la derecha, debajo de la de Juan Martín.');
  documento('electoral1877','firmaRamos','gonzalez','registro','8 de febrero de 1877','Por qué se reunían en Año Nuevo',
    'Gaceta de Madrid · 10 de febrero de 1877 · pág. 574 · capítulo IV',
    'El artículo 25 regula la lista que se confeccionaba el primero de enero. El artículo 31 explica la elección de compromisarios para las elecciones al Senado.',
    'https://www.boe.es/gazeta/dias/1877/02/10/pdfs/GMD-1877-41.pdf#page=2');
  facsimil('senado-ley-1877-listas','electoral1877','firmaRamos','gonzalez','El artículo 25 describe la proporción entre los miembros de la corporación y los vecinos contribuyentes.','senado-ley-1877');
  facsimil('senado-ley-1877-votos','electoral1877','firmaRamos','gonzalez','El artículo 31 trata de la elección de compromisarios en cada distrito municipal.','senado-ley-1877');
  documento('listaEnero10','firmaRamos','gonzalez ramos joseLL alcalde','registro','25 de enero de 1910',
    'Los dos Franciscos en la lista de San Nicolás','Boletín Oficial de Canarias · 25 de abril de 1910 · pág. 3 · Hemeroteca ULL',
    'La lista se cerró el 25 de enero. La encabeza José León Martín. En la columna de contribuyentes aparecen Francisco Ramos González y Francisco Ramos Díaz. José León Llarena firma como secretario interino.',
    'https://veda.bbtk.ull.es/pdf.raw?lang=es&page=3&query=id%3A0002129440&view=hemeroteca');
  for(const [nombre,pie] of [
    ['ramos-concejales-1910','El encabezamiento de la lista electoral y los nueve miembros del Ayuntamiento.'],
    ['ramos-contribuyentes-1910','Los tres vecinos intermedios son Francisco Rodríguez Viera, Francisco Déniz Afonso y Francisco Almeida García.'],
    ['ramos-firmas-1910','Al pie se leen los nombres del alcalde y del secretario interino, y la fecha del 25 de enero de 1910.'],
    ['ramos-lista-1910','La columna entera en el boletín, desde el nombre del pueblo hasta las firmas.']
  ]){
    const fragmento=recorteDeArchivo(nombre,'listaEnero10','firmaRamos','gonzalez ramos joseLL alcalde',pie);
    Object.assign(fragmento,{completa:'ramos-lista-1910-p3',formatoPagina:'jpg'});
  }
  enPortada(firmasRamos,papelesRamos.ramosFirma80,'Francisco Ramos González en el libro de actas','1 ene 1880','Imagen 6');
  recorteEnAlbum(papelesRamos.dosVecinos83,'firmaRamos','Francisco Ramos y Francisco Ramírez','7 ene 1883','Imagen 53');
  firmasRamos.acceso='ramosFirma80';
  firmasRamos.piezas={1:['senado-ley-1877-listas','senado-ley-1877-votos'],2:['ramos-concejal-1880','ramos-ayuntamiento-1880','ramos-sesion-enero-1880','ramos-otra-firma-1880'],3:['ramos-puestos-1881','ramos-firma-1881'],4:['ramos-sal-1881','ramos-junio-firma-1881'],5:['ramos-ramirez-1883','ramos-ramirez-1884'],6:['ramos-contribuyentes-1910','ramos-firmas-1910']};
  firmasRamos.consulta={titulo:'Dos hombres y un mismo segundo apellido',texto:'El libro de 1883 da los dos nombres seguidos y el de 1884 vuelve a distinguirlos. La búsqueda de una partida para la familia de María Antonia Díaz corresponde a la rama Ramos.',enlaces:[['dosVecinos83','Los dos renglones de enero de 1883'],['dosVecinos84','La lista de diciembre de 1884'],['registro','La genealogía del maestro']]};
  const antesRamosD=historiaDe('antesRamos');
  antesRamosD.fuentes.push('ramosFirma80','listaEnero10','dosVecinos83','dosVecinos84');
  antesRamosD.parrafos.splice(1,0,'El año anterior, en 1910, los dos figuraban en la misma lista. Treinta años antes, el primero de enero de 1880, un concejal del pueblo firmaba ya como Francisco Ramos González. En los libros de 1883 y 1884 se distingue con claridad su nombre del de otro vecino, Francisco Ramírez González.');
  P.gonzalez.biografia+='\n\nEn las actas de 1880 y 1881 hay varias firmas de un concejal de San Nicolás con su nombre y apellidos. Era vecino de un Francisco Ramírez González. Las dos grafías se ven una debajo de la otra en las listas de 1883 y 1884. Sigue abierta la identificación del concejal con el padre del maestro.';
  vincularHistoria('antesRamos',['firmaRamos']);
  vincularHistoria('firmaRamos',['antesRamos','callePaco','leonLlarena']);
  vincularHistoria('callePaco',['firmaRamos']);
  hito(1880,0,'Un concejal llamado Francisco Ramos González','El primero de enero firmó la lista de San Nicolás. El nombre coincide con el del padre del maestro. El acta no indica filiación.','gonzalez','aldea','ramosFirma80','ramos-firma-1880','Identidad por confirmar');
  Object.assign(archivo.hitos.at(-1),{historia:'firmaRamos',otras:['ramosActa80','ramosRubrica80','electoral1877']});
  hito(1883,1884,'Dos vecinos, Ramos y Ramírez','Dos listas municipales permiten distinguir a Francisco Ramos González de Francisco Ramírez González.','gonzalez','aldea','dosVecinos83','ramos-ramirez-1883','Lista electoral');
  Object.assign(archivo.hitos.at(-1),{historia:'firmaRamos',otras:['dosVecinos84']});

  const recortesDelRoger=prensaAbierta('cuarentena',[
    ['0003844629',2,'roger-fondeo-12-enero','puertoRoger12','faustina','Santa Cruz de Tenerife · 12 de enero','El barco que venía de Las Palmas','El Progreso · 12 de enero de 1920 · pág. 2','Tras Gibraltar y Las Palmas, el barco fondeó de madrugada en Santa Cruz con 428 pasajeros en tránsito a La Habana.'],
    ['0003961844',2,'roger-primera-salida-13-enero','anuncioRoger13','faustina','Tenerife · 13 de enero','La primera noticia de la salida','Gaceta de Tenerife · 13 de enero de 1920 · pág. 2','La Gaceta daba el buque por salido la noche anterior. El Progreso contó al día siguiente una partida y una vuelta en la tarde del 13.'],
    ['0003844637',2,'roger-primera-averia-14-enero','cadenasRoger14','faustina','Santa Cruz de Tenerife · 13 de enero','La avería de las cadenas','El Progreso · 14 de enero de 1920 · pág. 2','En el camino a Santa Cruz de La Palma falló la máquina de las cadenas. El barco tuvo que regresar y quedó fondeado fuera de la rada.'],
    ['0004223653',2,'roger-regreso-17-enero','gripeRoger17','faustina','Tenerife · 16 de enero','El condensador y los veintiséis enfermos','La Prensa · 17 de enero de 1920 · pág. 2','Desde La Palma, el buque regresó a Tenerife por otra avería y por los casos de gripe que se habían declarado a bordo.'],
    ['0004949203',1,'roger-carta-18-enero','cartasRoger18','faustina','Tenerife · 18 de enero','La correspondencia y la petición de los pasajeros','La Prensa · 18 de enero de 1920 · portada','Mientras el Roger de Lluria seguía aislado, el periódico anunció que las cartas se enviarían en el Caroline.'],
    ['0003844657',1,'roger-correo-19-enero','caroline19','faustina','Tenerife · 18 de enero','Las cartas cambian de barco','El Progreso · 19 de enero de 1920 · portada','La noticia del día siguiente confirma el traslado del correo, ya desinfectado, al buque francés Caroline.'],
    ['0004223691',2,'roger-junta-27-enero','juntaRoger27','faustina','Tenerife · 26 de enero','La Junta autoriza el desembarco','La Prensa · 27 de enero de 1920 · pág. 2','Cuarenta y ocho horas sin casos nuevos. Se permitía bajar a quienes abandonaran el viaje o quisieran esperar en tierra.'],
    ['0004223696',2,'roger-pasajeros-28-enero','pasajeRoger28','faustina','Tenerife · 27 de enero','Doscientas personas bajan a tierra','La Prensa · 28 de enero de 1920 · pág. 2','El diario dice que la mayoría de los emigrantes no podía costearse el alojamiento y que por entonces nadie había renunciado a continuar el viaje.'],
    ['0004223706',2,'roger-salida-30-enero','salidaRoger30','faustina','Tenerife · 29 de enero','Las 34 bajas de la lista de pasajeros','La Prensa · 30 de enero de 1920 · pág. 2','El periódico suma a quienes seguían en el lazareto y a quienes renunciaron a embarcar. La cifra se refiere a personas que no continuaron en el barco.'],
    ['0003961904',1,'roger-gaceta-30-enero','cifrasRoger30','faustina','Tenerife · 29 de enero','Quiénes continuaron hacia Cuba','Gaceta de Tenerife · 30 de enero de 1920 · portada','La Gaceta cuenta 234 emigrantes embarcados en Santa Cruz y 420 en tránsito.'],
    ['0004223773',1,'roger-santiago-19-febrero','escalaSantiago20','faustina','Cuba · 19 de febrero','Una escala en Santiago de Cuba','La Prensa · 19 de febrero de 1920 · portada','Noticia breve sobre la escala en Santiago. El 19 de febrero es el día de publicación.'],
    ['0003844836',2,'roger-cable-5-marzo','cableRoger20','faustina','La Habana · 17 de febrero','El cable de la casa Tayá','El Progreso · 5 de marzo de 1920 · pág. 2','La naviera anuncia que el vapor llegó a La Habana el 17 de febrero. Un grupo de pasajeros acudió a la sucursal de la compañía en Cuba.'],
    ['0004952368',1,'roger-lazareto-5-marzo','lazaretoRoger20','faustina','Tenerife · 4 de marzo','Sale del lazareto el último pasajero','La Prensa · 5 de marzo de 1920 · portada','El diario informa del alta en Tenerife del último de los viajeros enfermos que habían quedado en el lazareto.']
  ]);
  otroRecorte(recortesDelRoger.cartasRoger18,'roger-peticion-18-enero','La mayoría del pasaje, según La Prensa, firmó una instancia para que les dejaran bajar a tierra. El artículo no reproduce las firmas.');
  const vapor=historiaDe('cuarentena');
  vapor.acceso='gripeRoger17';
  vapor.piezas={1:['roger-fondeo-12-enero','roger-primera-salida-13-enero'],2:['roger-primera-averia-14-enero','roger-regreso-17-enero'],3:['roger-peticion-18-enero','roger-carta-18-enero','roger-correo-19-enero'],4:['roger-junta-27-enero','roger-pasajeros-28-enero'],5:['roger-salida-30-enero','roger-gaceta-30-enero'],6:['roger-santiago-19-febrero','roger-cable-5-marzo','roger-lazareto-5-marzo']};
  vapor.juntoAlParrafo={2:'roger2',5:'muelle',6:'puerto-habana-1921',7:'colegio-santo-tomas-1919'};
  for(const [ref,titulo,fecha,pag] of [
    ['gripeRoger17','El regreso a Tenerife','17 de enero de 1920','Pág. 2'],
    ['caroline19','El correo pudo salir antes','19 de enero de 1920','Portada'],
    ['salidaRoger30','La lista cambió al zarpar','30 de enero de 1920','Pág. 2'],
    ['cableRoger20','Un cable desde La Habana','5 de marzo de 1920','Pág. 2']
  ])recorteEnAlbum(recortesDelRoger[ref],vapor.id,titulo,fecha,pag);
  const hitoRoger=archivo.hitos.find(h=>h.fuente==='prensaRoger');
  hitoRoger.titulo='Dos regresos a Tenerife en cuatro días';
  hitoRoger.texto='Del 13 al 16 de enero de 1920, los diarios describen dos regresos del Roger de Lluria. En el segundo, a la avería del buque se sumó la gripe. La familia recuerda una cuarentena en el viaje de Faustina a Cuba, sin identificar el vapor.';
  hitoRoger.otras.push('cadenasRoger14','gripeRoger17','salidaRoger30','cableRoger20');
  const indiceVapor=archivo.historias.indexOf(vapor);
  archivo.historias.splice(1,0,archivo.historias.splice(indiceVapor,1)[0]);

  relato('planoBibiano','El plano que guardaba el Ayuntamiento','San Nicolás · 1945–1952',
    'magisterio-aldea','bibiano','expediente40 escuela43 escalafon54',[
    'En diciembre de 1945 el Ayuntamiento de San Nicolás tenía un plano y le faltaba el dinero. El día 30 eligió a tres hombres para llevarlo a Tenerife. Uno era el maestro Bibiano Sánchez Ojeda, a quien sus nietos llamaban Papá Juan.',
    'Tres meses antes, el alcalde había descrito el edificio que quería para el pueblo. Habría cuatro aulas para las niñas, otras cuatro para los niños y viviendas para los maestros. Los herederos de una finca de Cabo Verde estaban dispuestos a vender. Un ingeniero del Cabildo tomó las medidas del terreno.',
    'Con aquellas medidas, Fernando Delgado de León, arquitecto del Ayuntamiento de Las Palmas, dibujó el proyecto. El plano ya estaba en la secretaría de San Nicolás el 30 de septiembre. Aún faltaba saber cuánto iba a cobrar el arquitecto por su trabajo.',
    'El regreso del capitán general de Canarias a Tenerife le dio una idea al alcalde. Una comisión se entrevistaría con él para pedir dinero con el que comprar el solar y construir la escuela. En el acta de diciembre, junto a Bibiano, se leen los nombres del alcalde Juan León Martín y de Manuel Suárez Rodríguez. El municipio pagaría los gastos del viaje.',
    'En agosto de 1946, mientras tanto, hubo que subir el alquiler de la casa que servía de escuela de niños número 1. La nueva renta era de cincuenta pesetas al mes.',
    'Un periodista que pasó por La Aldea en mayo de 1947 le preguntó a Juan León Martín qué necesitaba el pueblo. El alcalde habló de embalses y de una carretera que llegara a Mogán por Tasarte y Tasartico. Contó que en el valle había 368 pozos y que ni aun así bastaba el agua para regar.',
    'En septiembre de 1948 los maestros tenían otro problema de espacio. Los niños no cabían todos a la vez. Con el acuerdo de la Inspección, unos asistían por la mañana y otros por la tarde. Desde mayo el Ayuntamiento tramitaba la creación de otras cinco escuelas.',
    'En febrero de 1949 el alcalde Francisco Ramos León y el secretario fueron a Las Palmas a ver al ingeniero del Instituto Nacional de Colonización. En junio, al volver a contar las aulas, el Ayuntamiento hablaba de más de 750 escolares y solo nueve escuelas. Tres eran de niños, tres de niñas y tres mixtas. El municipio seguía sin edificio escolar propio.',
    'Un decreto ofrecía 40.000 pesetas por cada aula y 20.000 por cada vivienda de maestro. El Ayuntamiento acordó pedir ayuda para dieciocho de cada. La subvención dependía de que el Ministerio aprobara antes los proyectos.',
    '¿Cómo conseguir dieciocho proyectos? En octubre de 1949 el plano de Fernando Delgado volvió a aparecer en las actas. Con unos retoques, servía para ocho de las aulas. Para las otras diez, los concejales pedirían modelos gratuitos al Ministerio. En cuanto al solar de las ocho, ahora pensaban en un terreno de la parroquia.'
  ],'El acuerdo del 30 de diciembre de 1945 documenta el encargo a Bibiano. Los papeles de 1949 permiten seguir la historia del plano. Quedan por localizar el justificante del viaje a Tenerife, el dibujo original y el expediente de las obras.');
  const planoBibiano=historiaDe('planoBibiano');
  const encargo=paginasDeActas('planoBibiano',[
    [35535,351,'cabo-verde-1945','caboVerde45','bibiano','30 de septiembre de 1945','Cuatro aulas para niñas y cuatro para niños','Folio 345. El alcalde describe un grupo escolar con vivienda para los maestros y la posibilidad de comprar una finca en Cabo Verde.'],
    [35535,352,'arquitecto-1945','arquitecto45','bibiano','30 de septiembre de 1945','El plano de Fernando Delgado de León','Folio 346. Un ingeniero del Cabildo mide el terreno. El plano del arquitecto municipal de Las Palmas queda en la secretaría del Ayuntamiento.'],
    [35535,359,'comision-escuela-1945','comisionTenerife45','bibiano','30 de diciembre de 1945','Una audiencia en Tenerife','Folio 353. Se propone enviar una comisión con el plano para entrevistarse con el capitán general. El alcalde remite al acuerdo de septiembre.'],
    [35535,360,'bibiano-escuela-1945','bibianoTenerife45','bibiano','30 de diciembre de 1945','Bibiano en la comisión del grupo escolar','Folio 354. La Gestora nombra a Juan León Martín, Bibiano Sánchez Ojeda y Manuel Suárez Rodríguez y acuerda que el Ayuntamiento pague los gastos.'],
    [35535,377,'alquiler-escuela-1946','alquilerAula46','bibiano','18 de agosto de 1946','Una casa alquilada para la escuela','Folio 371. Se acuerda elevar la renta de la Casa Escuela de Niños número 1 a cincuenta pesetas mensuales.'],
    [35536,3,'cinco-escuelas-1948','cincoEscuelas48','bibiano','30 de mayo de 1948','La petición de otras cinco escuelas','Folio 438. La Junta Municipal de Primera Enseñanza pidió un expediente para crear cinco escuelas más.'],
    [35536,13,'turnos-1948','turnos48','bibiano','26 de septiembre de 1948','Una mitad por la mañana, otra por la tarde','Folio 448. Los maestros repartían la matrícula en dos turnos por falta de espacio.'],
    [35536,39,'ingeniero-1949','ingeniero49','bibiano','13 de febrero de 1949','El alcalde y el secretario en Las Palmas','Folio 474. Gestiones de la Alcaldía ante el Instituto Nacional de Colonización para construir escuelas y un matadero.'],
    [35536,64,'escolares-1949','escolares49','bibiano','12 de junio de 1949','Más de 750 escolares y nueve escuelas','Folio 499. La corporación detalla cuántas escuelas funcionaban con locales alquilados y los obstáculos para las cinco nuevas.'],
    [35536,65,'subvenciones-1949','subvencion49','bibiano','12 de junio de 1949','Dieciocho escuelas y dieciocho viviendas','Folio 500. El Ayuntamiento acuerda solicitar la subvención prevista en el decreto del 29 de abril.'],
    [35536,107,'sesion-octubre-1949','sesionPlanos49','bibiano','30 de octubre de 1949','El comienzo del pleno de octubre','Folio 542. La sesión extraordinaria se celebró el 30 de octubre de 1949.'],
    [35536,111,'plano-conservado-1949','planoAntiguo49','bibiano','30 de octubre de 1949','El Ayuntamiento conserva el proyecto','Folio 546. El grupo de ocho aulas del arquitecto Fernando Delgado podía aprovecharse con ligeras modificaciones. Faltaban los proyectos de las diez restantes.']
  ]);
  otroDetalle(encargo.comisionTenerife45,'sesion-escuela-1945','En el encabezamiento se lee la fecha de la sesión, el 30 de diciembre de 1945.');
  otroDetalle(encargo.bibianoTenerife45,'proposito-solar-1945','La solicitud abarcaba tanto el precio del solar como la construcción del edificio.');
  otroDetalle(encargo.planoAntiguo49,'solar-curato-1949','En octubre de 1949 se contemplaba un solar del curato en la calle entonces llamada General Franco.');
  documento('decretoEscuelas49','planoBibiano','bibiano','registro','12 de mayo de 1949','Cuánto se podía solicitar por una escuela y por una vivienda','BOE · Decreto de 29 de abril de 1949 · pág. 2167','Los artículos primero y tercero fijan la cuantía por escuela unitaria o sección de graduada y por vivienda. El cuarto exige la aprobación previa del proyecto.','https://www.boe.es/gazeta/dias/1949/05/12/pdfs/BOE-1949-132.pdf#page=3');
  recorteDeArchivo('escuelas-decreto-1949','decretoEscuelas49','planoBibiano','bibiano','Las cantidades y las condiciones de la ayuda, publicadas en el BOE del 12 de mayo de 1949.');

  const revistaAlcalde=prensaAbierta('planoBibiano',[
    ['0004275521',4,'juan-alcalde-la-aldea-1947','pozos47','bibiano','La Aldea · mayo de 1947','El alcalde que integraba la comisión','Islas Canarias · Problemas de urgencia en Gran Canaria · pág. 4','La revista identifica al alcalde como Juan León Martín. El periodista sitúa su visita los días 14 y 15 de mayo de 1947.']
  ]);
  otroRecorte(revistaAlcalde.pozos47,'alcalde-368-pozos','La conversación con el alcalde. Habla de embalses, de la carretera y de la falta de agua a pesar de los 368 pozos.');
  otroRecorte(revistaAlcalde.pozos47,'alcalde-1947-fecha','El cronista sitúa su llegada a La Aldea el 14 de mayo de 1947. En el catálogo la fecha del ejemplar es aproximada.');
  const curso52=paginasDeActas('planoBibiano',[
    [35537,108,'grupo-abril-1952','sexto52','bibiano','27 de abril de 1952','El sexto lugar en la lista de obras','En las gestiones previstas ante el gobernador, el grupo escolar figura en sexto lugar. El municipio menciona también seis escuelas unitarias.'],
    [35537,123,'bibiano-sesion-julio-1952','sesionBibiano52','bibiano','19 de julio de 1952','La sesión del 19 de julio','Folio 59. El acuerdo sobre las reformas de las escuelas se encuentra al dorso de la hoja.'],
    [35537,124,'aseo-bibiano-1952','escuelaBibiano52','bibiano','19 de julio de 1952','La escuela de don Bibiano','En las reformas previstas para el curso se lee «Escuela de D. Bibiano Sánchez Ojeda, un W.C.». No figura aquí el nombre del barrio.']
  ]);
  planoBibiano.parrafos.push('En abril de 1952 el grupo escolar seguía en la lista de obras que el Ayuntamiento quería presentar al gobernador. En julio, en cambio, los concejales hicieron una lista de lo que no podía esperar al comienzo del curso. Para la escuela de Sara Díaz, limpieza de bancos y material para las clases. En el renglón siguiente se lee «Escuela de D. Bibiano Sánchez Ojeda, un W.C.».');
  enPortada(planoBibiano,encargo.bibianoTenerife45,'El encargo a Papá Juan','30 de diciembre de 1945','Folio 354');
  recorteEnAlbum(encargo.planoAntiguo49,'planoBibiano','Ocho aulas en un proyecto anterior','30 de octubre de 1949','Folio 546');
  recorteEnAlbum(curso52.escuelaBibiano52,'planoBibiano','Antes de que empezara el curso','19 de julio de 1952','Folio 59 vuelto');
  recorteEnAlbum(revistaAlcalde.pozos47,'planoBibiano','El alcalde Juan León Martín, compañero de comisión de Bibiano','Crónica de mayo de 1947','Pág. 4');
  // El alcalde aparece como contexto. La misma combinación de nombre y apellidos
  // en la rama de Miguelito no basta para atribuir al tío de Néstor el retrato.
  archivo.fotos['juan-alcalde-la-aldea-1947'].tipo='De época';
  planoBibiano.acceso='bibianoTenerife45';
  planoBibiano.juntoAlParrafo={3:'magisterio-aldea',5:'juan-alcalde-la-aldea-1947'};
  planoBibiano.piezas={1:['cabo-verde-1945'],2:['arquitecto-1945'],3:['sesion-escuela-1945','comision-escuela-1945','proposito-solar-1945'],4:['alquiler-escuela-1946'],5:['alcalde-368-pozos'],6:['cinco-escuelas-1948','turnos-1948'],7:['ingeniero-1949','escolares-1949'],8:['escuelas-decreto-1949','subvenciones-1949'],9:['plano-conservado-1949','solar-curato-1949'],10:['grupo-abril-1952','aseo-bibiano-1952']};
  P.bibiano.biografia=P.bibiano.biografia.replace('En 1954 ascendió','En diciembre de 1945 el Ayuntamiento lo eligió para una comisión que debía llevar a Tenerife el plano de una escuela de ocho aulas. En julio de 1952, al preparar las aulas para el curso, los concejales anotaron que en la suya hacía falta un aseo. En 1954 ascendió');
  hito(1945,0,'Bibiano y el plano de ocho aulas','El 30 de diciembre el Ayuntamiento de San Nicolás eligió a Bibiano, al alcalde y a Manuel Suárez Rodríguez para solicitar en Tenerife fondos para el solar y la obra.','bibiano','aldea','bibianoTenerife45','bibiano-escuela-1945','Acuerdo municipal');
  Object.assign(archivo.hitos.at(-1),{historia:'planoBibiano',otras:['caboVerde45','arquitecto45','comisionTenerife45']});
  hito(1949,0,'Un plano de cuatro años atrás','Para ocho de las dieciocho aulas que se querían construir, los concejales pensaban reutilizar el proyecto de Fernando Delgado.','bibiano','aldea','planoAntiguo49','plano-conservado-1949','Contexto escolar');
  Object.assign(archivo.hitos.at(-1),{historia:'planoBibiano',otras:['escolares49','decretoEscuelas49','subvencion49']});
  hito(1952,0,'El aula de don Bibiano','El 19 de julio el Ayuntamiento acordó instalar un aseo en la escuela que identificó por el nombre del maestro, Bibiano Sánchez Ojeda.','bibiano','aldea','escuelaBibiano52','aseo-bibiano-1952','Acuerdo municipal');
  Object.assign(archivo.hitos.at(-1),{historia:'planoBibiano',otras:['sesionBibiano52']});
  const aulas50=paginasDeActas('aulaTasarte',[
    [35536,141,'tasartico-sesion-1950','sesionTasartico50','juanRios','14 de mayo de 1950','La reunión de San Nicolás','Folio 576. En el encabezado consta el 14 de mayo de 1950.'],
    [35536,142,'tasartico-reclamacion-1950','defensaTasartico50','juanRios','14 de mayo de 1950','El Ayuntamiento reclama por Tasartico','Folio 577. El pleno ratifica la reclamación que el alcalde presentó el 4 de mayo contra la supresión de la escuela mixta.'],
    [35537,118,'tasarte-curso-1952','dosAulas52','juanRios','3 de julio de 1952','Dos escuelas en Tasarte','La Alcaldía anuncia una nueva escuela. En el barrio habría una de niños y otra de niñas con casa para los maestros.'],
    [35537,157,'tasarte-muebles-1953','muebles53','juanRios','31 de enero de 1953','Los muebles de las escuelas de Tasarte','El acuerdo indica que se dé aviso al inspector una vez instalados los muebles.']
  ]);
  const aulasSur=historiaDe('aulaTasarte');
  aulasSur.parrafos.splice(8,0,'El 9 de abril de 1950 el BOE publicó en una misma hoja dos propuestas distintas. En Tasarte habría una escuela de niños y otra de niñas. En Tasartico se suprimiría la mixta. El alcalde reclamó por escrito el 4 de mayo. Si se quedaban sin aquella escuela, los niños del barrio no podrían recibir enseñanza primaria. Diez días después los concejales respaldaron la reclamación por unanimidad.',
    'En julio de 1952 la Alcaldía anunció la segunda escuela de Tasarte, con vivienda para los maestros. En enero de 1953 faltaba colocar los muebles. En cuanto estuvieran instalados había que avisar al inspector.');
  aulasSur.piezas[10]=aulasSur.piezas[8];
  aulasSur.piezas[8]=['tasartico-1950','tasartico-reclamacion-1950'];
  aulasSur.piezas[9]=['tasarte-curso-1952','tasarte-muebles-1953'];
  if(!aulasSur.fuentes.includes('tasarte50'))aulasSur.fuentes.push('tasarte50');
  historiaDe('juanRios').fuentes.push(...Object.keys(aulas50));
  recorteEnAlbum(aulas50.defensaTasartico50,'aulaTasarte','Una escuela para todo el barrio','14 de mayo de 1950','Folio 577');
  hito(1950,0,'Tasartico defiende su escuela','El 14 de mayo el Ayuntamiento respaldó la reclamación contra la supresión de la escuela mixta.','juanRios','aldea','defensaTasartico50','tasartico-reclamacion-1950','Contexto escolar');
  Object.assign(archivo.hitos.at(-1),{historia:'aulaTasarte',otras:['tasarte50','sesionTasartico50']});
  vincularHistoria('planoBibiano',['sancion','gestora36','aulaTasarte','septiembre36']);
  for(const id of ['sancion','gestora36','aulaTasarte','septiembre36','padresBibiano'])vincularHistoria(id,['planoBibiano']);
  archivo.historias.unshift(archivo.historias.pop());

  const noticiasDeElena=prensaAbierta('elenaDocente',[
    ['0004773065',1,'elena-exclusion-1920','elenaNo20','elena','3 de junio de 1920','Cuando aún le faltaba el título','La Prensa · 3 de junio de 1920 · portada','El diario dice que dos aspirantes, entre ellas Elena Ramos León, habían quedado fuera de las oposiciones porque no habían terminado la carrera ni tenían el título.',true],
    ['0004774026',1,'elena-titulo-1922','elenaTitulo22','elena','La Laguna · 9 de septiembre de 1922','El título espera en la secretaría','La Prensa · 9 de septiembre de 1922 · portada','En el segundo tramo de la lista de nuevas maestras aparece Elena Ramos León.',true],
    ['0000295217',9,'elena-titulo-1923','elenaPalmas23','elena','Gran Canaria · mayo de 1923','El título en la sección de Gran Canaria','Voz del Magisterio Canario · 8 de mayo de 1923 · pág. 9','La sección administrativa de Primera Enseñanza recibió los títulos de Luisa González Vega y de Elena Ramos León.',true],
    ['0004226989',2,'elena-llegada-1923','elenaViaje23','elena','30 de septiembre de 1923','Dos maestras en las noticias de viajeros','La Prensa · 30 de septiembre de 1923 · pág. 2','La noticia nombra a María Pérez Caballero y a Elena Ramos León con motivo de las oposiciones en La Laguna.',true],
    ['0000295523',8,'elena-oposiciones-octubre','elenaPrueba23','elena','La Laguna · 6 de octubre de 1923','Entre quienes se examinaban en La Laguna','Voz del Magisterio Canario · 6 de octubre de 1923 · pág. impresa 6 · imagen 8','La columna de sociedad incluye a Elena Ramos León entre las personas que participaban en los ejercicios de la oposición.',true],
    ['0000018675',5,'elena-escrito-1926','escrito26','elena','30 de abril de 1926','El ejercicio escrito de 1926','Eco del Magisterio Canario · 30 de abril de 1926 · pág. 5','La relación de aprobadas en el ejercicio escrito sitúa a Elena Ramos León en el puesto 11 con 217 puntos. Es un resultado parcial de la oposición.',true]
  ]);
  otroRecorte(noticiasDeElena.elenaTitulo22,'elena-normal-1922','Nuevas maestras. La secretaría de la Normal de La Laguna anuncia que los títulos están a disposición de las interesadas.');
  recorteEnAlbum(noticiasDeElena.elenaTitulo22,'elenaDocente','La lista de nuevas maestras','9 de septiembre de 1922','Portada');
  recorteEnAlbum(noticiasDeElena.escrito26,'elenaDocente','El escrito de las oposiciones','30 de abril de 1926','Pág. 5');
  for(const [ref,nombre,fecha,titulo,origen,pie,url,individual] of [
    ['elenaOrden45','elena-1945','9 de agosto de 1945','Inocencia y Elena en dos renglones','BOE · 9 de agosto de 1945 · pág. 1031','Filas 739 y 740. A Inocencia Alayón Martín y Elena Ramos León les correspondían los números 10.115 y 10.116. Las dos figuran en Las Palmas.','https://www.boe.es/gazeta/dias/1945/08/09/pdfs/BOE-1945-221.pdf#page=15',true],
    ['elenaCuarta54','elena-1954','1 de abril de 1954','Un ascenso a cuarta categoría','BOE · 1 de abril de 1954 · pág. 2031','Filas 1.514 y 1.515. Inocencia Alayón Martín, número 7.357, y Elena Ramos León, número 7.358. La lista no indica la escuela.','https://www.boe.es/gazeta/dias/1954/04/01/pdfs/BOE-1954-91.pdf#page=27',true],
    ['escalafon57','escalafon-mixto-1957','28 de diciembre de 1957','Una única plantilla para maestros y maestras','BOE · 28 de diciembre de 1957 · pág. 1453 · artículo tercero','La ley dispuso que maestros y maestras se intercalaran respetando el orden que tenían en sus respectivas listas.','https://www.boe.es/gazeta/dias/1957/12/28/pdfs/BOE-1957-324.pdf#page=23',false],
    ['escalafon58','escalafon-mixto-1958','21 de febrero de 1958','El cambio de escalafón','BOE · 21 de febrero de 1958 · pág. 1656','La orden de 10 de febrero dispone la refundición con efectos desde el primero de enero de 1958.','https://www.boe.es/gazeta/dias/1958/02/21/pdfs/BOE-1958-45.pdf#page=12',false],
    ['elenaNorma60','elena-orden-1960','10 de diciembre de 1960','Qué numeración se utilizó en 1960','BOE · 10 de diciembre de 1960 · pág. 16977','El encabezamiento de la resolución indica que los números pertenecen al escalafón refundido cerrado el 1 de enero de 1958.','https://www.boe.es/boe/dias/1960/12/10/pdfs/A16977-16988.pdf#page=1',false],
    ['inocencia60','elena-alayon-1960','14 de octubre de 1960','Inocencia, dos números antes','BOE · 10 de diciembre de 1960 · pág. 16983','En la columna derecha, Inocencia Alayón Martín figura en Las Palmas con el número 9.861. El ascenso tiene fecha de 14 de octubre.','https://www.boe.es/boe/dias/1960/12/10/pdfs/A16977-16988.pdf#page=7',false],
    ['elenaDos60','elena-1960','16 de octubre de 1960','Elena en el escalafón refundido','BOE · 10 de diciembre de 1960 · pág. 16984','El ascenso del 16 de octubre reconoce a Elena Ramos León, número 9.863, un sueldo de 30.480 pesetas. La provincia vuelve a ser Las Palmas.','https://www.boe.es/boe/dias/1960/12/10/pdfs/A16977-16988.pdf#page=8',true]
  ]){
    documento(ref,'elenaDocente','elena','registro',fecha,titulo,origen,pie,url);
    recorteDeArchivo(nombre,ref,'elenaDocente','elena',pie,individual);
  }
  recorteDeArchivo('elena-alayon-1942','elenaPlantilla','elenaDocente','elena','Inocencia Alayón Martín aparece inmediatamente antes de Elena Ramos León. Dos puestos después está Raimunda Mir Jovells.',true);
  recorteDeArchivo('elena-1954-orden','elenaCuarta54','elenaDocente','elena','La orden de 27 de febrero de 1954 fijaba 17.000 pesetas anuales y dos mensualidades extraordinarias para la cuarta categoría.',true);
  recorteDeArchivo('elena-alayon-1959','elenaAscenso','elenaDocente','elena','El número 5.136 de Inocencia Alayón Martín se encuentra en la columna izquierda, bajo las resultas de las vacantes anteriores.');
  recorteDeArchivo('elena-mir-1960','elenaDos60','elenaDocente','elena','Raimunda Mir Jovells, en la misma página, lleva el número 9.865. Su apellido ya estaba cerca del de Elena en 1942, 1945 y 1954.');
  for(const [ref,pagina] of Object.entries({elenaPlantilla:'1942-10',elenaOrden45:'1945-15',elenaCuarta54:'1954-27',elenaAscenso:'1959-19',inocencia60:'1960-7',elenaDos60:'1960-8'}))
    for(const c of archivo.recortes)if(c.ref===ref)Object.assign(c,{completa:'boe-elena-'+pagina,formatoPagina:'jpg'});

  historiaElena.fecha='La Laguna y Firgas · 1920–1960';
  historiaElena.parrafos.splice(1,1,
    'En junio de 1920 La Prensa publicó que dos aspirantes se habían quedado fuera de las oposiciones. Aún no habían terminado la carrera. Una de ellas se llamaba Elena Ramos León.',
    'Dos años después, el mismo diario le reservaba un sitio muy distinto en la portada. Bajo el rótulo «Nuevas maestras», la Escuela Normal de La Laguna avisaba de que ya podían pasar a recoger sus títulos. Entre los nombres de la lista estaban Luisa González Vega y Elena Ramos León. En mayo de 1923 la sección de Gran Canaria anunció que tenía allí los títulos de las dos.',
    'En agosto de 1923 Elena figuraba en sexto lugar entre las aspirantes que presentaron los papeles ante el tribunal de La Laguna. En octubre, la prensa del magisterio la situó entre quienes se examinaban. En otra convocatoria, en 1926, aprobó el escrito con 217 puntos.',
    'En 1932 su nombre se lee en dos listas de once maestras de Las Palmas. En la de agosto ocupa el tercer lugar y en la de octubre, el segundo.');
  historiaElena.parrafos.splice(-2,2,
    'En abril de 1936 Elena Ramos León tenía el número 10.116 en el escalafón de maestras. Conservaba ese número en 1942 y en 1945. Se puede seguir su rastro incluso cuando cambia la numeración. Basta con mirar el renglón anterior.',
    'En 1942 y en 1945, justo antes de Elena figura Inocencia Alayón Martín, la número 10.115. En 1954, al ascender las dos a cuarta categoría, Inocencia lleva el 7.357 y Elena el 7.358. En el boletín de febrero de 1959 ya no ocupan dos renglones seguidos. Una aparece en cada columna de la misma página, con los números 5.136 y 5.137.',
    'Al reunir en una sola lista a maestros y maestras, el Ministerio intercaló los nombres de ambos escalafones. En octubre de 1960, Inocencia y Elena quedaron a dos puestos de distancia, con los números 9.861 y 9.863. Un poco más abajo vuelve a aparecer Raimunda Mir Jovells, otra maestra cuyo nombre ya estaba cerca del de Elena en 1942.',
    'La última anotación de Elena vuelve a decir «Las Palmas». En los boletines esa casilla era la de la provincia. Para saber si más tarde dio clase en Lanzarote o en Fuerteventura, como recuerda Diego, aún nos falta el nombre de la escuela.');
  historiaElena.nota='El nombre, los números y las maestras que la rodean permiten relacionar las listas. Falta un documento del magisterio que nombre a los padres de Elena para identificarla con la hermana de Faustina.';
  historiaElena.juntoAlParrafo={6:'elena-cambalud-1936'};
  historiaElena.piezas={1:['elena-exclusion-1920'],2:['elena-normal-1922','elena-titulo-1922','elena-titulo-1923'],3:['elena-llegada-1923','elena-oposiciones-octubre','elena-escrito-1926'],4:['elena-1932','elena-octubre-1932'],5:['elena-destino-1933','elena-firgas-1933'],7:['elena-escalafon-1936','elena-alayon-1942'],8:['elena-1945','elena-1954'],9:['elena-orden-1960','elena-mir-1960']};
  historiaElena.cotejoListas={
    posicion:8,titulo:'Las dos maestras en el BOE',ayuda:'Cada número abre el renglón donde aparece ese nombre. El año corresponde a la publicación.',
    nombres:['Inocencia Alayón Martín','Elena Ramos León'],
    filas:[
      [1942,['10.115','elena-alayon-1942'],['10.116','elena-1942']],
      [1945,['10.115','elena-1945'],['10.116','elena-1945']],
      [1954,['7.357','elena-1954'],['7.358','elena-1954']],
      [1959,['5.136','elena-alayon-1959'],['5.137','elena-ascenso-1958']],
      [1960,['9.861','elena-alayon-1960'],['9.863','elena-1960']]
    ]
  };
  P.elena.biografia+=' En los boletines, Inocencia Alayón Martín aparece inmediatamente antes de Elena en 1942, 1945 y 1954. La comparación de sus números permite seguir a las dos maestras hasta 1960.';
  hito(1922,0,'El título de una maestra','El 9 de septiembre, La Prensa anuncia que el título de Elena Ramos León está en la Escuela Normal de La Laguna.','elena','tenerife','elenaTitulo22','elena-titulo-1922','Identificación pendiente');
  Object.assign(archivo.hitos.at(-1),{historia:'elenaDocente',otras:['elenaNo20','elenaPalmas23']});
  hito(1926,0,'El examen escrito','En abril se publican las calificaciones de las oposiciones. Una aspirante llamada Elena Ramos León obtiene 217 puntos.','elena','','escrito26','elena-escrito-1926','Identificación pendiente');
  archivo.hitos.at(-1).historia='elenaDocente';

  const horchateria=historiaDe('helados');
  const toldo=paginasDeActas('helados',[
    [35537,145,'noviembre-sesion-1952','sesionPlaza52','padreLeon','4 de noviembre de 1952','La sesión que continuó a las seis de la tarde','En el folio 70 se reanuda el día 4 la sesión del primero de noviembre. La solicitud de Miguel aparece tres páginas después.'],
    [35537,148,'leon-terraza-1952','ventanaPlaza52','padreLeon','La Plaza · noviembre de 1952','Una puerta, una acera y un toldo','Miguel León Martín pidió abrir una puerta en el hueco de una ventana que daba al naciente en La Plaza. El permiso estaba sujeto a la alineación que fijara la Comisión de Ornato. El acta no identifica el negocio.']
  ]);
  horchateria.parrafos.splice(3,0,
    'Un papel del Ayuntamiento permite imaginar cómo se abría una casa de La Plaza a la calle. El 4 de noviembre de 1952, a las seis de la tarde, los concejales volvieron a reunirse. Entre las peticiones que tenían sobre la mesa estaba la de Miguel León Martín.',
    'La casa era suya. Una de las ventanas miraba al naciente y Miguel quería convertirla en puerta. Al otro lado pidió una acera de dos metros, bastante ancha para sacar unas mesas y darles sombra con un toldo. El Ayuntamiento le dio permiso. La Comisión de Ornato marcaría hasta dónde podía llegar la acera.',
    '¿Sería allí donde los niños compraban los mantecados? El nombre y La Plaza coinciden. El escribiente dibujó la terraza con palabras y dejó sin decir qué se serviría en las mesas.');
  horchateria.piezas={3:['noviembre-sesion-1952'],4:['leon-terraza-1952']};
  recorteEnAlbum(toldo.ventanaPlaza52,'helados','La terraza que pidió Miguel León Martín','4 de noviembre de 1952','Folio 71 vuelto');
  P.padreLeon.biografia+=' En noviembre de 1952, Miguel León Martín pidió permiso para sacar mesas a la sombra de un toldo en La Plaza. La solicitud describe una casa con una ventana al naciente.';
  hito(1952,0,'Una terraza al naciente','El 4 de noviembre el Ayuntamiento dio permiso a Miguel León Martín para transformar una ventana en puerta y sacar mesas a una acera de La Plaza.','padreLeon','aldea','ventanaPlaza52','leon-terraza-1952','Acta municipal');
  Object.assign(archivo.hitos.at(-1),{historia:'helados',otras:['sesionPlaza52','semanaSanta']});

  // La fuente incluye expedientes de otros escolares. Solo se reproducen
  // los renglones pertinentes para identificar al padre y a los hermanos.
  const bachilleres=historiaDe('pianos');
  for(const [pag,ref,quienes,titulo,pie,nombre] of [
    [345,'plenoAbril63','padreLeon luciaLeon nestor','El pleno del 5 de abril','La reunión comenzó a las siete de la tarde en las Casas Consistoriales. En las dos hojas siguientes se leen los nombres de escolares y padres.','abril-1963'],
    [346,'luciaMiguel63','padreLeon luciaLeon nestor','Lucía León Ojeda y el primer curso','En la relación del primer curso de Bachillerato, Miguel León Martín ocupa el quinto lugar entre los padres y Lucía León Ojeda el quinto entre los hijos. Al pie se inicia otra lista.','leon-lucia-1963'],
    [347,'nestorMiguel63','padreLeon nestor','El nombre de Néstor al volver la hoja','La relación empezada al pie de la imagen 346 prosigue en el folio 171. En el segundo lugar de ambas series se leen Miguel León Martín y Néstor León Ojeda.','leon-nestor-1963']
  ]){
    documento(ref,'pianos',quienes,'registro','San Nicolás de Tolentino · 5 abr 1963',titulo,'Archivo Municipal de La Aldea de San Nicolás · Libro de actas 29 · imagen '+pag,pie,recursoCanario(35538,pag));
    facsimil(nombre,ref,'pianos',quienes,pie);
  }
  facsimil('leon-nestor-1963a','luciaMiguel63','pianos','padreLeon nestor','El nombre del segundo padre empieza al final del folio 170 vuelto. La primera sílaba de Miguel queda junto al borde derecho.');
  P.luciaLeon.apellidos='León Ojeda';
  P.luciaLeon.alias=[P.luciaLeon.alias,'Lucía León'].filter(Boolean).join(' · ');
  P.luciaLeon.biografia+=' En la primavera de 1963, el Ayuntamiento anotó juntos los nombres de los padres y los alumnos de primero de Bachillerato. El de Lucía se corresponde con el de Miguel León Martín.';
  P.nestor.biografia+=' En el libro de actas de abril de 1963 se lee su nombre en el segundo lugar de una lista de hijos. Su padre Miguel figura en la misma posición entre los solicitantes.';
  for(const [hijo,ref] of [['luciaLeon','luciaMiguel63'],['nestor','nestorMiguel63']])
    archivo.filiaciones.find(([p,h])=>p==='padreLeon'&&h===hijo)[2]=ref;
  bachilleres.parrafos.splice(1,0,
    'Antes de que Néstor fuera maestro, el Ayuntamiento dejó un pequeño retrato de los hermanos en edad escolar. El 5 de abril de 1963 se leyeron los escritos de varias familias. Primero venían los nombres de los padres y luego, en el mismo orden, los de sus hijos.',
    'Entre los de primero de Bachillerato hay que contar hasta cinco. Al quinto padre, Miguel León Martín, le corresponde la quinta alumna, Lucía León Ojeda. Al final de la hoja vuelve a empezar otra lista. Esta vez el nombre de Miguel queda partido entre dos páginas. Al volver la hoja, el segundo de los hijos es Néstor León Ojeda.');
  bachilleres.piezas={1:['leon-lucia-1963'],2:['leon-nestor-1963a','leon-nestor-1963']};
  horchateria.fuentes.push('luciaMiguel63','nestorMiguel63');
  relato('discosLeon','La Aldea en las dos caras de un disco','Gran Canaria · 1965–2010',
    'miguel-leon-martin tomas-fernandez-trelles','padreLeon nestor rayko','retratoMiguel valsMiguel familiaMusical',[
    'En 1965, para pasar del pueblo a la playa había que darle la vuelta al disco. La Agrupación Folklórica Roque Nublo había grabado «Aldea» en una cara y «Playa de La Aldea» en la otra. Las dos llevaban las firmas de Tomás Fernández Trelles y Miguel León Martín.',
    'En la cara A, «Aldea» iba detrás de «Timpleteo», de Miguel de Ronda. En la B, después de la playa, llegaba «Artenara». También era de Tomás y Miguel. En las dos caras de aquel pequeño disco de Alhambra cabían tres composiciones de los dos amigos. La ficha da el nombre de la solista, Pino Santana, y el del director, Juan Lemes.',
    'Tres años después, el nombre de Miguelito apareció en la segunda pista de la cara A de otro disco. La cubierta decía «Isla de La Gomera», pero la canción que firmaba Miguel estaba dedicada a otra isla, «Fuerteventura, Isla Dorada». Esta vez la grabó Atis Tirma, el conjunto de los hermanos Hernández.',
    'En abril de 2010, al escribir sobre el disco que acababan de grabar el cantante Iván Montesdeoca y el pianista Rayko León, Alejandro C. Moreno y Marrero se detuvo en dos de los músicos. Salvo la última pieza, todas las composiciones llevaban la firma de Néstor, la de Rayko o las de ambos. El cronista reconoció en ellos al hijo y al nieto de Miguel León Martín.'
  ]);
  const musicaFamiliar=historiaDe('discosLeon');
  const discosFamilia=prensaAbierta('discosLeon',[
    ['0005128199',6,'leon-roque-nublo','roqueNublo65','padreLeon','Alhambra · 1965','El disco número 81002','BienMeSabe · 21 de julio de 2013 · pág. 6','Al pie de la página comienza la ficha 7, con el número de catálogo de Alhambra y el depósito legal SS 414 de 1965.'],
    ['0005128199',7,'leon-disco-tres','aldeaDosCaras','padreLeon','Roque Nublo · 1965','Tres títulos en las dos caras','BienMeSabe · 21 de julio de 2013 · pág. 7','La relación continúa con las caras A y B. En esta ficha el segundo apellido de Tomás se imprimió Trellez. La guía de La Marciega emplea Trelles.'],
    ['0005236346',56,'leon-atis-tirma','atisTirma68','padreLeon','Columbia · 1968','La cubierta de Isla de La Gomera','BienMeSabe · 18 de julio de 2024 · pág. 56','El conjunto de los hermanos Hernández publicó el disco con la referencia Columbia SCGE 81334. Depósito legal SS 265 de 1968.'],
    ['0005236346',57,'leon-isla-dorada','islaDorada68','padreLeon','Atis Tirma · 1968','Fuerteventura, Isla Dorada','BienMeSabe · 18 de julio de 2024 · pág. 57','En la segunda pista se lee el nombre completo del compositor Miguel León Martín.'],
    ['0005120887',22,'miguel-nes-rayko','generacionesLeon10','padreLeon nestor rayko','Gran Canaria · 17 abr 2010','Padre, hijo y nieto','A. C. Moreno y Marrero · BienMeSabe, n.º 309 · pág. 22','Al final de la página, la reseña de Eternamente identifica el parentesco de Néstor José León y Rayko León con Miguel León Martín.']
  ]);
  musicaFamiliar.piezas={1:['leon-disco-tres'],2:['leon-atis-tirma','leon-isla-dorada'],3:['miguel-nes-rayko']};
  recorteEnAlbum(discosFamilia.atisTirma68,'discosLeon','El disco de Atis Tirma','1968','Ficha de la cubierta · pág. 56');
  bachilleres.fuentes.push('aldeaDosCaras','islaDorada68','generacionesLeon10');
  vincularHistoria('pianos',['discosLeon','helados','javier']);
  vincularHistoria('discosLeon',['pianos','helados']);
  vincularHistoria('helados',['discosLeon','pianos']);
  hito(1965,0,'El pueblo y la playa en un solo disco','Roque Nublo publicó en Alhambra tres composiciones de Miguel León Martín y Tomás Fernández Trelles. Pino Santana figuraba como solista y Juan Lemes como director.','padreLeon','aldea','aldeaDosCaras','miguel-leon-martin','Disco');
  Object.assign(archivo.hitos.at(-1),{historia:'discosLeon',otras:['roqueNublo65']});

  relato('indice1919','Una casa en la calle León y Castillo','La Aldea · El índice de 1919',
    'pueblo','ramos magdalena juan pedroLL joseLL alcalde gonzalez','registro leonLista11 leonActa10',[
    'En el libro de San Nicolás, el número tres de la letra R es una casa. El escribiente anotó dos nombres, el de una persona y el de una calle. No puso el número de la puerta. En una columna se lee Francisco Ramos Díaz y en la de al lado, calle León y Castillo.',
    'Un año antes, el 20 de enero de 1918, el Ayuntamiento había preparado una lista de los mayores contribuyentes. Francisco Ramos Díaz figura en tercer lugar. Las cifras de su renglón se reparten entre la contribución rústica, la urbana y la industrial. La última se llevaba la mayor parte de las 76 pesetas y 44 céntimos que sumaban las tres.',
    'En el Registro de la Propiedad de Guía, el índice de 1919 conserva el camino hasta la inscripción de la casa. A la derecha de la calle aparece una cifra repasada en otra tinta, el tomo 23. Le sigue el folio 151 vuelto. Con esas dos cifras se puede buscar la inscripción, incluso sin conocer el número de la puerta.',
    'La Casa de las Columnas en la que vivieron Bibiano y Faustina se levantaba todavía en 1929, diez años después de la fecha de este libro. El nombre de la calle es la primera pista para distinguir las dos casas. El asiento del tomo 23 podría decir cómo llegó esa casa a manos de su titular.',
    'Unas páginas antes aparecen los apellidos de María Magdalena, la mujer del maestro. En la letra L hay un Pedro León Llarena junto a los Cascajos Bajos. Para dar con las dos tierras anotadas a su nombre, el escribiente remite al tomo 26, folios 150 y 157.',
    'Al pasar la hoja, el nombre de Juan León Llarena ocupa media página. Debajo vienen dos hombres llamados José, uno tras otro. El primero es José León Martín. El segundo es José León Llarena. Para este último hay dos referencias, una en los Llanos y otra en la Playa.',
    'La primera línea de la letra L abre otra pregunta. Jerónimo León y Llarena aparece junto a los Llanos Bajos, los Cascajos Bajos y La Playa. En 1934 la Gaceta inscribió a un Jerónimo León Llarena en la lista de exportadores de Las Palmas con el número 11.245. ¿Serían la misma persona? ¿Qué parentesco tendría con María Magdalena?',
    'El índice está ordenado por apellidos. Para buscar padres, hijos o hermanos, interesa llegar a la inscripción a la que remite cada renglón. Si la finca llegó por herencia, en la historia de una casa o de un trozo de tierra podrían estar también los nombres de la generación anterior.'
  ],'El año 1919 pertenece al índice. Las fechas de las adquisiciones y las filiaciones se buscan en los asientos. Los nombres se muestran como pistas para distinguirlos de los familiares ya identificados.');
  const libroGuia=historiaDe('indice1919');
  libroGuia.personas.push('bibiano','faustina');
  const contribuyentes18=paginasDeActas('indice1919',[
    [35560,210,'enero-ramos-1918','fechaLista18','ramos','San Nicolás · 20 de enero de 1918','La fecha de la reunión','Al pie del folio 204 comienza la sesión del 20 de enero de 1918. La relación continúa en la hoja siguiente.'],
    [35560,211,'ramos-contribuyente-1918','ramosCuotas18','ramos','San Nicolás · 1918','Las tres cuotas de Francisco Ramos Díaz','En el número 3 de mayores contribuyentes se leen 2,17 de rústica, 11,14 de urbana y 63,13 de industrial. La suma, 76,44, coincide con la última columna.',porIdentificar]
  ]);
  const referenciaGuia='Registro de la Propiedad de Santa María de Guía · San Nicolás · Libro 30, caja 2 · 1919';
  const foliosGuia=paginasDeActas('indice1919',[
    [40045,2,'indice-san-nicolas-1919','libroGuia19','ramos magdalena','Guía y San Nicolás · 1919','El índice de personas de San Nicolás','La portada identifica la oficina, el Ayuntamiento y el año de este índice manuscrito.',{origen:referenciaGuia+' · imagen 2'}],
    [40045,42,'casa-leon-castillo-1919','casaRegistro19','ramos','León y Castillo · letra R','Una casa en el número 3 de la letra R','La casa está en la calle León y Castillo. El tomo parece decir 23, con otra cifra debajo. El folio es el 151 vuelto.',{origen:referenciaGuia+' · imagen 42',pendiente:true}],
    [40045,32,'pedro-indice-1919','cascajos19','pedroLL magdalena','Cascajos Bajos · letra L','La cuarta entrada de la letra L','Pedro León Llarena figura en el cuarto asiento, con dos referencias al tomo 26. Ninguna columna recoge su profesión.',{origen:referenciaGuia+' · imagen 32',pendiente:true}],
    [40045,33,'dos-joses-1919','josesRegistro19','juan joseLL alcalde','Los Llanos y La Playa · letra L','Dos vecinos llamados José','Los números 6 y 7 distinguen a José León Martín y José León Llarena. Las referencias del segundo apuntan a los folios 195 y 200 del tomo 27.',{origen:referenciaGuia+' · imagen 33',pendiente:true}]
  ]);
  otroDetalle(foliosGuia.cascajos19,'jeronimo-indice-1919','En el primer asiento se lee Jerónimo León y Llarena. El escribiente cita el libro provisional 1 y los folios 20, 22 vuelto y 23.');
  otroDetalle(foliosGuia.josesRegistro19,'juan-indice-1919','El titular del número 5 se llama Juan León Llarena. Hay varias referencias al tomo 27 antes de los dos asientos de José.');
  documento('guiaIndice19','indice1919','ramos magdalena','registro','Archivo Histórico Provincial de Las Palmas','Dónde se guarda el libro de San Nicolás','Contaduría de Hipotecas y Registro de la Propiedad de Guía · inventario · pág. 7','El inventario sitúa el índice de 1919 en el libro 30, caja 2, signatura D/92.1.2.','https://www.gobiernodecanarias.org/cmsgob1/export/sites/cultura/archivo_historico_lp/.content/AHPLP_galerias/FONDOS_AHPLP_pdf/FE_PUBLICA/AHPLP_REGISTRALES/HIPOTECAS_GUIA_.pdf#page=7');
  documento('exportadorJer34','indice1919','magdalena juan joseLL pedroLL','registro','Las Palmas · enero de 1934','Jerónimo León Llarena, número 11.245','Gaceta de Madrid · 9 de febrero de 1934 · pág. 1135','En la relación de exportadores de la segunda quincena de enero consta su nombre en Las Palmas. El asiento no dice qué productos exportaba ni identifica a sus parientes.','https://www.boe.es/gazeta/dias/1934/02/09/pdfs/GMD-1934-40.pdf#page=71');
  for(const [ref,nom,ids,entera] of [['guiaIndice19','indice-1919-guia','ramos magdalena','indice-1919-guia-p7'],['exportadorJer34','jeronimo-1934','magdalena juan joseLL pedroLL','jeronimo-1934-gaceta']])
    Object.assign(recorteDeArchivo(nom,ref,'indice1919',ids,archivo.fuentes[ref][2],ref==='exportadorJer34'),{completa:entera,formatoPagina:'jpg'});
  enPortada(libroGuia,foliosGuia.casaRegistro19,'La casa de León y Castillo','Índice de 1919','Letra R · imagen 42');
  recorteEnAlbum(foliosGuia.josesRegistro19,'indice1919','José León Martín y José León Llarena','Índice de 1919','Letra L · imagen 33');
  libroGuia.fotos=[libroGuia.fotos[0],'indice-san-nicolas-1919',...libroGuia.fotos.slice(1)];
  recorteEnAlbum(foliosGuia.libroGuia19,'indice1919','La cubierta del libro de San Nicolás','1919','Imagen 2');
  libroGuia.juntoAlParrafo={2:'indice-san-nicolas-1919'};
  libroGuia.piezas={1:['ramos-contribuyente-1918'],4:['pedro-indice-1919'],5:['juan-indice-1919','dos-joses-1919'],6:['jeronimo-indice-1919','jeronimo-1934'],7:['indice-1919-guia']};
  libroGuia.acceso='casaRegistro19';
  libroGuia.consulta={titulo:'Del índice a la inscripción',texto:'La referencia de partida es Guía, San Nicolás, tomo 23, folio 151 vuelto. Conviene verificar el número sobrescrito en el original. La inscripción podría distinguir al dueño de la casa de otros vecinos con el mismo nombre.',enlaces:[['casaRegistro19','Renglón de la casa y remisión al tomo'],['guiaIndice19','Inventario del fondo de Guía']]};
  P.ramos.biografia+=' En el índice de 1919 del Registro de Guía hay una casa de la calle León y Castillo junto al nombre de Francisco Ramos Díaz. La inscripción completa permitiría identificar al titular.';
  for(const id of ['antesRamos','firmaRamos','leonLlarena','casaColumnas'])vincularHistoria(id,['indice1919']);
  vincularHistoria('indice1919',['antesRamos','firmaRamos','leonLlarena','casaColumnas']);
  hito(1919,0,'La calle escrita en el registro','Francisco Ramos Díaz aparece junto a una casa en la calle León y Castillo en el índice de San Nicolás. Queda por identificar al titular con el maestro.','ramos','aldea','casaRegistro19','casa-leon-castillo-1919','Identificación pendiente');
  Object.assign(archivo.hitos.at(-1),{historia:'indice1919',otras:['ramosCuotas18','guiaIndice19']});

  relato('edadCura','Diez años entre el texto y el retrato','Juan León Llarena · La Aldea y Moya, 1901–1933',
    'juan-leon-llarena moya','juan magdalena','retrato carta banda retratoBanda librosMoya',[
    'En el retrato, Juan León Llarena es todavía un cura joven. Debajo de la fotografía se lee que nació en 1877. Unas líneas más arriba, en la misma página, aparece 1887. Para distinguir las dos fechas hay que volver al día en que se ordenó sacerdote.',
    'El primero de junio de 1901, en la iglesia del Seminario, el obispo ordenó a varios jóvenes. En la lista de los que recibieron el presbiterado está Juan León. El boletín de junio escribió Larena, con una sola ele. Al mes siguiente, en la lista de alumnos de Teología, ya dice Juan León Llarena. Detrás del nombre lleva la abreviatura de presbítero.',
    'Con la primera fecha habría tenido 23 o 24 años. Con la segunda, 13 o 14. La ordenación da mucho más peso al año que acompaña al retrato. La partida de bautismo permitiría saber el día y los nombres de sus padres.',
    'Aquel verano dijo su primera misa en La Aldea. Al terminar el curso siguiente aún figuraba como alumno interno de segundo de Derecho Canónico. El 18 de agosto de 1902, una real orden lo destinó a San Nicolás de la Aldea. La noticia salió en septiembre en el boletín de la diócesis.',
    'En diciembre de 1918, La Gaceta de Tenerife anunció que Juan había recibido la colación canónica, el paso que le permitía tomar posesión de la parroquia de Moya. Desde allí, en agosto de 1920, pidió permiso al obispo para ir a la costa a tomar baños de mar y pasar unos días con su familia de La Aldea.',
    'Quince años después de la noticia del nombramiento, el periódico volvió a nombrarlo. Esta vez lo hizo en la crónica de una boda. En Moya, el párroco Juan León Llarena bendijo la unión de Erasmita Montes de Oca y Castellano y Juan Gutiérrez Peña.',
    'Para remontar la familia de su hermana María Magdalena hay un camino que empieza antes de que él se ordenara. En el Archivo Histórico Diocesano de Canarias están catalogados 2.272 expedientes de ingreso y becas del Seminario, repartidos en 32 cajas.',
    'En tiempos de Juan, al pedir plaza se solía presentar una partida de bautismo o una justificación del padre o del tutor. Si su expediente conserva los nombres de los padres, se podrán comparar con los de María Magdalena, Pedro y José León Llarena.'
  ],'El boletín de 1901 acredita la ordenación. La fecha de nacimiento más probable es la del pie de foto. Los documentos del Archivo Diocesano que se muestran aquí describen las series en las que buscar su expediente personal.');
  const ordenacionCura=historiaDe('edadCura');
  const fuentesCura=prensaAbierta('edadCura',[
    ['0000297174',13,'cura-juan-ordenacion-1901','presbitero01','juan','Las Palmas · 1 jun 1901','La ordenación en la iglesia del Seminario','Boletín Oficial del Obispado de Canarias · 28 jun 1901 · pág. 160','La sección Órdenes fecha la ceremonia el día primero de ese mes. En la relación del presbiterado el impresor escribió Juan León Larena.'],
    ['0000297200',32,'cura-juan-teologia-1901','teologia01','juan','Las Palmas · julio de 1901','Juan León Llarena, presbítero','Boletín Oficial del Obispado de Canarias · 31 jul 1901 · hoja 32','El primer nombre del año supletorio de Teología lleva al lado la abreviatura Pbro.'],
    ['0000297456',50,'cura-juan-derecho-canonico-1902','canonico02','juan','Curso de 1901 a 1902','Los internos de Derecho Canónico','Boletín Oficial del Obispado de Canarias · 15 jun 1902 · hoja 50','En las calificaciones de segundo año figura de nuevo Juan León Llarena como presbítero.'],
    ['0000297563',14,'cura-parroco-14','ordenCuratos02','juan','Real orden de 18 ago 1902','Los curatos vacantes','Boletín Oficial del Obispado de Canarias · 18 sep 1902 · pág. 207','El comienzo de la orden explica que se cubren parroquias vacantes de la diócesis.'],
    ['0000297563',16,'cura-parroco-16','aldeaCura02','juan','La Aldea · agosto de 1902','El nombramiento para San Nicolás','Boletín Oficial del Obispado de Canarias · 18 sep 1902 · pág. 209','Se lee el destino junto al nombre de Juan León y Llarena. Al pie, la fecha de la orden en Madrid.'],
    ['0003960508',1,'cura-moya-1918','curaMoya18','juan','Moya · diciembre de 1918','El destino de Moya','La Gaceta de Tenerife · 2 dic 1918 · pág. 1','Entre los nuevos párrocos, el periódico anota el nombramiento de Juan León Llarena para Moya y la colación canónica.'],
    ['0003984271',5,'cura-moya-1933','bodaMoya33','juan','Moya · agosto de 1933','La boda que bendijo el cura León','La Gaceta de Tenerife · 9 ago 1933 · pág. 5','La crónica de la boda identifica a Juan León Llarena como párroco de Moya.']
  ]);
  archivo.documentos.push({ref:'retrato',historia:'edadCura',personas:['juan'],tipo:'foto',lugar:'La Aldea · retrato de juventud',nota:archivo.fuentes.retrato[2]});
  facsimil('cura-juan-fechas','retrato','edadCura','juan','El texto sitúa el nacimiento en 1887. La leyenda del retrato imprime 1877. Ambos están en la página 584.','cura-juan-fechas-pagina');
  const guiaDiocesana='https://dialnet.unirioja.es/descarga/libro/674313.pdf';
  for(const [pag,ref,nom,tit,pie] of [
    [627,'ordenesCura','ordenes-archivo-1901','Los expedientes de órdenes llegan a 1901','La serie 11.5.1 cubre desde 1630 hasta 1901. La siguiente recoge los libros de ordenados.'],
    [629,'serieSeminario','seminario-serie-19','La serie 19.1 del Seminario','En el cuadro de clasificación, la primera serie del Seminario reúne los expedientes de ingreso y becas.'],
    [645,'cajasSeminario','seminario-cajas','Las 32 cajas del Seminario','El catálogo describe 2.272 expedientes del periodo comprendido entre 1777 y 1942.'],
    [646,'partidaSeminario','seminario-partidas','La partida de bautismo en el expediente de ingreso','Desde la segunda mitad del siglo XIX, la partida se podía sustituir por una justificación del padre o tutor.']
  ]){
    documento(ref,'edadCura','juan magdalena','registro','Archivo Histórico Diocesano de Canarias',tit,'Los archivos diocesanos de Canarias · Historia de los archivos de Canarias · pág. '+(pag+1),pie,guiaDiocesana+'#page='+pag);
    facsimil(nom,ref,'edadCura','juan magdalena',pie,nom+'-pagina');
  }
  ordenacionCura.piezas={1:['cura-juan-ordenacion-1901','cura-juan-teologia-1901'],2:['cura-juan-fechas'],3:['cura-juan-derecho-canonico-1902','cura-parroco-16'],4:['cura-moya-1918'],5:['cura-moya-1933'],6:['seminario-serie-19','seminario-cajas'],7:['seminario-partidas']};
  recorteEnAlbum(fuentesCura.presbitero01,'edadCura','La ordenación de Juan León','1 de junio de 1901','Órdenes · pág. 160');
  ordenacionCura.acceso='presbitero01';
  ordenacionCura.consulta={titulo:'Antes de la primera misa',texto:'El primer dato que buscar es la filiación de Juan, natural de La Aldea, ordenado el 1 de junio de 1901. El archivo clasifica su posible expediente de ingreso y el de órdenes en dos series distintas.',enlaces:[['serieSeminario','Serie 19.1 · Ingreso y becas'],['ordenesCura','Serie 11.5.1 · Órdenes sagradas']]};
  P.juan.fecha='1877 (?) – 1961';
  P.juan.alias+=' · Juan León Larena · Juan León y Llarena · 1887';
  P.juan.biografia=P.juan.biografia.replace('El pie de su retrato indica 1877 y el texto, 1887.','El 1 de junio de 1901 se ordenó sacerdote. Esa fecha favorece el año 1877 del pie de su retrato frente al 1887 del texto. En 1902 recibió el nombramiento para La Aldea y en 1918 el de Moya.');
  P.juan.enlaces=[['presbitero01','Su ordenación en 1901'],['aldeaCura02','La parroquia de La Aldea'],['curaMoya18','El nombramiento en Moya']];
  historiaDe('leonLlarena').fuentes.push('presbitero01','teologia01','serieSeminario','partidaSeminario');
  for(const id of ['leonLlarena','indice1919','panderos'])vincularHistoria(id,['edadCura']);
  vincularHistoria('edadCura',['leonLlarena','indice1919','panderos','pleito']);
  const primerOficio=archivo.hitos.find(e=>e.titulo==='La primera misa de Juan');
  Object.assign(primerOficio,{texto:'El obispo lo ordenó sacerdote el 1 de junio en la iglesia del Seminario. Aquel verano celebró su primera misa en La Aldea.',foto:'juan-leon-llarena',historia:'edadCura',otras:['presbitero01','teologia01']});
  Object.assign(archivo.hitos.find(e=>e.titulo==='Juan, párroco de La Aldea'),{fuente:'aldeaCura02',historia:'edadCura',otras:['retrato','ordenCuratos02','canonico02']});
  hito(1918,0,'El cura León en Moya','El 2 de diciembre, La Gaceta de Tenerife anunció el nombramiento de Juan León Llarena para la parroquia de Moya.','juan','moya','curaMoya18','moya','Prensa');
  Object.assign(archivo.hitos.at(-1),{historia:'edadCura',otras:['bodaMoya33','carta']});

  relato('relevoLeon','Dos hermanos en la misma página','Los maestros León Llarena · 1889–1927',
    'plaza moya','pedroLL joseLL ramos magdalena juan','normal pedroMogan aspirantes05 escuelaPedro joseInterino joseMoya23 pedroAldea27 leonMoya27',[
    'En la primera página de La Opinión del 28 de abril de 1908 se leen dos veces los apellidos León y Llarena. En una noticia Pedro aparece como maestro en propiedad de San Nicolás. En otra, su hermano José acaba de cesar como interino en el mismo pueblo.',
    'La primera escuela que encontramos en la prensa junto al nombre de Pedro estaba en Mogán. En diciembre de 1889, El Auxiliar publicó su nombramiento como maestro interino de los niños. En septiembre de 1890 el mismo periódico recogió la reclamación de los sueldos que le debía el Ayuntamiento.',
    'A finales de octubre, el nombre de Pedro volvió a aparecer en una lista de nombramientos para Mogán. Muchos años después, cuando se hizo el escalafón de maestros, su tiempo de servicio en propiedad se contó desde el 1 de noviembre de 1890.',
    'En junio de 1891 el Rectorado de Sevilla anunció otro destino para Pedro, el Valle de Agaete. Una lista de mayo de 1904 aún lo sitúa en Agaete. En febrero de 1908 seguía siendo maestro del Valle cuando aspiraba a las escuelas de Yaiza, San Nicolás y Artenara.',
    'En abril llegaron las dos noticias de San Nicolás. En el escalafón del año siguiente Pedro ocupaba el número 69 y tenía reconocidos dieciocho años, un mes y veintinueve días de servicios. El periódico separa en columnas el pueblo donde trabajaba y la fecha desde la que se le contaba la antigüedad.',
    'En el verano de 1917, Pedro volvía a tener delante un cambio de escuela. El número 2.947 de la propuesta de traslados lo lleva de Las Palmas a la Aldea de San Nicolás. En agosto se ratificaron los nombramientos sin reclamación. Los maestros podían tomar posesión el primero de septiembre o el primero de octubre.',
    'Aquel mismo septiembre, José dejó un puesto en La Aldea para volver a las aulas. El día 23 el alcalde anunció en el pleno que el secretario del Ayuntamiento había recibido un nombramiento de maestro interino en Sardina y presentaba la renuncia. El nombre del secretario era José León Llarena.',
    'En julio de 1919 la Gaceta de Madrid publicó una lista de interinos que habían solicitado una escuela en propiedad. José encabezaba el grupo B de maestros. En junio del año siguiente, la Gaceta omitió el nombre de pila, pero conservó los dos apellidos y el número uno. Le correspondía la escuela mixta de Caboverde, en Moya.',
    'En el anuario de 1927 Pedro figura en San Nicolás y José en Moya. En esta última villa, encima del nombre del maestro, está el de Juan León Llarena, el cura del pueblo y hermano de María Magdalena. En las dos familias se repiten los apellidos. Para saber si los cuatro se criaron en una misma casa faltan todavía los nombres de sus padres.'
  ],'El cronista identifica como hermanos a Pedro y José. La prensa de 1908 sitúa el nombramiento y el cese en el mismo municipio. Las noticias no precisan si los dos puestos correspondían a una misma aula.');
  const relevo=historiaDe('relevoLeon');
  const aulaPedro=prensaAbierta('relevoLeon',[
    ['0003132766',7,'aula-pedro-1889','moganInterino','pedroLL','Mogán · diciembre de 1889','La escuela de niños de Mogán','El Auxiliar · 10 dic 1889 · pág. 343','La noticia da el nombre de Pedro de León y Llarena y el carácter interino de su nombramiento.'],
    ['0003133026',8,'aula-pedro-1890','sueldosMogan','pedroLL','Mogán · septiembre de 1890','Los sueldos que le debía el Ayuntamiento','El Auxiliar · 21 sep 1890 · pág. 208','Entre las instancias dirigidas al gobernador civil está la reclamación de Pedro de León y Llarena.'],
    ['0003133062',6,'aula-pedro-mogan-1890','concursoMogan','pedroLL','Mogán · octubre de 1890','El segundo nombre y la segunda escuela','El Auxiliar · 31 oct 1890 · pág. 238','En la relación del concurso libre, el segundo maestro es Pedro de León Llarena y la segunda escuela es la de Mogán.'],
    ['0003133269',8,'aula-pedro-1891','valleAgaete91','pedroLL','Agaete · junio de 1891','Maestro en propiedad en el Valle','El Auxiliar · 30 jun 1891 · pág. 144','El Rectorado de Sevilla nombró a Pedro León y Llarena para la escuela de niños del Valle de Agaete.'],
    ['0004460766',4,'aula-pedro-agaete-1904','escalafonPedro04','pedroLL','Agaete · mayo de 1904','El número 86 del escalafón','El Magisterio Canario · 20 may 1904 · pág. 4','La entrada de Pedro de León Llarena lleva a su derecha el nombre de Agaete.'],
    ['0004204604',2,'aula-opositores-1907','opositoresLeon07','pedroLL ramos','Escuelas canarias · dic 1907','Pedro y Francisco, opositores','La Opinión · 7 dic 1907 · pág. 2','La relación de opositores a escuelas de niños incluye a Pedro León y Llarena y Francisco Ramos Díaz.'],
    ['0004204879',1,'aula-pedro-1908-oposiciones','aspiranteValle08','pedroLL','Agaete · febrero de 1908','En el Valle, con tres destinos en la convocatoria','La Opinión · 17 feb 1908 · pág. 1','En la noticia de las oposiciones a Yaiza, San Nicolás y Artenara, Pedro figura como maestro del Valle de Agaete.'],
    ['0004205129',1,'aula-pedro-1908-propietario','dosMaestros08','pedroLL joseLL','San Nicolás · abril de 1908','Una plaza en propiedad y un cese','La Opinión · 28 abr 1908 · pág. 1','En esta página Pedro consta como maestro en propiedad de San Nicolás. Otra noticia da el cese de su hermano José.'],
    ['0000020503',3,'aula-pedro-1909-fila','filaPedro09','pedroLL','San Nicolás · junio de 1909','El maestro número 69 y su antigüedad','El Defensor del Magisterio · 7 jun 1909 · pág. 3','La fila del escalafón de cuarta categoría recoge San Nicolás, la fecha de inicio del servicio en propiedad y la antigüedad.']
  ]);
  otroRecorte(aulaPedro.dosMaestros08,'aula-jose-1908-cese','En otra columna se anuncia que José de León y Llarena cesó como interino de San Nicolás.');
  otroRecorte(aulaPedro.filaPedro09,'aula-pedro-1909-encabezado','El encabezado distingue la escuela donde sirve cada maestro de la fecha desde la que se le reconoce antigüedad.');
  const gacetasAula=[
    ['julioTraslado17','pedroLL','aula-pedro-1917','pedro-julio-pagina','De Las Palmas a la Aldea de San Nicolás','21 de julio de 1917 · anexo 2 · pág. 256','La propuesta provisional para la novena categoría da a Pedro de León Llarena el número 2.947 y distingue el destino de origen del propuesto.','https://www.boe.es/gazeta/dias/1917/07/21/pdfs/D00249-00272.pdf#page=8'],
    ['cabeceraTraslado17','pedroLL','traslados-julio-1917','traslados-julio-1917-pagina','La cabecera del concurso general','21 de julio de 1917 · anexo 2 · pág. 254','La novena categoría tenía un sueldo de 1.100 pesetas. Las columnas distinguen la escuela de origen de la de destino.','https://www.boe.es/gazeta/dias/1917/07/21/pdfs/D00249-00272.pdf#page=6'],
    ['agostoTraslado17','pedroLL','aula-agosto-1917-1','pedro-agosto-pagina','La resolución sobre los traslados','21 de agosto de 1917 · hoja 2','La orden de 17 de agosto incluye a Canarias entre las provincias donde no hubo reclamaciones.','https://www.boe.es/gazeta/dias/1917/08/21/pdfs/GMD-1917-233.pdf#page=2'],
    ['grupoB19','joseLL','aula-gaceta1919-n1','jose-grupo-pagina','José, primero del grupo B','9 de julio de 1919 · anexo 1 · pág. 113','La relación del grupo B empieza por José León Llarena. Se le reconocen tres años, cuatro meses y diecisiete días de servicios interinos hasta el 31 de marzo de 1913.','https://www.boe.es/gazeta/dias/1919/07/09/pdfs/C00109-00116.pdf#page=5'],
    ['caboverde20','joseLL','aula-gaceta1920-caboverde','jose-1920-pagina','La escuela mixta de Caboverde','24 de junio de 1920 · anexo 1 · pág. 862','La adjudicación al número uno del grupo B identifica a León Llarena por sus dos apellidos. El segundo, Salvador Ponce, mantiene también el puesto que tenía en 1919.','https://www.boe.es/gazeta/dias/1920/06/24/pdfs/C00857-00872.pdf#page=6']
  ];
  for(const [ref,id,nom,entera,tit,ed,pie,url] of gacetasAula){
    documento(ref,'relevoLeon',id,'registro','Escuelas canarias · '+ed.split(' · ')[0],tit,'Gaceta de Madrid · '+ed,pie,url);
    if(ref==='cabeceraTraslado17')facsimil(nom,ref,'relevoLeon',id,pie,entera);
    else Object.assign(recorteDeArchivo(nom,ref,'relevoLeon',id,pie),{completa:entera,formatoPagina:'jpg'});
  }
  otroRecorte(archivo.recortes.find(c=>c.ref==='agostoTraslado17'),'aula-agosto-1917-2','El segundo apartado ratifica las propuestas y el cuarto fija los dos días en que cabía incorporarse a la plaza.');
  otroRecorte(archivo.recortes.find(c=>c.ref==='grupoB19'),'aula-gaceta1919-grupoB','El encabezado del grupo B corresponde a interinos que solicitaron un destino en propiedad.');
  const secretarioEscuela=piezaMunicipal(35560,188,'jose-escuela-1917','joseSardina17','relevoLeon','joseLL','San Nicolás · 23 sep 1917','De la Secretaría de San Nicolás a la escuela de Sardina','El alcalde comunicó al pleno que José León Llarena dejaba la Secretaría municipal al ser nombrado interino de la escuela pública de niños de Sardina. El acta no identifica el municipio de esa escuela.');
  enPortada(relevo,secretarioEscuela,'La renuncia del secretario','23 de septiembre de 1917','Folio 182');
  recorteEnAlbum(aulaPedro.moganInterino,'relevoLeon','El primer destino de Pedro que cita la prensa','10 de diciembre de 1889','El Auxiliar · pág. 343');
  recorteEnAlbum(aulaPedro.dosMaestros08,'relevoLeon','Pedro en la escuela de San Nicolás','28 de abril de 1908','La Opinión · pág. 1');
  relevo.piezas={1:['aula-pedro-1889','aula-pedro-1890'],2:['aula-pedro-mogan-1890'],3:['aula-pedro-1891','aula-pedro-1908-oposiciones'],4:['aula-pedro-1908-propietario','aula-jose-1908-cese','aula-pedro-1909-encabezado','aula-pedro-1909-fila'],5:['traslados-julio-1917','aula-pedro-1917'],7:['aula-gaceta1919-n1','aula-gaceta1920-caboverde']};
  relevo.acceso='dosMaestros08';
  const hermanosLlarena=historiaDe('leonLlarena');
  hermanosLlarena.fuentes.push('sueldosMogan','joseSardina17','grupoB19','caboverde20');
  P.pedroLL.biografia+=' El Auxiliar publicó su nombramiento interino en Mogán en 1889 y su reclamación de sueldos en 1890. En 1891 obtuvo la escuela del Valle de Agaete. En abril de 1908 aparece en San Nicolás y en 1917 vuelve a figurar un traslado desde Las Palmas a La Aldea.';
  P.joseLL.biografia+=' En septiembre de 1917 dejó la Secretaría del Ayuntamiento de San Nicolás por una plaza interina en Sardina. En junio de 1920 se le adjudicó la escuela mixta de Caboverde.';
  P.joseLL.alias+=' · secretario de San Nicolás · Sardina';
  P.pedroLL.alias+=' · Valle de Agaete';
  for(const id of ['edadCura','leonLlarena','indice1919'])vincularHistoria(id,['relevoLeon']);
  vincularHistoria('relevoLeon',['leonLlarena','edadCura','indice1919']);
  for(const [y,id,ref,tit,pie,lugar,fotoId,otras] of [
    [1889,'pedroLL','moganInterino','La escuela de niños de Mogán','En diciembre se anunció el nombramiento de Pedro de León y Llarena como interino.','','aula-pedro-1889',['sueldosMogan','concursoMogan']],
    [1908,'pedroLL joseLL','dosMaestros08','Pedro y José en una página de La Opinión','El periódico publicó el nombre del maestro en propiedad y el del interino que acababa de cesar en San Nicolás.','aldea','aula-pedro-1908-propietario',['filaPedro09']],
    [1917,'joseLL','joseSardina17','José deja la Secretaría','El 23 de septiembre el alcalde de San Nicolás comunicó la renuncia del secretario, nombrado maestro interino en Sardina.','aldea','jose-escuela-1917',[]],
    [1920,'joseLL','caboverde20','Una escuela mixta en Caboverde','La Gaceta adjudica la escuela de Caboverde, en Moya, a León Llarena, que encabezaba el grupo de maestros en 1919.','moya','moya',['grupoB19','joseMoya23']]
  ]){
    hito(y,0,tit,pie,id,lugar,ref,fotoId,'Documento');
    Object.assign(archivo.hitos.at(-1),{historia:'relevoLeon',otras});
  }

  relato('becasAldea','Seis becas para estudiar en La Aldea','La primera promoción de Javier · 1954–1962',
    'javier-colegio-1959 javier-colegio-2024','javier','javierColegio javierPromocion viajeExamen',[
    'En la fila de atrás de la foto de agosto de 1959, el segundo por la izquierda es Javier León Sosa. Los muchachos acababan de terminar el Bachillerato. Cinco años antes, el Ayuntamiento había echado cuentas de lo que costaba mandar a un hijo a estudiar a Las Palmas.',
    'El 18 de junio de 1954, en sesión extraordinaria, se habló del viaje y de la pensión. Muchas familias podían pagar unas clases en el pueblo, pero el alojamiento en la capital quedaba fuera de su alcance. La propuesta era abrir un colegio de Bachillerato y Comercio en régimen de enseñanza libre. Lo dirigiría el licenciado Juan J. Sosa Suárez.',
    'Para preparatorio y primer curso se fijaron cien pesetas al mes. A las cuotas había que sumar la matrícula y los libros. El Ayuntamiento creaba seis becas de mil pesetas cada una, cuatro para niños y dos para niñas. Había que presentarse a un examen y renovar la ayuda cada año. El acta da el número de plazas. Los nombres de los becarios no figuran en ella.',
    'Aquel septiembre, el director tuvo otro cometido durante las fiestas. Con Francisco León Herrera y Federico Rodríguez Gil formó el jurado del concurso de fotografía. El Ayuntamiento quiso quedarse con las imágenes que obtuvieran el primer premio para guardarlas en su archivo.',
    'El curso siguiente empezó con un contratiempo. El 1 de septiembre de 1955, por falta de dinero, el pleno suspendió las cantidades que abonaba a la academia para las becas. El 6 de octubre volvió a hacer números. Al pie del acta, después de dar la sesión por terminada, el secretario añadió una partida de doce mil pesetas para el año siguiente.',
    'El 5 de abril de 1956 el Ayuntamiento acordó entregar a la Academia Sagrado Corazón de Jesús tres mil pesetas, la cuarta parte de la subvención anual. El pago correspondía al primer trimestre.',
    'En marzo de 1958 cuatro profesores llevaron otra petición al Ayuntamiento. Los primeros alumnos se acercaban al final del Bachillerato y querían que se pudiera estudiar Magisterio en el pueblo. Una de las firmas era la de Carmen Afonso Armas, la profesora que recordaba las salidas a las cinco de la mañana para llegar a los exámenes. El pleno encargó a Hacienda que buscara sitio para la ampliación en el presupuesto de 1959.',
    'El curso 1958–1959 trajo diez alumnos de Magisterio, según el recuento de Francisco Suárez Moreno. En el Ayuntamiento había dos salas separadas por un patio. Cuando faltaba sitio, daban la clase al aire libre. Al otro lado de las paredes, los funcionarios protestaban por el ruido.',
    'En 1962, una nueva memoria sobre las cuentas del colegio llegó a la comisión municipal. La firmaba Francisco León Herrera como director administrativo. Habían pasado ocho años desde que compartió con el primer director aquel jurado de fotografía.'
  ]);
  const becas=historiaDe('becasAldea');
  const libroColegio='https://mdc.ulpgc.es/files/original/93ab10e57acb40e53ec9c63d7a4bea1f44e43537.pdf#page=';
  documento('cursoMagisterio58','becasAldea','javier','registro','La Aldea · 1958–1959','Diez alumnos de Magisterio y un patio de colegio','Francisco Suárez Moreno · El Colegio Libre Adoptado · 2004 · pág. 71','El autor sitúa los primeros estudios de Magisterio en el curso 1958–1959. Describe las dos salas del Ayuntamiento, el patio y las quejas por el bullicio.',libroColegio+'68');
  documento('profesColegio60','becasAldea','javier','registro','La Aldea · 7 sep 1960','Los cuatro profesores de La Palmilla','Francisco Suárez Moreno · El Colegio Libre Adoptado · 2004 · págs. 172–173','El apéndice transcribe los nombres y los dos apellidos de los cuatro profesores que en 1960 ofrecieron el colegio al Ayuntamiento.',libroColegio+'169');
  const colegioActas=paginasDeActas('becasAldea',[
    [35537,223,'colegio-distancia-1954','colegioDistancia54','javier','La Aldea · 18 jun 1954','El coste de vivir lejos de casa','Sesión extraordinaria del 18 de junio. La exposición de motivos detalla las dificultades de estudiar fuera de La Aldea.'],
    [35537,224,'colegio-director-1954','colegioEscuela54','javier','La Aldea · 18 jun 1954','La enseñanza libre y el director','El colegio municipal ofrecería estudios de Bachillerato y Comercio. El segundo punto nombra director al licenciado Juan J. Sosa Suárez.'],
    [35537,225,'colegio-votacion-1954','colegioVotacion54','javier','La Aldea · 18 jun 1954','La matrícula y los libros','La relación de gastos continúa en el folio 110. El pleno aprueba por unanimidad la propuesta.'],
    [35537,256,'colegio-fotos-1954','colegioFotos54','javier','La Aldea · 6 sep 1954','El jurado de las fotografías de las fiestas','El acuerdo nombra a Juan J. Sosa Suárez, Francisco León Herrera y Federico Rodríguez Gil. Las fotos del primer premio quedarían en el Ayuntamiento.'],
    [35537,314,'colegio-suspension-1955','colegioSuspende55','javier','La Aldea · 1 sep 1955','Se suspende el dinero para las becas','El pleno acuerda suspender las aportaciones a la academia de Juan Sosa Suárez para becas de enseñanza media. Quedaba por hablar de los gastos de profesorado y limpieza.'],
    [35537,321,'colegio-presupuesto-1955','colegioPresupuesto55','javier','La Aldea · 6 oct 1955','Una nota al final del acta','El secretario añadió el acuerdo de consignar doce mil pesetas en el presupuesto de 1956 para la academia.'],
    [35537,322,'colegio-presupuesto-fin-1955','colegioPartida55','javier','La Aldea · 6 oct 1955','El destino de la subvención','La nota termina al dorso. La corporación se reservaba el modo de disponer de la subvención.'],
    [35537,356,'colegio-pago-1956','colegioPago56','javier','La Aldea · 5 abr 1956','Tres mil pesetas para el primer trimestre','El Ayuntamiento acordó abonar la cuarta parte de la subvención anual a la Academia Sagrado Corazón de Jesús.'],
    [35538,64,'colegio-claustro-1958','colegioClaustro58','javier','La Aldea · 7 mar 1958','Una carta de cuatro profesores','El escrito del 22 de enero lo firman Federico Rodríguez Gil, Francisco León Herrera, María Castellano Saavedra y Carmen Afonso Armas.'],
    [35538,65,'colegio-magisterio-1958','colegioMagisterio58','javier','La Aldea · 7 mar 1958','Una propuesta para estudiar Magisterio','Se encargó a la comisión de Hacienda estudiar la posibilidad de elevar la subvención en 1959. El acuerdo se refiere a la financiación de la propuesta.'],
    [35538,320,'colegio-1962','colegioMemoria62','javier','La Aldea · 7 sep 1962','Las cuentas del colegio en 1962','En una memoria sobre la situación del colegio, Francisco León Herrera figura como director administrativo del Sagrado Corazón de Jesús.']
  ]);
  const seisBecas=otroDetalle(colegioActas.colegioEscuela54,'colegio-becas-1954','Seis becas renovables de mil pesetas cada una. Cuatro se reservaban a niños y dos a niñas. El acuerdo no dice quién las obtuvo.');
  otroDetalle(colegioActas.colegioEscuela54,'colegio-precio-1954','Había que alcanzar al menos la calificación de notable. Debajo se fija la mensualidad de preparatorio y primer curso en cien pesetas.');
  becas.piezas={1:['colegio-distancia-1954','colegio-director-1954'],2:['colegio-becas-1954','colegio-precio-1954','colegio-votacion-1954'],3:['colegio-fotos-1954'],4:['colegio-suspension-1955','colegio-presupuesto-1955','colegio-presupuesto-fin-1955'],5:['colegio-pago-1956'],6:['colegio-claustro-1958','colegio-magisterio-1958'],8:['colegio-1962']};
  becas.acceso='colegioEscuela54';
  recorteEnAlbum(seisBecas,becas.id,'El acuerdo de las seis becas','18 de junio de 1954','Punto cuarto · libro 28');
  recorteEnAlbum(colegioActas.colegioClaustro58,becas.id,'Los profesores que pidieron ampliar los estudios','7 de marzo de 1958','Libro 29 · imagen 64');
  vincularHistoria('javier',['becasAldea']);
  vincularHistoria('becasAldea',['javier','planoBibiano','aulaTasarte']);
  historiaDe('javier').fuentes.push('colegioDistancia54','colegioEscuela54','colegioMagisterio58');
  hito(1954,0,'Seis becas para el nuevo colegio','El Ayuntamiento proyectó una academia de enseñanza libre. En la primera promoción estudió Javier León Sosa.','javier','aldea','colegioEscuela54','colegio-becas-1954','Contexto escolar');
  Object.assign(archivo.hitos.at(-1),{historia:becas.id,otras:['colegioDistancia54','javierPromocion']});
  hito(1958,0,'Los profesores piden clases de Magisterio','Cuatro docentes del Sagrado Corazón propusieron ampliar los estudios. El 7 de marzo se acordó estudiar su financiación.','javier','aldea','colegioClaustro58','colegio-claustro-1958','Contexto escolar');
  Object.assign(archivo.hitos.at(-1),{historia:becas.id,otras:['colegioMagisterio58','cursoMagisterio58']});

  // El programa municipal identifica al alcalde a través de su esposa. Los
  // asientos de otros gestores solo traen sus nombres y mantienen su reserva.
  relato('abastosPaco','Las cuentas de don Paco','San Nicolás y Las Palmas · 1941–1944',
    'juan-alcalde-la-aldea-1947','paco ana pedroO bebito','orquestas testimonio pozos47',[
    'En la caja del Ayuntamiento había setenta y siete pesetas con treinta y cinco céntimos. Las contaron el 24 de febrero de 1941, el día en que Francisco Ramos León volvió a tomar posesión de la Alcaldía de San Nicolás. Antes de hacerse cargo de la administración, pidió la lista de quienes debían dinero al Ayuntamiento y de aquellos a quienes el Ayuntamiento debía pagar.',
    'En casa lo llamaban don Paco. El cronista Francisco Suárez Moreno identifica al alcalde por el nombre de su mujer, Ana María Barrionuevo Roig, la profesora de música que había venido de La Habana. El libro de actas conserva el pequeño arqueo del día de su regreso al Ayuntamiento.',
    'En junio se constituyó la comisión gestora. Juan León Martín fue elegido primer teniente de alcalde. Entre los vocales se lee Pedro Sánchez Ojeda, el nombre y los dos apellidos del hermano de Bibiano. En el margen del acta de julio de 1943 vuelven a aparecer los tres.',
    'Ese verano les tocó organizar los seguros sociales de los trabajadores del campo. El 4 de julio la comisión nombró para ese trabajo a Francisco Ramos Barrionuevo, que ya había sido corresponsal local de la Obra Sindical de Previsión Social. En la familia de don Paco y Ana María había un Francisco Ramos Barrionuevo, Bebito. La página menciona el oficio del corresponsal y guarda silencio sobre quiénes eran sus padres.',
    'Tres meses después, el 3 de octubre, el alcalde pidió que la gratificación se abonara a Gregorio León García. Era quien se había hecho cargo del trabajo. El acuerdo de julio y el de octubre cuentan dos momentos distintos de una misma historia.',
    'Aquel día se discutió también qué hacer con los jornaleros que se habían quedado sin trabajo en la carretera. A propuesta de Juan León Martín, se encomendó al alcalde que viajase a Santa Cruz de Tenerife para exponer la situación al capitán general. Al pie del acuerdo se ven las dos firmas.',
    'El verano siguiente fue Juan León Martín quien presidió la sesión del 2 de julio como alcalde accidental. Llevaba preparadas las cuentas de los viajes de don Paco a Las Palmas. Desde marzo de 1941 el alcalde se ocupaba también de los abastos del pueblo.',
    'Quince o veinte días de cada mes los pasaba en la capital. Tenía que conseguir la mercancía y hacerla llegar a La Aldea. Los mayoristas pedían dinero por adelantado. Don Paco negociaba el crédito para poder retirar los pedidos pagando en el acto alrededor de la mitad.',
    'Juan León Martín hizo la cuenta de los treinta y cuatro meses que iban de marzo de 1941 a diciembre de 1943. Calculó 550 pesetas al mes por viajes y estancia. Salían 18.700 pesetas. Descontó las 4.925 que don Paco había recibido en distintos pagos. Quedaban 13.775 pesetas que el delegado había adelantado de su bolsillo.',
    'La corporación aceptó la propuesta por unanimidad. En el libro quedó escrita la cantidad que se reconocía a don Paco. La última hoja lleva la firma de Juan León Martín, el mismo que tres años antes había sido elegido primer teniente de alcalde.'
  ]);
  const abastos=historiaDe('abastosPaco');
  const fondosPaco=paginasDeActas('abastosPaco',[
    [35535,123,'paco-reintegro-1941','reintegroPaco41','paco','San Nicolás · 24 feb 1941','El regreso de Francisco Ramos León a la Alcaldía','El 24 de febrero el primer teniente de alcalde vuelve a la Alcaldía. Pide que le indiquen el estado de la administración.'],
    [35535,124,'paco-caja-1941','cajaPaco41','paco','San Nicolás · 24 feb 1941','El dinero de la caja','Al hacer el recuento constan 77 pesetas y 35 céntimos en efectivo. El alcalde entrante figura con el nombre de Francisco Ramos León.'],
    [35535,137,'paco-gestora-1941','gestoraPaco41','paco pedroO','San Nicolás · 8 jun 1941','Francisco Ramos León y la nueva gestora','En la relación de los gestores se lee Pedro Sánchez Ojeda. El acta da el cargo y los apellidos, pero omite su filiación.',porIdentificar],
    [35535,138,'paco-teniente-1941','tenientePaco41','paco','San Nicolás · 8 jun 1941','Juan León Martín, primer teniente de alcalde','La nueva comisión eligió por unanimidad al teniente de alcalde y al síndico.'],
    [35535,252,'paco-pedro-sanchez-1943','julioPaco43','paco pedroO','San Nicolás · 4 jul 1943','Tres nombres al margen de la sesión de julio','Francisco Ramos León preside la comisión. Juan León Martín encabeza a los gestores y Pedro Sánchez Ojeda cierra la lista.',porIdentificar],
    [35535,254,'ramos-prevision-1943','ramosSeguro43','paco bebito','San Nicolás · 4 jul 1943','El corresponsal de la Obra Sindical de Previsión Social','Figura el nombre completo de Francisco Ramos Barrionuevo. La similitud con el nombre del hijo de don Paco abre una pregunta sobre la ocupación de Bebito.',porIdentificar],
    [35535,267,'paco-octubre-1943','octubrePaco43','paco pedroO','San Nicolás · 3 oct 1943','La sesión del 3 de octubre','Francisco Ramos León preside la sesión. La nómina de gestores vuelve a incluir a Juan León Martín y Pedro Sánchez Ojeda.',porIdentificar],
    [35535,268,'ramos-relevo-1943','relevoSeguro43','paco bebito','San Nicolás · 3 oct 1943','Quién se hizo cargo de los seguros agrícolas','El alcalde recuerda el nombramiento de julio de Francisco Ramos Barrionuevo para el régimen especial de seguros sociales en la agricultura.',porIdentificar],
    [35535,269,'paco-falta-trabajo-1943','carreteraParada43','paco','San Nicolás · 3 oct 1943','La carretera se queda sin trabajo','El gestor Juan León Martín expone la situación de los obreros ante la paralización de los trabajos de la carretera.'],
    [35535,270,'paco-santa-cruz-1943','viajePaco43','paco','San Nicolás · 3 oct 1943','Una audiencia en Santa Cruz de Tenerife','El pleno encarga a Francisco Ramos León solicitar la intervención del capitán general. El acuerdo incluye otras necesidades, entre ellas un embalse.'],
    [35535,315,'abastos-titular-1944','abastosJulio44','paco','San Nicolás · 2 jul 1944','Una sesión presidida por Juan León Martín','El alcalde accidental abre la sesión del domingo 2 de julio de 1944.'],
    [35535,316,'abastos-quince-dias-1944','abastosCapital44','paco','San Nicolás · 2 jul 1944','Entre quince y veinte días en Las Palmas','El delegado compraba los artículos, organizaba el envío y negociaba el crédito de los mayoristas. El acuerdo explica por qué las estancias eran tan largas.'],
    [35535,317,'abastos-meses-1944','abastosMeses44','paco','San Nicolás · 2 jul 1944','Treinta y cuatro meses de gestión','Francisco Ramos León ejerció como delegado sin remuneración. Aquí se delimita el periodo que se liquida, de marzo de 1941 a diciembre de 1943.'],
    [35535,318,'abastos-cuentas-1944','abastosCuentas44','paco','San Nicolás · 2 jul 1944','La cuenta de las 13.775 pesetas','El acta propone una compensación de 550 pesetas al mes. A las 18.700 pesetas resultantes se restan 4.925 ya entregadas.'],
    [35535,319,'abastos-votacion-1944','abastosAcuerdo44','paco','San Nicolás · 2 jul 1944','Se aprueba el reintegro','Los vocales respaldan por unanimidad la propuesta de compensar los gastos del delegado de Abastecimientos. El acta documenta el acuerdo de pago.'],
    [35535,320,'abastos-votos-1944','abastosFirma44','paco','San Nicolás · 2 jul 1944','El cierre de la sesión','La decisión pasa a votación y, al terminar la sesión, firman el alcalde accidental y los vocales.']
  ]);
  otroDetalle(fondosPaco.relevoSeguro43,'ramos-gratificacion-1943','La gratificación se propone para Gregorio León García, que había asumido el trabajo.');
  otroDetalle(fondosPaco.viajePaco43,'paco-firmas-1943','A la derecha, la firma de Juan León Martín junto a la rúbrica del alcalde.');
  enPortada(abastos,fondosPaco.cajaPaco41,'El dinero que encontró don Paco en la caja','24 de febrero de 1941','Folio 118');
  recorteEnAlbum(fondosPaco.abastosCuentas44,abastos.id,'Las cuentas de los abastos','2 de julio de 1944','Folio 312');
  abastos.acceso='abastosCapital44';
  abastos.juntoAlParrafo={2:'juan-alcalde-la-aldea-1947'};
  abastos.piezas={1:['paco-reintegro-1941'],2:['paco-gestora-1941','paco-teniente-1941'],3:['paco-pedro-sanchez-1943','ramos-prevision-1943'],4:['paco-octubre-1943','ramos-relevo-1943','ramos-gratificacion-1943'],5:['paco-falta-trabajo-1943','paco-santa-cruz-1943','paco-firmas-1943'],6:['abastos-titular-1944'],7:['abastos-quince-dias-1944'],8:['abastos-meses-1944','abastos-cuentas-1944'],9:['abastos-votacion-1944','abastos-votos-1944']};
  P.paco.biografia+=' Desde marzo de 1941 se ocupó de abastecer a La Aldea. El Ayuntamiento dejó escrito que pasaba entre quince y veinte días al mes en Las Palmas para comprar la mercancía y organizar su envío.';
  const donPacoCalle=historiaDe('callePaco');
  donPacoCalle.parrafos[5]='Volvió a La Aldea con Ana María Barrionuevo Roig y sus tres hijos mayores. Allí presidió La Sociedad. En el programa de las fiestas de 2025, el cronista identifica al alcalde don Paco Ramos como marido de la profesora de música Ana María Barrionuevo Roig. Las actas de 1941 y 1944 dan el nombre completo del alcalde, Francisco Ramos León.';
  donPacoCalle.fuentes.push('reintegroPaco41','abastosMeses44');
  for(const id of ['callePaco','gestora36','planoBibiano','regreso'])vincularHistoria(id,[abastos.id]);
  vincularHistoria(abastos.id,['callePaco','gestora36','planoBibiano','regreso']);
  for(const [anio,tit,pie,ref,otras,fotoId] of [
    [1941,'El arqueo de don Paco','El 24 de febrero, al volver a la Alcaldía, Francisco Ramos León recibió 77,35 pesetas en efectivo.','cajaPaco41',['reintegroPaco41','orquestas'],'paco-caja-1941'],
    [1943,'Los jornaleros de la carretera','El 3 de octubre se pidió al alcalde que viajase a Tenerife para explicar la situación de los obreros de la carretera.','viajePaco43',['carreteraParada43','octubrePaco43'],'epoca11'],
    [1944,'Los viajes del delegado de Abastecimientos','El Ayuntamiento acordó compensar los gastos de los viajes de don Paco a Las Palmas entre 1941 y 1943.','abastosCuentas44',['abastosCapital44','abastosAcuerdo44'],'abastos-cuentas-1944']
  ]){
    hito(anio,0,tit,pie,'paco','aldea',ref,fotoId,'Documento');
    Object.assign(archivo.hitos.at(-1),{historia:abastos.id,otras});
  }

  relato('camionTasarte','El camión que llegó por mar','De La Aldea a Mogán · 1925–1957',
    'dodge-tasarte-1950 veneguera-platanos-1925 veneguera-camioneta-1930 camino-juncal-linagua veneguera-barco tasartico-1954 tasarte-cruz-1954 guy-veneguera',
    'paco juanRios','tasarteMemoria orquestas',[
    'En la matrícula se lee GC-3020. Un perro se ha sentado delante del radiador. A su lado, cinco personas posan con el Dodge de Juan Julián Ramírez. El primer vehículo que llegó a Tasarte, en 1950, tuvo que desembarcar en una playa de piedras.',
    'Un cuarto de siglo antes, en Veneguera, un fotógrafo se había acercado hasta la misma orilla. Unos hombres caminaban dentro del agua con las cajas de plátanos al hombro. Esperaba una lancha. El barco en el que iba a viajar la fruta no podía acercarse tanto a tierra.',
    'En los valles había vehículos mucho antes de que estuvieran unidos por carretera. El álbum de David J. Leacock guarda una camioneta en Veneguera hacia 1930. Para ir de un valle a otro por tierra se seguían usando los caminos de herradura.',
    'Por mar viajaban también las cosechas de Tasarte y Tasartico. Son los dos nombres que recuerda Diego al hablar de las escuelas donde pudo enseñar su abuelo paterno, Juan Ríos Martín. En los papeles de la época, la escuela del pueblo de Tasarte y el solar para construir otra en la playa aparecen en expedientes distintos.',
    'La Comunidad de Veneguera tenía su propio barco, el Veneguera. La motonave sacaba los productos del valle y hacía viajes comerciales entre Canarias y la costa de África. En tierra, las obras de la carretera se acercaban a su fin.',
    'El jueves 30 de septiembre de 1954, a las tres de la tarde, la comitiva salió del cruce de La Ladera. Con el gobernador civil y el presidente del Cabildo iba Francisco Ramos León, el alcalde de La Aldea y hermano de Faustina. Se inauguraba el tramo de la C-810 que llegaba hasta Mogán.',
    'Al pasar por la degollada de Tasartico, los vecinos salieron a pedir un enlace que bajara hasta sus casas. Los de Tasarte se habían preparado. En La Era Grande tendieron una cinta que obligó a los coches a detenerse. La nueva carretera pasaba por lo alto y a ellos les faltaba la bajada.',
    'En la fotografía de la degollada de Tasarte todavía se ve la cruz junto al paso. Allí descansaban los cortejos fúnebres. Los enlaces con los valles se abrieron en los años siguientes, entre 1955 y 1957, con pendientes fuertes y curvas muy cerradas.',
    'El camión número 23 de la flota de Quintana y Veneguera ocupaba casi todo el ancho de la pista. En la última foto está vencido sobre un costado. Entre los hombres que han acudido a ayudar y la caja del camión apenas queda sitio para pasar.'
  ]);
  const camion=historiaDe('camionTasarte');
  const revistaCarretera='Francisco Suárez Moreno y Claudio Moreno Medina · El Pajar, n.º 37 · diciembre de 2023 · pág. ';
  const carreteraBase='https://veda.bbtk.ull.es/pdf.raw?lang=es&page=';
  for(const [pagina,ref,tit,pie,lugar] of [
    [164,'carrIntroduccion','Cómo se comunicaban los tres valles','Introducción al estudio de la C-810. La primera fotografía muestra una camioneta en Veneguera hacia 1930.','Veneguera'],
    [165,'carrJuncal','Un camino de herradura en Linagua','La imagen del camino de El Juncal permite apreciar la anchura del paso y el trabajo de la piedra.','Linagua'],
    [168,'carrMar','De la playa a la cubierta','Las dos fotografías muestran formas de embarcar la cosecha de Veneguera con unos veinticinco años de diferencia.','Veneguera'],
    [171,'carrCruces','Las dos degolladas en 1954','Las fotos 9 y 10 permiten distinguir los cruces de Tasartico y Tasarte. Los autores explican cuándo se abrieron los ramales de acceso a los núcleos del interior.','Tasartico y Tasarte'],
    [172,'carrCamiones','El Dodge de Juan Julián Ramírez y el camión de Veneguera','El pie de la foto 11 identifica el vehículo por la matrícula, da el nombre del propietario y fecha la llegada a Tasarte en 1950. La imagen 12 muestra un accidente en la carretera.','Tasarte y Veneguera']
  ])documento(ref,camion.id,'paco juanRios','foto',lugar,tit,revistaCarretera+pagina+' · Hemeroteca ULL',pie,carreteraBase+pagina+'&query=id%3A0005998359&view=hemeroteca');
  const fotosCamino=[
    ['veneguera-camioneta-1930','carrIntroduccion','164 · fig. 1','Una camioneta en Veneguera','Hacia 1930','Álbum de David J. Leacock','Un grupo posa junto a la camioneta. Todavía faltaban más de veinte años para la apertura de la carretera entre La Aldea y Mogán.'],
    ['camino-juncal-linagua','carrJuncal','165 · fig. 2','De El Juncal a La Aldea por Linagua','Sin fecha','Archivo de Francisco Suárez Moreno y Claudio Moreno Medina','El camino por Pajonales y Linagua salva un desnivel entre rocas con tramos empedrados.','Del lugar'],
    ['veneguera-platanos-1925','carrMar','168 · fig. 5','Los huacales de plátanos, a hombros','Hacia 1925','Álbum de Charles Fenoulhet · familia Rodríguez Mendoza','Desde la costa de Veneguera, los hombres llevan las cajas hasta la lancha. La lancha acercaba la carga al barco que esperaba mar adentro.'],
    ['veneguera-barco','carrMar','168 · fig. 6','La motonave Veneguera','Hacia 1950–1955','Archivo del Ayuntamiento de Mogán','El barco de 65 toneladas de la Comunidad de Veneguera transportaba la producción agrícola del valle.'],
    ['tasartico-1954','carrCruces','171 · fig. 9','El cartel de la degollada de Tasartico','1954','Archivo de Fotografía Histórica de Canarias · FEDAC','En este cruce coincidían sendas de pastores, peatones y trabajadores del monte. En la fotografía se distingue el cartel de la degollada.'],
    ['tasarte-cruz-1954','carrCruces','171 · fig. 10','La cruz de la degollada de Tasarte','1954','Archivo de Fotografía Histórica de Canarias · FEDAC','El camino de Tasarte y el que subía al pinar se encontraban aquí. Al borde de la nueva carretera quedó la cruz donde descansaban los cortejos.'],
    ['dodge-tasarte-1950','carrCamiones','172 · fig. 11','El Dodge de Juan Julián Ramírez','1950','Archivo de la familia Ramírez · Tasarte','La familia Ramírez conservó esta fotografía del GC-3020. El pie de la revista cuenta que el primer vehículo de Tasarte llegó por la playa.'],
    ['guy-veneguera','carrCamiones','172 · fig. 12','El camión número 23 en la C-810','Sin fecha','Archivo del autor · El Pajar','El camión de la marca Guy, de la flota de Quintana y Veneguera, quedó inclinado sobre la cuneta.']
  ];
  for(const [id,ref,pag,tit,fecha,autor,nota,tipo] of fotosCamino)
    imagenPublicada(id+'.jpg',ref,'Pág. '+pag,camion.id,tit,fecha,autor,nota,tipo);
  camion.juntoAlParrafo={2:'veneguera-camioneta-1930',3:'camino-juncal-linagua',4:'veneguera-barco',6:'tasartico-1954',7:'tasarte-cruz-1954',8:'guy-veneguera'};
  const inauguracion=prensaAbierta(camion.id,[
    ['0005998359',170,'paco-mogan-1954','carrPaco54','paco juanRios','La Ladera · 30 sep 1954','Don Paco en el cruce de La Ladera',revistaCarretera+'170','Los autores identifican al alcalde Francisco Ramos León en la inauguración. En la columna siguiente cuentan cómo los vecinos de Tasarte detuvieron a la comitiva.']
  ]);
  camion.acceso='carrCamiones';
  camion.piezas={5:['paco-mogan-1954']};
  recorteEnAlbum(inauguracion.carrPaco54,camion.id,'La salida de La Ladera','30 de septiembre de 1954','El Pajar · pág. 170');
  historiaDe('aulaTasarte').fuentes.push('carrCruces','carrCamiones');
  camion.fuentes.push('dosAulas52','playaTasarte57');
  donPacoCalle.fuentes.push('carrPaco54');
  for(const id of ['tasartico-1954','tasarte-cruz-1954','dodge-tasarte-1950'])P.juanRios.fotos.push(id);
  P.paco.fotos.push(...fotosCamino.map(([id])=>id));
  P.paco.biografia+=' El 30 de septiembre de 1954 acompañó a la comitiva que inauguró la carretera de La Aldea a Mogán desde el cruce de La Ladera.';
  for(const id of ['aulaTasarte','callePaco','abastosPaco','cartero','linagua'])vincularHistoria(id,[camion.id]);
  vincularHistoria(camion.id,['callePaco','abastosPaco','aulaTasarte','cartero','linagua']);
  hito(1950,0,'El primer vehículo de Tasarte','El Dodge de Juan Julián Ramírez llegó por mar. La imagen del camión se conserva en el álbum de la familia Ramírez.','juanRios','aldea','carrCamiones','dodge-tasarte-1950','Contexto histórico');
  Object.assign(archivo.hitos.at(-1),{historia:camion.id,otras:['carrMar']});
  hito(1954,0,'Don Paco y la carretera a Mogán','El alcalde salió de La Ladera con la comitiva. En Tasartico y en Tasarte los vecinos pidieron abrir las bajadas a los pueblos.','paco','aldea','carrPaco54','tasartico-1954','Documento');
  Object.assign(archivo.hitos.at(-1),{historia:camion.id,otras:['carrCruces','orquestas']});

  const cuervoPaco=prensaAbierta('callePaco',[
    ['0005995130',120,'paco-cuervo-zamora','cuervoPaco','paco','Guguy · tradición oral','El cuervo de Zamora y el alcalde','Alumnado del IES San Nicolás de Tolentino · Siete historias de antes · El Pajar, n.º 11 · marzo de 2002 · pág. 120','Carmen Ramos contó la leyenda al alumnado de segundo de ESO. En su relato llama alcalde a don Paco Ramos y sitúa el episodio a comienzos del siglo XX, sin precisar el año.',true]
  ]);
  donPacoCalle.parrafos.push('Hay un don Paco Ramos que también se cuela en los cuentos de Los Espinos. Carmen Ramos contó a los escolares del instituto que, en Guguy, un cuervo custodiaba el dinero de un inglés. Un día salieron varios vecinos, con el alcalde entre ellos, dispuestos a acabar con el animal. El día estaba en calma hasta que un remolino levantó las aulagas. Volvieron todos a La Aldea sin disparar un tiro. Así quedó la leyenda en la revista que la publicó en 2002.');
  donPacoCalle.piezas={[donPacoCalle.parrafos.length-1]:[cuervoPaco.cuervoPaco.fichero]};

  // Las dos panorámicas están en sentidos opuestos en la propia fototeca.
  // El visor puede invertir una vista, conservando los cinco ficheros originales.
  relato('espejoCharco','El bastón que cambió de orilla','Cinco copias de Luis Ojeda Pérez · hacia 1900',
    'fedac-charco-089790 fedac-charco-089791 fedac-charco-020473 fedac-charco-020470 fedac-charco-020472',
    'antonioS bibiano','charcoTresEpocas alumno',[
    'Los que esperan el comienzo de la pesca están vestidos y de pie, formando una fila que bordea El Charco. En otra instantánea ya se han metido en el agua. La fotografía que abre esta historia recoge ese segundo momento de la fiesta. La hizo Luis Ojeda Pérez hacia 1900.',
    'Entre las copias del Archivo de Fotografía Histórica de Canarias hay dos panorámicas que a primera vista podrían haberse tomado desde puntos opuestos. Para orientarse basta con buscar un bastón. En una imagen asoma a la izquierda, en la otra a la derecha.',
    'Al poner las dos vistas en el mismo sentido coinciden la silueta de las cumbres, el paraguas, el bastón y hasta la figura del niño que está en el agua. El pliegue que cruza el centro del cartón también cae en el mismo lugar. Lo que cambia de lado es la imagen entera.',
    'El archivo conserva además dos vistas más cerradas. En una, el niño queda en primer plano, separado de la gente de la orilla. En la otra, el bastón apunta hacia el centro de la charca y por encima de las cabezas se distingue una sombrilla oscura.',
    'Aquel lugar servía para más cosas que para pescar una vez al año. En diciembre de 1919, al defenderlo en el Ayuntamiento, un concejal habló de los animales que acudían a beber y de los vecinos que aprovechaban el agua. Temía que una captación cercana dejara seco El Charco. El pleno acordó presentar una protesta.',
    'El verano siguiente, los niños que llevaron la burra hasta allí buscaban hierba. Iba con ellos Antonio Sánchez, hermano de Bibiano. Las fotografías de la fiesta son de unos veinte años antes de aquella tarde de agosto de 1920.'
  ]);
  const espejoCharco=historiaDe('espejoCharco');
  const fichasDeCharco={"089791":"https://www.fotosantiguascanarias.org/oaistore/opac/ficha.php?informatico=00083539MO&suposi=6&codopac=OP003&idpag=1427077840","020473":"https://www.fotosantiguascanarias.org/oaistore/opac/ficha.php?informatico=00020463MO&suposi=7&codopac=OP003&idpag=1427077840","020472":"https://www.fotosantiguascanarias.org/oaistore/opac/ficha.php?informatico=00020462MO&suposi=8&codopac=OP003&idpag=1427077840","089790":"https://www.fotosantiguascanarias.org/oaistore/opac/ficha.php?informatico=00083716MO&suposi=9&codopac=OP003&idpag=1427077840","020470":"https://www.fotosantiguascanarias.org/oaistore/opac/ficha.php?informatico=00020460MO&suposi=13&codopac=OP003&idpag=1427077840"};
  for(const [numero,tit,coleccion,soporte,pie] of [
    ['089791','El Charco con el bastón a la izquierda','José A. Pérez Cruz','Albúmina sobre papel montada en cartón, 15,5 × 34,5 cm','El cartón conserva una junta vertical. El bastón entra en la escena por la izquierda y el niño queda a la derecha del centro.'],
    ['020473','El Charco con el bastón a la derecha','FEDAC','Gelatina sobre papel','La panorámica está invertida respecto a la copia 089791. El niño queda a la izquierda y el bastón a la derecha.'],
    ['020470','El niño en el agua','FEDAC','Gelatina sobre papel, 22 × 35 cm','La línea del agua separa al niño de la fila de espectadores de la orilla.'],
    ['020472','El bastón y la sombrilla','FEDAC','Gelatina sobre papel','En primer plano una persona sostiene un largo bastón. Al fondo se ve una sombrilla oscura.'],
    ['089790','La pesca en plena fiesta','José A. Pérez Cruz','Albúmina sobre papel montada en cartón, 16 × 21 cm','Varios grupos pescan dentro del agua. Esta escena es diferente de la que muestran las dos panorámicas.']
  ]){
    const ref='ojedaCharco'+numero,id='fedac-charco-'+numero;
    documento(ref,espejoCharco.id,'antonioS bibiano','foto','El Charco · hacia 1900',tit,
      'Archivo de Fotografía Histórica de Canarias · n.º '+numero+' · colección '+coleccion,soporte+'. '+pie,fichasDeCharco[numero]);
    imagenPublicada(id+'.jpg',ref,'Ficha '+numero,espejoCharco.id,tit,'Hacia 1900','Luis Ojeda Pérez · colección '+coleccion,pie);
    P.antonioS.fotos.push(id);
  }
  espejoCharco.compararFotos={posicion:1,fotos:['fedac-charco-089791','fedac-charco-020473'],titulo:'Las dos panorámicas',control:'Ver la segunda en espejo',nota:'Al ampliar se abre la copia tal como la conserva la fototeca.'};
  espejoCharco.ilustraciones=['fedac-charco-020470','fedac-charco-020472'];
  const protestaCharco=paginasDeActas(espejoCharco.id,[
    [35561,20,'aguas-charco-1919','alegacionCharco19','antonioS bibiano','San Nicolás · 14 dic 1919','El peligro de perder El Charco','El concejal Francisco Bautista Álamo advirtió de las consecuencias que podía tener para El Charco la petición de alumbramiento de aguas.'],
    [35561,21,'aguas-protesta-1919','protestaCharco19','antonioS bibiano','San Nicolás · 14 dic 1919','Una fiesta y un abrevadero','La protesta recordaba el uso del agua por los vecinos y los animales, además de la fiesta del patrono. El Ayuntamiento decidió remitir el acuerdo al delegado del Gobierno.']
  ]);
  espejoCharco.acceso='ojedaCharco089791';
  espejoCharco.piezas={4:['aguas-charco-1919','aguas-protesta-1919']};
  recorteEnAlbum(protestaCharco.protestaCharco19,'espejoCharco','La defensa de El Charco','14 de diciembre de 1919','Libro 16 · pág. 338');
  P.bibiano.fotos.push('fedac-charco-089791');
  hito(1919,0,'Los vecinos defienden El Charco','El 14 de diciembre el pleno acordó protestar por una captación de agua que podía dejar a los vecinos sin la charca.','antonioS bibiano','aldea','protestaCharco19','fedac-charco-089791','Contexto histórico');
  Object.assign(archivo.hitos.at(-1),{historia:espejoCharco.id,otras:['alegacionCharco19','ojedaCharco089791']});
  const hermanoAntonio=historiaDe('antonioCharco');
  const libroDefunciones=paginasDeActas(hermanoAntonio.id,[
    [35560,280,'defunciones-libro-1918','libroCivil18','antonioS','San Nicolás · 20 oct 1918','Un libro para las defunciones de San Nicolás','El Juzgado Municipal pidió un libro para inscribir las defunciones en el Registro Civil. El oficio era del día 18 de octubre.'],
    [35560,281,'defunciones-pago-1918','libroPrecio18','antonioS','San Nicolás · 20 oct 1918','Dieciséis pesetas y ochenta céntimos','Al no figurar una partida específica, los concejales acordaron librar el importe del libro con cargo a imprevistos.'],
    [35561,52,'pleno-antes-antonio','charcoAgosto08','antonioS','San Nicolás · 8 ago 1920','El domingo anterior al accidente','El libro de plenos de San Nicolás sitúa esta sesión dos días antes de la fecha dada por el cronista.'],
    [35561,53,'pleno-despues-antonio','charcoAgosto15','antonioS','San Nicolás · 15 y 22 ago 1920','Los dos domingos siguientes','En la hoja están las sesiones del 15 y del 22 de agosto. La del 15 termina tras la lectura y aprobación del acta anterior.'],
    [35561,54,'pleno-fin-agosto-1920','charcoAgosto29','antonioS','San Nicolás · 29 ago 1920','El cierre del mes','La sesión del último domingo de agosto no menciona el accidente de Antonio. Estas actas son de plenos municipales. Las defunciones se inscribían en un libro distinto.']
  ]);
  hermanoAntonio.parrafos.push(
    'Casi dos años antes del accidente, en octubre de 1918, el Juzgado Municipal pidió al Ayuntamiento un libro para el Registro Civil. Costaba dieciséis pesetas y ochenta céntimos. Los concejales acordaron pagarlo con el dinero de los imprevistos.',
    'El 10 de agosto de 1920 fue martes. El domingo anterior, el 8, los concejales se habían reunido. Volvieron el 15. El secretario leyó el acta de la sesión anterior, se aprobó y se levantó la sesión sin más asuntos. Los cuatro plenos de aquel agosto guardan silencio sobre el accidente.',
    'Otro camino sale de La Aldea hacia Guía. Suárez Moreno cuenta que, cuando era necesaria una autopsia, durante años hubo que hacer el traslado a la cabecera del partido judicial. En 1905, tras el accidente de un trabajador en Guguy, quedaron dos asientos en Guía. El cronista da el tomo del Registro Civil y el de la parroquia de Santa María.',
    'El cambio llegó en 1929, cuando los médicos pudieron realizar esas diligencias en La Aldea. Para saber dónde se inscribió la muerte de Antonio en 1920 hay, por tanto, un segundo lugar donde mirar. De aquel niño todavía falta la partida.');
  for(const [pag,nom,ref,tit,pie] of [
    [227,'defunciones-guia-1905','casoGuia05','El Registro Civil y la parroquia de Guía','La nota 12 remite al tomo XXIII, folio 47 vuelto de la sección tercera del Registro de Guía y al tomo XI de defunciones de Santa María. Es el caso de 1905, distinto del de Antonio.'],
    [229,'traslados-guia','antesForense29','Los traslados por caminos de herradura','Al terminar la página 227 comienza el apartado sobre los cambios en la práctica forense.'],
    [230,'forense-1929','forenseGuia29','El cambio de 1929','La fecha se lee en la primera línea, continuación de la página anterior. El autor describe el cambio de procedimiento en La Aldea y después en Mogán.'],
    [252,'registro-guia-libros','fuentesGuia','Los archivos judiciales que consultó el cronista','El autor diferencia los asientos de defunciones del Juzgado de Primera Instancia de Guía y los papeles del Juzgado de Paz de La Aldea.']
  ]){
    documento(ref,'antonioCharco','antonioS','registro','La Aldea y Guía',tit,'Francisco Suárez Moreno · La muerte en la sociedad tradicional · pág. '+(pag-2),pie,libroMuerte+'#page='+pag);
    Object.assign(recorteDeArchivo(nom,ref,'antonioCharco','antonioS',pie),{completa:'suarez-muerte-'+pag,formatoPagina:'jpg'});
  }
  documento('guiaCausas','antonioCharco','antonioS','registro','Santa María de Guía · 1916–1985','El fondo de causas penales de Guía','Archivo Histórico Provincial de Las Palmas · Audiencia Provincial · sección penal','La serie abarca 1920 y 1936. El inventario informa de las fechas que cubre. No identifica un procedimiento individual de Antonio.','https://www.gobiernodecanarias.org/cultura/archivo_historico_lp/fondos/');
  hermanoAntonio.piezas={6:['defunciones-libro-1918','defunciones-pago-1918'],7:['pleno-antes-antonio','pleno-despues-antonio','pleno-fin-agosto-1920'],8:['defunciones-guia-1905','registro-guia-libros'],9:['traslados-guia','forense-1929']};
  recorteEnAlbum(libroDefunciones.libroCivil18,hermanoAntonio.id,'La petición del libro de defunciones','20 de octubre de 1918','Libro 16 · pág. 274');
  hermanoAntonio.consulta.texto='El primer lugar de búsqueda es el Registro Civil de San Nicolás de Tolentino, desde el 10 de agosto de 1920. Si hubo traslado o diligencias fuera del pueblo, interesan también Guía y su parroquia de Santa María. El artículo 79 de la ley de 1870 preveía anotar los datos de los padres cuando se conocieran.';
  hermanoAntonio.consulta.enlaces.push(['guiaCausas','El inventario de causas penales de Guía']);
  for(const r of ['antonioCharco','excursion','padresBibiano'])vincularHistoria(r,[espejoCharco.id]);
  vincularHistoria(espejoCharco.id,['antonioCharco','excursion','padresBibiano']);

  // El mismo libro ofrece dos lecturas del segundo apellido en tres meses.
  // Se conservan las diez imágenes, incluidas las firmas sin segundo apellido.
  const dosPedros='donPedro pedroO bibiano';
  relato('vocalPedro','El apellido que cambió en septiembre','La Aldea · junio a octubre de 1941',
    'epoca10 finca-24-puerto-1959',dosPedros+' paco doloresO','padres41 gestoraPaco41 finca24 pedro38',[
      'En casa de María Dolores Ojeda había dos Pedro Sánchez. Uno era su marido. El otro, su hijo, era hermano de Bibiano Sánchez Ojeda y trabajaba en la exportación de tomates. Para seguir el rastro de uno y otro importa mucho el apellido que viene después.',
      'El 19 de junio de 1941 los vocales se reunieron en San Nicolás. En la columna izquierda del acta, por debajo de José Saavedra Ojeda, se lee Pedro Sánchez Ojeda. Al final de la sesión, junto a la rúbrica de Saavedra, se distinguen los dos apellidos. El 3 de agosto se repiten en la lista y en la firma.',
      'El 14 de septiembre aparece una variante. El secretario escribió Pedro Sánchez Rodríguez entre los asistentes. Al pie del acta la firma termina en Sánchez. El 9 de octubre la lista recupera Ojeda y la firma vuelve a quedarse en Sánchez.',
      'Un nombre en el margen y una firma en la última página cuentan cosas distintas. El 19 de octubre, por ejemplo, la lista vuelve a decir Ojeda. Al final del acta, a la izquierda, solo se leen dos palabras.',
      '¿Era el vocal uno de los dos Pedro de la familia? Los cinco encabezamientos y sus firmas no dan la edad ni la filiación del vocal. Tampoco explican el cambio de septiembre. Para reconocer a los dos hombres hay otra pista, esta vez en un papel de Obras Públicas.',
      'En 1959, en el trazado de la carretera al puerto, Pedro Sánchez Rodríguez figura como dueño de la finca 24. En la columna de los arrendatarios quedaron escritos un nombre y un plural, «Viviano Sánchez Ojeda y hermanos». La historia de los padres de Bibiano empieza con otro documento, la carta en que el alcalde dio los nombres de Pedro y Dolores.'
    ]);
  const vocalPedro=historiaDe('vocalPedro');
  const fechasVocal=[
    ['19 de junio','junio41',144,145,'Ojeda',true],
    ['3 de agosto','agosto41',148,152,'Ojeda',true],
    ['14 de septiembre','septiembre41',153,155,'Rodríguez',false],
    ['9 de octubre','octubre41',156,161,'Ojeda',false],
    ['19 de octubre','oct19-41',162,163,'Ojeda',false]
  ];
  vocalPedro.cotejoListas={posicion:3,encabezado:'1941',miniaturas:true,titulo:'Cinco sesiones, dos apellidos',
    ayuda:'Toca la lista o la firma de cada día para leer la hoja completa del libro municipal.',
    nombres:['Lista de asistentes','Firma al pie'],
    filas:fechasVocal.map(([dia,serie,lista,firma,apellido,completa])=>{
      const nombre='Pedro Sánchez '+apellido, rubrica=completa?'Pedro Sánchez Ojeda':'Pedro Sánchez';
      const pie='En la lista de la sesión del '+dia+' se lee '+nombre+'.';
      const trazo='En el último folio de la sesión del '+dia+' se distingue la firma «'+rubrica+'».';
      const a=piezaMunicipal(35535,lista,'pedro-lista-'+serie,'vocalLista'+lista,'vocalPedro',dosPedros,dia+' de 1941','La lista del '+dia,pie,porIdentificar);
      const b=piezaMunicipal(35535,firma,'pedro-firma-'+serie,'vocalFirma'+firma,'vocalPedro',dosPedros,dia+' de 1941','Las firmas del '+dia,trazo,porIdentificar);
      if(apellido==='Rodríguez')enPortada(vocalPedro,a,'El renglón de septiembre','14 de septiembre de 1941','Libro 27 · pág. 147');
      return [dia,[nombre,a.fichero],[rubrica,b.fichero]];
    })};
  vocalPedro.mencionesRevisadas={
    0:{'Pedro Sánchez':null},
    1:{'José Saavedra Ojeda':null,'Pedro Sánchez Ojeda':null},
    2:{'Pedro Sánchez Rodríguez':null},
    5:{'Pedro Sánchez Rodríguez':null,'Viviano Sánchez Ojeda':null,'Pedro':'donPedro','Dolores':'doloresO'}
  };
  vocalPedro.acceso='vocalLista153';
  for(const id of ['padresBibiano','almacen','abastosPaco'])vincularHistoria(id,['vocalPedro']);
  vincularHistoria('vocalPedro',['padresBibiano','almacen','abastosPaco','antonioCharco']);

  const pistaBautismo=historiaDe('antesRamos');
  const cupoGuia=prensaAbierta('antesRamos',[
    ['0003088769',1,'guia-recluta-febrero92','guiaCaja92','ramos gonzalez diaz','Guía · 9 de febrero de 1892','La primera pregunta a la Caja de Recluta de Guía','Diario de Tenerife · 11 de febrero de 1892 · pág. 1','La Comisión Provincial pregunta si Francisco Ramos Díaz presta servicio en el batallón de reserva. En esta primera consulta faltan el municipio y el cupo.',true],
    ['0003088854',1,'guia-cupo-marzo92','guiaCupo92','ramos gonzalez diaz','San Nicolás · 27 de febrero de 1892','El mozo de San Nicolás del cupo de 1888','Diario de Tenerife · 3 de marzo de 1892 · pág. 1','La segunda consulta va al jefe del batallón. Ahora el periódico identifica a Francisco Ramos Díaz por el pueblo y el cupo. Publica la pregunta, sin la respuesta.',true]
  ]);
  documento('quinta1885','antesRamos','ramos gonzalez diaz','registro','España · 11 de julio de 1885','Cómo se preparaba el alistamiento','Gaceta de Madrid n.º 194 · 13 de julio de 1885 · pág. 116','Los artículos 26 y 40 de la Ley de reclutamiento y reemplazo del Ejército explican a qué edad se entraba en la lista y qué municipio debía inscribir a cada mozo.','https://www.boe.es/gazeta/dias/1885/07/13/pdfs/GMD-1885-194.pdf#page=2');
  const leyQuintas=Object.assign(recorteDeArchivo('alistamiento-1885-26','quinta1885','antesRamos','ramos gonzalez diaz','El artículo 26 incluye por regla general a quienes cumplen diecinueve años en el año de la declaración. El apartado segundo prevé la incorporación de hombres de mayor edad omitidos antes.'),{completa:'gaceta-1885-reclutamiento',formatoPagina:'jpg'});
  otroRecorte(leyQuintas,'alistamiento-1885-40','En el artículo 40, la residencia del padre o, en su defecto, de la madre aparece por delante del lugar de nacimiento.');
  recorteEnAlbum(cupoGuia.guiaCupo92,'antesRamos','Francisco Ramos Díaz y el cupo de 1888','3 de marzo de 1892','Diario de Tenerife · pág. 1');
  pistaBautismo.parrafos.splice(4,0,
    'Un jueves de febrero de 1892, el Diario de Tenerife publicó una pregunta de la Comisión Provincial. ¿Estaba Francisco Ramos Díaz prestando servicio en el batallón de reserva de Guía? El 3 de marzo volvió a publicarse la consulta. Esta vez el periódico añadió dos detalles. El mozo era de San Nicolás y pertenecía al cupo de 1888.',
    'Con esos dos datos se puede volver al libro de bautismos. En 1888 entraban en la lista, por regla general, los que cumplían diecinueve años. La resta lleva a 1869. Si aquel joven era el maestro, buscaríamos a Francisco en el libro de ese año y después en los anteriores, porque también se alistaba a hombres que habían quedado fuera de otros sorteos.',
    'El nombre del pueblo también tiene su historia. Antes de preguntar dónde había nacido el muchacho, el Ayuntamiento miraba dónde vivían sus padres. La lista militar podría llevarnos a la casa de la familia aunque el bautismo se hubiera celebrado en otra parroquia.');
  pistaBautismo.piezas={4:['guia-recluta-febrero92','guia-cupo-marzo92'],6:['alistamiento-1885-26','alistamiento-1885-40']};
  pistaBautismo.mencionesRevisadas={0:{'Francisco Ramos González':null,'Francisco Ramos Díaz':null},4:{'Francisco Ramos Díaz':null},5:{Francisco:null}};
  P.ramos.biografia+=' Meses antes de la boda, el Diario de Tenerife publicó una consulta de la Comisión Provincial sobre un mozo de San Nicolás llamado Francisco Ramos Díaz. Pertenecía al cupo de 1888. De ser el maestro, la primera búsqueda de su bautismo sería en torno a 1869.';
  hito(1892,0,'La pregunta al batallón de Guía','En febrero la Comisión Provincial preguntó por Francisco Ramos Díaz. En la consulta publicada el 3 de marzo figuran San Nicolás y el cupo de 1888.','ramos','aldea','guiaCupo92','guia-cupo-marzo92','Identidad por confirmar');
  Object.assign(archivo.hitos.at(-1),{historia:'antesRamos',otras:['guiaCaja92','quinta1885']});

  relato('salRamos','Veinticinco céntimos por la sal','San Nicolás · 1896 y 1897',
    'epoca9 ramos-firma-1880','ramos gonzalez diaz','registro ramosFirma80 leonLista11',[
      'El 10 de octubre de 1896, el secretario del Ayuntamiento de San Nicolás llamó a Francisco Ramos Díaz para leerle una orden. El Gobierno había subido el impuesto de la sal. Al pie del aviso, el hombre que acababa de escuchar la noticia firmó con una inicial entre su nombre y su apellido.',
      'Aquel Francisco tenía un cometido preciso. Era el rematante del impuesto de consumos. Se había adjudicado el cobro y el Ayuntamiento tenía que comunicarle cuánto aumentaba el cupo del pueblo. La cuenta empezaba con veinticinco céntimos más por habitante.',
      'En la hoja se ven las operaciones. El primer aumento sumaba 406 pesetas y 25 céntimos. La cantidad equivale a contar 1.625 personas a veinticinco céntimos cada una. A eso había que añadir un tres por ciento por trasladar el dinero.',
      'Diez meses después volvieron a llamar a Francisco Ramos Díaz. Esta vez se trataba de un recargo de guerra. El dos por ciento y el gasto de llevar los caudales sumaban otras 53 pesetas. El 10 de agosto de 1897 quedó al pie del aviso una firma muy parecida a la del año anterior.',
      'En el mismo libro de comunicaciones aparece otro de los nombres que conocemos en casa. El 7 de enero de 1897 se remitió al gobernador una certificación sobre los vecinos que ya habían sido concejales por elección. Entre ellos estaba Francisco Ramos González.',
      'El 21 de febrero, en las casas consistoriales, tocaba formar un Ayuntamiento interino. El gobernador había suspendido a la corporación y designado sustitutos. De los siete concejales interinos quedaron tres para constituir el Ayuntamiento. Uno era Francisco Ramos González. Al no reunirse el número necesario, la sesión terminó sin constituirlo.',
      'El 14 de marzo sí pudieron hacerlo. El acta enumera al primer concejal, al segundo y al tercero, Francisco Ramos González. Esta vez, al final de la hoja, se distingue su firma. En noviembre se le escribió de nuevo. Había faltado a otra convocatoria para constituir el Ayuntamiento.',
      'En el árbol, Francisco Ramos González y Francisco Ramos Díaz son padre e hijo. En el pueblo, los documentos de esos dos años distinguen al concejal por un apellido y al encargado de consumos por otro. Las firmas permiten seguirlos por los libros del Ayuntamiento. Para reunirlos en una familia falta una partida que nombre a los dos.'
    ]);
  const salRamos=historiaDe('salRamos');
  const memoriasConsumos=paginasDeActas('salRamos',[
    [35555,63,'consumos-sal-1896','salAviso96','ramos','10 de octubre de 1896','La cuenta de la sal','El aumento del cupo de consumos por la sal se calcula por habitante, con otro 3 % para la conducción de caudales. Se ordena notificarlo al rematante Francisco Ramos Díaz.',porIdentificar],
    [35555,64,'consumos-octubre-1896','salRecibo96','ramos','10 de octubre de 1896','La lectura y la firma','El secretario deja constancia de haber leído la providencia al rematante. Al final se lee la firma abreviada de Francisco R. Díaz.',porIdentificar],
    [35555,61,'consumos-guerra-1897','salGuerra97','ramos','10 de agosto de 1897','El recargo de guerra','El 2 % se aplica a 2.573 pesetas. A las 51,46 pesetas de recargo se añaden 1,54 por conducción de caudales.',porIdentificar],
    [35555,62,'consumos-agosto-1897','salRecibo97','ramos','10 de agosto de 1897','El segundo aviso','La diligencia de notificación del 10 de agosto de 1897 nombra a Francisco Ramos Díaz y conserva su firma abreviada.',porIdentificar],
    [35555,24,'concejal-enero-1897','elegido97','gonzalez','7 de enero de 1897','Los concejales elegidos en años anteriores','Comunicación número 3 al gobernador civil sobre los vecinos que habían desempeñado el cargo por elección. El primero es Francisco Ramos González.',porIdentificar],
    [35525,11,'interinos-lista-1897','interinos97','gonzalez','21 de febrero de 1897','La suspensión del Ayuntamiento','El acta recoge la comunicación del gobernador civil y enumera los concejales designados para sustituir a la corporación.',porIdentificar],
    [35525,15,'interinos-tres-1897','sinNumero97','gonzalez','21 de febrero de 1897','Solo tres concejales','Francisco Ramos González es uno de los tres que quedan. El acta explica por qué no pudieron constituir el Ayuntamiento interino.',porIdentificar],
    [35525,19,'interinos-marzo-1897','interinosMarzo97','gonzalez','14 de marzo de 1897','Otra convocatoria en las casas consistoriales','El acta recoge al margen los nombres de los concejales interinos. La primera columna comienza con los de la corporación suspendida.',porIdentificar],
    [35525,22,'interinos-tercero-1897','terceroMarzo97','gonzalez','14 de marzo de 1897','El tercer concejal','Al comienzo de la hoja se lee el puesto de Francisco Ramos González y abajo, su firma.',porIdentificar],
    [35555,60,'concejal-noviembre-1897','citacionNov97','gonzalez','2 de noviembre de 1897','Una convocatoria sin Francisco','El oficio número 27, dirigido a Francisco Ramos González, menciona su ausencia en el acto para el que fue citado.',porIdentificar]
  ]);
  const firmaMarzo97=Object.assign(recorteDeArchivo('interinos-firma-1897','terceroMarzo97','salRamos','gonzalez','Francisco Ramos González firma bajo Pedro del Pino Afonso al final del acta de marzo.',true),{completa:'acta-35525-22',formatoPagina:'jpg'});
  enPortada(salRamos,memoriasConsumos.salRecibo96,'El rematante del impuesto de consumos','10 de octubre de 1896','Comunicaciones · imagen 64');
  recorteEnAlbum(firmaMarzo97,'salRamos','La firma del tercer concejal','14 de marzo de 1897','Libro 1 · imagen 22');
  salRamos.acceso='salRecibo96';
  salRamos.piezas={2:['consumos-sal-1896'],3:['consumos-guerra-1897','consumos-agosto-1897'],4:['concejal-enero-1897'],5:['interinos-lista-1897','interinos-tres-1897'],6:['interinos-tercero-1897','interinos-firma-1897','concejal-noviembre-1897']};
  salRamos.mencionesRevisadas={
    0:{'Francisco Ramos Díaz':null},1:{Francisco:null},3:{'Francisco Ramos Díaz':null},
    4:{'Francisco Ramos González':null},5:{'Francisco Ramos González':null},6:{'Francisco Ramos González':null}
  };
  vincularHistoria('salRamos',['firmaRamos','antesRamos','indice1919','molino']);
  for(const id of ['firmaRamos','antesRamos','indice1919','molino'])vincularHistoria(id,['salRamos']);
  hito(1896,1897,'La sal y el recargo de guerra','Dos notificaciones municipales a Francisco Ramos Díaz recogen el coste de la sal y el nuevo recargo de guerra.','ramos','aldea','salRecibo96','consumos-octubre-1896','Identificación pendiente');
  Object.assign(archivo.hitos.at(-1),{historia:'salRamos',otras:['salAviso96','salGuerra97','salRecibo97']});
  hito(1897,0,'El tercer concejal interino','En marzo, Francisco Ramos González firma al pie del acta que constituye el Ayuntamiento interino.','gonzalez','aldea','terceroMarzo97','interinos-firma-1897','Identificación pendiente');
  Object.assign(archivo.hitos.at(-1),{historia:'salRamos',otras:['interinos97','sinNumero97','interinosMarzo97']});

  // El nombre completo puede ser el de otro vecino. La ficha de la familia
  // sigue visible entre las personas del relato, al lado de las fuentes.
  for(const [id,nombre,primero] of [['magisterioPaco','Francisco Ramos León',1],['elenaDocente','Elena Ramos León',1],['javier','Javier León Sosa',8]]){
    const h=historiaDe(id);
    h.parrafos.forEach((texto,i)=>{
      if(i>=primero&&texto.includes(nombre)){
        h.mencionesRevisadas??={};
        h.mencionesRevisadas[i]={[nombre]:null};
      }
    });
  }

  const paseoPaco=historiaDe('callePaco');
  documento('labraldea96','callePaco','paco cronista','registro','San Nicolás de Tolentino · 1996','La dirección de los labradores aldeanos',
    'Boletín Oficial de Canarias n.º 162 · 17 de diciembre de 1996 · anuncio 3671',
    'El Registro de Asociaciones de Canarias recoge en el tercer trimestre del año a Labraldea, Labradores Aldeanos, en la calle Don Paco Ramos. La fila tiene el número 3.302.',
    'https://www.gobiernodecanarias.org/boc/1996/162/boc-1996-162-020.pdf#page=2');
  documento('granillar96','callePaco','paco cronista','registro','San Nicolás de Tolentino · 1996','El Granillar, en la misma calle',
    'Boletín Oficial de Canarias n.º 1 · 1 de enero de 1997 · resolución 230 de 9 de septiembre de 1996',
    'La sociedad agraria El Granillar empezó con cuatro socios. En la columna derecha se lee la dirección de la entidad en la calle Don Paco Ramos.',
    'https://www.gobiernodecanarias.org/boc/1997/001/boc-1997-001-011.pdf#page=1');
  const calle96=facsimil('boc-labraldea-1996','labraldea96','callePaco','paco cronista','La asociación vecinal Labraldea en la columna izquierda, el rótulo de la calle en el centro y el número de registro a la derecha.','boc-labraldea-1996-hoja');
  facsimil('boc-granillar-1996','granillar96','callePaco','paco cronista','La resolución que inscribió a El Granillar es de septiembre de 1996. Llegó a las páginas del boletín el primer día de 1997.','boc-granillar-1996-hoja');
  recorteEnAlbum(calle96,'callePaco','La calle Don Paco Ramos en el boletín','17 de diciembre de 1996','Registro de asociaciones · n.º 3.302');
  paseoPaco.parrafos.splice(7,0,
    'En 1996, dos colectivos de agricultores usaban ya aquella dirección. La asociación de vecinos Labraldea tenía su sede en el número 4 de la calle Don Paco Ramos. Más adelante, en el 42, estaba El Granillar, una sociedad agraria que nació con cuatro socios.');
  paseoPaco.piezas={7:['boc-labraldea-1996','boc-granillar-1996'],8:['paco-cuervo-zamora']};
  paseoPaco.nota='El nieto de Paco sitúa la dedicatoria en los años ochenta. Dos registros de 1996 y un acta de 2024 conservan el nombre de la calle. El año exacto de la rotulación queda abierto.';
  paseoPaco.mencionesRevisadas={2:{'Francisco Ramos González':null,'Francisco Ramos Díaz':null}};
  hito(1996,0,'Los labradores de la calle Don Paco Ramos','La asociación de vecinos Labraldea y la sociedad agraria El Granillar figuraban ese año en la calle que lleva el nombre de Paco.','paco cronista','aldea','labraldea96','boc-labraldea-1996','Registro oficial');
  Object.assign(archivo.hitos.at(-1),{historia:'callePaco',otras:['granillar96','donPacoCalle']});

  relato('galope','Un día de fiesta, tres jinetes y dos multas','San Nicolás · 8 de diciembre de 1910',
    'epoca11 aldea-panoramica','alcalde paco','edicto leonEdicto11',[
      'El 8 de diciembre era fiesta. En las calles del pueblo había niños y vecinos de paseo. Según contaron los concejales, dos jóvenes cruzaron la población al galope, acompañados por un tercero. Entre los que vieron pasar a los jinetes estaban el alcalde y varios miembros del Ayuntamiento.',
      'La escena llegó al libro de actas porque un vecino recurrió ante el gobernador civil las multas impuestas a sus hijos Jacinto y Saturnino. El gobernador pidió un informe al Ayuntamiento. El 22 de enero de 1911 los concejales se reunieron bajo la presidencia de José León Martín.',
      'Antes de dar su versión, recordaron que el alcalde había publicado bandos para que nadie galopara por las calles del centro. Les preocupaba que las caballerías arrollaran a los niños. Algunos de los vecinos que se habían apartado del paso de los jinetes, dijeron, habían ido a quejarse.',
      'En medio de ese relato aparece el nombre del acompañante, Francisco Ramos León. Es el mismo nombre que el del hermano de Faustina. En el acta faltan su edad, su oficio y el nombre de sus padres. Las dos multas de las que trata el recurso eran las de Jacinto y Saturnino.',
      'El último detalle del informe es sobre la escuela. Alguien había planteado por qué andaban los niños fuera de clase. El Ayuntamiento recordó que, en un día de fiesta, la escuela estaba cerrada y los chicos salían a la calle.'
    ]);
  const galope=historiaDe('galope');
  const jinetes=paginasDeActas('galope',[
    [35559,71,'acta-enero-jinetes','sesionJinetes11','alcalde','22 de enero de 1911','El padre que recurrió las multas','Al final de la página 67 empieza la sesión presidida por José León Martín. El alcalde da cuenta de una instancia presentada al gobernador.'],
    [35559,72,'galope-1910','tresJinetes11','paco alcalde','8 de diciembre de 1910','El nombre del acompañante','El informe municipal de enero de 1911 sitúa a Francisco Ramos León junto a dos jóvenes el 8 de diciembre anterior. La reclamación solo identifica como hijos del recurrente a Jacinto y Saturnino.',porIdentificar],
    [35559,73,'fiesta-1910','escuelaFiesta11','alcalde','22 de enero de 1911','Era día de fiesta','Al comienzo de la página 69 los concejales explican que aquel día los niños no podían estar en la escuela.']
  ]);
  otroDetalle(jinetes.tresJinetes11,'bando-sannicolas-1910','En la parte superior se leen los nombres de los dos hijos y se explican los bandos que prohibían galopar por las calles céntricas.');
  recorteEnAlbum(jinetes.tresJinetes11,'galope','Las caballerías y los vecinos','8 de diciembre de 1910','Libro 15 · pág. 68');
  galope.acceso='tresJinetes11';
  galope.mencionesRevisadas={3:{'Francisco Ramos León':null,Faustina:'faustina'}};
  galope.piezas={1:['acta-enero-jinetes'],2:['bando-sannicolas-1910'],3:['galope-1910'],4:['fiesta-1910']};
  P.alcalde.biografia+=' En enero de 1911 presidió la sesión en que el Ayuntamiento informó sobre dos multas por galopar entre los vecinos en un día de fiesta.';
  hito(1910,0,'Las caballerías en la calle','El acta de enero de 1911 relata la carrera del 8 de diciembre. Dos multas llevaron el asunto hasta el gobernador civil.','alcalde paco','aldea','tresJinetes11','galope-1910','Identificación pendiente');
  Object.assign(archivo.hitos.at(-1),{historia:'galope',otras:['sesionJinetes11','escuelaFiesta11']});
  vincularHistoria('galope',['leonLlarena','callePaco','magisterioPaco']);
  for(const id of ['leonLlarena','callePaco','magisterioPaco'])vincularHistoria(id,['galope']);

  relato('pacoIslenos','Una carta, unas flores y un maestro','La Habana · 1924–1926',
    'paco-conservatorio-1924 santo-tomas-1926','paco','aviso partido beneficencia patria26 laDiscusion24',[
      'En la calle Reina de La Habana, los anuncios del colegio Santo Tomás daban el nombre de su director, Francisco Ramos León. Fuera de las aulas, sus paisanos también sabían dónde encontrarlo. En 1924 una vecina de San Nicolás necesitaba ayuda para cobrar en Cuba. Una carta que cruzó el Atlántico cuenta las gestiones de Paco en su favor.',
      'Aquel mes de junio, una crónica de la Gaceta de Tenerife trajo a las islas los nombres del nuevo comité de la Asociación Canaria. Para ocuparse de la propaganda, la inmigración y la protección al trabajo aparecen dos Franciscos. Antúnez figuraba como presidente de la sección y Ramos León, como vicepresidente.',
      'A mediados del mismo mes, la revista El Guanche recordó a Leonor Pérez, la madre canaria de José Martí. Habían pasado diecisiete años desde su muerte. Cuatro firmas invitaban a llevar flores a su tumba en el cementerio de Colón. Entre ellas, según recoge el historiador Manuel de Paz Sánchez, se leía F. Ramos León.',
      'En el número siguiente se publicó una fotografía del homenaje. En noviembre volvió a aparecer el apellido Ramos León, esta vez al pie de un manifiesto que criticaba el envío de jóvenes canarios a Marruecos. El estudio cita al firmante de junio por la inicial y se refiere al firmante de noviembre por los apellidos.',
      'Al abrir el primer número de Patria Isleña, de marzo de 1926, basta con pasar unas páginas para ir del anuncio de una escuela a la memoria de un maestro. En la segunda, Francisco Ramos León ofrece las clases del Santo Tomás. En la sexta, Luis Felipe Gómez Wangüemert propone honrar a José Alonso y Delgado.',
      'Al terminar el artículo, la redacción cuenta quiénes se habían sumado a la idea. Allí se lee otra vez Ramos León, esta vez sin el nombre de pila.'
    ]);
  const pacoIslenos=historiaDe('pacoIslenos');
  const habanaComite=prensaAbierta('pacoIslenos',[
    ['0003967857',1,'cuba-asociacion-1924','comiteJunio24','paco','La Habana · junio de 1924','Dos Franciscos en la Asociación Canaria','Gaceta de Tenerife · 13 de junio de 1924 · portada','La crónica Desde Cuba enumera las secciones del nuevo comité. En la dedicada a la inmigración y al trabajo aparecen por orden Francisco Antúnez y Francisco Ramos León.'],
    ['0004986380',6,'cuba-titulo-1926','recordatoria26','paco','La Habana · marzo de 1926','La memoria del maestro José Alonso y Delgado','Patria Isleña · n.º 1 · marzo de 1926 · pág. 6','La semblanza de un maestro ocupa dos páginas de la misma revista que anuncia el colegio de Paco.'],
    ['0004986380',7,'cuba-maestro-1926','maestroIsla26','paco','La Habana · marzo de 1926','Quiénes se sumaron al homenaje','Patria Isleña · n.º 1 · marzo de 1926 · pág. 7','El artículo lleva fecha de 23 de octubre de 1925. La redacción vuelve a mencionar a Ramos León, sin el nombre de pila, al hablar del homenaje.',true]
  ]);
  otroRecorte(habanaComite.comiteJunio24,'cuba-titulo-1924','La cabecera de la crónica que llegó a Tenerife desde Cuba.');
  recorteEnAlbum(habanaComite.comiteJunio24,'pacoIslenos','Paco en la Asociación Canaria','13 de junio de 1924','Gaceta de Tenerife · pág. 1');
  for(const [pag,hoja,fichero,ref,titulo,nota] of [
    [189,23,'cuba-leonor-1924','leonorJun24','Las flores para Leonor Pérez','El Guanche del 15 de junio de 1924 convocó el homenaje y el número siguiente lo contó con una fotografía. El historiador transcribe F. Ramos León entre las firmas del llamamiento.'],
    [202,36,'cuba-manifiesto-1924','manifiestoNov24','El destino de los jóvenes canarios','Al estudiar el suplemento de El Guanche del 22 de noviembre de 1924, el autor enumera a los firmantes de una protesta por el envío de jóvenes a Marruecos. Uno aparece como Ramos León.']
  ]){
    documento(ref,'pacoIslenos','paco','registro','La Habana · 1924',titulo,'Manuel de Paz Sánchez · Identidades lejanas · Tzintzun 46, 2007 · pág. '+pag,nota,'https://dialnet.unirioja.es/descarga/articulo/3230926.pdf#page='+hoja);
    Object.assign(recorteDeArchivo(fichero,ref,'pacoIslenos','paco',nota,true),{completa:'identidades-'+pag+'-hoja',formatoPagina:'jpg'});
  }
  pacoIslenos.piezas={1:['cuba-asociacion-1924'],2:['cuba-leonor-1924'],3:['cuba-manifiesto-1924'],4:['cuba-titulo-1926'],5:['cuba-maestro-1926']};
  pacoIslenos.mencionesRevisadas={2:{'F. Ramos León':null},3:{'Ramos León':null},4:{'José Alonso y Delgado':null},5:{'Ramos León':null}};
  P.paco.biografia+=' En junio de 1924, la Gaceta de Tenerife lo situó en la vicepresidencia de la sección de la Asociación Canaria que se ocupaba de la inmigración y la protección al trabajo.';
  hito(1924,0,'Dos Franciscos en la Asociación Canaria','La Gaceta de Tenerife publicó en junio el reparto de cometidos en la Asociación Canaria de La Habana. Francisco Ramos León aparece junto a Francisco Antúnez en la sección de inmigración y trabajo.','paco','habana','comiteJunio24','cuba-asociacion-1924','Prensa');
  Object.assign(archivo.hitos.at(-1),{historia:'pacoIslenos',otras:['pilarSaavedra24','laDiscusion24']});
  vincularHistoria('pacoIslenos',['carta','beneficencia','reina','callePaco']);
  for(const id of ['carta','beneficencia','reina','callePaco'])vincularHistoria(id,['pacoIslenos']);

  const hermanosDeEnero=historiaDe('despedida');
  const fichaProvincia10='https://pandora02.bbtk.ull.es/details.vm?q=id:0001773024&lang=es&view=hemeroteca';
  documento('provinciaAnita10','despedida','anaR antonioR faustina','registro','Gran Canaria · 6 de junio de 2010','Explicar lo inexplicable',
    'La Provincia · 6 de junio de 2010 · pág. 16 · Hemeroteca ULL',
    'En el índice por página coinciden el título, la familia Ramos León y los nombres Anita y Faustina. Los terminales de la hemeroteca permiten consultar la página íntegra.',fichaProvincia10);
  documento('provinciaAnitaIndice','despedida','anaR antonioR faustina','registro','Gran Canaria · 2010','Anita, Faustina y la referencia a Cuba',
    'La Provincia · 6 de junio de 2010 · pág. 16 · fragmentos del índice ULL',
    'En la misma página se habla de Cuba y del bachillerato. El fragmento disponible no permite saber quién hablaba. Las dos referencias de 2010 corresponden al mismo artículo.',
    'https://pandora02.bbtk.ull.es/results.vm?w=%22Anita+y+Faustina+Ramos+Le%C3%B3n%22+%22Cuba%22&view=hemeroteca&lang=es&g=p&s=0');
  documento('guiaPartido27','despedida','anaR antonioR antonioS','registro','San Nicolás · 16 de marzo de 1927','San Nicolás en el partido judicial de Guía',
    'Gaceta de Madrid n.º 75 · 16 de marzo de 1927 · pág. 1563',
    'El artículo primero del Real Decreto-ley 509 sitúa la finca de la Hacienda de La Aldea en San Nicolás y en el partido de Guía. Es una referencia geográfica para consultar el archivo judicial.',
    'https://www.boe.es/gazeta/dias/1927/03/16/pdfs/GMD-1927-75.pdf#page=3');
  function paginaConsultada(id,fuente,historia,ids,nota){
    return Object.assign(recorteDeArchivo(id,fuente,historia,ids,nota),{completa:id+'-hoja',formatoPagina:'jpg'});
  }
  paginaConsultada('guia-partido-1927','guiaPartido27','despedida','anaR antonioR antonioS','El texto sitúa a San Nicolás en el partido judicial de Guía. El decreto de 1927 trata de la Hacienda de La Aldea.');
  hermanosDeEnero.fuentes.push('guiaCausas');
  historiaDe('antonioCharco').fuentes.push('guiaPartido27');
  hermanosDeEnero.parrafos.push('Setenta y cuatro años después del entierro, los nombres de las hermanas volvieron a salir juntos en un periódico. Fue en la página 16 de La Provincia del 6 de junio de 2010. El título era «Explicar lo inexplicable». Esta vez, al lado del nombre de Faustina, se leía Anita.');
  hermanosDeEnero.nota='El pie de la fotografía identifica a Ana y fecha las dos muertes. Las circunstancias proceden de las crónicas del 15 y del 17 de enero de 1936. La del 17 solo da un nombre de pila para María. Del artículo de 2010 se han consultado los fragmentos públicos de la hemeroteca. La nota 24 remite a «Una tragedia familiar en La Plaza, 1936», págs. 161–163 del libro de Anroart (ISBN 978-84-92628-92-6). Falta cotejar el capítulo y las partidas de defunción. El archivo provincial conserva causas penales de Guía de 1916 a 1985. No hemos localizado una de los hermanos.';
  const anitaHito=archivo.hitos.find(h=>h.inicio===1936&&h.ids.includes('antonioR'));
  anitaHito.otras.push('provinciaAnita10');

  relato('receptor','La fruta que esperaba Antonio','Cuba, Canarias y Londres · 1934–1935',
    'antonio-cuba-londres mercado','antonioR anaR faustina','prensa17 hermanos36',[
      'Una noticia de enero de 1936 le dedica dos párrafos a lo que hizo Antonio Ramos León en los últimos años de su vida. El primero cuenta hasta dónde llegó en la carrera de Derecho. El segundo lo sitúa en Londres, a la espera de los envíos de varios exportadores.',
      'Según La Prensa, Antonio había aprobado hasta cuarto de Derecho en Cuba. El periódico atribuye su vuelta a las dificultades económicas. En 1934 estaba de nuevo en Canarias.',
      'Eran años difíciles también en las aulas de la isla. En diciembre de 1930 el Gobierno había cerrado la Universidad de La Habana. En medio de la crisis política ni siquiera pudo empezar el curso de 1933 a 1934. La escalinata de la fotografía es la de aquella universidad. La noticia sobre Antonio deja sin nombrar el centro donde estudiaba.',
      'En 1935, Antonio estaba en Londres. Un pariente que era párroco en Gran Canaria lo había enviado allí, según el diario. Su tarea era recibir la fruta de varios exportadores.',
      '¿Qué hacía un receptor? Miguel Suárez Bosa y Manuel Rebollo López cuentan que los exportadores canarios solían confiar esa tarea a un familiar. En Londres se negociaban los precios con los mayoristas y los plazos para cobrar. A veces había que conseguir un anticipo para la siguiente partida.',
      'Los autores pueden seguir el recorrido del tomate. Tras cinco o seis días de barco, a veces más, la mercancía tenía que llegar al mercado en condiciones de venderse. En el caso de Antonio, el periódico solo habla de fruta. Tampoco da los nombres de los exportadores ni del cura que organizó el viaje.',
      'La fotografía de Covent Garden se tomó en Londres en 1940, cinco años después de la estancia de Antonio. En el mercado se ven las cajas apiladas y varios compradores entre los puestos.'
    ]);
  const esperaAntonio=historiaDe('receptor');
  documento('escalinata30','receptor','antonioR','foto','La Habana · 1930','La escalinata de la Universidad de La Habana','Colección particular · Wikimedia Commons · U of Havana 1930','Vista del recinto universitario en 1930. La imagen ilustra la época de los estudios de Antonio en Cuba. La prensa no identifica su universidad.',
    'https://commons.wikimedia.org/wiki/File:U_of_Havana_1930.jpg');
  imagenPublicada('universidad-habana-1930.jpg','escalinata30','Wikimedia Commons · colección particular','receptor','La escalinata de la Universidad de La Habana','1930','Autor sin identificar · colección particular','La Habana en 1930, el año en que se ordenó el cierre de la universidad. Imagen de contexto.');
  archivo.fotos['universidad-habana-1930'].licencia='Dominio público según Wikimedia Commons';
  esperaAntonio.fotos.push('universidad-habana-1930');
  P.antonioR.fotos.push('universidad-habana-1930');
  esperaAntonio.juntoAlParrafo={2:'universidad-habana-1930'};
  esperaAntonio.acceso='prensa17';
  documento('cierreHabana30','receptor','antonioR','registro','La Habana · 1930–1934','Los años del cierre universitario','Pilar Marchante Castellanos, Amelié González Atá y Francisco Merchán González · Revista Cubana de Farmacia 49 (1), 2015 · pág. 172','En el estudio sobre la Escuela de Farmacia los autores describen el cierre de la universidad en diciembre de 1930 y la interrupción del curso de 1933 a 1934.','https://www.medigraphic.com/pdfs/revcubfar/rcf-2015/rcf151q.pdf#page=2');
  paginaConsultada('habana-1930-1934','cierreHabana30','receptor','antonioR','La vida universitaria de La Habana se vio interrumpida en los años que precedieron al regreso de Antonio.');
  documento('archivoHabana','receptor','antonioR','registro','La Habana · Universidad','El archivo donde buscar una matrícula','Censo-Guía de Archivos de España e Iberoamérica · Universidad de La Habana · CU.101.ACUH/1','Descripción del fondo universitario. La búsqueda de un expediente de Derecho a nombre de Antonio Ramos León sigue abierta.','https://censoarchivos.cultura.gob.es/CensoGuia/fondoDetail.htm?id=1743453');
  for(const [pagina,ref,titulo,nota] of [
    [691,'londresVentas','El pariente que recibía la mercancía','Precio, plazos y anticipos. Las relaciones entre los mayoristas y los cosecheros pasaban a menudo por un familiar instalado en Londres.'],
    [692,'londresCarga','Cinco o seis días de barco','El estudio describe los envíos al Reino Unido y el trabajo de los receptores. Una de las empresas estudiadas hizo su primera exportación en 1935.']
  ]){
    documento(ref,'receptor','antonioR marcos','registro','Gran Canaria y Londres · siglo XX',titulo,'Miguel Suárez Bosa y Manuel Rebollo López · El tomate en Gran Canaria · XX Coloquio de Historia Canario-Americana · pág. '+pagina,nota,'https://economiaagriculturayexportacionencanarias.com/wp-content/uploads/2025/02/EL-TOMATE-EN-GRAN-CANARIA.pdf#page='+(pagina-686));
    paginaConsultada('londres-receptor-'+pagina,ref,'receptor','antonioR marcos',nota);
  }
  esperaAntonio.piezas={2:['habana-1930-1934'],4:['londres-receptor-691'],5:['londres-receptor-692']};
  esperaAntonio.mencionesRevisadas={4:{'Miguel Suárez Bosa':null,'Manuel Rebollo López':null}};
  for(const h of archivo.hitos.filter(h=>h.ids.includes('antonioR')&&[1934,1935].includes(h.inicio))){
    h.historia='receptor';
    h.otras=h.inicio===1934?['cierreHabana30','escalinata30','archivoHabana']:['londresVentas','londresCarga'];
  }
  vincularHistoria('receptor',['despedida','cuarentena','pepito','almacen']);
  for(const id of ['despedida','cuarentena','pepito','almacen'])vincularHistoria(id,['receptor']);

  relato('plazaMusica','El piano se quedaba abajo','La Alameda de La Aldea · 1935–2021',
    'plaza-iglesia quiosco-1935 alameda-1966 quiosco-2021','ana alberto juan padreLeon','orquestas araujo solfeo plazaHelados simeon',[
      'Desde la puerta de la iglesia de San Nicolás se ve el quiosco de la música. Tiene dos pisos. La banda podía tocar en lo alto, pero cuando había baile la orquesta se instalaba abajo. Así los músicos tenían a la gente a dos pasos y nadie tenía que subir el piano.',
      'En 1935 el Ayuntamiento encargó el quiosco a Francisco Rodríguez Suárez, a quien en el pueblo llamaban Pancho Rosales. Había aprendido el oficio en Cuba con su padre, Simeón Rodríguez, el maestro que levantó la Casa de las Columnas. El quiosco de Pancho tenía ocho lados y medía ocho metros de alto.',
      'Los vecinos daban vueltas a su alrededor. Unos paseaban por el centro de La Alameda. Otros preferían el borde de la plaza o las calles de fuera. Antes del cine de las siete llegaba a faltar sitio. Cuando callaba la banda, por los altavoces se oían los discos que los vecinos se dedicaban unos a otros.',
      'El cura Juan León Llarena había impulsado la primera banda del pueblo en 1907. Años más tarde, Ana María Barrionuevo Roig enseñó solfeo a un muchacho al que llamaban Venturita. Con el tiempo, Buenaventura Araújo dirigió la banda y tocó el piano con su propia orquesta.',
      'El 3 de junio de 1948, al empezar una sesión extraordinaria, el alcalde habló de la música. El sostenimiento de la banda pesaba en las cuentas municipales. La comisión nombró a un concejal para que, junto al director, preparara unas reglas de funcionamiento.',
      'En las fotografías de la Orquesta Araújo se distinguen dos escenarios. Una, de los años cuarenta, está tomada en La Sociedad. El pie llama Alberto Ramos al músico del saxofón bajo. En la otra, de mediados de los cincuenta, Buenaventura está al piano en los bajos del quiosco. A su lado hay trompeta, trombón, batería y un cantante.',
      'A dos pasos de los músicos había otras tentaciones. En La Alameda los niños podían gastar sus pesetas en caramelos. A la vuelta de la iglesia les esperaban los helados de Miguelito León.',
      'En agosto de 1966 llegó el tractor. Desaparecieron la antigua plaza y su quiosco. En 2018 se recuperó el templete, esta vez a un lado de la plaza. Si se comparan las imágenes, las columnas ofrecen una pista para reconocer el diseño de Pancho Rosales.'
    ]);
  const musicaPlaza=historiaDe('plazaMusica');
  const progAlameda='https://ea8rcb.es/wp-content/uploads/2024/08/Programa-La-Aldea-2024-final-b.pdf#page=';
  for(const [pag,ref,titulo,nota] of [
    [12,'templeteHoy','La Alameda y la iglesia','José Luis Sosa fotografió el quiosco reconstruido junto a la iglesia. La imagen abre el artículo de Francisco Suárez Moreno.'],
    [16,'templete35','El quiosco de Pancho Rosales','La foto de Rubén Díaz y la descripción de las obras de 1935 conservan la forma del templete y el recuerdo de los bailes a pie de calle.'],
    [17,'templete66','De la demolición a la nueva Alameda','La foto del tractor es de agosto de 1966. La reconstrucción se hizo en 2018 y Fernando León la fotografió en 2021.']
  ])documento(ref,'plazaMusica','ana alberto padreLeon','foto','La Aldea · La Alameda',titulo,'Francisco Suárez Moreno · El quiosco de La Alameda de La Aldea · Fiestas 2024 · pág. '+pag,nota,progAlameda+pag);
  documento('orquestaBajo','plazaMusica','ana alberto','foto','La Alameda · años cincuenta',
    'Buenaventura Araújo al piano en los bajos del quiosco','Francisco Suárez Moreno · Fiestas de La Aldea 2025 · pág. 13',
    'El pie identifica en la planta baja a Paco Ruiz, Benjamín Ojeda, Marcos Suárez, Buenaventura Araújo y Otilio Afonso. La foto de Alberto Ramos con el saxofón se tomó en La Sociedad.',
    'https://laaldeasanicolas.es/wp-content/uploads/programa-2025-VERSION-FINAL-R-1.pdf#page=13');
  const acuerdoBanda=paginasDeActas('plazaMusica',[
    [35536,4,'banda-fondos-1948','bandaJunio48','ana alberto','3 de junio de 1948','El coste de mantener la banda','Al comienzo de la sesión extraordinaria, presidida por Juan León Martín, se planteó la necesidad de reorganizar la banda.'],
    [35536,5,'banda-inspector-1948','bandaReglas48','ana alberto','3 de junio de 1948','Un reglamento para los músicos','El concejal inspector delegado y el maestro director debían preparar el reglamento de la banda. El acta menciona a José Velázquez Sarmiento.']
  ]);
  musicaPlaza.acceso='bandaJunio48';
  musicaPlaza.serieFotos={titulo:'El quiosco en tres momentos',posicion:2,fechas:['1935','1966','2021'],fotos:['quiosco-1935','alameda-1966','quiosco-2021']};
  musicaPlaza.piezas={4:[acuerdoBanda.bandaJunio48.fichero,acuerdoBanda.bandaReglas48.fichero]};
  musicaPlaza.mencionesRevisadas={
    1:{'Francisco Rodríguez Suárez':null,'Simeón Rodríguez':null},
    3:{'Juan León Llarena':'juan','Ana María Barrionuevo Roig':'ana','Buenaventura Araújo':null},
    5:{'Alberto Ramos':null},6:{'Miguelito León':'padreLeon'}
  };
  musicaPlaza.nota='El pie de la foto de La Sociedad da un nombre y un apellido. Alberto Ramos Barrionuevo tocaba el saxofón. La identificación del músico de esa foto sigue abierta.';
  const fotosCana=historiaDe('excursion');
  const libroAzucar='https://www.bienmesabe.org/uploads/publicaciones/libro_procesos.pdf#page=';
  for(const [pg,ref,titulo,nota] of [
    [42,'cronicaRon42','Del cultivo de la caña al tomate','Durante la Segunda Guerra Mundial la caña fue una alternativa al tomate. Al volver los agricultores a las tomateras hubo que traer caña de fuera.'],
    [43,'botellaRon43','La etiqueta de Tres Cañas','La botella conserva los dos nombres que figuran en la etiqueta de Ron del Charco.'],
    [44,'molinoRon44','La molienda y la embotelladora','La lámina reúne el molino de tres mazos y una fotografía del envasado manual a finales de los años cincuenta.']
  ])documento(ref,'excursion','bibiano',pg===42?'registro':'foto','La Aldea · El Charco',titulo,'Francisco Suárez Moreno · Procesos y artilugios para fabricar ron en las islas atlánticas · 2015 · pág. '+pg,nota,libroAzucar+pg);
  facsimil('fabrica-42','cronicaRon42','excursion','bibiano','La fábrica empezó en 1936. La caña llegaba del valle, hasta que el regreso de los cultivos de tomate cambió el abastecimiento de la destilería.','fabrica-42-hoja');
  const imagenesLaAldea=[
    ["embotelladora-1950.png","molinoRon44","La embotelladora manual de El Alambique","Finales de los años cincuenta","Lámina con créditos a Francisco Suárez y Yuri Millares","Un trabajador llena una botella a mano. El pie de la imagen no da su nombre.","El Alambique · pág. 44","excursion","De época"],
    ["molino-tres-mazos.png","molinoRon44","Molino de tres mazos de El Alambique","Publicada en 2015","Francisco Suárez y Yuri Millares, crédito de la lámina","Dos vistas del molino de caña. El pie indica que funcionó primero con un motor Ruston y después con un Kiel.","El Alambique · pág. 44","excursion","Del lugar"],
    ["ron-del-charco.png","botellaRon43","Ron del Charco, Tres Cañas","Publicada en 2015","Francisco Suárez Moreno, autor de la publicación","La etiqueta roja y amarilla conserva los nombres Ron del Charco y Tres Cañas.","El Alambique · pág. 43","excursion","De época"],
    ["quiosco-1935.jpg","templete35","El quiosco de la música de La Alameda","1935","Rubén Díaz","Rubén Díaz fotografió el quiosco en el centro de la plaza en 1935. En la planta baja tocaban las orquestas, a la altura de la pista de baile.","Fiestas de La Aldea · pág. 16","plazaMusica","De época"],
    ["alameda-1966.jpg","templete66","El último verano de La Alameda","Agosto de 1966","Fotógrafo sin identificar","En agosto de 1966, un tractor de orugas entró en La Alameda. A la derecha de la imagen se ven las primeras obras para sustituir la antigua plaza.","Fiestas de La Aldea · pág. 17","plazaMusica","De época"],
    ["quiosco-2021.jpg","templete66","El quiosco reconstruido","2021","Fernando León","La reconstrucción de 2018 recuperó las columnas, la balaustrada y las liras del quiosco de la música. Detrás se ve la torre de la iglesia.","Fiestas de La Aldea · pág. 17","plazaMusica","Del lugar"],
    ["plaza-iglesia.jpg","templeteHoy","El quiosco y la iglesia de San Nicolás","Publicada en 2024","José Luis Sosa","El quiosco reconstruido en La Alameda y el frontis de la iglesia de San Nicolás de Tolentino. La fotografía abre el artículo del cronista municipal.","Fiestas de La Aldea · pág. 12","plazaMusica","Del lugar"]
  ];
  for(const [file,ref,titulo,fecha,autor,nota,pagina,historia,tipo] of imagenesLaAldea){
    imagenPublicada(file,ref,pagina,historia,titulo,fecha,autor,nota,tipo);
    const id=file.split('.')[0];
    const h=historiaDe(historia);
    if(!h.fotos.includes(id))h.fotos.push(id);
    for(const persona of historia==='excursion'?['bibiano']:['padreLeon','alberto','ana']){
      if(!P[persona].fotos.includes(id))P[persona].fotos.push(id);
    }
  }
  fotosCana.parrafos.splice(3,0,
    'El bagazo era la fibra que quedaba después de pasar la caña entre los rodillos del molino. En la fábrica se aprovechaba el jugo recién exprimido, el guarapo. Los niños, muertos de sed, encontraron en la fibra algo de aquel jugo dulce.',
    'Durante la guerra en Europa, con los mercados del tomate cerrados, las cañas habían ganado terreno en el valle. Cuando los escolares hicieron la excursión, los agricultores volvían a plantar tomates. A la fábrica de Ron del Charco le costaba ya conseguir caña en el pueblo. En una fotografía de aquellos años, un trabajador sentado junto a la máquina llena las botellas una a una.');
  fotosCana.juntoAlParrafo={3:'molino-tres-mazos',4:'embotelladora-1950'};
  fotosCana.piezas={4:['fabrica-42']};
  const terrazaMiguel=historiaDe('helados');
  terrazaMiguel.juntoAlParrafo={2:'plaza-iglesia'};
  terrazaMiguel.fotos.push('plaza-iglesia');
  terrazaMiguel.fuentes.push('templeteHoy');
  for(const id of ['piano','helados','casaColumnas','alberto','galope','discosLeon'])vincularHistoria(id,['plazaMusica']);
  vincularHistoria('plazaMusica',['piano','helados','casaColumnas','alberto','galope']);
  hito(1935,0,'El quiosco de La Alameda','El Ayuntamiento encargó a Pancho Rosales el templete de la música. Su padre, Simeón, había trabajado en la Casa de las Columnas.','ana alberto','aldea','templete35','quiosco-1935','Historia local');
  Object.assign(archivo.hitos.at(-1),{historia:'plazaMusica',otras:['simeon']});
  hito(1948,0,'La banda en las cuentas municipales','El 3 de junio se encargó al concejal delegado y al director de la banda la preparación de un reglamento.','ana alberto','aldea','bandaJunio48','quiosco-1935','Acta municipal');
  Object.assign(archivo.hitos.at(-1),{historia:'plazaMusica',otras:['bandaReglas48']});
  hito(1966,0,'El verano en que cambió la plaza','En agosto entró un tractor de orugas en La Alameda. La imagen recoge los primeros trabajos para sustituir la plaza y el quiosco.','padreLeon alberto','aldea','templete66','alameda-1966','Fotografía');
  archivo.hitos.at(-1).historia='plazaMusica';
  hito(2018,0,'El regreso del quiosco','Al reconstruir el templete en un lateral de la plaza se recuperaron las columnas y los motivos musicales. La foto es de 2021.','padreLeon alberto','aldea','templete66','quiosco-2021','Historia local');
  archivo.hitos.at(-1).historia='plazaMusica';

  const cuentasJose=historiaDe('cuentas');
  const bancoJose=facsimil('jose-banco-bilbao','bancoBilbao','cuentas','joseLeonP',
    'La primera fila empareja a José León del Pino con La Aldea y Mogán. El cuadro lleva fecha de 1958. Al pie, el investigador cita las memorias de 1960 del Banco de Bilbao en Las Palmas.',
    'jose-banco-bilbao-hoja');
  enPortada(cuentasJose,bancoJose,'La zona de cobro de José León del Pino','1958','Cuadro VIII · pág. 14',['joseLeonP']);
  cuentasJose.acceso='bancoBilbao';
  cuentasJose.parrafos.splice(4,0,'Debajo de la tabla, el historiador Manuel Rebollo López explica por qué los pagos del campo tenían su propio calendario. Entre la siembra y la venta de los frutos podían pasar meses. Los mayoristas adelantaban parte del dinero y, cuando se pedía un préstamo, hasta la cosecha que seguía en la tierra podía servir de garantía.');
  Object.assign(archivo.hitos.find(h=>h.fuente==='bancoBilbao'),{historia:'cuentas',foto:bancoJose.fichero});

  relato('mesaCenso','Un edicto en la pared de la iglesia','San Nicolás · 1909–1911',
    'epoca11 plaza-iglesia','ramos joseLL alcalde gonzalez luisaSosa joseLeonP','leonLista11 leonActa10 leonEdicto11',[
      'El 6 de enero de 1911 la junta electoral de San Nicolás tenía que hacer llegar una noticia a todo el pueblo. Sus vocales acababan de elegir quién presidiría la única mesa electoral. El anuncio iría a la pared exterior de la iglesia, el lugar donde los vecinos acostumbraban a leer los avisos.',
      'A Pedro del Pino Afonso le tocaba presidir la mesa. Wenceslao Hernández Armas lo sustituiría si hacía falta. Quien preparó la copia que viajó hasta la imprenta se presentó con los mismos nombres y apellidos que el padre de Faustina. Se llamaba Francisco Ramos Díaz y era secretario de la Junta Municipal del Censo.',
      'En febrero había que completar la mesa para las elecciones provinciales del 12 de marzo. Los vocales abrieron las listas por la M y avanzaron hacia la Z. Al llegar el turno de buscar suplentes, volvieron atrás. Ahora tocaba empezar por la L y caminar hacia la A.',
      'De aquel recorrido hacia atrás salieron dos Josés. El primero se apellidaba León Llarena y el segundo, León Martín. En abril, un edicto municipal reunió otra vez los mismos nombres. Esta vez figuraban al pie, uno como secretario del Ayuntamiento y otro como alcalde.',
      'La última pista está al pie de una columna del boletín de octubre de 1911. Francisco Ramos Díaz explica por qué le corresponde certificar los acuerdos de la junta. Es secretario del Juzgado Municipal. Para terminar de leer la noticia hay que volver a la parte alta de la columna siguiente.',
      'Allí, entre los mayores contribuyentes por industria, utilidades y minas, se leen los nombres de José León Llarena como vocal y de Francisco Ramos Díaz entre los suplentes para 1912 y 1913. El secretario que expide la copia el 15 de octubre firma como Francisco Ramos.',
      'Dos años antes, otro acuerdo había reunido a vecinos cuyos apellidos reaparecen en el árbol. Pedro de Sosa Suárez y Nicolás Sosa Suárez salieron elegidos vocales. En la lista de asistentes figuran Francisco Ramos González y José León Llarena. De la copia se ocuparon Francisco del Pino y Medina y Francisco Corrales Naranjo.',
      'En la familia de Isa, Sosa Suárez son los apellidos de su abuela Luisa. En la de Faustina, Francisco Ramos González y Francisco Ramos Díaz son los nombres de su abuelo y de su padre. Para distinguir a los parientes de los vecinos que se llamaban igual hay que encontrar a cada uno en un documento que nombre a su familia.'
    ],'El boletín identifica el oficio del secretario del Juzgado. Falta una segunda referencia que lo identifique con el maestro casado con María Magdalena León Llarena. La copia de octubre de 1909 se publicó en julio de 1910.');
  const mesaCenso=historiaDe('mesaCenso');
  const papeletas=prensaAbierta('mesaCenso',[
    ['0002129590',3,'sosa-leon-ramos-1909','vocalesCenso09','gonzalez joseLL luisaSosa joseLeonP','San Nicolás · 28 de octubre de 1909','Pedro y Nicolás, vocales del censo','Boletín Oficial de Canarias · 6 de julio de 1910 · pág. 3','En la primera columna, los nombres de los vocales y los asistentes preceden a la fecha de la certificación. La elección no indica parentescos.',true],
    ['0002130032',3,'secretario-censo-1911','presidirMesa11','ramos','San Nicolás · 6 de enero de 1911','El secretario de la junta electoral','Boletín Oficial de Canarias · 20 de enero de 1911 · pág. 3','Francisco Ramos Díaz certifica el acuerdo para escoger presidente y suplente de la mesa electoral de la sección única.',true],
    ['0002130184',4,'unica-mesa-1911','mesaFebrero11','ramos joseLL alcalde','San Nicolás · 26 de febrero de 1911','El orden de los apellidos en las listas','Boletín Oficial de Canarias · 31 de marzo de 1911 · pág. 4','La junta se reúne para completar la mesa de las elecciones provinciales del 12 de marzo en el distrito de Guía. La certificación es del 27 de febrero.',true],
    ['0002130624',1,'juzgado-ramos-1911','juzgadoOctubre11','ramos joseLL','San Nicolás · 15 de octubre de 1911','Un Francisco Ramos Díaz en el Juzgado Municipal','Boletín Oficial de Canarias · 30 de octubre de 1911 · pág. 1','Al pie de la tercera columna el secretario del Juzgado Municipal de San Nicolás da su nombre completo. La certificación continúa en la cuarta.',true]
  ]);
  const copiaPino=otroRecorte(papeletas.vocalesCenso09,'francisco-del-pino-1909','El texto que sigue a la elección identifica a Francisco del Pino y Medina como secretario del Ayuntamiento de San Nicolás.');
  const papelIglesia=otroRecorte(papeletas.presidirMesa11,'edicto-iglesia-1911','Los vecinos podían leer el edicto en el exterior de la iglesia parroquial. Pedro del Pino Afonso fue el presidente elegido y Wenceslao Hernández Armas, el suplente.');
  const suplentesMesa=otroRecorte(papeletas.mesaFebrero11,'suplentes-leon-1911','Desde la letra L hacia la A, los vocales eligieron a José León Llarena y a José León Martín como suplentes de los dos adjuntos.');
  const vocalesOct=otroRecorte(papeletas.juzgadoOctubre11,'vocal-jose-leon-1911','En la columna siguiente figuran José León Llarena entre los vocales y Francisco Ramos Díaz entre los suplentes para el bienio 1912–1913.');
  recorteEnAlbum(papelIglesia,'mesaCenso','Dónde se leían los avisos','6 de enero de 1911','Pág. 3 · columna 4');
  recorteEnAlbum(suplentesMesa,'mesaCenso','Dos suplentes de apellido León','26 de febrero de 1911','Pág. 4 · columna 2');
  recorteEnAlbum(papeletas.juzgadoOctubre11,'mesaCenso','El secretario del Juzgado de San Nicolás','15 de octubre de 1911','Pág. 1 · columna 3');
  recorteEnAlbum(vocalesOct,'mesaCenso','La otra mitad de la noticia','15 de octubre de 1911','Pág. 1 · columna 4');
  recorteEnAlbum(papeletas.vocalesCenso09,'mesaCenso','Los vocales del censo','28 de octubre de 1909','Pág. 3 · columna 1');
  mesaCenso.juntoAlParrafo={2:papelIglesia.fichero,3:suplentesMesa.fichero,4:papeletas.juzgadoOctubre11.fichero,5:vocalesOct.fichero,6:papeletas.vocalesCenso09.fichero};
  mesaCenso.acceso='juzgadoOctubre11';
  mesaCenso.mencionesRevisadas={
    1:{'Pedro del Pino Afonso':null,'Francisco Ramos Díaz':null},
    4:{'Francisco Ramos Díaz':null},
    5:{'José León Llarena':null,'Francisco Ramos Díaz':null,'Francisco Ramos':null},
    6:{'Pedro de Sosa Suárez':null,'Francisco Ramos González':null,'José León Llarena':null,'Francisco del Pino y Medina':null,'Francisco Corrales Naranjo':null},
    7:{Isa:'isabel',Luisa:'luisaSosa','Francisco Ramos González':'gonzalez','Francisco Ramos Díaz':'ramos'}
  };
  vincularHistoria('mesaCenso',['firmaRamos','relevoLeon','cuentas']);
  for(const id of ['firmaRamos','relevoLeon','leonLlarena','salRamos','cuentas'])vincularHistoria(id,['mesaCenso']);
  archivo.personas.ramos.biografia+=' En el boletín de octubre de 1911, un vecino de San Nicolás con su nombre aparece al frente de la secretaría del Juzgado Municipal. La copia del acta electoral permite leer los dos apellidos del secretario.';

  const mesaExtra=paginasDeActas('mesaCenso',[
    [35561,77,'del-pino-abril-1921','pinoAbril21','joseLeonP','3 de abril de 1921','El secretario Francisco del Pino Medina','El presidente comunica el fallecimiento de Francisco del Pino Medina y propone que lo sustituya Francisco del Pino Martín. El nombre del candidato continúa en la hoja siguiente.',porIdentificar],
    [35561,78,'del-pino-sustituto-1921','pinoInterino21','joseLeonP alcalde','3 de abril de 1921','El nombramiento de Francisco del Pino Martín','El acta recoge el nombramiento interino. En la misma sesión se encarga al concejal José León Martín un viaje a Las Palmas y se acuerda dar el pésame a la familia del secretario fallecido.',porIdentificar],
    [35561,80,'del-pino-oferta-1921','pinoAviso21','joseLeonP','17 de abril de 1921','Dos semanas después','El pleno recibe la noticia de que Francisco del Pino Martín no aceptó el puesto. No se expresa vínculo familiar entre los dos secretarios.',porIdentificar]
  ]);
  const darPesame=otroDetalle(mesaExtra.pinoInterino21,'del-pino-pesame-1921','Los concejales encargaron a dos compañeros que visitaran a la familia de Francisco del Pino Medina en nombre del Ayuntamiento.');
  const posPino=mesaCenso.parrafos.length-1;
  mesaCenso.parrafos.splice(posPino,0,
    'En ese mismo boletín, unas líneas más abajo, Francisco del Pino y Medina se presenta como secretario del Ayuntamiento. En el libro del pleno del 3 de abril de 1921 consta la muerte del secretario Francisco del Pino Medina. Dos concejales recibieron el encargo de visitar a la familia para darle el pésame.',
    'La propuesta de sustitución ocupa el final de una hoja y el principio de la siguiente. El candidato también se llamaba Francisco del Pino, pero su segundo apellido era Martín. El acta decía que aceptaba el puesto. Dos semanas después, el 17 de abril, el presidente explicó al pleno que había rechazado el nombramiento.');
  mesaCenso.mencionesRevisadas[posPino+2]=mesaCenso.mencionesRevisadas[posPino];
  mesaCenso.mencionesRevisadas[posPino]={'Francisco del Pino y Medina':null,'Francisco del Pino Medina':null};
  mesaCenso.mencionesRevisadas[posPino+1]={'Francisco del Pino':null};
  mesaCenso.fecha='San Nicolás · 1909–1921';
  mesaCenso.piezas={1:[papeletas.presidirMesa11.fichero],7:[copiaPino.fichero,darPesame.fichero],8:[mesaExtra.pinoAbril21.fichero,mesaExtra.pinoInterino21.fichero,mesaExtra.pinoAviso21.fichero]};
  hito(1911,0,'La mesa electoral de San Nicolás','En la certificación de octubre el secretario del Juzgado Municipal firma como Francisco Ramos. Su nombre completo, Francisco Ramos Díaz, aparece al principio de la noticia. En la otra columna se lee también José León Llarena.','ramos joseLL','aldea','juzgadoOctubre11',papeletas.juzgadoOctubre11.fichero,'Identidad por cotejar');
  Object.assign(archivo.hitos.at(-1),{historia:'mesaCenso',otras:['presidirMesa11','mesaFebrero11']});

  const escuelaCasa=historiaDe('planoBibiano');
  const viviendaDocente=paginasDeActas('planoBibiano',[
    [35535,376,'maestros-sesion-1946','sesionAlquiler46','bibiano','18 de agosto de 1946','Una sesión extraordinaria en agosto','La sesión que trató los dos alquileres se abre en el folio 370. El acta nombra al alcalde accidental Juan León Martín.'],
    [35535,378,'casa-habitacion-1946','viviendaMaestros46','bibiano','18 de agosto de 1946','Cuarenta pesetas para vivienda','Folio 372. El Ayuntamiento acuerda elevar a cuarenta pesetas mensuales la asignación de casa habitación de los maestros nacionales e incluir el aumento en el siguiente presupuesto.']
  ]);
  escuelaCasa.parrafos[4]='El 18 de agosto de 1946, el secretario anotó dos cantidades en hojas consecutivas. Por el alquiler de la casa donde funcionaba la escuela de niños número 1, el Ayuntamiento pagaría cincuenta pesetas al mes. Al volver la hoja aparece otro gasto. A propuesta del alcalde, la ayuda para que los maestros se alojaran en el pueblo subiría a cuarenta pesetas mensuales en el presupuesto siguiente.';
  escuelaCasa.piezas[4].push(viviendaDocente.viviendaMaestros46.fichero);
  const recPedro38=archivo.recortes.find(c=>c.ref==='pedro38');
  Object.assign(recPedro38,{completa:'pedro-exportador-1938-hoja',formatoPagina:'jpg'});
  const recCab38=facsimil('registro-exportadores-1938','cabecera38','almacen','pedroO','La cabecera explica las cuatro partes de cada asiento, el nombre, la dirección, los productos y el número de registro.','registro-exportadores-1938-hoja');
  recorteEnAlbum(recPedro38,'almacen','Pedro Sánchez Ojeda en el registro de exportadores','11 de septiembre de 1938','Anexo 2 · pág. 13');
  historiaDe('almacen').piezas={1:[recPedro38.fichero],2:[recCab38.fichero]};
  relato('anunciosTomate','Dos anuncios en tinta roja','La Aldea · 1938–1954',
    'cuba-juan-leon-1949 epoca10','pedroO juanLeonM padreLeon nestor paco ramos bibiano','pedro38 cabecera38 pozos47 galasLeon bandaJunio48',[
      'Un café de la carretera de Argual, una sastrería de Santa Cruz de La Palma y un hotel se anunciaban en la misma página del suplemento para 1949 de la revista Islas Canarias. En la columna izquierda, entre dos rayas rojas, a Francisco Ramos le bastaron tres líneas. Su nombre, su oficio de exportador de tomates y el nombre del pueblo, La Aldea.',
      'Un poco más arriba, en la misma columna, se anunciaba otro vecino. Juan León Martín se presentaba como cosechero de tomates y como apoderado de la casa Hijos de Juan Rodríguez. El primero vendía al exterior. El segundo hacía constar que cultivaba y que podía actuar en nombre de una empresa.',
      'Los dos apellidos de Juan permiten buscar el nombre en una lista anterior. En septiembre de 1938 el registro de exportadores situó en La Aldea de San Nicolás a un Juan León Martín. Le correspondía el número 509. Dos páginas antes, junto al 466, se lee Pedro Sánchez Ojeda, el nombre del hermano de Bibiano. Los dos renglones terminan con la misma palabra, tomates.',
      'La revista ya había enviado a un periodista al valle en mayo de 1947. Entonces publicó una fotografía del alcalde, Juan León Martín. El periodista le preguntó qué necesitaba el pueblo. En la conversación salieron el agua de los pozos y la carretera.',
      'Al llegar septiembre, tres días antes de la fiesta de San Nicolás, el Ayuntamiento dejó en manos del alcalde los preparativos de los festejos. En agosto de 1954 el nombre de Juan León Martín se lee de nuevo entre los cuatro hombres elegidos para organizar la fiesta.',
      'En las galas del Charco, el nombre aparece en otra historia. Néstor hablaba de su tío Juan León Martín, el hermano de Miguelito, como el hombre que preparaba las coreografías de las galas del Charco. Su padre, Miguelito, dirigía la rondalla Alas del Nublo.',
      '¿Era el tío de Néstor el mismo Juan que se anunciaba en tinta roja? Para responder habría que encontrar al cosechero en un documento que nombrase también a Miguelito. Con el anuncio de Francisco la dificultad empieza antes. En casa de Faustina se llamaban Francisco Ramos tanto su padre como su hermano Paco, y la revista omitió el segundo apellido.'
    ],'El registro, el anuncio, la entrevista y el recuerdo de Néstor permiten distinguir cuatro menciones de Juan León Martín. Se conservan por separado hasta poder atribuirlas a la misma persona.');
  const avisos49=historiaDe('anunciosTomate');
  const avisosCuba=prensaAbierta('anunciosTomate',[
    ['0004275534',1,'cuba-islas-1949','suplIslas49','juanLeonM paco','Gran Canaria · 1949','El suplemento para 1949','Islas Canarias · suplemento para 1949 · pág. 1','La cabecera del ejemplar lo identifica como suplemento para 1949. En la hoja siguiente se concentran los anuncios.'],
    ['0004275534',2,'cuba-juan-leon-1949','cosechero49','juanLeonM','La Aldea · 1949','Juan León Martín, cosechero y apoderado','Islas Canarias · suplemento para 1949 · pág. 2','Segundo anuncio de la columna izquierda. La casa comercial a la que representa se llama Hijos de Juan Rodríguez.',true]
  ]);
  const exportaRamos49=otroRecorte(avisosCuba.cosechero49,'cuba-tomates-1949','En la misma columna, debajo de Silvestre Angulo, se anuncia Francisco Ramos, exportador de tomates en La Aldea. No se imprime su segundo apellido.');
  exportaRamos49.personas=['paco','ramos'];
  for(const id of exportaRamos49.personas){
    archivo.personas[id].fuentes.push('cosechero49');
    archivo.documentos.find(d=>d.ref==='cosechero49').personas.push(id);
  }
  recorteEnAlbum(avisosCuba.cosechero49,'anunciosTomate','Un cosechero en la primera columna','1949','Suplemento · pág. 2');
  recorteEnAlbum(exportaRamos49,'anunciosTomate','Francisco Ramos, exportador de tomates','1949','Suplemento · pág. 2');
  documento('juanExportador38','anunciosTomate','juanLeonM','registro','La Aldea · 11 sep 1938','El exportador número 509','BOE · núm. 73 · anexo 2 · pág. 15','Juan León Martín figura como exportador de tomates en La Aldea de San Nicolás. El registro no identifica a su familia.','https://www.boe.es/gazeta/dias/1938/09/11/pdfs/BOE-1938-73.pdf#page=27');
  const recJuan38=Object.assign(recorteDeArchivo('juan-exportador-1938','juanExportador38','anunciosTomate','juanLeonM','En la primera columna, entre los asientos 508 y 510. El producto anotado es el tomate.',true),{completa:'juan-exportador-1938-hoja',formatoPagina:'jpg'});
  recorteEnAlbum(recJuan38,'anunciosTomate','Juan León Martín en el registro de exportadores','11 de septiembre de 1938','Anexo 2 · pág. 15');
  const fiestasJuan=paginasDeActas('anunciosTomate',[
    [35535,424,'fiestas-alcalde-1947','fiestasSept47','juanLeonM','7 de septiembre de 1947','A tres días de la fiesta de San Nicolás','Folio 418. En el margen derecho figura el alcalde Juan León Martín. La comisión confía en él para organizar los festejos del día 10.',porIdentificar],
    [35537,248,'ayuntamiento-agosto-1954','fechaFiestas54','juanLeonM','11 de agosto de 1954','La reunión del 11 de agosto','La fecha está en la primera hoja de la sesión ordinaria. La relación de los cuatro comisionados se encuentra dos imágenes más adelante.',porIdentificar],
    [35537,250,'comision-fiestas-1954','comisionFiestas54','juanLeonM','11 de agosto de 1954','El cuarto nombre de la comisión de fiestas','Juan León Martín cierra la lista de cuatro vecinos para las fiestas de San Nicolás de Tolentino. La lectura no incluye parentescos.',porIdentificar]
  ]);
  const fiestasAcuerdo=otroDetalle(fiestasJuan.fiestasSept47,'fiestas-septiembre-1947','Los concejales recuerdan que el alcalde ya había organizado otros festejos del pueblo y se ofrecen a colaborar con él.');
  avisos49.fotos.push('juan-alcalde-la-aldea-1947');
  avisos49.acceso='cosechero49';
  avisos49.piezas={1:[exportaRamos49.fichero],2:[recJuan38.fichero,recPedro38.fichero],4:[fiestasAcuerdo.fichero,fiestasJuan.comisionFiestas54.fichero]};
  avisos49.juntoAlParrafo={3:'juan-alcalde-la-aldea-1947'};
  avisos49.mencionesRevisadas={
    0:{'Francisco Ramos':null},1:{'Juan León Martín':null,'Juan Rodríguez':null},
    2:{Juan:null,'Juan León Martín':null,'Pedro Sánchez Ojeda':'pedroO',Bibiano:'bibiano'},
    3:{'Juan León Martín':null},4:{'Juan León Martín':null},
    5:{'Juan León Martín':'juanLeonM',Miguelito:'padreLeon'},
    6:{Juan:null,Francisco:null,'Francisco Ramos':null,Paco:'paco',Faustina:'faustina',Miguelito:'padreLeon'}
  };
  vincularHistoria('anunciosTomate',['almacen','helados','plazaMusica','planoBibiano']);
  for(const id of ['almacen','plazaMusica','planoBibiano','helados'])vincularHistoria(id,['anunciosTomate']);

  // El dato de filiación y la condición de arrendatario proceden de fondos distintos.
  const libroPadres=historiaDe('padresBibiano');
  const boePuerto='https://www.boe.es/gazeta/dias/1959/08/25/pdfs/BOE-1959-203.pdf#page=';
  documento('proyectoPuerto59','padresBibiano','donPedro bibiano','registro','La Aldea · 10 de julio de 1959',
    'Una carretera aprobada en junio de 1917','BOE n.º 203 · 25 de agosto de 1959 · pág. 11350',
    'El anuncio de la Jefatura de Obras Públicas de Las Palmas remite a la orden de 19 de junio de 1917 y abre un plazo de quince días laborables para rectificar errores u oponerse a la ocupación.',boePuerto+'30');
  documento('finPuerto59','padresBibiano','donPedro bibiano','registro','La Aldea · agosto de 1959',
    'Las últimas cinco fincas y la clave de las columnas','BOE n.º 203 · 25 de agosto de 1959 · pág. 11352',
    'La lista acaba en la finca 53. Las notas explican la cabida, la clase de finca y la parte que se iba a ocupar.',boePuerto+'32');
  Object.assign(finca24,{completa:'puerto-tabla-1959-hoja',formatoPagina:'jpg'});
  const avisoPuerto=facsimil('proyecto-puerto-1959','proyectoPuerto59','padresBibiano','donPedro bibiano',
    'El proyecto era de 1917. El anuncio de expropiación está fechado en julio de 1959 y se publicó en agosto.','proyecto-puerto-1959-hoja');
  const columnasPuerto=facsimil('puerto-tabla-1959','finca24','padresBibiano','donPedro bibiano',
    'De izquierda a derecha se leen el número, el propietario, la clase de finca, la descripción, la cabida aproximada, la parte afectada y el arrendatario.','puerto-tabla-1959-hoja');
  const finalPuerto=facsimil('puerto-notas-1959','finPuerto59','padresBibiano','donPedro bibiano',
    'La nota 4 aclara el lugar de la ocupación. En la fila 24 la palabra «Derecha» se refiere a la finca.','puerto-notas-1959-hoja');
  libroPadres.parrafos[9]='A la carretera de La Aldea a su puerto le habían dado el visto bueno el 19 de junio de 1917. Cuarenta y dos años después, el boletín anunció los terrenos que pensaba ocupar el Estado. Los vecinos disponían de quince días laborables para corregir errores o presentar objeciones. La lista se extendía a lo largo de dos páginas y reunía 53 fincas.';
  libroPadres.parrafos[10]='En la fila 24, una tierra de regadío de media fanegada, hay que leer los dos extremos del renglón. A la izquierda está el propietario, Pedro Sánchez Rodríguez. A la derecha, en la columna de los arrendatarios, se lee «Viviano Sánchez Ojeda y hermanos». Así, con dos uves. Si Viviano era el maestro Bibiano, los hermanos arrendaban una tierra de Pedro. El papel registra el arriendo y deja abierta la pregunta de si aquel hombre era su padre.';
  libroPadres.piezas={9:[avisoPuerto.fichero],10:[columnasPuerto.fichero,finca24.fichero,finalPuerto.fichero]};
  const inventarioGuia='https://www.gobiernodecanarias.org/cmsgob1/export/sites/cultura/archivo_historico_lp/.content/AHPLP_galerias/FONDOS_AHPLP_pdf/FE_PUBLICA/AHPLP_REGISTRALES/HIPOTECAS_GUIA_.pdf#page=13';
  documento('guiaFicheros','padresBibiano','donPedro doloresO','registro','Distrito de Guía · 1909–1921',
    'Índices por personas y fincas de Guía','Archivo Histórico Provincial de Las Palmas · Inventario de la Contaduría de Hipotecas de Guía · pág. 13',
    'Ficheros 71 y 72, D/93.1.1. Para derechos reales, libro 327 de 1909, caja 43, D/92.2.2, y libros 347 y 349 de 1920 y 1921, caja 49, D/92.2.3. Son referencias para buscar una posible transmisión de bienes.',inventarioGuia);
  facsimil('guia-libros-tramites','guiaFicheros','padresBibiano','donPedro doloresO',
    'Los libros de 1920 y 1921 están en la caja 49. En la página completa figuran también los ficheros de personas y fincas. El inventario describe los libros, sin identificar a los titulares.','guia-libros-tramites-hoja');
  const registrosPuerto=[
    ['rustica1920','1920–1921','2','Riqueza rústica y pecuaria','1e2288dd9a6720000000000000001e4e'],
    ['urbana1939','1939','16','Riqueza urbana','1e2288deb15560000000000000001e4e'],
    ['rustica1940','1940','18','Riqueza rústica y pecuaria','1e2288dedfb860000000000000001e4e']
  ];
  for(const [ref,anio,num,tipo,signatura] of registrosPuerto){
    documento(ref,'padresBibiano','donPedro doloresO','registro','San Nicolás de Tolentino · '+anio,tipo+' de San Nicolás en '+anio,
      'Archivo Histórico Provincial de Las Palmas · AHPLP-AMILLARAMIENTOS-033/'+num,
      'Ficha del amillaramiento de la Delegación de Hacienda. La descripción permite localizar el libro. Los nombres de los contribuyentes se consultan en sus folios.',
      'https://www3.gobiernodecanarias.org/aplicaciones/publicadoresperia/#/showDescripcion/'+signatura);
  }
  libroPadres.consulta={titulo:'Las tierras y las casas de Pedro y Dolores',
    texto:'Los amillaramientos eran las listas que Hacienda utilizaba para repartir los impuestos. En San Nicolás se conservan dos libros del campo y otro de las casas para los años que rodean la historia de la familia. Falta leer los folios de los contribuyentes. Si una finca cambió de manos, el índice de Guía permite buscarla también por el nombre del titular.',
    enlaces:[...registrosPuerto.map(([ref,anio,num,tipo])=>[ref,anio+' · '+tipo+' · 033/'+num]),['guiaFicheros','Guía · Ficheros 71 y 72, por fincas y personas']]};

  relato('garajeBibiano','El garaje de Papá Juan','De San Nicolás a la Playa · 17 de diciembre de 1950',
    'garaje-bibiano-1950 preside-paco-diciembre-1950 finca-24-puerto-1959','bibiano paco faustina','testimonio casaAldea orquestas finca24',[
      'En el margen izquierdo de una página del libro de actas de La Aldea caben tres líneas de letra menuda. El secretario anotó en ellas el nombre de Bibiano Sánchez Ojeda y el asunto que llevaba al Ayuntamiento aquel domingo. Papá Juan quería construir un garaje.',
      'A las once de la mañana se había abierto la sesión en las casas consistoriales. En el primer renglón de la lista, bajo la palabra «Alcalde», aparece Francisco Ramos León. Era Paco, hermano de Faustina y cuñado de Bibiano.',
      'Tres páginas más adelante se lee dónde iba a estar el garaje. Si uno salía de San Nicolás camino de la Playa, había que llegar al kilómetro dos. Los concejales examinaron el proyecto y los planos que había presentado Bibiano y le dieron permiso para empezar. A la una de la tarde terminó la sesión.',
      'Nueve años después, en la relación de terrenos que se iban a expropiar para la carretera al puerto, aparece «Viviano Sánchez Ojeda y hermanos». La finca 24 era de regadío. El número de la finca y el kilómetro de la carretera son dos referencias distintas. Para saber en qué parcela se levantaría el garaje y si llegó a construirse, la mejor pista son aquellos planos.'
    ]);
  const historiaGaraje=historiaDe('garajeBibiano');
  const sesionGaraje=paginasDeActas(historiaGaraje.id,[
    [35537,22,'garaje-bibiano-1950','garaje50','bibiano','17 de diciembre de 1950','Los planos del garaje de Bibiano Sánchez Ojeda','Folio 8 vuelto. Entre el proyecto y la autorización para empezar las obras, el secretario anotó el emplazamiento en el kilómetro segundo de la carretera de San Nicolás a la Playa.'],
    [35537,19,'preside-paco-diciembre-1950','alcaldeGaraje50','paco','17 de diciembre de 1950','Francisco Ramos León abre la sesión','Folio 7 recto. El libro nombra dos veces al alcalde, en la lista de la izquierda y en el encabezamiento de la sesión ordinaria en segunda convocatoria.'],
    [35537,23,'firmas-garaje-1950','cierreGaraje50','paco','17 de diciembre de 1950','El sello de la Alcaldía y las firmas del pleno','Folio 9 recto. La sesión terminó a la una de la tarde. Bajo el último renglón quedaron el sello municipal y las rúbricas.']
  ]);
  enPortada(historiaGaraje,sesionGaraje.garaje50,'El permiso para el garaje de Bibiano','17 dic 1950','Libro 28 · folio 8 vuelto');
  recorteEnAlbum(sesionGaraje.alcaldeGaraje50,historiaGaraje.id,'El alcalde en la cabecera del acta','17 dic 1950','Libro 28 · folio 7 recto');
  historiaGaraje.acceso='garaje50';
  historiaGaraje.piezas={1:['preside-paco-diciembre-1950'],2:['firmas-garaje-1950'],3:['finca-24-puerto-1959']};
  historiaGaraje.mencionesRevisadas={0:{'Papá Juan':'bibiano'},1:{Paco:'paco',Faustina:'faustina',Bibiano:'bibiano'},3:{'Viviano Sánchez Ojeda':null}};
  for(const id of ['padresBibiano','planoBibiano','callePaco','abastosPaco'])vincularHistoria(id,[historiaGaraje.id]);
  vincularHistoria(historiaGaraje.id,['padresBibiano','planoBibiano','callePaco','abastosPaco']);
  P.bibiano.biografia=P.bibiano.biografia.replace('En 1954 ascendió','En diciembre de 1950 el Ayuntamiento de La Aldea le aprobó los planos de un garaje en el kilómetro dos de la carretera de la Playa. En 1954 ascendió');
  hito(1950,0,'El garaje de Papá Juan','El 17 de diciembre, en un pleno presidido por Francisco Ramos León, el Ayuntamiento autorizó a Bibiano Sánchez Ojeda a iniciar las obras de un garaje en la carretera de la Playa.','bibiano paco','aldea','garaje50','garaje-bibiano-1950','Acta municipal');
  Object.assign(archivo.hitos.at(-1),{historia:historiaGaraje.id,mes:12,dia:17,otras:['alcaldeGaraje50','cierreGaraje50']});

  relato('esquinaOjeda','El cuñado del alcalde y el puesto de turrón','La Palmilla y la esquina del bar · 1952–1956',
    'cunado-paco-1952 epoca11','paco carmen pepeO faustina lali juanA felix','hermanosOjeda familiaS primerasGalas tioFelix',[
      'El 25 de noviembre de 1952, Francisco Ramos León dejó su puesto al primer teniente de alcalde, Luis Romero Sánchez. Tocaba hablar de una casa de La Palmilla. En medio de la página, el secretario explicó por qué se apartaba Paco. El dueño, José Ojeda Araujo, era «cuñado de dicho Sr. Alcalde».',
      'El asunto venía de tres semanas atrás. El 4 de noviembre, el Ayuntamiento había contestado a José que debía ajustarse al plano del pueblo. El acta del día 25 cuenta que el permiso se había denegado y que le habían dado aviso el día 8. Ahora el pleno le pedía que parase las obras.',
      'Años después volvió a aparecer el nombre de José Ojeda Araujo, esta vez por un puesto de turrón. Tomás Guerra Oliva quería reservarse la esquina del bar para todas las fiestas que se celebraran en el pueblo. En octubre de 1955, los concejales dejaron la petición sobre la mesa.',
      'La respuesta llegó en febrero de 1956. Había tanto tráfico que el Ayuntamiento consideró peligroso para los peatones instalar un puesto fijo. Al justificar la negativa, el secretario dejó escrito quién era el propietario del bar.',
      'En casa, al marido de Titi Carmen lo recuerdan como Pepe Ojeda del Hoyo. Carmen y Paco eran hermanos de Faustina. Por eso el nombre y el parentesco encajan. Las actas omiten el nombre de la mujer de José. Una partida que reúna a María del Carmen Ramos León y José Ojeda Araujo permitiría reconocer al matrimonio.',
      '¿Y dónde estaba el bar? Al contar cómo nació la Subida de la Rama, Francisco Valencia del Pino recordó una tarde en La Rambla y mencionó a Pepe Ojeda. El secretario habla del bar de José Ojeda Araujo sin decir cómo se llamaba. Queda por saber si el turronero y los amigos de la Subida de la Rama pensaban en la misma esquina.'
    ]);
  const esquinaBar=historiaDe('esquinaOjeda');
  const esquinaPapeles=paginasDeActas(esquinaBar.id,[
    [35537,152,'sesion-paco-1952','pacoSesion52','paco','25 de noviembre de 1952','El alcalde que abrió la sesión','La relación de asistentes y el texto de la convocatoria identifican a Francisco Ramos León como alcalde presidente. Sesión extraordinaria del 25 de noviembre.'],
    [35537,153,'cunado-paco-1952','cunadoAlcalde52','paco pepeO carmen','25 de noviembre de 1952','José Ojeda Araujo, cuñado del alcalde','Folio 74 recto. El acta dice que José era cuñado del alcalde. Al tratar las obras de La Palmilla, Luis Romero Sánchez sustituyó a Francisco Ramos León. El nombre de la esposa de José no figura en el acuerdo.',{pendiente:true}],
    [35537,145,'casa-ojeda-plano-1952','casaOjeda52','pepeO','4 de noviembre de 1952','El plano de población y la casa de José Ojeda Araujo','Folio 70 recto. Al reanudarse la sesión del primero de noviembre, el Ayuntamiento exige que el proyecto de la casa respete el plano de población.',{pendiente:true}],
    [35537,317,'turron-octubre-1955','sesionTurron55','pepeO','6 de octubre de 1955','El pleno de octubre de 1955','La fecha y los asistentes preceden a la solicitud para instalar un puesto en la esquina del bar. La sesión se abrió a las seis de la tarde.',{pendiente:true}],
    [35537,318,'esquina-ojeda-1955','turron55','pepeO','6 de octubre de 1955','Un puesto de feria para vender turrón','Tomás Guerra Oliva pidió un sitio fijo para todas las fiestas en la esquina del bar de José Ojeda Araujo. El Ayuntamiento lo dejó pendiente de estudio.',{pendiente:true}],
    [35537,348,'turron-febrero-1956','sesionTurron56','pepeO','2 de febrero de 1956','La sesión que resolvió la petición','El 2 de febrero de 1956 los concejales se reunieron a las seis de la tarde. Dos páginas después aparece la resolución de la solicitud.',{pendiente:true}],
    [35537,350,'confiteria-ojeda-1956','confiteria56','pepeO','2 de febrero de 1956','La esquina del bar de José Ojeda Araujo','La respuesta identifica al dueño del bar, recoge la fecha del escrito de Tomás Guerra Oliva, el 16 de septiembre de 1955, y explica por qué se denegó el puesto de confitería.',{pendiente:true}]
  ]);
  enPortada(esquinaBar,esquinaPapeles.cunadoAlcalde52,'La casa de La Palmilla y el cuñado del alcalde','25 nov 1952','Libro 28 · folio 74 recto');
  recorteEnAlbum(esquinaPapeles.turron55,esquinaBar.id,'El puesto de turrón junto al bar','6 oct 1955','Libro 28 · folio 156 vuelto');
  recorteEnAlbum(esquinaPapeles.confiteria56,esquinaBar.id,'La respuesta al turronero','2 feb 1956','Libro 28 · folio 172 vuelto');
  esquinaBar.acceso='cunadoAlcalde52';
  esquinaBar.piezas={1:['casa-ojeda-plano-1952']};
  esquinaBar.cotejoListas={posicion:3,encabezado:'Fecha',miniaturas:true,
    titulo:'Tres sesiones en un mismo libro',ayuda:'A la izquierda está la fecha de cada sesión. A la derecha, el renglón que nombra a José Ojeda Araujo. Pulsa sobre la escritura para leerla.',
    nombres:['Comienzo del acta','El acuerdo'],filas:[
      ['25 de noviembre de 1952',['Paco preside','sesion-paco-1952'],['Su cuñado','cunado-paco-1952']],
      ['6 de octubre de 1955',['Octubre','turron-octubre-1955'],['El puesto','esquina-ojeda-1955']],
      ['2 de febrero de 1956',['Febrero','turron-febrero-1956'],['La respuesta','confiteria-ojeda-1956']]
    ]};
  esquinaBar.mencionesRevisadas={
    0:{'Francisco Ramos León':'paco','Luis Romero Sánchez':null,'José Ojeda Araujo':null},
    1:{José:null},2:{'José Ojeda Araujo':null,'Tomás Guerra Oliva':null},
    4:{'Titi Carmen':'carmen','Pepe Ojeda del Hoyo':'pepeO',Carmen:'carmen',Paco:'paco',Faustina:'faustina','María del Carmen Ramos León':'carmen','José Ojeda Araujo':null},
    5:{'Pepe Ojeda':null,'José Ojeda Araujo':null}
  };
  documento('ojedaHoyo',esquinaBar.id,'pepeO','registro','La Aldea · El Hoyo','Los apellidos Ojeda Araujo en El Hoyo',
    'Ayuntamiento de La Aldea de San Nicolás · Homenaje a Antonio María Ojeda García · 22 de julio de 2021',
    'La semblanza identifica a Francisco Ojeda Araujo, padre del músico, como natural del barrio de El Hoyo. No da el nombre de sus hermanos.',
    'https://laaldeasanicolas.es/el-profesor-y-compositor-aldeano-antonio-maria-ojeda-sera-homenajeado-en-la-ii-edicion-de-la-aldea-canta/');
  esquinaBar.consulta={titulo:'¿Qué quería decir «del Hoyo»?',texto:'El Hoyo es un barrio de La Aldea. En la historia del compositor Antonio María Ojeda García, el Ayuntamiento recuerda que su padre, Francisco Ojeda Araujo, era de allí. Le enseñó las primeras notas a los ocho años. Los apellidos y el barrio vuelven a coincidir, pero el relato no indica si Francisco y José eran parientes.',enlaces:[['ojedaHoyo','Francisco y su hijo, el compositor'],['primerasGalas','El recuerdo de Pepe en La Rambla']]};
  for(const id of ['lali','felix','callePaco'])vincularHistoria(id,[esquinaBar.id]);
  vincularHistoria(esquinaBar.id,['lali','subidaRama','felix','callePaco','helados']);
  const casaTiti=historiaDe('lali');
  casaTiti.parrafos[1]='Eulalia es Lali. De su hermano pequeño, Juan Antonio, en casa cuentan que le encantaban los inventos.';
  casaTiti.parrafos.push('En 1952, al tratar una obra en La Palmilla, el secretario del Ayuntamiento anotó el nombre de un cuñado de Paco. Lo llamó José Ojeda Araujo. En casa, al padre de Lali lo llamaban Pepe Ojeda del Hoyo. ¿Eran el mismo hombre?');
  casaTiti.mencionesRevisadas={...casaTiti.mencionesRevisadas,0:{Eulalia:'lali','Juan Antonio':'juanA'},1:{'Juan Antonio':'juanA'},2:{'Juan Antonio':'juanA'},3:{Paco:'paco','José Ojeda Araujo':null,Lali:'lali','Pepe Ojeda del Hoyo':'pepeO'}};
  casaTiti.personas.push('paco');
  casaTiti.fuentes.push('cunadoAlcalde52');
  (casaTiti.piezas||={})[3]=['cunado-paco-1952'];
  P.pepeO.biografia='Los sobrinos de María del Carmen Ramos León, Titi Carmen, conocían a su marido como Pepe Ojeda del Hoyo. Sus hijos son Eulalia, a quien llaman Lali, y Juan Antonio, el menor. Un acta de 1952 llama cuñado del alcalde Francisco Ramos León a José Ojeda Araujo. La partida de matrimonio podría aclarar si así se llamaba Pepe.';
  hito(1952,0,'Paco deja el puesto a su teniente de alcalde','El 25 de noviembre, al tratar las obras de una casa de José Ojeda Araujo en La Palmilla, Francisco Ramos León dejó la presidencia. El acta identifica al dueño como cuñado del alcalde.','paco','aldea','cunadoAlcalde52','cunado-paco-1952','Acta municipal');
  Object.assign(archivo.hitos.at(-1),{historia:esquinaBar.id,mes:11,dia:25,otras:['pacoSesion52','casaOjeda52']});

  // Cada fotografía histórica se relaciona con la época y el lugar que da su pie.
  // El campo de los partidos y el de las solicitudes municipales pueden ser distintos.
  const libroFerias='https://www.saltodelpastorcanario.org/web/wp-content/uploads/2011/09/La-Tradici%C3%B3n-Ganadera-en-La-Aldea..pdf#page=';
  const creditoFerias='Francisco Suárez Moreno · La tradición ganadera en La Aldea · Grupo El Salem, 2007';
  const imagenesDelLlano=[
    [5,'pastos50','almacen','Las cabras de El Palillo y Tocodomán','La primera vista sitúa el ganado de José Bruno Moreno en El Palillo de Tasarte en los años cincuenta. La segunda es de Leopoldo Ojeda en Tocodomán.'],
    [9,'gananesAldea','esquinaOjeda','De La Palmilla al barranquillo de La Plaza','Cuatro fotografías muestran el trabajo de la yunta, el ordeño y los gañanes de Tasarte. La primera identifica a Leopoldo Ojeda junto al arado.'],
    [11,'feriaCercado','futbolJavier','El cercado junto a La Sociedad','El autor explica que el recinto de la feria también se usó como campo de fútbol. En la misma página se identifica a los marchantes de 1946.'],
    [19,'feriaLlano','futbolJavier','Las ferias de Los Calixtos y La Plaza','La lámina distingue la feria del llano hacia 1954 o 1955 y la del barranquillo de La Plaza el 10 de septiembre de 1959.']
  ];
  for(const [pag,ref,id,titulo,pie] of imagenesDelLlano)
    documento(ref,id,'','foto','La Aldea · El campo y la feria',titulo,creditoFerias+' · pág. '+pag,pie,libroFerias+pag);
  for(const [id,extension,ref,titulo,fecha,texto,credito] of [
    ['tasarte-palillo-1950','png','pastos50','El rebaño de José Bruno Moreno','Década de 1950','El Palillo de Tasarte. Los dos hombres y las cabras avanzan por el camino. Al fondo se ven las casas del barrio.'],
    ['tocodoman-1933','png','pastos50','El ganado de Tocodomán','1933–1934','Leopoldo Ojeda fotografió el rebaño en el valle, con las montañas detrás.','Leopoldo Ojeda'],
    ['yunta-palmilla','jpg','gananesAldea','La yunta en La Palmilla','Hacia 1933–1934','El pie identifica al propio fotógrafo, Leopoldo Ojeda, apoyado en el arado. La imagen muestra el barrio casi veinte años antes del acuerdo municipal sobre la casa de José.','Leopoldo Ojeda'],
    ['cabra-barranquillo-1960','png','gananesAldea','Ordeño en el barranquillo de La Plaza','Hacia 1960','Tres hombres y una cabra en el barranquillo donde se reunía el ganado para la feria.'],
    ['yunta-cabo-verde-1960','png','gananesAldea','Arando en Cabo Verde','Hacia 1960','Dos animales tiran del arado en una tierra de labor de Cabo Verde. Se ve la huella de los surcos.'],
    ['tasarte-gananes-1960','png','gananesAldea','Dos gañanes en Tasarte','Hacia 1960','Los gañanes se ocupaban de las labores de la tierra y de cuidar la yunta. El pie sitúa a estos dos hombres en Tasarte.'],
    ['marchantes-1946','png','feriaCercado','Después del remate en La Aldea','1946','El cronista identifica a Antonio León, Nicolás Ojeda, José Vega, a quien llamaban Pepito Lucía, y Marianito Suárez. Detrás, Nicolás Ojeda hijo y Félix Valencia.'],
    ['feria-calixtos-1954','png','feriaLlano','La feria en el llano de Los Calixtos','Hacia 1954–1955','En el cercado junto a La Sociedad se celebró la feria de ganado. El mismo llano servía para jugar al fútbol.'],
    ['feria-valle-ganado','jpg','feriaLlano','Las reses entre los vecinos','Sin fecha individual','El panorama central de la lámina de las ferias permite ver la gente, las reses y el perfil del valle. La fecha impresa junto a la foto superior corresponde a esa otra vista.'],
    ['feria-toro-premiado','png','feriaLlano','Un toro premiado','Hacia 1960','Un hombre lleva el toro por el ramal, junto a la acera. La lámina recuerda el premio a un toro del país en una de las ferias locales.'],
    ['feria-barranquillo-vacas','png','feriaLlano','El ganado y sus cuidadores','Feria de La Aldea','Al pie de esta lámina, el cronista recuerda la feria del 10 de septiembre de 1959 en el barranquillo de La Plaza. No da los nombres de los tres hombres.']
  ]){
    const [pag,,historia]=imagenesDelLlano.find(r=>r[1]===ref);
    imagenPublicada(id+'.'+extension,ref,'F. Suárez Moreno · pág. '+pag,historia,titulo,fecha,credito||'Archivo de la publicación · fotografía sin firma en el pie',texto);
    archivo.fotos[id].soloContexto=true;
    historiaDe(historia).fotos.push(id);
  }
  esquinaBar.fotos=['cunado-paco-1952','yunta-palmilla',...esquinaBar.fotos.slice(2).filter(id=>id!=='yunta-palmilla')];
  esquinaBar.parrafos[1]+=' En una foto de los años treinta, el fotógrafo Leopoldo Ojeda aparece apoyado en un arado en ese mismo barrio.';
  esquinaBar.serieFotos={titulo:'En el valle, hacia 1960',posicion:5,
    fotos:['cabra-barranquillo-1960','yunta-cabo-verde-1960','tasarte-gananes-1960'],fechas:['La Plaza','Cabo Verde','Tasarte']};

  const futbolColegio=historiaDe('futbolJavier');
  paginasDeActas(futbolColegio.id,[
    [35536,152,'cuatro-equipos-octubre-1950','sesionBalon50','juanS javier','8 de octubre de 1950','Domingo de pleno en San Nicolás','En el folio 587, tras una reunión que no se pudo celebrar en septiembre, comienza la sesión del 8 de octubre.'],
    [35536,157,'camiones-futbol-1950','camionesClubes50','juanS javier','8 de octubre de 1950','Los cuatro equipos ofrecieron camiones','Folio 592. Los presidentes de los cuatro clubes ofrecían llevar los materiales para arreglar el campo municipal. El borde derecho del manuscrito quedó cortado en la reproducción. El acuerdo se aplazó.'],
    [35537,115,'campo-deslinde-1952','lindesCampo52','juanS javier','21 de junio de 1952','El deslinde del campo de fútbol','Folio 55. La comisión dio cuenta al pleno del deslinde. El apunte ocupa dos renglones y deja sin precisar dónde estaba el terreno.'],
    [35537,307,'campo-julio-1955','sesionCampo55','juanS javier','7 de julio de 1955','El pleno de julio de 1955','El acta que trata la posible compra de un campo empieza en el folio 151.'],
    [35537,309,'campo-cercado-palma-1955','cercadoPalma55','juanS javier','7 de julio de 1955','El Cercado de la Palma','El Ayuntamiento acordó preguntar por la venta de una finca para un campo de deportes y un hogar rural del Frente de Juventudes. Este acuerdo solo recoge la gestión.']
  ]);
  futbolColegio.parrafos.splice(2,0,
    'Un domingo de octubre de 1950, cuando Juan tenía ocho años, llegó al Ayuntamiento una petición de los cuatro equipos del pueblo. El campo municipal estaba en mal estado. Los presidentes de los clubes ofrecieron camiones y camionetas para llevar gratis los materiales. El pleno se tomó tiempo para estudiarlo.',
    'En 1952, una comisión informó al pleno del deslinde del campo de fútbol. En 1955 el Ayuntamiento se interesó por otro proyecto, comprar el Cercado de la Palma para hacer un campo de deportes y un hogar rural. Ninguno de esos dos acuerdos da el nombre de Los Calixtos.');
  futbolColegio.parrafos[4]+=' En los años cincuenta, al acercarse la fiesta de San Nicolás, aquel cercado se llenaba también de vacas y toros. Para la feria, los vecinos llevaban lo mejor de cada gañanía.';
  futbolColegio.parrafos[5]+=' De los partidos de Javier y Juan, Diego recuerda a los dos jugadores. Falta saber en qué equipo y en qué campo jugaron.';
  futbolColegio.nota='Diego recuerda el parentesco y el fútbol. Las actas municipales hablan del estado y de los límites del campo. Los pies de las fotografías identifican los lugares y el equipo del Imperio.';
  futbolColegio.piezas={2:['camiones-futbol-1950'],3:['campo-deslinde-1952','campo-cercado-palma-1955']};
  futbolColegio.serieFotos={titulo:'El fútbol y la feria',posicion:4,fotos:['feria-calixtos-1954','imperio','cascajosc'],fechas:['Los Calixtos','Imperio','Los Cascajos']};
  futbolColegio.ilustraciones=['javier-colegio-2024'];
  futbolColegio.fuentes.push('tasarteSesionJun52');
  futbolColegio.mencionesRevisadas={1:{Javier:'javier',Juan:'juanS'},2:{Juan:'juanS'},4:{'Francisco Suárez Moreno':null},5:{Javier:'javier',Juan:'juanS',Diego:'diego'}};
  futbolColegio.acceso='camionesClubes50';
  hito(1950,0,'Cuatro equipos y un campo','El 8 de octubre, los presidentes de los cuatro equipos del pueblo ofrecieron al Ayuntamiento el transporte de materiales para reparar el campo de fútbol.','','aldea','camionesClubes50','feria-calixtos-1954','Contexto histórico');
  Object.assign(archivo.hitos.at(-1),{historia:futbolColegio.id,mes:10,dia:8,otras:['sesionBalon50','feriaLlano']});
  vincularHistoria('futbolJavier',['felix','becasAldea','cuentas']);
  vincularHistoria('felix',['futbolJavier']);
  vincularHistoria('cuentas',['futbolJavier']);

  const dosApellidos=historiaDe('cuentas');
  const sixto59=piezaMunicipal(35538,143,'sixto-antonio-leon-1959','sixtoPino59',dosApellidos.id,'joseLeonP','25 de agosto de 1959',
    'Sixto León García comparece por su padre','En el folio 69, el acuerdo sobre una pista especifica que Sixto León García representaba a su padre, Antonio León del Pino. No se menciona a José ni a Javier.',{pendiente:true});
  sixto59.pregunta='¿Eran parientes José y Antonio León del Pino?';
  dosApellidos.parrafos.push('En el verano de 1959, el Ayuntamiento quería abrir una pista de seis metros de ancho. En el acuerdo aparece otro León del Pino, de nombre Antonio. Sabemos quién era su hijo porque acudió en su representación. Se llamaba Sixto León García. Para averiguar si Antonio y José eran hermanos habría que comparar los nombres de sus padres.');
  dosApellidos.parrafos[1]='José y Luisa Sosa Suárez son los padres de Javier León Sosa. Javier se casó con Chari Ponte y tuvieron tres hijas, Cristina, Isabel y Silvia. A las dos primeras las llaman Cris e Isa. En la generación siguiente, la hija de Isa comparte el nombre de su tía. Es Silvia de Castro León.';
  dosApellidos.mencionesRevisadas={1:{José:'joseLeonP',Cristina:'cristinaIsa',Isabel:'isabel',Silvia:'silviaIsa','Silvia de Castro León':'silviaHija'},6:{'Sixto León García':null,Antonio:null,José:'joseLeonP'}};
  (dosApellidos.piezas||={})[6]=[sixto59.fichero];
  recorteEnAlbum(sixto59,dosApellidos.id,'Antonio León del Pino y su hijo Sixto León García','25 ago 1959','Libro 29 · folio 69');

  // La comisión se ocupa de la escuela y del campo en la misma sesión.
  const nuevaDeTasarte=paginasDeActas('aulaTasarte',[
    [35537,114,'tasarte-junio-1952','tasarteSesionJun52','juanRios paco','21 de junio de 1952','El pleno presidido por Francisco Ramos León','La primera hoja de la sesión identifica al alcalde. En la hoja siguiente aparecen el encargo de visitar a la Inspección y el deslinde del campo.'],
    [35537,115,'profesores-tasarte-1952','inspeccionTasarte52','juanRios','21 de junio de 1952','Una entrevista para los maestros de Tasarte','El Ayuntamiento encargó a una comisión hablar con el inspector de Primera Enseñanza de la zona. Se menciona a los maestros del barrio en plural, sin nombres.']
  ]);
  escuelaTasarte.parrafos[9]='El 21 de junio de 1952, el Ayuntamiento encargó a una comisión que hablara con el inspector de Primera Enseñanza por los maestros de Tasarte. El secretario anotó a qué barrio se referían, sin escribir los nombres de los maestros. Doce días más tarde, el 3 de julio, la Alcaldía anunció que Tasarte tendría una escuela de niños y otra de niñas con casa para los maestros. En enero de 1953 faltaba colocar los muebles. En cuanto estuvieran instalados había que avisar al inspector.';
  escuelaTasarte.piezas[9].unshift(nuevaDeTasarte.inspeccionTasarte52.fichero);
  escuelaTasarte.fecha='Tasarte y Tasartico · 1919–1959';

  const exportarEnElValle=historiaDe('almacen');
  const caminoYAlumbrado=paginasDeActas('almacen',[
    [35537,116,'pista-luz-1952','almacenes52','paco','3 de julio de 1952','La lluvia y la luz en los almacenes','Francisco Ramos León explicó el peligro que corrían los tomates cuando la lluvia cortaba la pista. A continuación describió cómo la electricidad facilitó el trabajo en los almacenes de empaquetado.'],
    [35537,117,'pago-luz-1952','luzAgua52','paco','3 de julio de 1952','La cuenta continúa al volver la hoja','La cifra de unas cien mil pesetas termina en lo alto del folio 56. El texto sigue con los seis pilares de agua instalados en un recorrido de dos mil metros.']
  ]);
  otroDetalle(caminoYAlumbrado.almacenes52,'paco-gobernador-1952','El alcalde Francisco Ramos León pidió que constara en acta lo que quería exponer al gobernador civil en su visita.');
  exportarEnElValle.parrafos.splice(4,0,'En julio de 1952, Francisco Ramos León pidió al secretario que dejara por escrito lo que quería contarle al gobernador civil. Cada vez que llovía con fuerza se cortaba la pista por la que salían los tomates. La cosecha podía perderse en el valle. Dentro de los almacenes, en cambio, una cosa había mejorado. Con la luz eléctrica se trabajaba con más comodidad.',
    'Paco calculaba unos seis kilómetros de tendido, contando los ramales. Para saber lo que había costado la instalación hay que dar la vuelta a la hoja. Arriba, en un renglón casi vacío, se lee «cien mil pesetas». Era el cálculo aproximado del gasto municipal.');
  exportarEnElValle.fecha='La Aldea y Gran Tarajal · 1938–1959';
  exportarEnElValle.personas.push('paco');
  exportarEnElValle.piezas[4]=['paco-gobernador-1952','pista-luz-1952'];
  exportarEnElValle.piezas[5]=['pago-luz-1952'];
  exportarEnElValle.serieFotos={titulo:'Dos rebaños del valle',posicion:8,fotos:['tocodoman-1933','tasarte-palillo-1950'],fechas:['Tocodomán','Tasarte']};
  exportarEnElValle.parrafos[8]+=' En las fotografías del mismo libro se ve cómo las cabras entraban en los caminos, desde la llanura de Tocodomán hasta las casas de El Palillo de Tasarte.';
  exportarEnElValle.mencionesRevisadas={4:{'Francisco Ramos León':'paco'},5:{Paco:'paco'}};
  vincularHistoria('almacen',['garajeBibiano','abastosPaco','futbolJavier']);
  vincularHistoria('garajeBibiano',['almacen']);
  vincularHistoria('abastosPaco',['almacen']);
  recorteEnAlbum(caminoYAlumbrado.almacenes52,'almacen','La pista de los tomates y la luz eléctrica','3 jul 1952','Libro 28 · folio 55 vuelto');
  hito(1952,0,'La luz llegó a los almacenes','El 3 de julio, Francisco Ramos León hizo constar que el tendido eléctrico facilitaba el trabajo de empaquetado. Cuando llovía, los cortes en la pista seguían poniendo en peligro la salida de los tomates.','paco','aldea','almacenes52','pista-luz-1952','Acta municipal');
  Object.assign(archivo.hitos.at(-1),{historia:'almacen',mes:7,dia:3,otras:['luzAgua52']});

  relato('escuelaEspinos','Una escuela por las tardes','Los Espinos · 1949–1954',
    'sanchez-ojeda-espinos-1954 espinos-barrio-1936','bibiano pedroO marcos','espinosBarrio36 hermanosS cincoEscuelas48 escuelaBibiano52',[
      'En La Aldea había más niños en edad escolar que plazas en las escuelas. En diciembre de 1949, Gregorio León García ofreció darles clase por las tardes. Había enseñado de noche, pero su nuevo plan dependía de que le cambiaran el horario de trabajo en el Ayuntamiento.',
      'Gregorio era auxiliar municipal. Pedía pasar las mañanas en la oficina para poder abrir una escuela particular por la tarde, en Los Espinos o en El Albercón. Los concejales aceptaron con dos condiciones. El Ayuntamiento podía reclamarlo cuando hiciera falta y el permiso duraría hasta nueva orden.',
      'Trece años antes de aquella petición, la Gaceta de Madrid había impreso juntos los nombres de Sara Díaz y Bibiano Sánchez, los dos en Los Espinos. En enero de 1951 el libro de actas vuelve a llevarnos hasta el barrio. La escuela de niñas necesitaba reparaciones.',
      'Al pasar la hoja se entiende qué se iba a arreglar en cada sitio. En la escuela mixta de El Hoyo y Tocodomán habían suspendido las clases por el mal estado del edificio. En la de niñas de Los Espinos el secretario anotó la reparación en dos líneas.',
      'El 13 de julio de 1954 ya se hablaba de comprar un solar. Era de Francisca Blanco Ramos y lindaba con el camino de Los Espinos Altos. El Ayuntamiento autorizó la compra para construir una escuela y encargó a la presidencia negociar el ensanche del camino con los «Señores Sánchez Ojeda».',
      'Bibiano y sus hermanos Pedro y Marcos llevaban esos apellidos. En este renglón no hay nombres de pila. El plano del solar o la escritura de compra podrían decirnos con quién había que hablar para ensanchar el camino.'
    ]);
  const cuadernoEspinos=historiaDe('escuelaEspinos');
  const tardesEspinos=paginasDeActas(cuadernoEspinos.id,[
    [35536,114,'espinos-sesion-1949','auxiliarFecha49','bibiano','11 de diciembre de 1949','El pleno del 11 de diciembre','En el folio 549 comienza la sesión ordinaria. La petición del auxiliar aparece en el folio 557.'],
    [35536,122,'clases-espinos-1949','auxiliar49','bibiano','11 de diciembre de 1949','Trabajar de mañana y enseñar de tarde','Gregorio León García pidió autorización para cambiar su horario y poder dar clases. El acuerdo permite el cambio de turno. Queda por averiguar si la escuela abrió.'],
    [35537,26,'enero-espinos-1951','ninasSesion51','bibiano','14 de enero de 1951','La primera sesión de 1951','En el encabezamiento de enero se leen la fecha y la relación de asistentes con el alcalde Francisco Ramos León.'],
    [35537,27,'el-hoyo-suspension-1951','escuelaHoyo51','bibiano','14 de enero de 1951','El maestro de El Hoyo y Tocodomán escribe al Ayuntamiento','La Inspección había suspendido las clases en la escuela mixta. El maestro explicó el estado de la vivienda y la escuela. El informe y el acuerdo siguen en la hoja siguiente.'],
    [35537,28,'escuela-ninas-espinos-1951','escuelaNinas51','bibiano','14 de enero de 1951','Dos renglones para la escuela de niñas','La reparación de la escuela de niñas de Los Espinos figura al comienzo de esta hoja, después del acuerdo de El Hoyo.'],
    [35537,235,'espinos-julio-1954','fechaSolar54','bibiano','13 de julio de 1954','La sesión extraordinaria de julio','El comienzo de la sesión en tinta azul ocupa la mitad inferior del folio 115.'],
    [35537,236,'sanchez-ojeda-espinos-1954','caminoEspinos54','bibiano pedroO marcos','13 de julio de 1954','Los Sánchez Ojeda y el camino de Los Espinos Altos','Folio 115 vuelto. Francisca Blanco Ramos era la propietaria del solar. El acuerdo nombra a los Sánchez Ojeda al hablar del camino que lindaba con el terreno.',{pendiente:true}]
  ]);
  tardesEspinos.caminoEspinos54.pregunta='¿Con qué Sánchez Ojeda había que negociar?';
  enPortada(cuadernoEspinos,tardesEspinos.caminoEspinos54,'El camino de Los Espinos Altos','13 jul 1954','Libro 28 · folio 115 vuelto');
  recorteEnAlbum(tardesEspinos.auxiliar49,cuadernoEspinos.id,'La petición de un maestro de clases nocturnas','11 dic 1949','Libro 27 · folio 557');
  cuadernoEspinos.acceso='caminoEspinos54';
  cuadernoEspinos.piezas={1:['clases-espinos-1949'],3:['el-hoyo-suspension-1951','escuela-ninas-espinos-1951'],4:['espinos-julio-1954']};
  cuadernoEspinos.mencionesRevisadas={0:{'Gregorio León García':null},1:{Gregorio:null},2:{'Bibiano Sánchez':'bibiano','Sara Díaz':null},4:{'Francisca Blanco Ramos':null},5:{Bibiano:'bibiano',Pedro:'pedroO',Marcos:'marcos'}};
  for(const id of ['planoBibiano','padresBibiano','septiembre36','aulaTasarte','almacen'])vincularHistoria(id,[cuadernoEspinos.id]);
  vincularHistoria(cuadernoEspinos.id,['planoBibiano','septiembre36','aulaTasarte','padresBibiano','almacen']);

  relato('bandaCalle','La banda que seguía tocando','La Aldea · De Ana María a los músicos de 2021',
    'banda-1963 banda-1930 banda-1934 banda-1984 museo-musica-2008 banda-2021 obras-miguel-nestor',
    'ana nestor padreLeon alberto','solfeo banda bandaFoto arreglosBanda bandaJunio48',[
      'Ocho de diciembre de 1963. Unos músicos avanzan con los instrumentos bajo el brazo. Otros llevan el bombo y la caja colgados al hombro. El pie de la foto da el nombre del director, Buenaventura Araújo, a quien en La Aldea llamaban Venturita.',
      'Para aprender solfeo, Venturita había tomado sus primeras lecciones hacia 1928 con una pianista que se había formado en La Habana. Era Ana María Barrionuevo Roig, la madre de Alberto Ramos Barrionuevo. En una fotografía de 1934, el alumno de Ana María ya dirige la banda municipal.',
      'En junio de 1948 el Ayuntamiento había pedido al director y al concejal responsable que prepararan un reglamento para la banda. Once años después volvió a ocuparse de la dirección, esta vez para decidir si mantenía la plaza. El 4 de agosto de 1959 el Boletín Oficial del Estado publicó una resolución que pedía a los municipios clasificar varias plazas, entre ellas la de director de banda. Había que remitir el acuerdo antes del 30 de septiembre. La Aldea lo trató el día 28.',
      'El secretario llegó al pie de la hoja justo cuando le tocaba anotar quién ocupaba la plaza. Hay que pasar la página para encontrar el nombre de Buenaventura. A continuación viene la frase que sorprende al mirar la foto de 1963. El Ayuntamiento decía que en el pueblo «no existe Banda Municipal» y, por razones económicas, daba por extinguida la plaza.',
      '¿Qué pasó entre el acta y la fotografía? El acuerdo de 1959 habla del puesto de trabajo. Cuatro años después la cámara encontró a los músicos en la calle. Francisco Suárez Moreno describe una despedida lenta y sitúa la disolución del conjunto hacia 1968.',
      'Uno de los niños que habían aprendido con Venturita era Antonio Sosa. Tenía nueve años cuando ensayó la marcha Triunfal. En 1981 le tocó a él enseñar solfeo en la nueva escuela municipal. Las familias compraron los instrumentos. El 20 de abril de 1984, la banda juvenil dio su primer concierto.',
      'En 1999, cuando el pueblo quiso reunir de nuevo una banda, los promotores consultaron a Antonio Sosa y a Néstor José León Ojeda, entre otros músicos. De 2005 a 2008, Néstor dirigió Aires de La Aldea. En la lista de obras que tocaba la banda dejó dos títulos de su padre, Miguel León Martín. Néstor había adaptado los dos.',
      'El 10 de septiembre de 2021, al llegar a la iglesia, los músicos tocaron Triunfal. Algunos la habían aprendido de niños con Antonio Sosa. Era la misma marcha que él había aprendido de Venturita, el alumno de Ana María.'
    ]);
  const bandaCalle=historiaDe('bandaCalle');
  const bandaLibro='https://www.bienmesabe.org/uploads/publicaciones/libro_banda_musica/libro.pdf#page=';
  for(const [pag,ref,tipo,titulo,nota] of [
    [16,'bandaAntes34','foto','Dos formaciones de la banda municipal','En las fotografías de la página 16 dirigen la banda Tomás León Afonso hacia 1930 o 1931 y Buenaventura Araújo en 1934.'],
    [18,'bandaDespues63','foto','La banda en la calle y el estreno de la juvenil','La fotografía de arriba está fechada el 8 de diciembre de 1963. La de abajo corresponde al primer concierto de la banda juvenil, con Antonio Sosa Suárez.'],
    [21,'bandaClases81','registro','La clase de Antonio Sosa','En octubre de 1981 el Ayuntamiento contrató a Antonio Sosa. En 1982 las familias adquirieron instrumentos de viento y percusión. Al verano siguiente acudían cincuenta alumnos en dos turnos.'],
    [29,'bandaConsulta99','registro','Los músicos a quienes se consultó en 1999','La Concejalía de Cultura y antiguos alumnos de Antonio Sosa iniciaron el proyecto con el que nacería Aires de La Aldea. El autor menciona a Néstor José León.'],
    [37,'bandaDirige05','registro','Cuatro años de Néstor al frente de la banda','Semblanza de Néstor José León Ojeda y de su etapa como director de 2005 a 2008.'],
    [52,'bandaMarcha21','foto','Una marcha que pasó de maestro a alumno','El pie de la fotografía de Infonorte Digital relata cómo Antonio Sosa aprendió Triunfal de José Blanco con Buenaventura Araújo hacia 1939 o 1940.']
  ])documento(ref,'bandaCalle',pag===29||pag===37?'nestor':'ana nestor',tipo,'La Aldea de San Nicolás',titulo,
       'Francisco Suárez Moreno · Banda de Música Aires de La Aldea, 2001–2021 · pág. '+pag,nota,bandaLibro+pag);
  for(const [año,ref,pag,titulo,fecha,pie] of [
    [1930,'bandaAntes34',16,'La banda de Tomás León Afonso','Hacia 1930 o 1931','En primera fila, un tambor descansa en el suelo. Los músicos posan al aire libre, casi todos con la misma gorra.'],
    [1934,'bandaAntes34',16,'La banda de Venturita','1934','Buenaventura Araújo García dirige ya el conjunto. Esta vez los músicos posan ante una pared y apenas se ven instrumentos.'],
    [1963,'bandaDespues63',18,'La banda municipal en la calle','8 de diciembre de 1963','La última formación de la banda municipal de La Aldea, dirigida por Buenaventura Araújo. El pie identifica al director, sin dar los nombres de los demás músicos.'],
    [1984,'bandaDespues63',18,'El primer concierto de la banda juvenil','20 de abril de 1984','La banda infantil y juvenil de la Escuela de Música de La Aldea se presentó con Antonio Sosa Suárez al frente.'],
    [2021,'bandaMarcha21',52,'Los músicos a la puerta de la iglesia','10 de septiembre de 2021','La banda Aires de La Aldea acompaña la procesión de San Nicolás. Al llegar a la iglesia, la banda toca Triunfal.']
  ]){
    const id='banda-'+año;
    imagenPublicada(id+'.jpg',ref,'Aires de La Aldea · pág. '+pag,bandaCalle.id,titulo,fecha,
      año===2021?'Infonorte Digital':'Fotografía sin firma en el pie · Aires de La Aldea, 2021',pie);
    archivo.fotos[id].soloContexto=true;
  }
  documento('bandasNorma59','bandaCalle','ana nestor','registro','Madrid · 4 ago 1959',
    'El plazo del 30 de septiembre','BOE n.º 185 · 4 de agosto de 1959 · pág. 10569 · norma 6.ª',
    'La Dirección General de Administración Local pidió el 20 de julio la clasificación de las plazas. El acuerdo correspondía a cada corporación.',
    'https://www.boe.es/gazeta/dias/1959/08/04/pdfs/BOE-1959-185.pdf#page=9');
  const normaBanda=facsimil('norma-bandas-1959','bandasNorma59','bandaCalle','ana nestor',
    'La norma sexta indicaba quién debía tomar el acuerdo y cuándo tenía que comunicarlo.','norma-bandas-1959-hoja');
  const decisionBanda=paginasDeActas('bandaCalle',[
    [35538,149,'sesion-banda-septiembre-1959','bandaFecha59','ana nestor','28 de septiembre de 1959','Una sesión a dos días de acabar el mes','Encabezamiento de la sesión extraordinaria en la que se trató la plaza de director.'],
    [35538,151,'resolucion-banda-septiembre-1959','bandaPleno59','ana nestor','28 de septiembre de 1959','El Ayuntamiento lee la resolución','En el folio 73 el secretario anotó el número del boletín y la fecha de la disposición.'],
    [35538,152,'banda-plaza-1959','bandaPlaza59','ana nestor','28 de septiembre de 1959','La plaza de Buenaventura Araujo García','El nombre del titular está al comienzo de la página. El Ayuntamiento alegó la falta de banda y razones económicas para extinguir la plaza.']
  ]);
  const renglonBanda=otroDetalle(decisionBanda.bandaPleno59,'direccion-banda-septiembre-1959','El último renglón del folio 73 queda a mitad de frase. La lectura continúa al dorso.');
  const obrasDeMiguel=facsimil('obras-miguel-nestor','arreglosBanda','pianos','padreLeon nestor',
    'En las dos filas del repertorio figuran el compositor Miguel León Martín y su hijo Néstor, que adaptó para banda las dos obras.','obras-miguel-nestor-hoja');
  recorteEnAlbum(obrasDeMiguel,'pianos','Dos piezas de Miguel que adaptó Néstor','Repertorio de 2021','Aires de La Aldea · pág. 51');
  historiaDe('pianos').piezas[15]=[obrasDeMiguel.fichero];
  bandaCalle.acceso='bandaPlaza59';
  bandaCalle.piezas={2:[normaBanda.fichero,decisionBanda.bandaFecha59.fichero],3:[renglonBanda.fichero,decisionBanda.bandaPlaza59.fichero],6:[obrasDeMiguel.fichero]};
  bandaCalle.serieFotos={titulo:'Los músicos en cuatro fechas',posicion:5,
    fechas:['1930–31','1934','1984','2008'],fotos:['banda-1930','banda-1934','banda-1984','museo-musica-2008']};
  bandaCalle.juntoAlParrafo={7:'banda-2021'};
  bandaCalle.mencionesRevisadas={
    0:{'Buenaventura Araújo':null},1:{'Ana María Barrionuevo Roig':'ana','Alberto Ramos Barrionuevo':'alberto','Ana María':'ana'},
    5:{'Antonio Sosa':null},6:{'Néstor José León Ojeda':'nestor','Miguel León Martín':'padreLeon',Néstor:'nestor','Antonio Sosa':null},
    7:{'Ana María':'ana','Antonio Sosa':null}
  };
  vincularHistoria(bandaCalle.id,['piano','pianos','plazaMusica','discosLeon','fiestas']);
  for(const id of ['piano','pianos','plazaMusica','discosLeon','fiestas','alberto'])vincularHistoria(id,[bandaCalle.id]);
  hito(1959,0,'La plaza de Venturita','El Ayuntamiento de La Aldea decidió extinguir la plaza de director de la banda municipal. El titular había aprendido solfeo con Ana María Barrionuevo Roig.','ana','aldea','bandaPlaza59','banda-1934','Acta municipal');
  Object.assign(archivo.hitos.at(-1),{historia:bandaCalle.id,mes:9,dia:28,otras:['bandaPleno59','bandasNorma59','solfeo']});
  hito(1963,0,'La banda sale a la calle','Una fotografía fechada el 8 de diciembre muestra la banda municipal bajo la dirección de Venturita, antiguo alumno de Ana María Barrionuevo.','ana','aldea','bandaDespues63','banda-1963','Fotografía de época');
  Object.assign(archivo.hitos.at(-1),{historia:bandaCalle.id,mes:12,dia:8,otras:['bandaPlaza59','solfeo']});

  // Las fichas individuales se siguen buscando. El formulario es el impreso de la época.
  relato('quintasRios','Dos maestros y un renglón en blanco','Juan Ríos y Bibiano Sánchez · Las quintas de 1930 y 1931',
    'filiacion-quintas-1925 censo-1910-indice censo-1910-fecha censo-1920-fecha',
    'juanRios bibiano piedadM juanRioHijo diego','esquelaJuan00 titulo44 padres41 reemplazo1909 padresRios',[
      'En la primera línea del formulario de quintas hay tres huecos antes del nombre del pueblo. Uno para el muchacho y dos para sus padres. Si se conservan las hojas de los abuelos de Diego, en esos renglones podrían leerse juntos los nombres de tres personas de cada casa.',
      'Bibiano Sánchez Ojeda nació el 1 de diciembre de 1909. Cumplió veintiún años en 1930. La lista del Magisterio da su fecha de nacimiento y un documento del Ayuntamiento de San Nicolás identifica a sus padres como Pedro y Dolores.',
      'Para Juan Ríos Martín, esposo de Piedad Martín Sosa y padre del inspector Juan Antonio Ríos Martín, hay que abrir dos años del índice. Su esquela dice que murió el 26 de diciembre de 2000, a los noventa años. Si la edad era exacta, pudo nacer en los últimos cinco días de 1909 o entre el 1 de enero y el 26 de diciembre de 1910. En el primer caso le correspondería el reemplazo de 1930, en el segundo el de 1931.',
      'La búsqueda puede empezar incluso un verano antes. En agosto y septiembre los jueces municipales enviaban la relación de quienes alcanzarían la edad de quintas al año siguiente. Debían indicar dónde había nacido cada uno. Al llegar enero, los ayuntamientos cotejaban esos nombres con el padrón.',
      'El lugar de alistamiento podía ser distinto del de nacimiento. Contaba primero la residencia del padre o, en su defecto, la de la madre. Después venía la del joven y, en último lugar, su pueblo natal. Las hojas que recibían las cajas de recluta anotaban los dos lugares y se ordenaban por apellidos.',
      'En la capital grancanaria, los volúmenes del padrón empiezan por otro orden. En 1910 el escribiente abrió el tomo con una lista de calles y el número de la hoja donde encontrar cada una. En Santa Ana empezaba por el folio primero. El encabezado precisa la noche del recuento, del 31 de diciembre al 1 de enero.',
      'En la noche del censo de 1910, Bibiano tenía un año y un mes escaso. Juan tendría a lo sumo un año y cuatro días. Diez años después, cuando los empadronadores volvieron a llamar a las puertas, los dos estaban en edad escolar.'
    ]);
  const quintasDeJuan=historiaDe('quintasRios');
  const GMD1925='https://www.boe.es/gazeta/dias/1925/03/06/pdfs/GMD-1925-65.pdf#page=';
  for(const [pag,ref,archivoLocal,titulo,nota] of [
    [9,'quintasJueces25','jueces-quintas-1925','Los nombres que mandaban los jueces','Los artículos 90 a 92 describen las relaciones de agosto y septiembre, la posible colaboración de los párrocos y el trabajo de enero con el padrón.'],
    [10,'quintasEdad25','edad-quintas-1925','La edad y el pueblo de alistamiento','Los artículos 94 a 96 establecían el año en que se cumplían veintiún años y el orden de preferencia entre residencia familiar, residencia propia y naturaleza.'],
    [27,'quintasOrden25','orden-quintas-1925','Las filiaciones por orden alfabético','El apartado séptimo del artículo 250 pide los nombres de los padres y distingue el pueblo natal del pueblo en que se alistó el joven.'],
    [64,'quintasHoja25','filiacion-quintas-1925','El renglón reservado a los padres','El formulario número 11 del reglamento de 1925 deja espacio para los padres, la parroquia, el municipio natal, el lugar del alistamiento, la fecha de nacimiento y el oficio.']
  ]){
    documento(ref,quintasDeJuan.id,'juanRios bibiano','registro','España · 6 mar 1925',titulo,
       'Gaceta de Madrid n.º 65 · Reglamento de reclutamiento · pág. '+(1076+pag),nota,GMD1925+pag);
    const rec=facsimil(archivoLocal,ref,quintasDeJuan.id,'juanRios bibiano',nota,archivoLocal+'-hoja');
    if(pag===64)recorteEnAlbum(rec,quintasDeJuan.id,'Hoja de filiación sin rellenar','1925','Gaceta de Madrid · pág. 1140');
  }
  for(const [ref,nombre,lugar,titulo,ed,nota,url] of [
    ['quintasCapital','inventarios-padron-quintas','Las Palmas de Gran Canaria','Quintas y población en el Archivo Histórico Provincial','Ayuntamiento de Las Palmas de Gran Canaria · cuadro de fondos · pág. 3','El inventario 18 incluye las quintas de 1923 a 1942. El 208 corresponde al padrón general de habitantes.','https://sedeelectronica.laspalmasgc.es/textos/2/doc/Inventario_Admon_Local_AHPLP.pdf#page=3'],
    ['reclutasPalmas','guadalajara-las-palmas','Guadalajara','La zona de reclutamiento de Las Palmas','Archivo General Militar de Guadalajara · cuadro de fondos de 2022 · pág. 13','La serie 2.2.35 comprende 2.154 unidades de instalación entre 1880 y 2000. En la misma página se encuentra Santa Cruz de Tenerife, serie 2.2.38. Es una descripción del fondo, sin índice personal.','https://ejercito.defensa.gob.es/eu/Galerias/Descarga_pdf/Unidades/Madrid/Ihcm/20220707-agm-guadalajara-fondos.pdf#page=13'],
    ['padronesCapital','volumenes-padron-1910','Las Palmas de Gran Canaria','Los padrones de 1910 y 1920','Archivo Histórico Provincial de Las Palmas · inventario 208 · pág. 2','El inventario señala los tres volúmenes de cada año como digitalizados. El catálogo los distribuye en cinco archivos de 1910 y seis de 1920.','https://www.gobiernodecanarias.org/cmsgob1/export/sites/cultura/archivo_historico_lp/.content/AHPLP_galerias/FONDOS_AHPLP_pdf/Ayuntamiento_LPGC/208-Padron_General_habitantes_LPGC.pdf#page=2']
  ]){
    documento(ref,quintasDeJuan.id,'juanRios bibiano','registro',lugar,titulo,ed,nota,url);
    facsimil(nombre,ref,quintasDeJuan.id,'juanRios bibiano',nota,nombre+'-hoja');
  }
  const padronLuz10='https://www3.gobiernodecanarias.org/aplicaciones/publicadoresperia/#/showDocumentos/1a25df00026a10000000000000001c03';
  const padronLuz20='https://www3.gobiernodecanarias.org/aplicaciones/publicadoresperia/#/showDocumentos/1a244fc0e7f380000000000000001bff';
  for(const [ref,nombre,anio,hoja,titulo,pie] of [
    ['indiceCiudad10','censo-1910-indice',1910,1,'Santa Ana, folio primero','El tomo empieza con las calles de la primera sección. Junto al nombre de Santa Ana se lee el folio 1.'],
    ['nocheCiudad10','censo-1910-fecha',1910,13,'La noche del 31 de diciembre de 1910','El encabezado distingue a los residentes presentes, los ausentes y los transeúntes. Entre las columnas están la edad, el parentesco y el lugar de nacimiento.'],
    ['nocheCiudad20','censo-1920-fecha',1920,5,'La noche del 31 de diciembre de 1920','El siguiente recuento se hizo diez años después, de nuevo entre el 31 de diciembre y el 1 de enero.']
  ]){
    const ficha='Padrón de '+anio+' · archivo 001 · imagen '+hoja;
    documento(ref,quintasDeJuan.id,'juanRios bibiano','registro','Las Palmas de Gran Canaria · '+anio,titulo,
       'Archivo Histórico Provincial de Las Palmas · Ayuntamiento de Las Palmas de Gran Canaria · '+ficha,
       pie,anio===1910?padronLuz10:padronLuz20);
    const pieza=facsimil(nombre,ref,quintasDeJuan.id,'juanRios bibiano',pie);
    recorteEnAlbum(pieza,quintasDeJuan.id,titulo,String(anio),ficha);
  }
  quintasDeJuan.acceso='quintasHoja25';
  quintasDeJuan.serieFotos={titulo:'Cómo se ordenaba el padrón',posicion:5,
    fotos:['censo-1910-indice','censo-1910-fecha','censo-1920-fecha'],fechas:['Calles','1910','1920']};
  quintasDeJuan.piezas={2:['edad-quintas-1925'],3:['jueces-quintas-1925'],4:['orden-quintas-1925']};
  quintasDeJuan.mencionesRevisadas={
    1:{'Bibiano Sánchez Ojeda':'bibiano',Pedro:'donPedro',Dolores:'doloresO'},
    2:{'Juan Ríos Martín':'juanRios','Piedad Martín Sosa':'piedadM','Juan Antonio Ríos Martín':'juanRioHijo'},6:{Juan:'juanRios',Bibiano:'bibiano'}
  };
  quintasDeJuan.consulta={titulo:'Las hojas que faltan',
    texto:'Los dos censos son de la capital. Para encontrar a Juan y a sus padres falta saber en qué municipio vivía la familia. En Guadalajara, los expedientes de tropa se consultan por zona de reclutamiento. Estos índices señalan dónde buscar la hoja de cada abuelo.',
    enlaces:[['quintasCapital','La capital · Quintas de 1923 a 1942'],['reclutasPalmas','Las Palmas y Santa Cruz de Tenerife'],['padronesCapital','Los seis tomos del padrón']]};
  vincularHistoria(quintasDeJuan.id,['juanRios','padresBibiano','firmaJuan','antesRamos','istmo']);
  for(const id of ['juanRios','padresBibiano','firmaJuan','servicios','istmo'])vincularHistoria(id,[quintasDeJuan.id]);

  // Solo se muestra la columna de lugares. Los originales a doble página se conservan aparte.
  relato('callesIsleta','La Isleta, calle a calle','El Puerto en la Nochevieja de 1910',
    'istmo censo-santa-catalina censo-canteras censo-chozas-isleta censo-camino-faro censo-las-arenas',
    'bibiano diego carmela padreC anaMari','istmoFamilia istmoCarta istmoBarrio nocheCiudad10',[
      'Papá Juan recordaba la arena entre Las Palmas y La Isleta. En el padrón que se hizo cuando él tenía un año, la ciudad cabe en unas pocas columnas. Una de ellas, muy estrecha, se reservó al nombre de la calle, la plaza o el caserío.',
      'En el cuarto archivo del censo se lee Santa Catalina. Unas hojas más allá aparece Las Canteras. A veces el escribiente repetía el nombre de la calle al cambiar de página. Para los vecinos de la misma calle le bastaban dos rayitas.',
      'En la siguiente parte del libro hay un rótulo que ocupa todo el ancho de la casilla. Es «Chozas-Isleta». Más adelante se llega al Camino del Faro. Esas dos palabras, chozas y camino, cuentan algo de aquel barrio que en una fotografía lejana apenas se alcanza a ver.',
      'Años después, en casa de Diego, La Isleta también era el barrio de Carmela. Su padre se ganaba la vida con el cambullón en el Puerto de La Luz y se hizo una casa allí. Ana María Sánchez Ramos, la madre de Diego, recordaba haber pasado una temporada en esa casa.'
    ]);
  const isletaCalles=historiaDe('callesIsleta');
  for(const [numero,img,clave,ref,titulo,nota] of [
    [4,110,'censo-las-arenas','arenasPadron10','Las Arenas','La arena también aparece en el nombre escrito al principio de la columna.'],
    [4,145,'censo-santa-catalina','santaCatalina10','Santa Catalina','La denominación de Santa Catalina aparece abreviada en la columna de calles.'],
    [4,155,'censo-canteras','canterasPadron10','Las Canteras','El escribiente anotó Las Canteras en la primera línea y usó comillas en los renglones siguientes.'],
    [5,111,'censo-chozas-isleta','chozasIsleta10','Chozas de La Isleta','El padrón agrupaba bajo el rótulo «Chozas-Isleta» las viviendas de este tramo.'],
    [5,287,'censo-camino-faro','caminoFaro10','Camino del Faro','El nombre del camino sirve de dirección en las hojas de la zona portuaria.']
  ]){
    const ficha='Padrón de 1910 · archivo 00'+numero+' · imagen '+img;
    documento(ref,isletaCalles.id,'bibiano padreC carmela','registro','El Puerto · 1910',titulo+' en el padrón de 1910',
      'Archivo Histórico Provincial de Las Palmas · Ayuntamiento de Las Palmas de Gran Canaria · '+ficha,nota,padronLuz10);
    const rec=facsimil(clave,ref,isletaCalles.id,'bibiano padreC carmela',nota);
    recorteEnAlbum(rec,isletaCalles.id,titulo,'31 dic 1910',ficha);
  }
  isletaCalles.serieFotos={titulo:'En la columna de las calles',posicion:2,fechas:['Santa Catalina','Canteras','Chozas','Faro','Arenas'],
    fotos:['censo-santa-catalina','censo-canteras','censo-chozas-isleta','censo-camino-faro','censo-las-arenas']};
  isletaCalles.acceso='chozasIsleta10';
  isletaCalles.nota='Los recortes documentan nombres de lugar. La casa del padre de Carmela se conoce por la memoria de Ana María. La familia aún no ha identificado su calle en el padrón.';
  isletaCalles.mencionesRevisadas={0:{'Papá Juan':'bibiano'},3:{Carmela:'carmela','Ana María Sánchez Ramos':'anaMari',Diego:'diego'}};
  vincularHistoria(isletaCalles.id,['istmo','carmela',quintasDeJuan.id]);
  for(const id of ['istmo','carmela',quintasDeJuan.id])vincularHistoria(id,[isletaCalles.id]);
  const istmoRios=historiaDe('istmo');
  for(const [pag,ref,clave,serie,fig] of [
    [10,'lluviasCanteras','mapa-lluvias-1869','1869–1914',2],[11,'lluviasGuanarteme','mapa-lluvias-1915','1915–1949',3]
  ]){
    const nota='El sombreado distingue las áreas inundadas, las flechas indican por dónde corrió el agua y las tramas muestran las edificaciones. El estudio recoge los efectos de lluvias de más de 30 mm en un día.';
    const titulo='Lluvias e inundaciones en Las Palmas, '+serie;
    documento(ref,'istmo','bibiano','registro','Las Palmas de Gran Canaria · '+serie,titulo,
      'Pablo Máyer Suárez · Investigaciones Geográficas n.º 28 · 2002 · pág. '+(144+pag)+' · figura '+fig,nota,
      'https://dialnet.unirioja.es/descarga/articulo/250569.pdf#page='+pag);
    const rec=facsimil(clave,ref,'istmo','bibiano',nota,clave+'-hoja');
    recorteEnAlbum(rec,'istmo','La ciudad bajo la lluvia',serie,'Pág. '+(144+pag)+' · figura '+fig);
  }
  istmoRios.parrafos.push('La arena también se movía con el viento. El geógrafo Pablo Máyer Suárez explica que los alisios arrastraban los granos desde Las Canteras hacia Las Alcaravaneras. Sobre aquel campo de dunas crecieron Guanarteme, Santa Catalina y otros barrios. En los dos mapas que dibujó para estudiar las lluvias se puede seguir el avance de las casas hacia el puerto. Las manchas señalan inundaciones por lluvia. El agua que recordaba Papá Juan venía del mar.');
  istmoRios.serieFotos={titulo:'Las casas y el agua de lluvia',posicion:istmoRios.parrafos.length-1,
    fotos:['mapa-lluvias-1869','mapa-lluvias-1915'],fechas:['1869–1914','1915–1949']};
  (istmoRios.mencionesRevisadas||={})[istmoRios.parrafos.length-1]={'Papá Juan':'bibiano','Pablo Máyer Suárez':null};

  const falloMaestro=historiaDe('sancion');
  documento('nueveDocentes','sancion','bibiano','registro','Canarias · 7 jun 1940','Los nueve maestros de Las Palmas',
    'Eco del Magisterio Canario · n.º 1915 · 7 jun 1940 · pág. 7 · Memoria de Madrid',
    'La noticia publica el recuento por sanción. A nueve docentes se les impusieron dos años de inhabilitación. Los nombres se leen en Escuela Azul.',
    'https://www.memoriademadrid.es/file/405297/content#page=7');
  documento('seccionesDatos41','sancion','bibiano','registro','Madrid · 19 abr 1941','La información que pedían las secciones de enseñanza',
    'BOE n.º 109 · 19 abr 1941 · pág. 2650',
    'Para el concurso de traslados se dispuso que las comisiones depuradoras diesen los antecedentes necesarios a las secciones administrativas.',
    'https://www.boe.es/gazeta/dias/1941/04/19/pdfs/BOE-1941-109.pdf#page=14');
  documento('archivosDepuracion','sancion','bibiano','registro','Las Palmas · 2009','Dos archivos para seguir la depuración del magisterio',
    'Olegario Negrín Fajardo · El Guiniguada n.º 18 · 2009 · pág. 103',
    'El autor distingue los expedientes de la Administración educativa en Alcalá de Henares de la documentación del Tribunal Regional de Responsabilidades Políticas en Las Palmas.',
    'https://ojsspdc.ulpgc.es/ojs/index.php/ElGuiniguada/article/download/539/480/2100#page=3');
  for(const [nom,pie] of [
    ['escuela-abril-1940','En el encabezado del texto de Escuela Azul se lee Las Palmas, 24 de abril, fecha de la orden ministerial.'],
    ['bibiano-dos-anos-1940','El apartado quinto empieza al final de la columna izquierda. El último nombre de esa columna es el de Bibiano Sánchez Ojeda.'],
    ['bibiano-san-nicolas-1940','En lo alto de la segunda columna termina «San Nicolás». A continuación se leen los cuatro nombres que completan la lista.']
  ])facsimil(nom,'depura','sancion','bibiano',pie,'ull-0004462143-p6');
  facsimil('comisiones-depuradoras-1941','seccionesDatos41','sancion','bibiano','La instrucción precisaba cómo debían colaborar las comisiones y las secciones administrativas.','comisiones-depuradoras-1941-hoja');
  falloMaestro.parrafos[6]='Hay que seguir dos columnas para leer lo que pasó con Bibiano en el Magisterio. En la primera, Escuela Azul publicó la orden del 24 de abril de 1940. El apartado quinto impuso dos años de inhabilitación para ejercer en escuelas. El último nombre al pie de la columna dice «Bibiano Sánchez Ojeda, de San». La primera palabra de la columna siguiente es «Nicolás». Le siguen otros cuatro nombres. Al contarlos salen nueve, los mismos que registró el Eco del Magisterio Canario el 7 de junio. La ley permitía tramitar por separado la depuración de los funcionarios y las responsabilidades políticas.';
  falloMaestro.piezas[6]=['escuela-abril-1940','bibiano-dos-anos-1940','bibiano-san-nicolas-1940'];
  falloMaestro.nota=[falloMaestro.nota,'El 24 de abril es la fecha atribuida a la orden que Escuela Azul publicó el 30 de mayo. En 1941 las comisiones debían facilitar antecedentes a las secciones administrativas para el concurso de traslados.'].filter(Boolean).join(' ');
}

// Cada época remite a un relato con fuentes. Los hitos personales y los
// hechos que explican el entorno se muestran separados en la cronología.
archivo.epocas=[
  [1838,1886,'Antes de la carretera','Las familias del valle se comunicaban con el norte por mar y por caminos de herradura. El trazado por los acantilados llegaría en el siglo siguiente.','anden','viaAldea'],
  [1887,1904,'Estudiar fuera del valle','Para hacerse maestro había que salir de La Aldea. La historia de la Escuela Normal sitúa a Francisco Ramos Díaz en Las Palmas en 1887.','oficios','normal'],
  [1905,1914,'El agua y las tierras','El molino de Los Majanos se levantó en 1905. El acceso al agua y el uso de las tierras marcaron la vida de las familias agricultoras.','molino','majanos'],
  [1915,1919,'Un colegio en La Habana','Mientras en La Aldea se discutía quién podía comprar las tierras, en Cuba Paco dirigía un colegio. Los anuncios de 1918 y 1919 permiten situarlo en la calle Reina.','reina','diario1918'],
  [1920,1920,'Viajar en tiempos de gripe','En enero las autoridades de Tenerife retuvieron un vapor que se dirigía a Cuba. Las cartas pudieron continuar en otro barco mientras los viajeros esperaban.','cuarentena','prensaRoger'],
  [1921,1927,'Los vecinos y la propiedad de la tierra','Tras la compra de la hacienda en 1921 continuó el conflicto por las tierras. En 1927 los vecinos hicieron llegar su petición al ministro que visitó La Aldea.','pleito','sorriba'],
  [1928,1932,'La vuelta de los emigrantes','En 1928, los encuentros de varios vecinos que habían vuelto de América dieron origen a La Sociedad. En sus salas hubo biblioteca, tertulias y bailes.','regreso','sociedad'],
  [1933,1935,'El tomate sale por mar','Antes de que hubiera una carretera completa a Agaete, las cajas de tomates llegaban al muelle de La Aldea para embarcar. Una fotografía de la campaña de 1934–1935 muestra las camionetas.','muelle','muelle34'],
  [1936,1944,'La Guerra Civil y la escuela','La represión alteró la vida de las aulas. La documentación de Los Espinos permite seguir la suspensión de Bibiano y su regreso a la enseñanza.','sancion','espinos'],
  [1945,1953,'Aprender un oficio','La falta de plazas en la posguerra dio más peso a las clases particulares. En el casco se enseñaba a llevar las cuentas de los negocios y a coser.','cuentas','contabilidad'],
  [1954,1961,'El bachillerato llega al pueblo','En 1954 abrió el colegio en el Ayuntamiento. El nuevo edificio de La Palmilla permitió ampliar las clases y abrió en 1959, con obras todavía en marcha.','javier','aperturaPalmilla'],
  [1962,1979,'Un pueblo con nuevos comercios','El cine, el colegio y las tiendas cambiaron los recorridos diarios por La Palmilla. Frente al cine se vendían dulces, cuentos y novelas.','javier','cinePalmilla'],
  [1980,2004,'La memoria entra en la escuela','Desde 1980 el Proyecto de Desarrollo Comunitario de La Aldea incorporó a los mayores a la vida escolar. Los alumnos pudieron aprender de ellos oficios, juegos y canciones.','vivos','inicioVivos'],
  [2005,2016,'La voz de los vecinos','En el pregón de 2005 se proyectaron imágenes antiguas de las fiestas de El Charco y se escuchó a los propios vecinos.','vivos','pregonVivos'],
  [2017,2023,'Un nuevo paso entre los riscos','En abril de 2017 se abrió el tramo entre El Risco y el Andén Verde. El nuevo trazado cambió el viaje que los correístas habían hecho a pie.','anden','nuevaVia'],
  [2024,2026,'La música entre generaciones','En Salseros de La Aldea, Rayko León retomó al piano el repertorio de los músicos del pueblo, entre ellos su abuelo Miguel.','pianos','salseros']
];
const destacados=['elenaDocente','planoBibiano','firmaRamos','despedida','gestora36','circulo36','sancion','firmaJuan','padresBibiano','aulaTasarte','septiembre36','oficiosRios','antesRamos','leonLlarena','futbolJavier','casaColumnas','callePaco','reina','escuelasPaco','magisterioPaco','carta','gaceta','galdar','columnas','beneficencia','antonioCharco','linagua','disa','servicios','almacen','juanRios','carnaval','cartero','helados','excursion','javier','pianos','istmo','cuarentena','maestros','cuentas'];
archivo.historias.unshift(...destacados.map(id=>archivo.historias.splice(archivo.historias.findIndex(h=>h.id===id),1)[0]));
function ordenarHitos(){
  archivo.hitos.sort((a,b)=>a.inicio-b.inicio);
  archivo.hitos.forEach(h=>h.clave=h.titulo.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-'));
}
ordenarHitos();
