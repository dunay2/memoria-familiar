'use strict';
// Fuentes de las historias y de las nuevas filiaciones. Se conserva la
// diferencia entre una publicación, un documento y una memoria familiar.
Object.assign(archivo.fuentes, {
  mejias: ['La Orquesta Mejías, en el recuerdo','Juan Dávila-García · Guía de Gran Canaria · 2006','El hijo del contrabajista recuerda a José Antonio al piano, a Maruca como vocalista y a Alberto al saxofón. Describe los viajes y los bailes del conjunto.','https://www.guiadegrancanaria.org/documentacion_reportajes_fotos_orquesta_mejias_index/'],
  gloria: ['¡Gloria! ¡Gloria!','Archivo SGAE · Madrid · BOL/17441','El manuscrito se conserva en la colección Orquestina. La ficha distingue la música de Juan Ramos Barrionuevo y la letra de Lorenza Ramos Barrionuevo.','https://archivo.sgae.es/heritageobject/gloria-gloria/'],
  canto: ['Con su canto','Archivo SGAE · Madrid · BOL/14122','Manuscrito para voz y piano. Lorenza Ramos Barrionuevo figura como autora de la música y de la letra.','https://archivo.sgae.es/heritageobject/con-su-canto/'],
  candilejas: ['Los Candilejas a España','Archivo SGAE · Madrid · BOL/14123','Corrido manuscrito. El archivo atribuye a Lorenza Ramos Barrionuevo la composición y el texto.','https://archivo.sgae.es/heritageobject/los-candilejas-a-espana/'],
  comprendi: ['Y lo comprendí','Archivo SGAE · Madrid · BOL/14124','El nombre de Lorenza aparece en los dos créditos de este manuscrito para voz y piano.','https://archivo.sgae.es/heritageobject/y-lo-comprendi/'],
  millo: ['Millo tierno','Archivo SGAE · colección Sinfónico · AS-4793','La ficha atribuye la composición para sintetizador a Juan Ramos Barrionuevo y a Gustavo León Sosa.','https://archivo.sgae.es/heritageobject/millo-tierno/'],
  tunte: ['Treinta y cinco voces en Tunte','Maspalomas Ahora · Fiestas de Santiago','La crónica identifica al director de la Coral Sagrada Familia durante la misa principal de las fiestas de Santiago de Tunte.','https://maspalomasahora.com/archive/26116/tunte-guardo-un-minuto-de-silencio-en-la-jornada-principal-de-sus-fiestas'],
  coral: ['La Coral Alcaraván en Guanarteme','IV Semana Canaria de la Música Coral · 2019 · pp. 3 y 14','El concierto 10 figura en el calendario de la página 3. La página 14 recoge la fotografía de conjunto, el nombre del director y el programa de la Coral Alcaraván – Sagrada Familia.','https://www.fundacionmapfrecanarias.org/media/Concierto2019_Semana_musica_coral.pdf#page=15'],
  tarjeta: ['La tarjeta de Mary Cubaldo', 'Juan Eugenio García del Pino · BienMeSabe, n.º 258 · 2009', 'El autor reproduce el retrato dedicado de la vocalista. La publicidad la presenta con su hermano Héctor. Sus recuerdos y los de la familia discrepan sobre el lugar de nacimiento.', 'https://www.bienmesabe.org/noticia/2009/Abril/juan-cristobal-pepe-y-camilo-herreros-vi-la-musica'],
  orquestas: ['Las primeras orquestas de La Aldea', 'Francisco Suárez Moreno · Ayuntamiento de La Aldea · 2025', 'El programa de fiestas, en el apartado «Primeras orquestas aldeanas», describe la formación de Ana María, La Estudiantina, la orquesta de sus hijos y las clases de Venturita.', 'https://laaldeasanicolas.es/wp-content/uploads/programa-2025-VERSION-FINAL-R-1.pdf#page=13'],
  aviso: ['Para los canarios que vayan a Cuba', 'El Progreso · 19 de mayo de 1924 · portada', 'La sociedad Canarias cuenta las gestiones de su presidente de Cultura en favor de una viuda de San Nicolás. La carta ocupa parte de la primera página.', 'https://jable.ulpgc.es/19240519_el_progreso_p_0001.pdf?page=1&query=id%3A0005909377#page=1'],
  partido: ['El primer comité ejecutivo', 'Mario Luis López Isla · XIX Coloquio de Historia Canario-Americana', 'El estudio sobre José Esteban Guerra Zerpa distingue a los responsables de la organización política y de la revista El Guanche.', 'https://revistas.grancanaria.com/index.php/CHCA/article/download/9109/8560#page=8'],
  manzana: ['Una reunión en la Manzana de Gómez', 'Universidad de La Laguna · II Congreso de Historia del Periodismo Canario · p. 451', 'Valentín Medina Rodríguez y Jorge Alberto Liria Rodríguez recogen la localización que publicó España Nueva y la composición del comité.', 'https://riull.ull.es/xmlui/bitstream/handle/915/13548/Actas%20II%20Congreso%20H%C2%AA%20Periodismo%20Canario.pdf?isAllowed=y&sequence=1#page=451'],
  beneficencia: ['La Beneficencia Canaria en Cuba, 1917–1930', 'Memoria Digital de Canarias · ULPGC', 'El estudio distingue el puesto de vicetesorero en la entidad benéfica de la secretaría del partido. Francisco figura también con el número 39 en la relación de fundadores.', 'https://mdc.ulpgc.es/files/original/ba9b5d7cf9c09fde0b3ed913c69615e6f036ab6c.pdf#page=3'],
  simeon: ['El maestro de obras Simeón Rodríguez', 'Francisco Suárez Moreno · pp. 55–58', 'La historia de otra familia aldeana cuenta cómo un hijo de Simeón fue al colegio de Paco. Un recuerdo oral alude a las circunstancias del regreso del maestro.', 'https://mdc.ulpgc.es/files/original/8d92963298f39335719d0d15826b9426de29b23c.pdf#page=56'],
  sociedad: ['El primer presidente de La Sociedad', 'Francisco Suárez Moreno · Artevirgo · 31 de marzo de 2006', 'Historia del Centro Cultural y Progresista San Nicolás. Reconstruye las tertulias de 1928, la biblioteca y los bailes.', 'https://artevirgo.blogia.com/2006/033103-breves-apuntes-sobre-la-historia-de-la-sociedad-el-centro-cultural-y-recreativo-san-nicolas-antes-centro-cultural-y-progresista-san-nicolas-i.php'],
  normal: ['La Escuela Normal de Las Palmas', 'Francisco Suárez Moreno · Memoria Digital de Canarias · pp. 33–34', 'El autor cita a un Francisco Ramos Díaz y a los hermanos José y Pedro León Llarena. Falta comprobar su enlace con este árbol.', 'https://mdc.ulpgc.es/files/original/93ab10e57acb40e53ec9c63d7a4bea1f44e43537.pdf#page=31'],
  estrenos: ['Dos estrenos de José Antonio Ramos Barrionuevo', 'BOE n.º 95 · 20 de abril de 1963 · p. 6671', 'Registro General de la Propiedad Intelectual. Los asientos 122.354 y 122.355 identifican al autor y precisan los lugares y días de los estrenos de 1959.', 'https://www.boe.es/boe/dias/1963/04/20/pdfs/A06654-06678.pdf#page=18'],
  nautico: ['Un chachachá en el Real Club Náutico', 'BOE · 3 de diciembre de 1974 · suplemento, p. 16', 'El asiento 158.579 atribuye a José Antonio Ramos Barrionuevo la letra y la música de Es mi amor y fecha el estreno en 1970.', 'https://www.boe.es/boe/dias/1974/12/03/pdfs/C00001-00040.pdf#page=16'],
  sagas: ['Afición, profesión y transmisión familiar de la música en Las Palmas', 'Sagrario Martínez Berriel · El Museo Canario XLIX · pp. 213–214', 'La autora recoge las carreras musicales de varios hermanos sin identificarlos uno a uno. La datación conjunta de los nacimientos discrepa del testimonio sobre los tres mayores.', 'https://www.elmuseocanario.com/images/documentospdf/revistaelmuseo/Revistas/1992-1994.pdf'],
  sagasTexto: ['Los músicos de la familia Ramos Barrionuevo', 'Copia de consulta · El Museo Canario XLIX', 'Transcripción en línea de las páginas 213 y 214. Se puede localizar el pasaje buscando el segundo apellido. Puede requerir acceso.', 'https://es.scribd.com/document/227700688/El-Museo-Canario-XLIX-1992-1994'],
  solista: ['El primer piano de Iván Martín', 'Otoño Musical Soriano · programa de 2002 · p. 41 del PDF', 'La biografía del intérprete acredita que empezó a estudiar con Lorenza Ramos Barrionuevo a los cinco años.', 'https://festivalotonomusical.soria.es/wp-content/uploads/Programa-del-Oto%C3%B1o-Musical-Soriano-2002.pdf#page=41']
});
Object.assign(originales, {
  "vapor": "https://commons.wikimedia.org/wiki/File:Antiguo_corre%C3%ADllo_La_Palma,_en_el_puerto_de_Santa_Cruz_de_Tenerife._Canarias,_Espa%C3%B1a._Spain.jpg",
  "guanarteme": "https://commons.wikimedia.org/wiki/File:Guanarteme.JPG",
  "mary": "https://www.bienmesabe.org/revista_uploads/MaryCubaldo.jpg",
  "charco": "https://commons.wikimedia.org/wiki/File:El_Charco_de_La_Aldea_de_San_Nicol%C3%A1s.jpg",
  "moya": "https://commons.wikimedia.org/wiki/File:Iglesia_de_Moya_vista_frontal.jpg",
  "malecon": "https://commons.wikimedia.org/wiki/File:Habana_-_Avenida_Malecon.jpg",
  "luz": "https://commons.wikimedia.org/wiki/File:Habana_-_Muelle_de_Luz.jpg",
  "calle": "https://commons.wikimedia.org/wiki/File:Havana_-_Street_Scene.jpg",
  "canteras": "https://commons.wikimedia.org/wiki/File:Las_canteras_1925_anonimo_las_palmas_gran_canaria.jpg",
  "iglesia": "https://commons.wikimedia.org/wiki/File:Kirche_La_Aldea_de_San_Nicol%C3%A1s.jpg",
  "teatro": "https://commons.wikimedia.org/wiki/File:Guiniguada_y_teatro_perez_galdos_desde_catedral_1890_luis_ojeda_perez_palmas_gran_canaria.jpg",
  "catalina": "https://commons.wikimedia.org/wiki/File:Hotel_Santa_Catalina.jpg",
  "manzana": "https://commons.wikimedia.org/wiki/File:Habana_-_Manzana_de_Gomez_(1915).jpg",
  "barcelona": "https://commons.wikimedia.org/wiki/File:Serie_over_Spanje,_Bestanddeelnr_911-6505.jpg",
  "consistorial": "https://commons.wikimedia.org/wiki/File:Teatro_Consistorial_de_G%C3%A1ldar_(4837223956).jpg",
  "consistorial2": "https://commons.wikimedia.org/wiki/File:Teatro_Consistorial_de_G%C3%A1ldar_(4836612775).jpg"
});
foto('mary','Mary Cubaldo, la voz de la orquesta','sin fecha','Fotografía sin firma · publicada por Juan Eugenio García del Pino en BienMeSabe, n.º 258 (2009)','La dedicatoria atraviesa el retrato de Maruca. Al pie, el anuncio identifica a su hermano Héctor como director de la orquesta. Se conserva la tarjeta completa, sin retoque.','CC BY-NC 4.0','Retrato');
foto('charco','El Charco de La Aldea','2021','Esther Pérez Verdú','La laguna de la costa aldeana, en una imagen contemporánea. La carta del cura León menciona los baños y su deseo de ver a la familia.', 'CC BY-SA 4.0','Del lugar');
foto('moya','La iglesia de Moya','2024','Ycubher','Vista actual de la iglesia de la villa desde la que Juan escribió al obispo en 1920.', 'CC BY-SA 4.0','Del lugar');
foto('malecon','La avenida del Malecón','hacia 1925','Autor desconocido','Postal del frente marítimo de La Habana en los años de actividad de Paco en las sociedades canarias de Cuba.');
foto('luz','Muelle de Luz, La Habana','hacia 1925','Carlos Jordi · editor','La terminal de transbordadores habanera. La familia regresó a Canarias en 1928 y sigue sin conocerse su punto exacto de embarque.');
foto('calle','Una calle de La Habana','hacia 1920','Autor desconocido','Escena urbana de los años del colegio Santo Tomás. La imagen ilustra la ciudad y no permite identificar la calle Reina.');
foto('canteras','Las Canteras','1925','Autor desconocido','El litoral de Las Palmas tres años antes de que Paco, Ana María y sus hijos regresaran a Gran Canaria.');
foto('iglesia','La iglesia de La Aldea','2010','Felix König','Vista contemporánea de la iglesia de La Aldea, más de un siglo después de la primera misa de Juan.','CC BY 3.0','Del lugar');
foto('teatro','El Guiniguada desde la catedral','1890','Luis Ojeda Pérez','La desembocadura del barranco y el teatro de Las Palmas en la década de la boda de Francisco Ramos Díaz y María Magdalena.');
foto('catalina','Hotel Santa Catalina','2008','Ivanrguez1','Uno de los escenarios que recuerda un músico de la familia en las entrevistas de Sagrario Martínez Berriel. La foto es posterior a sus actuaciones.','CC BY-SA 4.0','Del lugar');
foto('manzana','La Manzana de Gómez','1915','Carlos Jordi · editor','Una postal habanera del edificio donde la prensa situó la reunión fundacional del partido del que Paco fue secretario en 1924.');
foto('barcelona','Plaça de Catalunya, Barcelona','1960','Harry Pot · Anefo / Nationaal Archief, 911-6505','Barcelona el 5 de octubre de 1960, diez meses después del estreno de la guaracha de José Antonio en los Jardines Granada.','CC0 1.0');
foto('consistorial','Los palcos del Teatro Consistorial','2010','Juan Ramón Rodríguez Sosa','La sala de Gáldar vista desde uno de los palcos. Es una imagen del entorno cultural de la ciudad donde enseñó Lorenza.','CC BY-SA 2.0','Del lugar');
foto('consistorial2','El escenario del teatro de Gáldar','2010','Juan Ramón Rodríguez Sosa','El escenario visto desde el patio de butacas del Teatro Consistorial. La fotografía documenta el lugar, sin atribuir a la familia una actuación concreta.','CC BY-SA 2.0','Del lugar');


foto('vapor','El correíllo La Palma','2020','Carlos Teixidor Cadenas','El barco se conserva en Santa Cruz de Tenerife. Juan Dávila lo cita entre los vapores en los que viajaba la Orquesta Mejías. Desconocemos la lista de músicos de cada travesía.','CC BY-SA 4.0','Del lugar');
foto('guanarteme','Guanarteme y el auditorio','2007','Alavisan','Vista del barrio de Guanarteme con el Auditorio Alfredo Kraus al fondo. El concierto de 2019 se anunció en la iglesia del Santísimo Cristo del mismo barrio.','Dominio público','Del lugar');
persona('alberto','Alberto','Ramos Barrionuevo','m',4,'Saxofón','',
  'Juan Dávila-García, hijo del contrabajista de la Orquesta Mejías, incluye a Alberto entre sus saxofonistas. Un sobrino lo cita entre los nueve hijos de Paco y Ana María nacidos en La Aldea tras el regreso de Cuba.',
  'vapor valle galdar','testimonio mejias','Saxofón · Orquesta Mejías');
persona('juanB','Juan','Ramos Barrionuevo','m',4,'Compositor','',
  'El Archivo de la SGAE atribuye a Juan la música de «¡Gloria! ¡Gloria!» y a su hermana Lorenza la letra. En 2019 Juan figuró como director de la Coral Alcaraván – Sagrada Familia en el programa de la Semana Canaria de la Música Coral.',
  'guanarteme valle consistorial2','testimonio gloria millo tunte coral','Director de coro · Alcaraván · Sagrada Familia');

// Se conserva el parentesco conocido aunque no se conozca el otro progenitor.
archivo.filiaciones=[
  ['barrionuevoPadre','ana','testimonio'],
  ['hector','cronista','testimonio'],
  ['lorenza','carlos','pleno']
];
persona('barrionuevoPadre','Sr.','Barrionuevo','m',2,'Nombre pendiente','',
  'El nieto de Ana María lo recuerda como su bisabuelo, un militar destinado en Cuba. Su nombre de pila, su graduación y el lugar de origen siguen sin confirmar. La pista procede de un testimonio familiar de 2012.',
  'muelle habana','testimonio','Padre de Ana María');
persona('cronista','José Antonio','Ramos','m',5,'Relato de 2012','',
  'En un comentario firmado en 2012, José Antonio Ramos identifica a Héctor Cubaldo como su padre. Distingue a los tres hermanos nacidos en Cuba de los nueve que nacieron en La Aldea. La ficha conserva el nombre con el que firmó.',
  'mary luz laaldea','testimonio tarjeta','Nieto de Paco · hijo de Héctor');
persona('carlos','Carlos','Martínez Ramos','m',5,'Guitarra · 2022','galdar',
  'El acta municipal del 24 de febrero de 2022 identifica al profesor de música Carlos Martínez Ramos como hijo de Lorenza. La crónica de Gáldar añade que enseñaba guitarra en la misma escuela en la que ella había dado clases de piano.',
  'consistorial2 galdar consistorial','pleno inmemoriam','Profesor de guitarra');
archivo.lugares.barcelona=['Barcelona',2.17,41.39];
const enriquecer=(id,fotos,fuentes,biografia)=>{
  const p=archivo.personas[id];
  p.fotos=[...new Set([...fotos.split(' '),...p.fotos])];
  p.fuentes=[...new Set([...p.fuentes,...fuentes.split(' ')])];
  if(biografia)p.biografia=biografia;
};
enriquecer('gonzalez','teatro','registro');
enriquecer('diaz','teatro','registro');
enriquecer('dolores','teatro','registro');
enriquecer('carmenDiaz','teatro','registro');
enriquecer('ramos','teatro iglesia','normal');
enriquecer('magdalena','iglesia teatro','normal');
enriquecer('juan','villa moya charco iglesia','orquestas normal');
enriquecer('faustina','laaldea charco iglesia','sociedad');
enriquecer('elena','iglesia','registro');
enriquecer('carmen','canteras','registro');
enriquecer('marina','charco','registro');
enriquecer('paco','hotel manzana calle luz malecon canteras','aviso partido manzana beneficencia simeon sociedad orquestas',
  'Paco dirigió el colegio Santo Tomás de La Habana y trabajó en varias asociaciones de la emigración canaria. En 1928 volvió con Ana María y tres hijos. Fue el primer presidente de La Sociedad de La Aldea y después alcalde del municipio.');
enriquecer('ana','calle manzana valle mary iglesia','orquestas sagas',
  'Formada en canto, armonía y piano en La Habana, Ana María dio clases en La Aldea desde finales de los años veinte. Entre sus alumnos estuvo Venturita, futuro director de la banda municipal. En 1936 creó La Estudiantina junto a los hermanos León Martín.');
enriquecer('bebito','luz calle canteras','sociedad');
enriquecer('hector','barcelona mary prado vapor','estrenos nautico tarjeta orquestas mejias',
  'Con el nombre de Héctor Cubaldo dirigió en Madrid la orquesta en la que cantaba su hermana Maruca. Dos registros de diciembre de 1959 permiten seguir su trabajo de compositor desde Barcelona hasta Las Palmas. Su hijo dejó por escrito parte de la historia familiar.');
enriquecer('maruca','mary calle vapor','tarjeta orquestas mejias',
  'En casa la llamaban Maruca. Como Mary Cubaldo cantó con su hermano Héctor en Madrid y también pasó por la Orquesta Mejías. Según su sobrino nació en Cuba. García del Pino la recordaba como una mujer de Las Palmas. Falta su partida para resolver la diferencia.');
enriquecer('lorenza','consistorial galdar consistorial2','solista sagas gloria canto candilejas comprendi',
  'Lorenza enseñó piano y lenguaje musical en la Escuela Pedro Espinosa de Gáldar. Con ella empezó a estudiar a los cinco años el pianista Iván Martín. El pleno de Gáldar recordó en 2022 su trabajo y dejó constancia de que su hijo Carlos también era profesor en la escuela.');
enriquecer('elenaB','valle charco','sagas');
enriquecer('nicolas','valle iglesia','sagas');
// El hotel se menciona en la entrevista de un hermano sin identificar.
// Se relaciona con la historia colectiva, nunca con un intérprete concreto.
archivo.personas.ana.fotos.push('catalina');
archivo.fotoDeGrupo={
  juanB:['Ver foto de la coral · programa, pág. 14',archivo.fuentes.coral[3]]
};
archivo.personas.maruca.retrato='mary';
archivo.portraits={
  juan:['Ver retrato de Juan · PDF, pág. 584',archivo.fuentes.retrato[3]],
  lorenza:['Ver la foto publicada por Radio Faro',archivo.fuentes.inmemoriam[3]]
};
archivo.identificadores={
  gonzalez:'GVR4-5H2',diaz:'GVR4-5R3',dolores:'GVR4-1NZ',carmenDiaz:'GPZL-YPG',
  ramos:'GPZL-BZX',magdalena:'GPZL-BZK',paco:'GPZL-K4X',faustina:'GPZG-MZS',
  elena:'GPZG-S45',marina:'GPZL-PNW',carmen:'GPZL-1JN'
};
hito(1902,0,'Juan, párroco de La Aldea','Un año después de su primera misa, Juan recibió el nombramiento de párroco. La vida de la parroquia se extendía a las fiestas, la música y las disputas por la tierra.','juan','aldea','retrato','iglesia');
hito(1924,0,'Secretario en La Habana','El 30 de enero se fundó en La Habana el Partido Nacionalista Canario. Francisco ocupó la secretaría del primer comité, presidido por José Cabrera Díaz.','paco','habana','partido','manzana','Estudio histórico');
hito(1924,0,'Una carta por una vecina','El 19 de mayo, El Progreso contó cómo Paco había intervenido en favor de una viuda de San Nicolás. Firmaban la carta dos responsables de la sociedad Canarias de Cuba.','paco','habana','aviso','calle','Prensa de época');
hito(1925,0,'La Beneficencia Canaria','La junta de la entidad para 1925 contó con Francisco Ramos León como vicetesorero. La publicación también lo incluye entre sus fundadores.','paco','habana','beneficencia','malecon','Estudio histórico');
hito(1928,0,'La primera presidencia de La Sociedad','Las conversaciones de varios emigrantes retornados dieron origen al Centro Cultural y Progresista San Nicolás. Paco fue su primer presidente.','paco','aldea','sociedad','valle','Historia local');
hito(1936,0,'Voces y cuerdas en La Estudiantina','Ana María y los hermanos León Martín pusieron en marcha la Agrupación Musical de San Nicolás, que en el pueblo se conoció como La Estudiantina.','ana','aldea','orquestas','laaldea','Historia local');
hito(1959,0,'Una guaracha en Barcelona','El 3 de diciembre se estrenó Las penas de un guajiro en los Jardines Granada. El registro identifica al compositor por su nombre completo. La imagen muestra la ciudad un año después.','hector','barcelona','estrenos','barcelona','Registro de obras');
hito(1959,0,'Un pasodoble para Nochevieja','El 31 de diciembre el hotel Carrasco acogió el estreno de Torero, toreros de España. La música era de José Antonio y el texto de Valerio Delgado López.','hector','palmas','estrenos','bahia','Registro de obras');
hito(1970,0,'El baile en el Náutico','El 10 de febrero se estrenó en el Real Club Náutico de Gran Canaria el chachachá Es mi amor. El registro atribuye a José Antonio tanto la letra como la música.','hector','palmas','nautico','bahia','Registro de obras');
hito(2002,0,'Una maestra en el programa de mano','El programa del Otoño Musical Soriano presentó al pianista Iván Martín. Su biografía empezaba con el nombre de la profesora con la que aprendió a tocar a los cinco años, Lorenza Ramos Barrionuevo.','lorenza','','solista','consistorial','Programa de concierto');
hito(2009,0,'La tarjeta dedicada de Mary','El 20 de abril, García del Pino publicó la tarjeta que guardaba de la cantante. La fecha corresponde al artículo. La fotografía sigue sin fechar.','maruca hector','','tarjeta','mary','Publicación del retrato');
hito(2012,0,'El nieto que puso nombres','El 1 de noviembre, José Antonio Ramos añadió un comentario a la historia de Mary. Identificó a su padre, a sus abuelos y a los doce hermanos de dos orillas.','cronista hector ana paco maruca barrionuevoPadre','','testimonio','luz','Testimonio');
archivo.hitos.find(h=>h.inicio===2022).ids.push('carlos');
hito(2006,0,'Tres hermanos en la crónica de la orquesta','En noviembre, Juan Dávila-García publicó su recuerdo de la Orquesta Mejías. Identificó a Alberto al saxofón, a José Antonio al piano y a Maruca como vocalista. La fecha es la de publicación del artículo.','alberto hector maruca','','mejias','vapor','Memoria publicada');
hito(2019,0,'Un coro en Guanarteme','El programa de la IV Semana Canaria de la Música Coral anuncia para el 13 de noviembre un encuentro en la iglesia del Santísimo Cristo. Juan figura al frente de la Coral Alcaraván – Sagrada Familia.','juanB','palmas','coral','guanarteme','Concierto anunciado');
const alcaldia=archivo.hitos.find(h=>h.inicio===1941);
alcaldia.texto='Su nieto fecha el inicio de la alcaldía en 1941. La historia de las orquestas publicada por el Ayuntamiento lo adelanta a 1940. Ambos relatos sitúan el final en 1955. Se muestra el intervalo común.';
alcaldia.certeza='Inicio discutido';
alcaldia.otras=['orquestas'];
archivo.hitos.sort((a,b)=>a.inicio-b.inicio);
archivo.hitos.forEach(h=>h.clave=h.titulo.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-'));


// El orden de lectura es temático. Los acontecimientos se ordenan aparte.
archivo.historias=[];
function relato(id,titulo,fecha,fotos,personas,fuentes,parrafos,nota=''){
  archivo.historias.push({id,titulo,fecha,fotos:fotos.split(' '),personas:personas.split(' '),fuentes:fuentes.split(' '),parrafos,nota});
}
relato('mary','La dedicatoria de Maruca','Madrid y Canarias · años cincuenta','mary consistorial2','maruca hector cronista','tarjeta testimonio orquestas',[
  'En tinta azul, una dedicatoria cruza la fotografía de una joven que sonríe. Debajo del retrato hay dos nombres. El primero, Mary Cubaldo, es el de la cantante. El segundo, Héctor Cubaldo, es el del hermano que dirige la orquesta.',
  'La tarjeta acabó en manos de Juan Eugenio García del Pino. De niño la había escuchado cantar con la Orquesta Mejías, en la que tocaba su padre. En 2009, al escribir sobre él, recordó la suavidad con que hablaba aquella vocalista y publicó la foto que aún conservaba.',
  'Dos años después apareció una respuesta al pie del artículo. Para quien escribía, Mary era la tía Maruca. Otro comentario, firmado en 2012 por José Antonio Ramos, enlazó aquellos nombres de escenario con la familia de La Aldea. Héctor era su padre y se llamaba, igual que él, José Antonio.'
], 'El anuncio presenta a Mary como cubana y su familia también la sitúa en Cuba al nacer. García del Pino la recordaba como canaria. La partida de nacimiento permitiría aclararlo.');
relato('mejias','Tres hermanos en la Orquesta Mejías','Gran Canaria · siglo XX','vapor galdar','alberto hector maruca','mejias testimonio tarjeta',[
  'En casa de los Dávila, el músico de la Orquesta Mejías era el padre, que tocaba el contrabajo. Fue su hijo Juan quien dejó por escrito un detalle que permite reunir a tres hermanos de La Aldea en la historia de una misma orquesta.',
  'Al repasar la lista de pianistas, Juan menciona a José Antonio Ramos Barrionuevo. Entre las voces recuerda a Maruca y su faceta de cantante clásica. Casi al final del artículo, al llegar a los saxofones, aparece el nombre completo de Alberto.',
  'La ropa cambiaba según la sala. El director cuidaba que todos llevaran a juego hasta los zapatos, tanto en las noches de esmoquin como en las verbenas de camisa de colores. A comienzos de los cincuenta, en un concurso de orquestas de Guía, Casablanca se llevó el primer premio y Mejías, el de popularidad.',
  'Cuando tocaba embarcar, la orquesta viajaba entre islas en correíllos. Uno de los que recuerda Dávila es el vapor La Palma, que se ve en la fotografía. Para ir a las celebraciones de Sidi Ifni, los músicos viajaban en aviones militares.'
], 'Los tres pasaron por la orquesta. Queda por averiguar si coincidieron en una misma actuación y quiénes participaron en cada viaje.');
relato('gloria','La letra de Lorenza y la música de Juan','Madrid y Gran Canaria · archivo musical','guanarteme consistorial','lorenza juanB','gloria canto candilejas comprendi millo tunte coral testimonio',[
  'En el Archivo de la SGAE en Madrid, la signatura BOL/17441 corresponde a un manuscrito titulado «¡Gloria! ¡Gloria!». Los dos apellidos se repiten en la ficha. Juan Ramos Barrionuevo compuso la música y Lorenza Ramos Barrionuevo escribió la letra.',
  'En tres manuscritos con números consecutivos, Lorenza aparece en los dos papeles. Se titulan «Con su canto», «Los Candilejas a España» e «Y lo comprendí». El segundo está clasificado como corrido. A los recuerdos de la profesora de piano de Gáldar se suma así su trabajo como compositora y letrista.',
  'En otra colección aparece «Millo tierno», una pieza para sintetizador que Juan compuso con Gustavo León Sosa. Fuera del archivo, una crónica de las fiestas de Santiago, en Tunte, sitúa a Juan al frente de las treinta y cinco voces de la Coral Sagrada Familia.',
  'El programa de noviembre de 2019 permite seguir la pista de Juan hasta Guanarteme. El día 13, a las ocho de la tarde, estaba anunciado el encuentro de seis coros en la iglesia del Santísimo Cristo. En la página 14 hay una foto de la Coral Alcaraván – Sagrada Familia y, justo encima, el nombre de su director.'
], 'La relación entre hermanos procede del testimonio de su sobrino. Las fichas de la SGAE acreditan las autorías, pero no indican cuándo se escribieron los manuscritos.');
relato('reina','El colegio de la calle Reina','La Habana · años veinte','calle hotel','paco ana','colegio simeon escuela',[
  'En La Habana había una dirección que conocían varias familias canarias. En el número 78 de la calle Reina, también llamada Simón Bolívar, Francisco Ramos León dirigía un colegio privado. Unos alumnos volvían a casa al terminar las clases. Otros se quedaban a dormir.',
  'Una de las historias del colegio se conserva en la biografía de otro aldeano, el maestro de obras Simeón Rodríguez. Cuando uno de sus hijos llegó a Cuba, Simeón lo matriculó en el centro de Paco. El vínculo entre las dos familias volvería a aparecer en La Aldea años más tarde.',
  'El colegio también fue el primer trabajo en Cuba del maestro palmero José Miguel Pérez. Su trayectoria permitió recuperar el nombre del director, el domicilio del centro y hasta la preferencia que sentían por él los emigrantes canarios.'
], 'En los estudios aparecen dos nombres para el centro, Santo Tomás y Santo Tomás de Aquino. La foto de la calle es de la época y la fachada del colegio sigue por localizar.');
relato('carta','Una viuda de San Nicolás','Cuba y Canarias · 19 de mayo de 1924','manzana malecon','paco','aviso partido manzana beneficencia',[
  'En la portada de El Progreso de Tenerife apareció una carta dirigida a quienes pensaban marcharse a Cuba. Los autores pedían que la noticia llegara a los pueblos. Mencionaban a una vecina de San Nicolás que había quedado viuda.',
  'El problema era la distancia. Según la carta, la aseguradora se amparaba en una sentencia que condicionaba la pensión a que la pareja hubiera vivido bajo el mismo techo. Quedarse en Canarias mientras el marido trabajaba en Cuba podía dejar a una familia sin esa ayuda.',
  'En medio del relato aparece Paco Ramos. La sociedad Canarias de Cuba lo identifica como presidente de su sección de Cultura y cuenta que intervino en favor de la vecina. El periódico permite conocer la gestión, aunque deja sin resolver si ella llegó a cobrar.',
  'Solo unos meses antes, el 30 de enero, Francisco había asumido la secretaría del Partido Nacionalista Canario en La Habana. En 1925 figura también como vicetesorero de la Beneficencia Canaria. Eran tres responsabilidades distintas.'
]);
relato('regreso','La vuelta y la fonda de las Narcisas','La Habana y La Aldea · 1928','luz valle','paco ana bebito hector maruca faustina','testimonio simeon sociedad',[
  'Francisco, José Antonio y María eran los tres hijos que Ana María y Paco traían de Cuba. El nieto de la pareja identifica a los tres en su relato. Eran su tío Bebito, su padre José Antonio y su tía Maruca. En La Aldea nacerían nueve hijos más.',
  'En la memoria de otra familia quedó un detalle inesperado. Al contar los temores de los emigrantes en Cuba, un testimonio recogido por Francisco Suárez Moreno recuerda que Paco tuvo que disimular su identidad para regresar. Se desconoce cómo lo hizo o en qué barco viajó.',
  'Poco después del regreso, Paco, Simeón Rodríguez y Abel Hernández coincidían en tertulias en la tienda de don Basilio o en la fonda de las Narcisas. De aquellas conversaciones salió el Centro Cultural y Progresista San Nicolás. Paco fue su primer presidente.',
  'La nueva Sociedad compró libros y organizó bailes. En los más solemnes se esperaba que los hombres fueran de traje y corbata. Los llamados bailes de asalto permitían acudir con menos ceremonia.'
], 'Faustina era hermana de Paco. No sabemos si estuvo en el recibimiento. Tampoco se ha localizado la lista de pasajeros del viaje.');
relato('piano','El primer solfeo de Venturita','La Aldea · hacia 1928–1936','valle manzana','ana lorenza hector maruca barrionuevoPadre','orquestas escuela testimonio',[
  'Antes de que Buenaventura Araújo dirigiera la banda municipal, tuvo que aprender a leer una partitura. Su primera maestra de solfeo, hacia 1928, fue Ana María Barrionuevo Roig. En el pueblo lo conocían como Venturita.',
  'Ana María se había formado en canto, armonía y piano en el Conservatorio Nacional de La Habana. Cuando se instaló en La Aldea, la comunicación con otros pueblos todavía dependía en buena medida del mar y de los caminos de herradura. Allí fue formando músicos en sus clases.',
  'Venturita amplió sus estudios en Las Palmas y en 1932 regresó para ponerse al frente de la banda. En 1936 su antigua maestra se unió a los hermanos León Martín para crear un conjunto de cuerdas y voces. Su nombre oficial era Agrupación Musical de San Nicolás. El pueblo lo conoció como La Estudiantina.'
], 'Los León Martín aparecen aquí como colaboradores de Ana María. La coincidencia del apellido León no acredita parentesco.');
relato('fiestas','La banda de Juan y las ramas de Linagua','La Aldea y Moya · 1901–1920','charco moya','juan magdalena','retrato banda carta',[
  'La víspera de las fiestas de San Nicolás, la gente regresaba del pinar de Linagua con ramas para adornar la ermita y los caminos. Una comitiva salía a recibirla. Con los años el pueblo tuvo músicos propios para acompañar la Bajada de la Rama.',
  'Juan León Llarena había celebrado su primera misa en La Aldea en 1901. Al año siguiente lo nombraron párroco. Organizó una coral de mujeres y una banda de jóvenes vinculada al Círculo Católico de Obreros. Las dos se presentaron en las fiestas del Carmen de 1907.',
  'Un documento posterior deja ver al hermano de Magdalena en un gesto más doméstico. El 19 de agosto de 1920, desde Moya, pidió permiso al obispo para tomar baños de mar y pasar unos días con su familia en La Aldea.'
], 'Se conserva la petición de permiso. Falta una respuesta o un testimonio que confirme el viaje.');
relato('faustina','Las dos Marías del Carmen','La familia de Faustina · 1892–1912','laaldea teatro','faustina ramos magdalena carmen carmenDiaz marina elena dolores','registro familia normal',[
  'Al recorrer el árbol de Faustina aparecen dos Marías del Carmen con el mismo primer apellido. Una era su tía y la otra era su hermana. Para distinguirlas hay que volver a la boda que la genealogía familiar sitúa el 18 de mayo de 1892 en La Aldea.',
  'Por la rama del novio, Francisco Ramos Díaz, figuran dos hermanas, María de los Dolores y María del Carmen Ramos Díaz. Al otro lado de la pareja está María Magdalena León Llarena, a quien la familia recuerda como hermana del cura León.',
  'Entre los hijos del matrimonio aparece otra María del Carmen, esta vez Ramos León, junto a Francisco, Elena, Marina y Faustina. Si el año de 1912 se confirma, Faustina habría tenido unos dieciséis años cuando su hermano regresó de Cuba.'
], 'Dos pistas siguen abiertas. La historia de la Escuela Normal cita a un Francisco Ramos Díaz en 1887 y a dos hermanos, José y Pedro León Llarena, en 1888. Falta identificar al primero y comprobar si los dos maestros eran también hermanos de Magdalena y Juan.');
relato('estrenos','Dos estrenos en veintiocho días','Barcelona y Las Palmas · 1959–1970','barcelona canteras','hector maruca','estrenos nautico tarjeta',[
  'En el Boletín Oficial del Estado de abril de 1963 hay dos inscripciones consecutivas a nombre de José Antonio Ramos Barrionuevo. Juntas permiten reconstruir un mes de su trabajo como compositor, cuatro años antes de la publicación.',
  'El 3 de diciembre de 1959 se estrenó en los Jardines Granada de Barcelona su guaracha Las penas de un guajiro. El 31 de diciembre, en el hotel Carrasco de Las Palmas, sonó por primera vez Torero, toreros de España, un pasodoble con letra de Valerio Delgado López y música de José Antonio.',
  'Otra anotación, publicada en 1974, lleva hasta el Real Club Náutico de Gran Canaria. Allí se estrenó el 10 de febrero de 1970 el chachachá Es mi amor. Esta vez José Antonio firmó tanto la letra como la música.'
], 'Los asientos documentan dónde se estrenaron las obras. No sitúan necesariamente al compositor entre los intérpretes de aquellas noches.');
relato('hoteles','De los bailes a los hoteles','Gran Canaria, Europa y África · siglo XX','catalina consistorial','ana nicolas elenaB lorenza','sagas sagasTexto testimonio',[
  'En su estudio sobre familias de músicos, Sagrario Martínez Berriel recoge una cifra llamativa. De los doce hermanos Ramos Barrionuevo, siete hicieron de la música su profesión. En sus recuerdos, la orquesta de baile, la banda militar y el atril de la filarmónica aparecen como trabajos que cabían en una misma vida.',
  'Uno de los hermanos contó que empezó a trabajar a los catorce años. Tocó en verbenas y luego en hoteles como el Santa Catalina. Tras el servicio militar formó un conjunto con dos hermanos y otros dos músicos. Actuaron en Europa y llegaron a Nigeria y Sudán.',
  'Otra de las hermanas tocó el violonchelo en la Filarmónica desde los dieciséis años. Interrumpió su carrera mientras sus hijas eran pequeñas y, a mediados de los setenta, volvió a la orquesta durante otra década.'
], 'El estudio no da los nombres de esos intérpretes. Sus viajes y sus instrumentos se conservan como historia colectiva. El intervalo de nacimientos que propone tampoco encaja con los testimonios de los tres hermanos mayores.');
relato('galdar','Una escuela, dos generaciones','Gáldar · años ochenta–2022','consistorial2 galdar','lorenza carlos ana','pleno inmemoriam solista',[
  'Cuando el pianista Iván Martín participó en el Otoño Musical Soriano de 2002, el programa de mano dedicó sus primeras líneas a una profesora canaria. A los cinco años, el intérprete había empezado a estudiar con Lorenza Ramos Barrionuevo.',
  'Lorenza fue una de las primeras profesoras de piano de la Escuela de Música Pedro Espinosa de Gáldar. A lo largo de tres décadas pasaron por sus clases alumnos que también aprendían con ella a leer y entender la música.',
  'En febrero de 2022, al recordar a Lorenza, el pleno municipal dirigió sus condolencias a otro profesor de la escuela, Carlos Martínez Ramos. El acta identifica el parentesco entre los dos. Carlos era su hijo y, según la crónica local, enseñaba guitarra.'
]);

