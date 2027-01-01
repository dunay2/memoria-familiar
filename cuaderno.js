'use strict';
// Cada entrada de prensa o testimonio conserva su propia procedencia.
// El dato oral sobre José enlaza dos menciones ya publicadas.
const libroRock='https://www.los80pasanfactura.com/uploads/5/2/0/8/5208357/grandes_exitos_seleccion.pdf';
const anuarioMalaga='https://www.realacademiasantelmo.org/Anuario_SanTelmo_2022.pdf';
const libroRancho='https://www.bienmesabe.org/uploads/publicaciones/libro_rancho/files/rancho_animas.pdf';
Object.assign(archivo.fuentes,{
  santi:['El batería de The Flintstones','Vicente Martín Abreu · Grandes éxitos · «Fito.2», pp. 14–22','El autor presenta a Santiago Ramos en la página 14. En la 16 identifica a su hermano José al órgano. En las páginas 21 y 22 Santiago habla del pianista Héctor Cubaldo, su padre, y de Los Cubaldo.',libroRock+'#page=4'],
  cubaldo:['De Jarandilla a Ibiza','Santiago Ramos en Grandes éxitos · p. 22','Santiago sitúa el origen de su madre en Jarandilla de la Vera. Recuerda el regreso a Gran Canaria a comienzos de 1971, la temporada de Ibiza con su padre y la etapa del hotel Monte Rojo.',libroRock+'#page=10'],
  grupo:['The Flintstones, foto y cartel','Grandes éxitos · página impresa 28','La última página del capítulo reúne una fotografía de cinco músicos y el anuncio de la banda. El pie de foto nombra al grupo y deja sin identificar el orden de las personas.',libroRock+'#page=16'],
  joseFamilia:['José, el organista, y José Antonio, el nieto que escribió en 2012','Confirmación de la familia · enero de 2027','La familia reconoce en el hermano de Santiago al mismo José Antonio Ramos que escribió sobre los doce hijos de Paco y Ana María. Esa identificación se conserva como testimonio oral.'],
  gaceta:['El nombre de Juan en la Gaceta','Gaceta de Madrid · 16 mar 1927 · n.º 75, p. 1563','Real decreto-ley n.º 509. El artículo 3 enumera a Juan León Llarena entre cinco titulares según el Registro de la Propiedad. El artículo 1 distingue la parte que adquiriría el Estado y la que se excluía.','https://www.boe.es/gazeta/dias/1927/03/16/pdfs/GMD-1927-75.pdf#page=3'],
  edicto:['El alcalde que firmó el 17 de enero de 1910','Hemeroteca de la Universidad de La Laguna · página 3','En la columna dedicada a San Nicolás, José León Martín anuncia la vacante de secretario municipal. El edicto acredita el cargo. El parentesco con Juan procede de un estudio distinto.','https://hermes.bbtk.ull.es/pdf.raw?lang=en&page=3&query=id%3A0002129274&view=hemeroteca#page=1'],
  tierras:['El párroco y su primo José León Martín','Ángel García García · XXIV Coloquio de Historia Canario-Americana · 2021, p. 7','El autor identifica a José como primo de Juan y estudia las elecciones de 1909, la controversia de 1915 y el cambio de propiedad en 1921. Copia de consulta de «Tierras y aguas de la familia Pérez Galdós en la isla de Gran Canaria entre los siglos XIX y XX». Puede requerir acceso.','https://es.scribd.com/document/672221281/admin-10722-GARCIA-GARCIA'],
  coloquio:['Actas del XXIV Coloquio de Historia Canario-Americana','Casa de Colón · 2021 · comunicación XXIV-108','El catálogo de Dialnet sitúa el trabajo de Ángel García García en la sección de geografía y organización territorial. Es la referencia bibliográfica del estudio sobre el pleito.','https://dialnet.unirioja.es/servlet/libro?codigo=850394'],
  sorriba:['La llegada de Galo Ponte a La Aldea','La Sorriba · n.º 15, abril de 1984, p. 7 · Biblioteca de la ULL','La página ilustra el recorrido desde la playa y la lectura de la petición de los vecinos. El texto cuenta la intervención del cura en la compra de 1921 y la visita del ministro en febrero de 1927.','https://hermes.bbtk.ull.es/pdf.raw?lang=en&page=7&query=id%3A0004976994&view=hatdc#page=1'],
  rancho:['Juan y el Rancho de Ánimas','Francisco Suárez Moreno · Los Ranchos de Ánimas en Canarias · pp. 24–25','El pie del retrato de Juan León Llarena sitúa su etapa en la parroquia entre 1902 y 1918. La investigación describe su labor musical y recupera nombres de los improvisadores.',libroRancho+'#page=25'],
  panderos:['Una Navidad contada por Marcelino Hernández','Canarias 7 · 30 dic 1984 · entrevista reproducida en el anexo II','Marcelino explica a Francisco Suárez Moreno cómo se repartían los instrumentos, por dónde iba la comitiva y qué compañeros recordaba. Nombra al cura León al recordar a los improvisadores.',libroRancho+'#page=29'],
  fundadores:['Paco en la lista de fundadores','Memoria de la Beneficencia Canaria · La Habana, 1925','La asociación nació el 23 de marzo de 1917. El documento I del apéndice transcribe la relación de fundadores publicada en la memoria de 1918 a 1924. Francisco Ramos León aparece en el puesto 39 de la lista.',archivo.fuentes.beneficencia[3]],
  mirador:['Cena y orquesta en el Mirador del Barco','Anuario de la Real Academia de Bellas Artes de San Telmo · 2022','El estudio reproduce un anuncio del Hotel Costa del Sol de Torremolinos publicado en 1954. Se publicitaban actuaciones diarias de la orquesta de Madrid Héctor-Cubaldo. Dos páginas después aparece la fotografía del hotel del archivo CTI-UMA.',anuarioMalaga+'#page=190'],
  furel:['Furel, un tango de Alberto','BOE · n.º 179, 28 jul 1958 · asiento 110.264','En el registro de obras consta un manuscrito musical de dos hojas a nombre de Alberto Ramos Barrionuevo. La referencia lo fecha en Madrid en 1954.','https://www.boe.es/gazeta/dias/1958/07/28/pdfs/BOE-1958-179.pdf#page=26'],
  estrenoCicca:['Una noche en el Teatro CICCA','Si los peces hablaran… · 14 jul 2016','El equipo de la producción recuerda la preparación del estreno, recoge su cartel y una imagen del saludo final y cuenta que Juan Ramos Barrionuevo subió al escenario.','https://silospeceshablaran.com/noticias/estreno-teatro-cicca-2016/'],
  entrevistaRadio:['Una visita a Radio Las Palmas','La Otra Mañana · 2020 · relato del equipo de Si los peces hablaran…','El equipo recuerda la entrevista en la que Sandra Santa Cruz identificó al compositor Juan Ramos Barrionuevo y a Juan Luis Santa Cruz como autor de la letra del musical.','https://silospeceshablaran.com/noticias/la-otra-manana-radio-las-palmas-2020/'],
  sinfonico:['Los peces llegan a la Filarmónica','Sala Gabriel Rodó · 24–27 feb 2021','El programa distingue la música de Juan Ramos Barrionuevo, la orquestación de Eduardo Purriños y la dirección de Isabel Rubio en la versión sinfónica.','https://silospeceshablaran.com/noticias/si-los-peces-hablaran-concierto-sinfonico-ofgc/']
});

Object.assign(originales,{
  "reina": "https://commons.wikimedia.org/wiki/File:Habana_-_Parque_de_la_Fraternidad%2C_Calle_Reina.jpg",
  "reina2": "https://commons.wikimedia.org/wiki/File:Havana_-_Tacon_Market_and_Reina_Avenue.jpg",
  "barranco": "https://commons.wikimedia.org/wiki/File:Towards_the_bridge_over_Barranco_de_La_Aldea_%28GPS%29_-_panoramio.jpg",
  "tomates": "https://commons.wikimedia.org/wiki/File:And_tomatoes_grow_-_panoramio.jpg",
  "madrid": "https://commons.wikimedia.org/wiki/File:Madrid_%281969%29_05.jpg",
  "ibiza": "https://commons.wikimedia.org/wiki/File:Ibiza_Town_Port_Area_1965.jpg",
  "eulalia": "https://commons.wikimedia.org/wiki/File:Sant_Eulalia_1969_%281%29.jpg",
  "jara": "https://commons.wikimedia.org/wiki/File:Ayuntamiento_de_Jarandilla_de_la_Vera.jpg",
  "agustin": "https://commons.wikimedia.org/wiki/File:San_Agustin_panorama_A.jpg",
  "malaga": "https://commons.wikimedia.org/wiki/File:Playa_%28Torremolinos%29_%2812205269393%29.jpg",
  "gabinete": "https://commons.wikimedia.org/wiki/File:Gabinete_Literario_Las_Palmas_de_Gran_Canaria.JPG"
});
foto('reina','Calle Reina y parque de la Fraternidad','hacia 1930','Edición Jordi · La Habana','Postal de la vía en la que Paco dirigió el colegio Santo Tomás. La imagen se fecha poco después del regreso familiar a Canarias. Se desconoce la fachada del número 78.');
foto('reina2','Mercado de Tacón y avenida Reina','hacia 1905','Autor desconocido','Vista de la avenida habanera antes de la etapa de Paco como maestro. El mercado permite situar el entorno urbano de la calle Reina.');
foto('barranco','El barranco de La Aldea','2012','Jarek Prokop','El paso hacia el puente sobre el barranco. La fotografía actual sitúa el paisaje de las historias del cura León y de su primo José.','CC BY 3.0','Del lugar');
foto('tomates','Los cultivos del valle','2011','paciana','Cultivos en La Aldea de San Nicolás. Esta vista permite situar el paisaje agrícola del pleito, pero no identifica las fincas del decreto de 1927.','CC BY 3.0','Del lugar');
foto('madrid','A la salida del metro de Plaza de Castilla','1969','LBM1948','Madrid en el año en que los hermanos Ramos decidieron marcharse a la Península. Santiago recuerda que cruzaban la ciudad en metro con las melenas largas.','CC BY-SA 4.0');
foto('ibiza','El puerto de Ibiza','1965','Mr R Robinson','Vista del puerto seis años antes de la estancia que recuerda Santiago. La familia tocaba al aire libre, en un jardín llamado El Savin.','CC BY 3.0');
foto('eulalia','Santa Eulària, Ibiza','1969','Dennis Hobbs','Una vista de la isla poco antes del verano musical de Los Cubaldo. El testimonio no precisa en qué municipio se encontraba el jardín donde tocaban.','CC BY 3.0');
foto('jara','Jarandilla de la Vera','2022','Uviein','El ayuntamiento de la localidad cacereña que Santiago nombra al recordar a su madre y sus giras por Extremadura.','CC BY-SA 4.0','Del lugar');
foto('agustin','San Agustín, Gran Canaria','2007','Wouter Hagens','Vista del barrio turístico en el sur de Gran Canaria. Los Cubaldo trabajaron en el hotel Monte Rojo, según Santiago. La fotografía muestra el entorno.','Dominio público','Del lugar');
foto('malaga','La playa de Torremolinos','enero de 1960','Ministerio de Información y Turismo · Archivo Fotográfico de la Dirección General de Turismo, n.º 00061 · Universidad de Zaragoza','Seis años después del anuncio de la orquesta de Héctor, la Dirección General de Turismo fotografió esta playa de la Costa del Sol.','CC BY-SA 2.0');
foto('gabinete','El Gabinete Literario','2014','Dailos Peña Medina','Plaza de Cairasco, en Las Palmas de Gran Canaria. En el entorno de la plaza está el CICCA, escenario del estreno del musical en 2016.','CC BY-SA 3.0 ES','Del lugar');

persona('santiago','Santiago','Ramos','m',5,'Batería','',
  'Santiago, a quien llamaban Santi, tocaba la batería en The Flintstones. En una entrevista contó cómo él y su hermano José conocieron a los otros músicos en La Naval. En 1971 los dos tocaron en Ibiza junto a su padre, el pianista Héctor Cubaldo. Los tres se presentaban como Los Cubaldo.',
  'madrid ibiza eulalia jara agustin canteras','santi cubaldo grupo joseFamilia','Santi · The Flintstones · Los Flinstones · Los Cubaldo · hijo de Héctor');
persona('alcalde','José','León Martín','m',2,'Alcalde en 1910','aldea',
  'En enero de 1910 firmó un edicto como alcalde de San Nicolás. El historiador Ángel García García lo identifica como primo del párroco Juan León Llarena. Falta averiguar qué antepasados unían a los dos primos.',
  'barranco tomates valle','tierras edicto coloquio','Primo del cura León · alcalde');
archivo.filiaciones.push(['hector','santiago','cubaldo']);
archivo.hermandad.push(['cronista','santiago','santi']);
archivo.primos=[['juan','alcalde','tierras']];
archivo.personas.cronista.alias+=' · José · Organista · The Flintstones · Los Flinstones · Los Cubaldo';
archivo.personas.cronista.fecha='Organista';
const bioAnterior=id=>archivo.personas[id].biografia;
enriquecer('cronista','madrid ibiza agustin jara','santi cubaldo grupo joseFamilia',
 'José tocaba un órgano Vox de dos teclados y su hermano Santiago, la batería. En 2012 José Antonio Ramos escribió el relato que permite identificar a los doce hijos de Paco y Ana María. La familia confirmó que el organista y el autor son la misma persona. Su padre, Héctor Cubaldo, también se llamaba José Antonio.');
enriquecer('hector','ibiza eulalia malaga agustin','santi cubaldo mirador',
 'José Antonio Ramos Barrionuevo usaba el nombre artístico de Héctor Cubaldo. Su hijo Santiago cuenta que llegó de Cuba con tres años, tocó el piano con sus hermanos y trabajó en Italia, Nigeria y Francia. En 1954 un hotel de Torremolinos anunciaba su orquesta. En 1971 tocó en Ibiza con sus hijos Santiago y José Antonio.');
enriquecer('juan','iglesia barranco tomates','rancho panderos gaceta tierras sorriba coloquio',
 bioAnterior('juan')+' En la Gaceta de 1927 figura entre los cinco titulares de la hacienda de La Aldea. El músico Marcelino Hernández también lo recordaba improvisando versos.');
enriquecer('faustina','tomates laaldea barranco','familia');
enriquecer('magdalena','valle barranco','familia');
enriquecer('paco','reina reina2','fundadores');
enriquecer('ana','reina2 reina','escuela');
enriquecer('alberto','madrid','furel',bioAnterior('alberto')+' En el BOE aparece además como autor del tango Furel, fechado en Madrid en 1954.');
enriquecer('juanB','gabinete','estrenoCicca entrevistaRadio sinfonico',bioAnterior('juanB')+' Compuso también la música de Si los peces hablaran…, que se estrenó en 2016 y llegó a la Filarmónica de Gran Canaria en 2021.');
archivo.fotoDeGrupo.santiago=archivo.fotoDeGrupo.cronista=['Foto y cartel de The Flintstones · pág. 28',archivo.fuentes.grupo[3]];
archivo.lugares.torremolinos=['Torremolinos',-4.50,36.62];
archivo.lugares.ibiza=['Ibiza',1.40,38.98];
// La ubicación corresponde al hecho. Los recuerdos sin año preciso se leen en la historia.
archivo.hitos.find(h=>h.titulo==='El colegio Santo Tomás').foto='reina';
hito(1909,0,'Las elecciones de San Nicolás','El estudio de Ángel García García recoge la victoria de José León Martín frente a Francisco Corrales Naranjo.','alcalde','aldea','tierras','barranco','Estudio histórico');
hito(1910,0,'Una firma en el Ayuntamiento','El 17 de enero, el alcalde José León Martín dio un plazo de treinta días para solicitar la plaza de secretario municipal.','alcalde','aldea','edicto','valle','Edicto');
hito(1915,0,'La propuesta del párroco','En pleno conflicto por las rentas, el cura León propuso que los vecinos adquirieran la finca de forma colectiva.','juan','aldea','tierras','tomates','Estudio histórico');
hito(1917,0,'El fundador número 39','El 23 de marzo se constituyó la Beneficencia Canaria de La Habana. Francisco Ramos León aparece en el número 39 de la relación de fundadores.','paco','habana','fundadores','reina2','Memoria de la entidad');
hito(1921,0,'La compra de la hacienda','El 21 de septiembre Juan León Llarena participó en la compra de la hacienda de La Aldea. El lugar del mapa señala la finca.','juan','aldea','tierras','barranco','Estudio histórico');
hito(1927,0,'Un muchacho lee ante el ministro','El 14 de febrero los vecinos recibieron a Galo Ponte. Las fotos y la crónica de La Sorriba explican el conflicto de la hacienda en cuya compra participó Juan.','juan','aldea','sorriba','vapor','Contexto histórico');
hito(1927,0,'Cinco nombres en la Gaceta','El artículo 3 del decreto-ley publicado el 16 de marzo menciona a Juan León Llarena. El mapa sitúa la hacienda objeto del decreto.','juan','aldea','gaceta','tomates','Gaceta de Madrid');
hito(1954,0,'Cena con la orquesta Héctor-Cubaldo','El Hotel Costa del Sol anunciaba cenas con orquesta en la terraza del Mirador del Barco. El anuncio permite localizar la actuación prevista.','hector','torremolinos','mirador','malaga','Anuncio de prensa');
hito(1954,0,'Dos hojas de un tango','El asiento 110.264 del BOE de 1958 describe el manuscrito de Furel, de Alberto Ramos Barrionuevo, fechado en Madrid en 1954.','alberto','','furel','madrid','Registro de obras');
hito(1969,0,'The Flintstones salen de Canarias','Santiago recuerda la decisión de salir de Las Palmas para buscar actuaciones en la Península. En el grupo tocaba también su hermano José.','santiago cronista','palmas','santi','canteras','Entrevista');
hito(1971,0,'Tres meses en Ibiza','Santiago y José se unieron a su padre, Héctor Cubaldo, en un jardín al aire libre llamado El Savin. El punto representa la isla.','santiago cronista hector','ibiza','cubaldo','ibiza','Entrevista');
hito(1984,0,'El recuerdo del improvisador','El 30 de diciembre Canarias 7 publicó una entrevista a Marcelino Hernández Ramos. Entre los antiguos improvisadores del Rancho de Ánimas mencionó al cura León.','juan','','panderos','iglesia','Entrevista');
hito(2016,0,'Se abre el telón en el CICCA','El 14 de julio, el compositor Juan Ramos Barrionuevo subió al escenario en el estreno de Si los peces hablaran…','juanB','palmas','estrenoCicca','gabinete','Crónica del estreno');
hito(2020,0,'El musical en la radio','En La Otra Mañana, Sandra Santa Cruz habló de los autores del musical. Atribuyó la música a Juan Ramos Barrionuevo.','juanB','','entrevistaRadio','gabinete','Entrevista');
hito(2021,0,'La versión sinfónica','Del 24 al 27 de febrero, la Filarmónica de Gran Canaria presentó en la Sala Gabriel Rodó la versión orquestada de la obra de Juan.','juanB','palmas','sinfonico','canteras','Programa');

archivo.hitos.sort((a,b)=>a.inicio-b.inicio);
archivo.hitos.forEach(h=>h.clave=h.titulo.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-'));

const anteriores=archivo.historias.length;
relato('flintstones','La radio que sirvió de amplificador','Las Palmas y Madrid · 1969–1971','madrid jara','santiago cronista hector','santi grupo cubaldo testimonio joseFamilia',[
  'Fue en las fiestas del Carmen, en La Naval. En medio de un concierto, un espectador se puso unas gafas de alambre. Los chicos que estaban detrás empezaron a hablar. Así recordaba Santiago Ramos el día en que él y su hermano José conocieron a Pote y Manolo.',
  'En los primeros ensayos el altavoz de una radio hizo de amplificador. Cuando llegó Fito a la guitarra, Santiago se ocupaba de la batería y José tocaba el órgano. Pote cantaba y Manolo, hermano de Pote, llevaba el bajo. En 1969 los cinco decidieron probar suerte en la Península.',
  'Una noche abrieron el espectáculo de Antonio Machín en un cine de Vallecas. Al acabar, entre los autógrafos y la charla con el cantante, los hermanos se enteraron de que Machín ya había tocado con alguien de la familia. Era su padre, Héctor Cubaldo.',
  'El nombre de José aparece en otra parte de este archivo. Años después, como José Antonio Ramos, dejó escritos los nombres de los doce hijos de Paco y Ana María. La familia reconoció al organista en el autor de aquel comentario.'
], 'Santiago lo llama José. La identificación con José Antonio procede de la familia. En la página 28 del libro se ven la foto y el cartel del grupo. El pie de foto no precisa quién es quién.');
relato('pleito','El alcalde era primo del cura','La Aldea · 1909–1921','barranco valle','juan alcalde','tierras edicto coloquio sorriba',[
  'En un anuncio de enero de 1910, el Ayuntamiento de San Nicolás ofrecía una plaza de secretario. Los interesados tenían treinta días para presentarse. Al pie firmaba el alcalde, José León Martín.',
  'Un trabajo del historiador Ángel García García da sentido a esa firma en el árbol familiar. José, vencedor de las elecciones de 1909, era primo de Juan León Llarena, el párroco. Por entonces ambos apoyaban a los vecinos en la disputa por las tierras y el agua del valle.',
  'En 1912 los colonos se negaron a pagar los alquileres. Al año siguiente llegó una demanda colectiva. En 1915 Juan propuso negociar la compra de las tierras por los propios colonos. La mayoría rechazó la propuesta y el acuerdo entre los vecinos se rompió.',
  'El 21 de septiembre de 1921, ya destinado en Moya, Juan participó en la sociedad que compró la hacienda. Seis años después su nombre aparecía en una disposición del Gobierno.'
], 'El edicto acredita el cargo de José. El parentesco proviene de la página 7 del estudio. Los nombres de los antepasados comunes y el grado de primazgo siguen pendientes.');
relato('beneficencia','El número 39 de La Habana','Cuba · 1917–1925','reina2 reina','paco','fundadores beneficencia colegio aviso',[
  'Entre Matías Guerra y Juan Domínguez Martín, en el número 39 de la lista de fundadores de la Beneficencia Canaria, se lee Francisco Ramos León. La entidad nació en La Habana el 23 de marzo de 1917. Paco, el maestro que dirigió un colegio en la calle Reina, formaba parte de ella desde el principio.',
  'La asociación proporcionaba comida y alojamiento. Para algunos emigrantes el problema era volver a casa. La ayuda podía llegar hasta el pasaje o los trámites del pasaporte. Parte del dinero salía de funciones de teatro, encuentros deportivos y la venta de muebles donados.',
  'En 1925 Francisco figuraba como vicetesorero. La memoria que publicó entonces la asociación recogía los años 1918 a 1924. Gracias a la transcripción del apéndice se puede leer hoy el nombre de Paco junto al de sus compañeros.'
], 'Las dos postales muestran la calle Reina en distintas épocas. Queda por localizar una imagen identificada del número 78, donde funcionó el colegio.');
relato('ibiza','Los Cubaldo, bajo los pinos','Ibiza y San Agustín · desde 1971','ibiza agustin','santiago cronista hector','cubaldo santi grupo joseFamilia',[
  'Jarandilla de la Vera era el pueblo de la madre de Santiago y José. La banda pasó allí una temporada y consiguió actuaciones en otras localidades de Extremadura. Después vinieron los cines de Madrid. A principios de 1971 regresaron a Gran Canaria y se repartieron los instrumentos. The Flintstones se había disuelto.',
  'Aquel mismo año los dos hermanos volvieron a salir de la isla. Esta vez tocaron con su padre. En El Savin, un local de Ibiza con un jardín lleno de pinos, pasaron tres meses juntos. Para el nombre del grupo les bastó con poner en plural el apellido artístico del padre, Héctor Cubaldo.',
  'Santiago recuerda dos años más de trabajo en el hotel Monte Rojo de San Agustín, en el sur de Gran Canaria. Durante unos meses se sumó un antiguo compañero de La Naval, Pote, el cantante.'
], 'La entrevista sitúa la temporada de Ibiza en 1971. Falta precisar las fechas del contrato en San Agustín y el nombre completo de la madre de los dos hermanos.');
relato('gaceta','El niño que habló ante el ministro','La Aldea · febrero y marzo de 1927','vapor tomates','juan','sorriba gaceta tierras',[
  'El 14 de febrero de 1927 el ministro Galo Ponte llegó a La Aldea en el correíllo La Palma. En la plaza, un niño de ocho años leyó la petición de los vecinos. Una página de La Sorriba, publicada en 1984, reúne las fotografías de la llegada y de la lectura.',
  'El 16 de marzo, la Gaceta de Madrid publicó el real decreto-ley que ordenaba al Estado adquirir parte de la hacienda. En el artículo 3 aparecen los cinco titulares registrales de entonces. El primero es Juan León Llarena. Le siguen Manuel Hernández Martínez, Manuel Díaz Quintana, Juan González Romero y Manuel Velázquez Sarmiento.',
  'Conviene leer también el artículo 1. La operación comprendía determinadas tierras y aguas. La Rosa, Casablanca y El Parral quedaban expresamente fuera. En el artículo 2, las 505.000 pesetas eran la base del precio para toda la parte afectada, con una indemnización adicional pendiente de cálculo.'
], 'La Gaceta documenta la situación de 1927. No indica la cuota individual de Juan ni permite deducir quién es titular hoy. El estudio de la compra de 1921 y el decreto de 1927 describen momentos distintos.');
relato('panderos','De la misa a la sementera','La Aldea · recuerdos publicados en 1984','iglesia barranco','juan','panderos rancho',[
  'A Marcelino Hernández Ramos le preguntaron cómo aprendía las coplas del Rancho de Ánimas. La melodía ya la conocían. Lo difícil era inventar los versos allí mismo, en casa de quien les abría la puerta. Entre los hombres que sabían hacerlo, Marcelino recordó al cura León.',
  'La ronda podía durar tanto que los músicos se turnaban los instrumentos para descansar. Una de las rutas pasaba por Lomo del Pino, Artejevez, Tocodomán y El Hoyo. La víspera de Reyes solían hacer noche en casa de Eufemiano Araujo. La gente se acercaba allí a escucharlos.',
  'A veces Marcelino salía de cantar en las misas de la Luz y seguía camino de La Hoya para sembrar al amanecer. Francisco Suárez Moreno recogió su relato en una entrevista publicada en Canarias 7 el 30 de diciembre de 1984.'
], 'El recorrido y las jornadas de siembra son recuerdos de Marcelino. Su declaración identifica a Juan como improvisador. No sabemos en qué rondas coincidieron.');
relato('mirador','El último viaje del Mirador del Barco','Torremolinos y Madrid · 1954','malaga madrid','hector alberto','mirador furel mejias',[
  'Para cenar con música en el Hotel Costa del Sol había que tener en cuenta el último viaje. En 1954 el anuncio de la terraza del Mirador del Barco ofrecía un servicio especial de transporte con salida a las diez y media de la noche y regreso a las dos y media de la madrugada.',
  'En el mismo anuncio, junto a la cena, figuraba la orquesta madrileña Héctor-Cubaldo. El anuario de la Real Academia de San Telmo permite leer el texto del anuncio y, dos páginas después, ver el hotel en una fotografía conservada por la Universidad de Málaga.',
  'Del mismo año se conserva otro rastro musical de la familia. Alberto Ramos Barrionuevo, hermano de Héctor y saxofonista en la Orquesta Mejías, puso su nombre a un tango. El registro publicado en el BOE cuatro años después describe Furel como un manuscrito de dos hojas fechado en Madrid.'
], 'El anuncio identifica a la orquesta. Falta la relación de músicos de esa temporada. La fecha de Madrid es la del manuscrito de Alberto.');
relato('peces','El mar de papel de periódico','Las Palmas de Gran Canaria · 2016–2021','gabinete canteras','juanB','estrenoCicca entrevistaRadio sinfonico',[
  'El 14 de julio de 2016, en el Teatro CICCA, el fondo del mar se construyó con papel de periódico y plástico de burbujas. En el estreno de Si los peces hablaran… participaron 48 alumnos. El más pequeño tenía tres años y los mayores llegaban a los cincuenta.',
  'Al final del espectáculo subió al escenario Juan Ramos Barrionuevo, el compositor. El equipo conserva el cartel y una imagen del saludo. Cuatro años después, en Radio Las Palmas, Sandra Santa Cruz volvió a recordar el reparto de la escritura de la obra entre Juan, que puso la música, y Juan Luis Santa Cruz, que escribió la letra.',
  'En febrero de 2021 los peces llegaron a la Sala Gabriel Rodó. La Orquesta Filarmónica de Gran Canaria interpretó la versión sinfónica con orquestación de Eduardo Purriños y dirección de Isabel Rubio.'
], 'La crónica del estreno enlazada en el archivo reúne las imágenes de aquella noche. La vista de la plaza de Cairasco muestra el entorno del teatro.');
archivo.historias.unshift(...archivo.historias.splice(anteriores));


// Guía de consulta. Cada pieza conserva un enlace a la institución o al medio.
archivo.documentos=[
 ['grupo','foto','Pág. 28 · foto y cartel','Abre la última página del capítulo. El cartel acompaña a la foto de los cinco músicos.','santiago cronista','flintstones'],
 ['gaceta','registro','16 mar 1927 · art. 3','En la página 1563, busca el primer nombre del artículo 3. El artículo 1 describe qué parte de la hacienda se excluyó.','juan','gaceta'],
 ['santi','voz','Entrevista · pp. 14–22','Empieza por la conversación con Santi. El hermano que toca el órgano aparece en la página 16 y el nombre del padre, en la 22.','santiago cronista hector','flintstones'],
 ['sorriba','foto','14 feb 1927 · pág. 7','Las fotos del desembarco y del niño que lee ante Galo Ponte se publicaron en La Sorriba en 1984.','juan','gaceta'],
 ['testimonio','voz','1 nov 2012 · comentarios','Al final del artículo, lee la intervención de José Antonio Ramos. El autor identifica a su padre y distingue los hijos nacidos en Cuba de los nacidos en La Aldea.','cronista hector paco ana','regreso'],
 ['fundadores','registro','23 mar 1917 · n.º 39','En el apéndice documental de la investigación, busca el número 39 de la relación de fundadores.','paco','beneficencia'],
 ['edicto','registro','17 ene 1910 · pág. 3','En el anuncio de la plaza de secretario de San Nicolás, lee la firma al pie de la convocatoria.','alcalde','pleito'],
 ['panderos','voz','30 dic 1984 · anexo II','En el recorte de Canarias 7, Marcelino explica cómo improvisaban y recuerda al cura León al enumerar a los cantadores.','juan','panderos'],
 ['tarjeta','foto','Años cincuenta · tarjeta','En la tarjeta de Mary Cubaldo se ve la dedicatoria de Maruca y se leen los nombres artísticos de ambos hermanos.','maruca hector','mary'],
 ['cubaldo','voz','1971 · pág. 22','Santiago explica cómo formaron Los Cubaldo en Ibiza y nombra el hotel en el que tocaron en Gran Canaria.','santiago cronista hector','ibiza'],
 ['aviso','registro','19 may 1924 · portada','Busca el aviso «Para los canarios que vayan a Cuba» en la primera página de El Progreso.','paco','carta'],
 ['mirador','registro','1954 · anuncio','Localiza el anuncio del hotel en el anuario de San Telmo. Dos páginas después aparece la fotografía del establecimiento.','hector','mirador'],
 ['furel','registro','28 jul 1958 · 110.264','Busca «Furel» en la inscripción 110.264. La fecha del manuscrito antecede en cuatro años a la publicación.','alberto','mirador'],
 ['rancho','foto','Págs. 24–25 · retrato','Junto al retrato del sacerdote se indica el periodo en el que estuvo al frente de la parroquia de San Nicolás.','juan','panderos'],
 ['estrenoCicca','foto','14 jul 2016 · estreno','El equipo de Si los peces hablaran… publicó el cartel y una imagen del saludo final sobre el escenario del CICCA.','juanB','peces'],
 ['pleno','registro','24 feb 2022 · pág. 16','Las condolencias del pleno de Gáldar recuerdan a Lorenza y su vínculo con el profesor Carlos Martínez Ramos.','lorenza carlos','galdar']
].map(([ref,tipo,lugar,nota,ids,historia])=>({ref,tipo,lugar,nota,personas:ids.split(' '),historia}));

