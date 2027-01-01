'use strict';
// Cada referencia se consulta desde el relato, las fichas y el índice de documentos.
{
  const P=archivo.personas;
  function documento(ref,historia,ids,tipo,lugar,titulo,origen,nota,url){
    const personas=ids.split(' ');
    archivo.fuentes[ref]=[titulo,origen,nota,url];
    archivo.documentos.push({ref,historia,personas,tipo,lugar,nota});
    historiaDe(historia).fuentes.push(ref);
    for(const id of personas)P[id].fuentes.push(ref);
  }

  // La fuente enlaza la página con su pie editorial. Varias imágenes pueden
  // proceder de la misma página sin compartir autor, fecha ni protagonistas.
  function imagenPublicada(archivoLocal,ref,pagina,historia,titulo,fecha,autor,texto,tipo='De época'){
    const id=archivoLocal.split('.')[0];
    originales[id]=archivo.fuentes[ref][3];
    foto(id,titulo,fecha,autor,texto,'Sin licencia abierta indicada',tipo);
    Object.assign(archivo.fotos[id],{src:'photos/'+archivoLocal,ref,pagina,historia});
  }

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
  P.elena.biografia+=' En la Gaceta de 1932 figura una maestra de Las Palmas llamada Elena Ramos León. El nombre vuelve a aparecer en el BOE de 1942. En ambos casos queda por comprobar si se trata de la hermana de Faustina.';
  historiaDe('faustina').parrafos.push('Otra pista concierne a Elena, hermana de Faustina. Una maestra de Las Palmas con sus mismos nombres y apellidos figura en la Gaceta de 1932 y en el BOE de 1942. Ninguna de las listas dice quiénes eran sus padres.');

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
    'Faustina Ramos León era una niña cuando embarcó rumbo a Cuba. Del viaje se recuerdan en casa dos cosas. El barco tuvo que dar la vuelta y los pusieron en cuarentena. Su nieto Diego conserva ese recuerdo. Todavía no sabemos el nombre del buque.',
    'En enero de 1920 un vapor que había hecho escala en Las Palmas vivió una situación muy parecida. Era el Roger de Lluria. Después de recoger pasajeros en La Palma, regresó a Santa Cruz de Tenerife. Las noticias hablan de una avería en el condensador y de gripe a bordo.',
    'Una crónica escrita en Las Palmas el 30 de enero y publicada en marzo en el Diario de la Marina describe la espera fuera del puerto. Los enfermos pasaban al lazareto, el establecimiento donde se los aislaba. Los demás seguían a bordo. Los pasajeros pidieron bajar a tierra. Según la prensa de Tenerife, las autoridades alegaron que no había dónde alojarlos.',
    'La correspondencia siguió viaje en otro vapor, el Carolina. Mientras las cartas avanzaban, los viajeros tenían que decidir si seguían o renunciaban al pasaje. El 28 de enero, El Sol informó de que los sanos ya podían desembarcar bajo vigilancia. El barco salió de nuevo el día 29.',
    'El 18 de febrero la prensa de La Habana anunció la llegada del Roger de Lluria, después de su escala en Santiago de Cuba. La noticia cuenta 107 pasajeros para La Habana y siete en tránsito. La cifra se refiere a esa escala final. La noticia no da sus nombres.',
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
  hito(1955,0,'Otro rastro del nombre de Juan','En la relación de hijos o huérfanos del Magisterio de Las Palmas figura un Juan Ríos Martín. Hay dos maestros con este nombre y la lista no permite saber si era el abuelo paterno de Diego.','juanRios','palmas','juan55','vega-san-mateo','Identidad por confirmar');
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
    'Al buscar a una niña en los papeles de un viaje, también cuentan los nombres de los mayores. Los padres de Faustina eran Francisco Ramos Díaz y María Magdalena León Llarena. La prensa cuenta que los pasajeros pidieron bajar a tierra, pero deja sin nombrar a quienes firmaron la petición. En la familia se conservó la historia de la niña que vio dar la vuelta al barco.');
  viaje.nota='Diego confirma que la niña era Faustina. Se han buscado también los nombres de sus padres y variantes como Magdalena León y señora de Ramos. Ninguna mención permite situarlos en el Roger de Lluria. PARES describe los registros de entrada de La Habana y Triscornia. Una familia que se quedó en Canarias tras el regreso a puerto no figuraría entre los desembarcados en Cuba.';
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

  archivo.recortes=[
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
  [2024,2025,'La música entre generaciones','En Salseros de La Aldea, Rayko León retomó al piano el repertorio de los músicos del pueblo, entre ellos su abuelo Miguel.','pianos','salseros']
];
const destacados=['cartero','javier','pianos','istmo','cuarentena','maestros','despedida','cuentas'];
archivo.historias.unshift(...destacados.map(id=>archivo.historias.splice(archivo.historias.findIndex(h=>h.id===id),1)[0]));
archivo.hitos.sort((a,b)=>a.inicio-b.inicio);
archivo.hitos.forEach(h=>h.clave=h.titulo.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-'));
