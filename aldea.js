'use strict';
// Dos ramas de La Aldea. La memoria oral y los documentos se registran por separado.
Object.assign(originales,{
  "parral": "https://commons.wikimedia.org/wiki/File:Presa_del_Parralillo%2C_Spain_%289304%29.jpg",
  "manchas": "https://commons.wikimedia.org/wiki/File:Playa_La_Aldea_VII_%28GPS%29_-_panoramio.jpg",
  "esperanza": "https://commons.wikimedia.org/wiki/File:San_Nicolas_IX%2C_Calle_La_Esperanza_%28GPS%29_-_panoramio.jpg",
  "pueblo": "https://commons.wikimedia.org/wiki/File:San_Nicolas_VI_%28GPS%29_-_panoramio.jpg",
  "plaza": "https://commons.wikimedia.org/wiki/File:San_Nicolas_XI_%28GPS%29_-_panoramio.jpg",
  "charca": "https://commons.wikimedia.org/wiki/File:La_Carcha.jpg",
  "vertillo": "https://commons.wikimedia.org/wiki/File:Camino_de_El_Vertillo%2C_Gran_Canaria.jpg",
  "puerto": "https://commons.wikimedia.org/wiki/File:Playa_de_La_Aldea_Gran_Canaria_1.jpg",
  "epoca5": "https://www.bienmesabe.org/revista_uploads/Image/Paisajes%20y%20Municipios/panoramicalaaldea.JPG",
  "epoca7": "https://www.bienmesabe.org/revista_uploads/Image/Paisajes%20y%20Municipios/recreacionpuertoaldea%20principiosxx.jpg",
  "epoca8": "https://www.bienmesabe.org/revista_uploads/Image/Paisajes%20y%20Municipios/galoponte.jpg",
  "epoca9": "https://www.bienmesabe.org/revista_uploads/Image/Paisajes%20y%20Municipios/tomateros.jpg",
  "epoca10": "https://www.bienmesabe.org/revista_uploads/Image/Paisajes%20y%20Municipios/almacentomates.jpg",
  "epoca11": "https://www.bienmesabe.org/revista_uploads/Image/Paisajes%20y%20Municipios/plazaaldea.jpg",
  "epoca12": "https://www.bienmesabe.org/revista_uploads/Image/Paisajes%20y%20Municipios/imperial.jpg"
});
const revistaAldea='Francisco Suárez Moreno · BienMeSabe, n.º 99';
const historiaAldea='https://www.bienmesabe.org/noticia/2006/abril/breve-historia-de-la-aldea-de-san-nicolas-ii';
const colegioAldea='https://mdc.ulpgc.es/files/original/93ab10e57acb40e53ec9c63d7a4bea1f44e43537.pdf';
for (const [k,t,f,nota,lugar] of [
  ['epoca5','El valle cultivado','Publicada en 2006','Vista del paisaje agrícola. En la ladera del fondo se distinguen los invernaderos.',true],
  ['epoca7','El puerto a principios del siglo XX','Recreación histórica','Dibujo del puerto y sus instalaciones. Permite situar los embarques cuando la comunicación con el resto de la isla dependía del mar.'],
  ['epoca8','La llegada de Galo Ponte','14 feb 1927','El ministro desembarcó para conocer el pleito por la tierra y las aguas de La Aldea.'],
  ['epoca9','Los tomateros del valle','Sin fecha','Cultivos de tomate junto a las edificaciones del valle. La revista no identifica al propietario de la finca.'],
  ['epoca10','Entre cajas de tomates','Sin fecha','Trabajadoras y trabajadores de un almacén de empaquetado. Desconocemos la identidad de las personas y el nombre del almacén.'],
  ['epoca11','La plaza de La Aldea','Sin fecha','La plaza antes de las transformaciones que cambiaron el casco del pueblo. La imagen se reproduce como referencia del lugar.'],
  ['epoca12','El equipo de fútbol','Sin fecha','La fotografía de un equipo de fútbol ilustra la historia de La Aldea. Desconocemos la identidad de los retratados.']
]) {
  foto(k,t,f,revistaAldea+' · autoría de la imagen sin precisar',nota,'CC BY-NC 4.0',lugar?'Del lugar':'De época');
  archivo.fotos[k].src='photos/'+k+'.png';
  archivo.fotos[k].publicacion=historiaAldea;
}
for (const [k,t,f,autor,nota,lic] of [
  ['parral','La presa del Parralillo','2 dic 2017','Jan Helebrant','Uno de los tres embalses que ampliaron la superficie de riego de la comunidad de La Aldea.','CC BY-SA 2.0'],
  ['manchas','La orilla de La Aldea','7 jul 2012','Jarek Prokop','El litoral al que bajaron los alumnos de Los Espinos en una excursión a principios de 1958. La vista es posterior.','CC BY 3.0'],
  ['esperanza','Calle La Esperanza','7 jul 2012','Jarek Prokop','Una calle del casco de La Aldea, como referencia del pueblo. La calle dedicada al maestro queda en otro punto.','CC BY 3.0'],
  ['pueblo','Entre las montañas del valle','7 jul 2012','Jarek Prokop','Vista de La Aldea y su entorno agrícola desde el pueblo.','CC BY 3.0'],
  ['plaza','Un rincón del casco','7 jul 2012','Jarek Prokop','Casas y palmeras en el núcleo de La Aldea de San Nicolás.','CC BY 3.0'],
  ['charca','Las aguas de El Charco','2015','Victor R. Ruiz','El humedal costero de La Aldea. Las Manchas era el nombre con el que el antiguo alumno recordaba este entorno.','CC BY 2.0'],
  ['vertillo','Camino de El Vertillo','12 ene 2022','Gerda Arendt','Un camino del municipio visto en invierno. Fotografía de contexto.','CC BY-SA 4.0'],
  ['puerto','La playa de La Aldea','1 nov 2026','kallerna','El frente marítimo en la actualidad. Durante la primera etapa de la exportación de tomates, los embarques se hacían por mar.','CC BY-SA 4.0']
]) foto(k,t,f,autor,nota,lic,'Del lugar');

Object.assign(archivo.fuentes,{
  familiaS:['Los Sánchez Ojeda y los Ramos León','Testimonio familiar','La familia identifica a los padres y al hermano de don Juan, su matrimonio con Faustina, los seis hijos y los hermanos de ella. Los apodos proceden del mismo testimonio. Queda por cotejar la filiación con las partidas.'],
  doc49:['Fotografía del magisterio de La Aldea','Gobierno de Canarias · pág. 128, doc. 49','En «La escuela depurada», el pie de la foto de 1936 termina con D. Ramos y Bibiano Sánchez. Atribuye a Bibiano cinco años de inhabilitación. Otra publicación transcribe una duración distinta.','https://www.gobiernodecanarias.org/cmsgob1/export/sites/educacion/web/.content/publicaciones/archivos/documento/125-186_posguerra.pdf#page=4'],
  espinos:['El Colegio Libre Adoptado de San Nicolás de Tolentino (1954–1975)','Francisco Suárez Moreno · 2004 · ULPGC','El apartado sobre enseñanza primaria identifica al primer titular de Los Espinos. Las páginas impresas 40 y 41 narran la suspensión y el regreso, y reproducen la fotografía con los nombres de Francisco Ramos y Bibiano Sánchez.',colegioAldea+'#page=37'],
  titulo42:['El nacimiento y el título de Bibiano','BOE · 14 nov 1942 · n.º 318','En la relación provisional de los cursillos de 1935, busca la lista de Las Palmas, número 70. Las columnas de nacimiento y título consignan el 1 de diciembre de 1909 y el 3 de diciembre de 1930.','https://www.boe.es/gazeta/dias/1942/11/14/pdfs/BOE-1942-318.pdf#page=24'],
  titulo44:['Las dos fechas de la lista definitiva de cursillistas','BOE · 18 nov 1944 · pág. 8704','En el n.º 133 de la lista general definitiva de los cursillistas de 1935, las columnas de nacimiento y de título de Bibiano dicen 1 de diciembre de 1909 y 3 de diciembre de 1930.','https://www.boe.es/gazeta/dias/1944/11/18/pdfs/BOE-1944-323.pdf#page=34'],
  aspirante31:['El nombre de un aspirante','Gaceta de Madrid · 15 may 1931 · págs. 757 y 762','Las listas de admitidos a las oposiciones libres de ingreso en el Magisterio comienzan en la página 757. En la 762, Bibiano figura con el 44 entre los varones de Las Palmas.','https://www.boe.es/gazeta/dias/1931/05/15/pdfs/GMD-1931-135.pdf#page=22'],
  gaceta36:['Los maestros de Las Palmas','Gaceta de Madrid · 15 mar 1936 · pág. 2110','La orden de 12 de marzo publica la relación de aspirantes propuestos para ocupar plaza tras los cursillos de selección de 1935. Bibiano es el n.º 2 de los maestros de Las Palmas.','https://www.boe.es/gazeta/dias/1936/03/15/pdfs/GMD-1936-75.pdf#page=14'],
  expediente40:['Apertura de expediente a Bibiano Sánchez Ojeda','BOE · anexo de 20 ago 1940 · pág. 3862','El Juzgado Instructor Provincial de Responsabilidades Políticas de Las Palmas lo describe como maestro nacional de treinta años, casado, natural y vecino de San Nicolás. La publicación anuncia la apertura del procedimiento.','https://www.boe.es/gazeta/dias/1940/08/20/pdfs/BOE-U-1940-233.pdf#page=18'],
  depura:['Depuraciones del Magisterio','Escuela Azul · 30 may 1940 · pág. 6 · Hemeroteca de la ULL','El apartado quinto de la orden de 24 de abril, transcrita en la revista, incluye a Bibiano entre los maestros inhabilitados por dos años para el ejercicio en escuelas. No consta aquí el periodo efectivo de separación.','https://veda.bbtk.ull.es/pdf.raw?lang=es&page=6&query=id%3A0004462143&view=hemeroteca#page=1'],
  negrin:['El magisterio de Las Palmas en torno a 1936','Olegario Negrín Fajardo · Tebeto 20 · 2012 · pág. 144','Los números 194 y 195 corresponden a Sánchez, Bibiano, en Los Espinos y Ramos, Francisco, en El Barrio. La lista los identifica por un solo apellido.','https://oai.e-spacio.uned.es/server/api/core/bitstreams/0493bbe3-543d-4bae-b741-ba418c85de02/content#page=20'],
  escuela43:['Bibiano y la escuela de Los Espinos','BOE · 15 ago 1943 · pág. 7968','En el concurso de traslados, turno voluntario, Los Espinos figura tanto en procedencia como en destino. La adjudicación era provisional. La puntuación total de Bibiano fue 4,91082.','https://www.boe.es/gazeta/dias/1943/08/15/pdfs/BOE-1943-227.pdf#page=28'],
  escalafon54:['El ascenso de Bibiano a quinta categoría','BOE · 24 abr 1954 · págs. 2682–2683','El encabezado de la página 2682 explica el ascenso. En la página siguiente, el número de orden de Bibiano es 4.612 y su número de escalafón, 15.079.','https://www.boe.es/gazeta/dias/1954/04/24/pdfs/BOE-1954-114.pdf#page=11'],
  reingreso61:['El escalafón en septiembre de 1961','BOE · 21 nov 1961 · págs. 16510–16511','En el apartado del día 6 de septiembre figura Bibiano como reingresado en Las Palmas, con el número 28.662 bis. La fecha corresponde a la vacante de sueldo. El asiento no dice en qué escuela enseñaba.','https://www.boe.es/boe/dias/1961/11/21/pdfs/A16510-16517.pdf#page=2'],
  alumno:['Las Manchas del Charco','Francisco Suárez Moreno · Artevirgo · 2006','Un alumno recuerda la escuela de La Ladera. En la primera frase llama don Juan Sánchez a Bibiano Sánchez Ojeda y distingue al sustituto que organizó la excursión.','https://artevirgo.blogia.com/2006/030501-paisajes-en-el-recuerdo-i-las-manchas-del-charco.php'],
  calleMaestro:['Una calle para el maestro','Canarias Ahora · 18 jul 2011','La noticia del acuerdo municipal localiza la vía perpendicular a la Subida de Carmita Díaz y recoge el nombre oficial y el nombre familiar de don Juan.','https://www.eldiario.es/canariasahora/politica/aldea-ley-memoria-historica-calles_1_5731251.html'],
  regantes28:['El riego en la Hacienda de La Aldea','FENACORE · Intercuencas, n.º 5 · 2005, pp. 8–9','El apartado sobre 1928 fecha la aprobación de los estatutos y la constitución de la comunidad. Describe las tres presas y la ampliación de las tierras regadas.','https://www.serina.es/empresas/fenacore2/Boletines/PDF%20FENACORE/INTERCUENCAS-5.pdf#page=9'],
  comunidad28:['La Comunidad de Regantes de La Aldea','Comunidad de Regantes · presentación','La propia entidad sitúa su fundación en 1928 y explica la relación con el pleito de La Aldea.','https://www.gmmsoftware.com/escaparate/verpagina.cgi?idpagina=50545'],
  empaquetado:['Breve historia de La Aldea de San Nicolás (II)',revistaAldea+' · 8 abr 2006','En el párrafo sobre los primeros años treinta figura un almacén local de Pedro Sánchez. Falta su segundo apellido. El artículo ilustra los cultivos, la plaza, el puerto y el empaquetado.',historiaAldea],
  hermanos36:['El entierro de dos hermanos Ramos León','Francisco Suárez Moreno · La muerte en la sociedad tradicional · pp. 70–71','La fotografía superior de la página 71 identifica a Ana y Antonio Ramos León. El pie fecha su fallecimiento el 12 de enero de 1936 y el entierro al día siguiente. Tenían 17 y 28 años, respectivamente.','https://www.bienmesabe.org/uploads/publicaciones/libro_muerte_sociedad_tradicional.pdf#page=73'],
  libro10:['Una tragedia familiar en La Plaza, 1936','Referencia bibliográfica · Anroart, 2010','La nota 24 remite a las páginas 161–163 de Accidentes, riesgos laborales y conmociones en la sociedad tradicional. El enlace lleva a la presentación del libro. Queda por consultar ese capítulo.','https://www.bienmesabe.org/noticia/2010/Septiembre/accidentes-riesgos-laborales-y-conmociones-en-la-sociedad-tradicional-una-novedosa-publicacion-en-canarias']
});

persona('donPedro','Pedro','Sánchez','m',2,'Sin fecha','',
  'Pedro Sánchez y María Dolores Ojeda fueron los padres de Bibiano y de Pedro Sánchez Ojeda, según el testimonio de la familia. En la historia del tomate del valle se cita un almacén de Pedro Sánchez. Padre e hijo compartían ese nombre.',
  'epoca9 epoca10 puerto epoca7','familiaS empaquetado','Pedro padre');
persona('doloresO','María Dolores','Ojeda','f',2,'Sin fecha','',
  'En la memoria de sus descendientes aparece junto a su marido, Pedro Sánchez. Sus dos hijos conocidos son Pedro y Bibiano, el maestro al que en La Aldea llamaban don Juan. Falta localizar la partida de matrimonio para completar los apellidos.',
  'epoca11 plaza pueblo','familiaS','María de los Dolores');
persona('bibiano','Bibiano','Sánchez Ojeda','m',3,'1909 · Maestro','aldea',
  'En La Aldea lo llamaban don Juan Sánchez. Nació el 1 de diciembre de 1909 y fue el primer maestro titular de la escuela unitaria de niños de Los Espinos. Tras la suspensión de empleo y sueldo volvió a la escuela. Se casó con Faustina Ramos León y tuvieron seis hijos. Su familia también recuerda su trabajo en el negocio del tomate.',
  'epoca11 epoca10 pueblo manchas charca parral epoca9 esperanza','alumno calleMaestro doc49 espinos titulo42 titulo44 aspirante31 gaceta36 expediente40 depura negrin escuela43 escalafon54 reingreso61 familiaS regantes28 comunidad28 empaquetado','Don Juan Sánchez · Bibiano Juan · maestro · Los Espinos');
persona('pedroO','Pedro','Sánchez Ojeda','m',3,'Sin fecha','',
  'Hermano de don Juan. Su familia lo recuerda por su actividad en los primeros años del negocio familiar de exportación. Un estudio menciona el almacén de un Pedro Sánchez, sin dar el segundo apellido. Falta saber si se refiere a él, a su padre o a otra persona.',
  'epoca10 epoca9 epoca7 puerto epoca5','familiaS empaquetado','Tomates · exportación');
originales['ramos-leon-1936']=archivo.fuentes.hermanos36[3];
foto('ramos-leon-1936','La despedida de Ana y Antonio Ramos León','13 ene 1936',
  'Fotógrafo sin identificar · publicada por Francisco Suárez Moreno, pág. 71',
  'La comitiva sale de la iglesia de La Aldea. La fotografía documenta el entierro de los hermanos. La familia recuerda que Ana y Antonio eran hermanos de Faustina.',
  'Fotografía histórica · autor sin identificar','De época');
archivo.fotos['ramos-leon-1936'].publicacion=archivo.fuentes.hermanos36[3];
archivo.fotos['ramos-leon-1936'].historia='despedida';
persona('anaR','Ana','Ramos León','f',3,'† 12 ene 1936 · 17 años','aldea',
  'Ana era hermana de Faustina y Antonio. Tenía 17 años cuando falleció el 12 de enero de 1936. Al día siguiente, la banda de música acompañó a los dos hermanos a la salida de la iglesia de La Aldea. El pie de la fotografía identifica a ambos por su nombre y apellidos.',
  'ramos-leon-1936 iglesia plaza','familiaS hermanos36 libro10');
persona('antonioR','Antonio','Ramos León','m',3,'† 12 ene 1936 · 28 años','aldea',
  'Antonio era hermano de Ana y de Faustina. Murió a los 28 años el 12 de enero de 1936, el mismo día que Ana. La fotografía de la salida de la iglesia recoge la despedida de ambos hermanos al día siguiente.',
  'ramos-leon-1936 iglesia plaza','familiaS hermanos36 libro10');
persona('alfonsoR','Alfonso','Ramos León','m',3,'Sin fecha','',
  'El nombre de Alfonso se conserva entre los recuerdos de los hermanos de Faustina. Para completar su historia faltan una partida que recoja los nombres de sus padres y una fecha contrastada.',
  'pueblo epoca11 vertillo','familiaS');
persona('pepeO','Pepe','Ojeda','m',3,'Sin fecha','',
  'Marido de María del Carmen Ramos León, conocida en la familia como Titi Carmen. Sus parientes lo recuerdan como Pepe Ojeda del Hoyo. Aún hay que aclarar si «del Hoyo» era un apellido o una referencia al lugar.',
  'esperanza epoca11 vertillo','familiaS','Pepe Ojeda del Hoyo');
Object.assign(archivo.familias,{
  ojeda:{titulo:'Sánchez Ojeda',padres:['donPedro','doloresO'],hijos:['bibiano','pedroO'],fuente:'familiaS'},
  sanchez:{titulo:'Sánchez Ramos',padres:['bibiano','faustina'],hijos:[],total:6,fuente:'familiaS'},
  ojedaR:{titulo:'Ojeda y Ramos',padres:['pepeO','carmen'],hijos:[],fuente:'familiaS'}
});
archivo.familias.leon.hijos.push('anaR','antonioR','alfonsoR');
archivo.familias.leon.porHijo={anaR:'familiaS',antonioR:'familiaS',alfonsoR:'familiaS'};
enriquecer('carmen','epoca11 esperanza','familiaS',
  'Titi Carmen era hermana de Faustina y se casó con Pepe Ojeda, según recuerda la familia. Su tía paterna también se llamaba María del Carmen y llevaba los apellidos Ramos Díaz.');
archivo.personas.carmen.alias='Titi Carmen';
enriquecer('faustina','epoca11 epoca9 pueblo','familiaS',
  'Faustina nació en La Aldea. Era hermana de Paco, el maestro que se marchó a Cuba, y de Titi Carmen. Se casó con Bibiano Sánchez Ojeda, a quien todos conocían como don Juan. La familia recuerda a sus seis hijos. El año de nacimiento de Faustina procede de FamilySearch y queda por cotejarlo con su partida.');
enriquecer('paco',archivo.personas.paco.fotos[0]+' epoca11','negrin');
enriquecer('juan',archivo.personas.juan.fotos[0]+' epoca8 parral','regantes28 comunidad28');
archivo.personas.paco.fotos.push('epoca12');
archivo.fotoDeGrupo.bibiano=archivo.fotoDeGrupo.ramos=['Francisco y Bibiano · documento 49, pág. 128',archivo.fuentes.doc49[3]];
archivo.personas.ramos.fuentes.push('doc49','espinos');
archivo.fuentes.oficios=['Los oficios de María Magdalena y Francisco','Testimonio familiar','Su familia recuerda a María Magdalena como sastre y a su marido, Francisco Ramos Díaz, como maestro. El oficio de cada uno se recoge por separado de las menciones de archivo.'];
enriquecer('magdalena','epoca11 plaza','oficios familiaS',
  'María Magdalena León Llarena era sastre. Así la recuerdan en casa. Era hermana de Juan, el cura León, y se casó con el maestro Francisco Ramos Díaz. La genealogía familiar sitúa la boda en La Aldea en 1892. Entre sus hijos estaban Faustina, Titi Carmen y Paco.');
archivo.personas.magdalena.alias='Magdalena · sastre';
enriquecer('ramos','epoca11 pueblo','oficios familiaS',
  'La familia recuerda a Francisco Ramos Díaz como maestro. El 18 de mayo de 1892 se casó en La Aldea con María Magdalena León Llarena, según el árbol consultado. Su hijo Francisco Ramos León, conocido como Paco, también se dedicó a la enseñanza y llegó a dirigir un colegio en La Habana.');
archivo.personas.ramos.alias='Maestro · padre de Faustina';


Object.assign(originales,{
  "anden": "https://commons.wikimedia.org/wiki/File:Riscos_del_And%C3%A9n_Verde_-_panoramio.jpg",
  "balcon": "https://commons.wikimedia.org/wiki/File:03_Costa_del_And%C3%A9n_Verde,_des_del_mirador_del_Balc%C3%B3n.jpg",
  "banquillos": "https://commons.wikimedia.org/wiki/File:02_Los_Banquillos,_des_del_mirador_del_Balc%C3%B3n.jpg",
  "dragon": "https://commons.wikimedia.org/wiki/File:Cola_de_Drag%C3%B3n_(_punta_de_la_Aldea)-_Agaete_-_Gran_Canaria_(5265747773).jpg",
  "gc200": "https://commons.wikimedia.org/wiki/File:GC-200,_El_Risco,_Canarias,_Espa%C3%B1a_-_panoramio_(1).jpg"
});
archivo.anden=['balcon','anden','banquillos','dragon','gc200'];
foto('balcon','El Andén Verde desde El Balcón','26 mar 2009','Enric','Mirando desde el mirador del Balcón hacia la costa del Andén Verde. La carretera de La Aldea tuvo que salvar estos acantilados.','CC BY-SA 4.0','Del lugar');
foto('anden','Riscos del Andén Verde','25 abr 2010','Canarina','Los riscos vistos desde tierra. Sobre estas laderas se abrió paso el camino entre el valle y el norte de la isla.','CC BY-SA 3.0','Del lugar');
foto('banquillos','Los Banquillos desde El Balcón','26 mar 2009','Enric','La vista en la otra dirección desde el mirador. Los entrantes y salientes de la costa se suceden hacia La Aldea.','CC BY-SA 4.0','Del lugar');
foto('dragon','La Cola de Dragón','16 dic 2010','El Coleccionista de Instantes Fotografía & Video','El perfil de la Punta de La Aldea sobre el mar, en una fotografía tomada en invierno.','CC BY-SA 2.0','Del lugar');
foto('gc200','El mar desde la GC-200','24 may 2011','Anka D.','La costa vista desde la antigua carretera, en el entorno de El Risco y del mirador.','CC BY 3.0','Del lugar');

Object.assign(archivo.fuentes,{
  palmar21:['La escuela de Huertas Palmar, Teror','Gaceta de Madrid · anexo 1 · 6 ene 1921','La Sección de Primera Enseñanza de Gran Canaria adjudicó una escuela en propiedad a Francisco Ramos Díaz, interino, n.º 17 de la lista. El anuncio lleva fecha de 30 de noviembre de 1920.','https://www.boe.es/gazeta/dias/1921/01/06/pdfs/C00041-00056.pdf#page=3'],
  hoyo26:['De Teror a Hoyo de Tocodomán','Gaceta de Madrid · 10 feb 1926 · pág. 744','En el último nombramiento provisional del primer turno, Francisco Ramos Díaz figura con el n.º 4.504, en excedencia de Huertas del Palmar, Teror. Su destino es Hoyo de Tocodomán, San Nicolás. Lectura comprobada en el facsímil.','https://www.boe.es/gazeta/dias/1926/02/10/pdfs/GMD-1926-41.pdf#page=24'],
  retorno26:['El reingreso del maestro número 4.504','Gaceta de Madrid · 8 nov 1926 · apartado sexto','El listado de maestros del segundo escalafón con escuela adjudicada en propiedad por reingreso incluye a Francisco Ramos Díaz. El sueldo indicado es de 2.000 pesetas.','https://www.boe.es/gazeta/dias/1926/11/08/pdfs/GMD-1926-312.pdf#page=3'],
  registrosEN:['Registros de expedientes de la Escuela Normal','Archivo de la ULPGC · ES 35017 AULPGC / EN-3-3.4','El catálogo describe siete libros del alumnado, de 1853 a 1931. La consulta del asiento de Francisco permitiría comparar su filiación con las partidas familiares. Es una guía de archivo.','https://archivo.ulpgc.es/index.php/en-3-4'],
  viaAldea:['Los acantilados y el trazado de la GC-200','Francisco Suárez Moreno · Foro El Roque Aldeano, 2014 · pp. 5–7','El estudio sobre la carretera de Agaete a La Aldea sitúa las obras en el Andén Verde. La página 6 reúne una perspectiva de la costa y la fotografía de los acantilados.','https://mdc.ulpgc.es/files/original/fd8f39042a79045b5847279a3372ca7b10be344e.pdf#page=6'],
  nuevaVia:['La carretera que conoció don Celestino','Infonortedigital · 7 abr 2017','La crónica recoge el recuerdo de un trabajador de Correos en vísperas de cumplir cien años y las imágenes de la apertura del nuevo tramo de El Risco al Andén Verde.','https://infonortedigital.com/archive/111283/la-aldea-pone-un-pie-en-el-siglo-xxi'],
  marinita:['Marinita y Paco Ventura','Testimonio familiar','Los sobrinos recuerdan a Marina como Marinita o Titi Marina. Su marido era Paco Ventura. Falta confirmar los nombres completos del matrimonio en el registro civil.']
});
archivo.fuentes.normal[3]=colegioAldea+'#page=30';
archivo.fuentes.normal[2]='Suárez Moreno cita a Francisco Ramos Díaz entre los maestros naturales de La Aldea formados en Las Palmas. Lo sitúa en 1887 y a los hermanos José y Pedro León Llarena en 1888. El libro no detalla los parentescos de los tres.';
enriquecer('ramos','epoca11','palmar21 hoyo26 retorno26 registrosEN');
enriquecer('bibiano','epoca11 balcon','viaAldea nuevaVia');
enriquecer('faustina','balcon banquillos dragon gc200 anden','viaAldea nuevaVia');
enriquecer('marina','plaza balcon','marinita',
  'Para sus sobrinos era Marinita o Titi Marina. La familia la recuerda junto a su marido, Paco Ventura. En el árbol de FamilySearch su segundo nombre aparece escrito «Edubigis». Queda por comprobar cómo se inscribió en su partida.');
archivo.personas.marina.alias='Marinita · Titi Marina · Eduvige · Eduvigis';
persona('ventura','Paco','Ventura','m',3,'Sin fecha','',
  'Los sobrinos de Marinita la recuerdan junto a su marido, Paco Ventura. La partida de matrimonio permitiría conocer su nombre registral y su segundo apellido.',
  'banquillos plaza epoca11','marinita');
archivo.familias.ventura={titulo:'Marina y Paco',padres:['marina','ventura'],hijos:[],fuente:'marinita'};

const nuevasHistorias=archivo.historias.length;
relato('oficios','María Magdalena, sastre. Francisco, maestro','La Aldea y Teror · 1887–1926','epoca11 teatro','magdalena ramos faustina paco marina carmen','oficios registro normal palmar21 hoyo26 retorno26 registrosEN marinita familiaS',[
  'Los descendientes de María Magdalena León Llarena recuerdan que era sastre. Su marido, Francisco Ramos Díaz, era maestro. Uno de sus hijos, Paco, seguiría sus pasos al otro lado del Atlántico.',
  'Francisco Suárez Moreno recoge los nombres de varios maestros nacidos en La Aldea que estudiaron en la Escuela Normal de Las Palmas. Junto al de Francisco Ramos Díaz figura el año 1887. Cinco años después, el árbol familiar sitúa su boda con María Magdalena en La Aldea.',
  'Una escuela recién creada en Teror permite seguir el rastro de un maestro de ese mismo nombre. En noviembre de 1920 se le adjudicó la plaza de Huertas Palmar. La noticia salió en la Gaceta en enero de 1921.',
  'En la página 744 del número del 10 de febrero de 1926 hay que bajar por la primera columna hasta el final del primer turno. Allí figura Francisco Ramos Díaz, excedente de Huertas del Palmar, con un nombramiento provisional para Hoyo de Tocodomán, en San Nicolás. En noviembre reaparece su número de escalafón, el 4.504, entre los maestros que reingresan.',
  'Dos de las hijas del matrimonio aparecen en el relato familiar con los nombres que les daban los sobrinos. A Marina la llamaban Marinita o Titi Marina, y a María del Carmen, Titi Carmen. Sus maridos eran Paco Ventura y Pepe Ojeda, respectivamente.'
], 'El nombre, el oficio y el pueblo coinciden. Para atribuir al padre de Faustina todos los destinos del maestro 4.504 falta comparar su expediente con la filiación familiar. Las publicaciones tampoco explican el motivo de la excedencia.');
relato('maestros','El padre y el marido de Faustina en una foto','La Aldea · años treinta','magisterio-aldea epoca11','bibiano ramos faustina','doc49 espinos negrin titulo42 titulo44 aspirante31 gaceta36 familiaS alumno',[
  'En el extremo derecho de la fotografía está Bibiano Sánchez Ojeda, el abuelo de Diego, a quien en casa llamaban Papá Juan. A su lado, con sombrero, Diego reconoce a Francisco Ramos Díaz. Son el marido y el padre de Faustina Ramos León.',
  'Para encontrar a don Juan en los papeles hay que buscar a Bibiano Sánchez Ojeda. Dos relaciones oficiales coinciden en que nació el 1 de diciembre de 1909. La fecha de su título, el 3 de diciembre de 1930, cae dos días después de que cumpliera veintiún años.',
  'En mayo de 1931 apareció en la Gaceta como aspirante. En el curso 1933–1934, al dividirse la escuela mixta de Los Espinos en dos unitarias, Bibiano fue el primer titular de la de niños. El establecimiento ya llevaba una década abierto. El libro de Francisco Suárez también conserva una foto de la escuela mixta con la maestra Concha Romero.',
  'En el documento 49 del Gobierno de Canarias, el pie de 1936 enumera a ocho personas y termina con D. Ramos y Bibiano Sánchez. En la historia escolar de Francisco Suárez Moreno, el grupo se fecha hacia 1934–1935 y se enumeran nueve personas. El cronista identifica a los dos últimos por sus escuelas, Francisco Ramos en El Barrio y Bibiano Sánchez en Los Espinos. Queda abierta la fecha exacta de la toma.'
], 'En el documento del Gobierno de Canarias la fotografía está en la página impresa 128. En el libro de Suárez Moreno, el pie detallado se lee en la 41. Las vistas del pueblo que acompañan el relato son imágenes de contexto.');
relato('sancion','La vuelta a Los Espinos','La Aldea · 1940–1961','esperanza pueblo','bibiano','expediente40 depura doc49 espinos escuela43 escalafon54 reingreso61 negrin',[
  'El 20 de agosto de 1940, entre los nombres de un anuncio del Juzgado de Responsabilidades Políticas de Las Palmas, aparece Bibiano Sánchez Ojeda. Tenía treinta años, estaba casado y era maestro nacional. El anuncio lo sitúa en su pueblo de origen, San Nicolás.',
  'Aquella publicación da cuenta de la apertura de un procedimiento. Para saber qué le ocurrió en la escuela hay que acudir a la documentación de la depuración del magisterio. El historiador Francisco Suárez Moreno señala que lo suspendieron de empleo y sueldo y que, una vez readmitido, volvió a su escuela.',
  'Dos textos difieren sobre la sanción. La disposición transcrita en la prensa del magisterio recoge dos años de inhabilitación. El pie de la foto que publicó el Gobierno de Canarias indica cinco. Ninguna de las dos cifras basta para reconstruir cuánto tiempo estuvo fuera del aula.',
  'El BOE de 1943 vuelve a reunir el nombre de Bibiano y el de Los Espinos. En 1954 ascendió a la quinta categoría del escalafón. Según el cronista, cambió de destino en 1958. La relación de ascensos de septiembre de 1961 lo sitúa en Las Palmas y lo describe como reingresado.'
], 'El expediente de responsabilidades políticas y la depuración docente son dos procedimientos distintos. Para cerrar las fechas hacen falta la resolución completa y la hoja de servicios.');
relato('excursion','Una peseta y media para la guagua','Las Manchas del Charco · 1958','charca manchas','bibiano','alumno calleMaestro espinos',[
  'Francisco Suárez Moreno, que acabaría escribiendo la historia escolar de La Aldea, cuenta que una mañana pidió en casa el dinero de la guagua. La clase de Los Espinos se iba de excursión. La guagua costaba una peseta y media. Del cajón de la tienda de sus padres sacó tres.',
  'Con la diferencia compró en La Ladera un bocadillo de chorizo de Teror, que en casa le tenían prohibido. Cuando años después contó la historia a sus padres, se echaron a reír.',
  'En los primeros meses de 1958 había llovido mucho. En Las Manchas, entre los tarahales de El Charco, los chiquillos se quedaron sin agua. Encontraron cerca de la fábrica de ron unos montones de caña recién molida y se pusieron a chupar el bagazo.',
  'El antiguo alumno recuerda muy bien a los dos maestros. El titular era Bibiano Sánchez Ojeda, don Juan Sánchez. Quien propuso y dirigió aquella excursión fue su sustituto, don Néstor León.',
  'En julio de 2011, la noticia sobre el cambio de nombre de varias calles de La Aldea volvió a reunir los dos nombres. La vía perpendicular a la Subida de Carmita Díaz iba a recibir el de Maestro don Bibiano Sánchez Ojeda.'
]);
relato('anden','La carretera del Andén Verde','Agaete y La Aldea · 1924–2017','balcon banquillos','faustina bibiano','viaAldea nuevaVia empaquetado',[
  'Cuando Faustina y don Juan eran jóvenes, la carretera a Agaete todavía estaba en obras. La historia de su generación se entiende mejor desde el mirador del Balcón. A un lado se ve cómo la pared del Andén Verde cae al mar. Al otro se recorta la silueta de Los Banquillos.',
  'Al acercarse a El Risco, el antiguo camino real se apartaba del litoral. Para la carretera se eligió la costa. Francisco Suárez Moreno cuenta que hubo obreros que trabajaron colgados sobre el acantilado. En la fotografía de su estudio se puede seguir la línea de la vía a más de quinientos metros sobre el mar.',
  'El primer paso se abrió en 1939, en condiciones precarias. La carretera completa tardó hasta 1954. Antes de que los camiones pudieran recorrerla, las cajas de tomates ya salían del valle en barco.',
  'El 7 de abril de 2017 entraron en servicio siete kilómetros de la nueva carretera entre El Risco y el Andén Verde. Entre los vecinos estaba don Celestino, el de Correos. Al día siguiente cumplía cien años y todavía recordaba lo que costaba hacer el trayecto por la carretera vieja.'
], 'Las cinco vistas del álbum muestran el paisaje de esta generación. La fotografía del trazado y la explicación de las obras están en la página 6 del estudio.');
relato('almacen','Dos Pedro y un almacén de tomates','La Aldea · años treinta','epoca10 epoca9','pedroO donPedro bibiano doloresO','empaquetado familiaS',[
  'En la historia de los primeros almacenes de empaquetado de La Aldea se lee un nombre conocido en la familia. Entre Antonio Quintana y Basilio Álamo, el cronista menciona a Pedro Sánchez.',
  'El dato encaja con un recuerdo de los Sánchez Ojeda. Pedro, hermano de don Juan, estuvo en los comienzos de la exportación familiar. También recuerdan a don Juan como empresario del tomate. Pero Pedro y su padre compartían el nombre y el primer apellido, y la relación de almacenes omite el segundo apellido.',
  'El tomate ya se exportaba por mar antes de que se abriera la carretera. Tras el pleito por la tierra, en la campaña de 1927 a 1928 volvieron a salir los envíos del valle. A principios de la década siguiente, junto a las casas extranjeras, tomaron impulso los almacenes locales.'
], 'La fotografía de las cajas ilustra el trabajo de empaquetado. Para identificar al titular del almacén servirían una factura con los dos apellidos o una matrícula industrial de la época.');
relato('agua','El turno del agua','La Aldea · 1927–1928','parral epoca8','bibiano juan','regantes28 comunidad28 gaceta titulo42 familiaS',[
  'Cada quince días, el turno de riego recorría el valle. El tiempo de agua de cada agricultor dependía de la superficie de su finca. Los estatutos vinculaban el derecho al agua con la tierra que regaba.',
  'En marzo de 1927, tras la visita de Galo Ponte, se publicó el decreto que resolvía el pleito. El artículo 3 incluía a Juan León Llarena, hermano de María Magdalena. El artículo 10 abría el camino para organizar el riego.',
  'Los estatutos se aprobaron el 27 de febrero de 1928 y la comunidad se constituyó el 13 de marzo. Con las presas de Caidero de la Niña, Parralillo y Siberio, las 350 fanegadas iniciales llegarían a ser unas 1.016.',
  'En la familia se recuerda que don Juan Sánchez participó en la historia de los regantes. Cuando se constituyó la comunidad tenía dieciocho años. El papel que pudo desempeñar, en aquel momento o más tarde, sigue por documentar.'
], 'El acta de constitución y los libros de juntas de la Comunidad y del Sindicato de Riegos podrían aclarar su papel.');
relato('despedida','Ana y Antonio Ramos León','La Aldea · 12 y 13 de enero de 1936','ramos-leon-1936 iglesia','anaR antonioR faustina','hermanos36 libro10 familiaS',[
  'Ana tenía 17 años y Antonio, 28. Los dos hermanos de Faustina fallecieron el 12 de enero de 1936. Al día siguiente, la banda de música de La Aldea acompañó a la familia en la despedida a la salida de la iglesia.',
  'En la fotografía se ven las coronas y la cruz que encabezaba el cortejo. Francisco Suárez Moreno describe la ceremonia como un entierro de primera clase. Los dos ataúdes eran blancos y, según el pie de la imagen, acompañaron a los hermanos hombres y niños del pueblo.',
  'En la familia de Faustina, el recuerdo de Ana pasó a la siguiente generación. Pensaron en darle su nombre a la primera hija, Mari Lola. Finalmente lo recibió Ana María, la cuarta de los seis hermanos Sánchez Ramos.'
], 'La página 70 remite en su nota 24 a «Una tragedia familiar en La Plaza, 1936», en las páginas 161–163 de otro libro del autor. Queda pendiente consultar ese capítulo para conocer las circunstancias del fallecimiento.');
archivo.historias.unshift(...archivo.historias.splice(nuevasHistorias));


// Una fecha de publicación o un acontecimiento del valle no prueban una residencia.
hito(1887,0,'Un maestro de La Aldea en la Escuela Normal','Suárez Moreno asocia 1887 al maestro Francisco Ramos Díaz, natural de La Aldea, en la Escuela Normal de Las Palmas. Falta cotejar la filiación del expediente.','ramos','palmas','normal','teatro','Identificación probable');
hito(1909,0,'Nace Bibiano Sánchez Ojeda','Dos publicaciones del BOE sitúan su nacimiento el 1 de diciembre. Un anuncio de 1940 lo identifica como natural de San Nicolás.','bibiano','aldea','titulo42','epoca11','Registro oficial');
archivo.hitos.at(-1).otras=['titulo44','expediente40'];
hito(1921,0,'Una escuela en Huertas Palmar','La Gaceta publica el 6 de enero una adjudicación a Francisco Ramos Díaz, firmada en noviembre de 1920. El vínculo del maestro con esta familia está en estudio.','ramos','','palmar21','pueblo','Identificación probable');
hito(1926,0,'Un destino en Hoyo de Tocodomán','La Gaceta recoge el nombramiento provisional del maestro Francisco Ramos Díaz para esta escuela de San Nicolás. La referencia de noviembre coincide en el número 4.504.','ramos','aldea','hoyo26','epoca11','Identificación probable');
archivo.hitos.at(-1).otras=['retorno26'];
hito(1928,0,'Se constituye la Comunidad de Regantes','El 13 de marzo se constituyó la comunidad tras la aprobación de sus estatutos en febrero. El vínculo de Bibiano con la entidad sigue pendiente de prueba.','bibiano','aldea','regantes28','parral','Historia local');
hito(1930,0,'El título de don Juan','El BOE da el 3 de diciembre de 1930 como fecha del título de maestro de Bibiano, dos días después de cumplir veintiún años.','bibiano','','titulo44','epoca11','Registro oficial');
hito(1931,0,'El aspirante número 44','La Gaceta del 15 de mayo incluye a Bibiano entre los aspirantes de Las Palmas.','bibiano','','aspirante31','pueblo','Gaceta de Madrid');
hito(1933,1934,'El maestro de Los Espinos','Cuando la escuela mixta se desdobló, Bibiano fue el primer titular de la unitaria de niños.','bibiano','aldea','espinos','epoca11','Historia escolar');
hito(1936,0,'La despedida de Ana y Antonio','Ana y Antonio Ramos León fallecieron el 12 de enero y fueron enterrados al día siguiente en La Aldea.','anaR antonioR','aldea','hermanos36','ramos-leon-1936','Fotografía histórica');
hito(1936,0,'El maestro en la Gaceta de marzo','En los cursillos de selección de 1935, Bibiano aparece como segundo de los maestros de Las Palmas propuestos para plaza en la Gaceta del 15 de marzo de 1936.','bibiano','','gaceta36','pueblo','Gaceta de Madrid');
hito(1940,0,'Anuncio de responsabilidades políticas','El anexo del BOE del 20 de agosto menciona al maestro nacional como vecino de San Nicolás. El anuncio solo acredita la apertura del expediente.','bibiano','aldea','expediente40','epoca11','Registro oficial');
hito(1943,0,'Los Espinos en el BOE','Los Espinos aparece dos veces en la fila de Bibiano, como escuela de procedencia y como destino provisional en el concurso de traslados.','bibiano','aldea','escuela43','pueblo','Registro oficial');
hito(1954,0,'El ascenso a quinta categoría','La orden de 12 de marzo surtió efecto el 1 de enero. El nombre de Bibiano se publicó en abril con el número de escalafón 15.079.','bibiano','','escalafon54','plaza','Registro oficial');
hito(1958,0,'El último año en la escuela','El cronista sitúa en este año el cambio de destino de don Juan. Su recuerdo de la excursión con don Néstor identifica a Bibiano como titular de la escuela.','bibiano','aldea','espinos','charca','Historia escolar');
archivo.hitos.at(-1).otras=['alumno'];
hito(1961,0,'El número 28.662 bis en Las Palmas','El BOE de noviembre sitúa a Bibiano en las vacantes de sueldo del 6 de septiembre. La palabra reingresado acompaña su nombre. Quedan por localizar la fecha de reincorporación y la escuela.','bibiano','','reingreso61','esperanza','Registro oficial');
hito(2011,0,'Una calle para don Juan','En julio se da a conocer la denominación de Maestro don Bibiano Sánchez Ojeda para una calle junto a la Subida de Carmita Díaz. La imagen muestra el casco de La Aldea.','bibiano','aldea','calleMaestro','plaza','Homenaje municipal');

const piezasAldea=[
 ['hoyo26','registro','10 feb 1926 · pág. 744','En la primera columna, justo antes del segundo turno, busca 4.504. Se leen el destino de origen en Teror y el de San Nicolás.','ramos','oficios'],
 ['doc49','foto','Pág. 128 · doc. 49','Diego identifica en el extremo derecho a Bibiano Sánchez Ojeda y, a su lado, con sombrero, a Francisco Ramos Díaz. El pie impreso cita solo el apellido de este último.','bibiano ramos','maestros'],
 ['viaAldea','foto','Pág. 6 · Andén Verde','La imagen inferior señala por dónde se abrió el paso de la carretera. El pie explica cómo trabajaron los obreros en la pared.','faustina bibiano','anden'],
 ['alumno','voz','1958 · relato de un alumno','En el primer párrafo se reconoce a don Juan y al maestro sustituto. Más adelante se cuenta lo que ocurrió con el dinero de la guagua.','bibiano','excursion'],
 ['empaquetado','foto','Años treinta · almacenes','Busca «Pedro Sánchez» bajo la imagen de los tomateros. El texto da un solo apellido. Más abajo aparece una foto del empaquetado.','pedroO donPedro bibiano','almacen'],
 ['titulo42','registro','14 nov 1942 · fila 70','Busca el nombre completo de Bibiano y lee juntas las columnas de nacimiento y de título.','bibiano','maestros'],
 ['expediente40','registro','20 ago 1940 · pág. 3862','El anuncio del juzgado indica profesión, edad, estado civil y vecindad. No contiene la resolución.','bibiano','sancion'],
 ['regantes28','registro','N.º 5 · pp. 8–9','El apartado sobre 1928 distingue la aprobación de estatutos del día de constitución de la comunidad.','bibiano juan','agua'],
 ['hermanos36','foto','13 ene 1936 · pág. 71','Fotografía funeraria. El pie de la imagen superior da dos edades. En la nota 24 de la página anterior figura otra referencia sobre el caso.','anaR antonioR','despedida'],
 ['palmar21','registro','6 ene 1921 · anexo 1','Busca la Sección de Gran Canaria y el número 17. El anuncio, firmado en noviembre de 1920, atribuye la plaza al maestro Francisco Ramos Díaz.','ramos','oficios'],
 ['retorno26','registro','8 nov 1926 · aptdo. 6','En el grupo de maestros del segundo escalafón se repite el 4.504 junto al nombre de Francisco.','ramos','oficios'],
 ['espinos','foto','Págs. 34 y 40–41','El libro reproduce una foto de la antigua escuela mixta con Concha Romero. En la página 41 se identifican, de izquierda a derecha, los maestros del pueblo.','bibiano ramos','maestros'],
 ['depura','registro','Pág. 6 · apartado quinto','El texto de la disposición habla de dos años de inhabilitación. Compara esa cifra con la del pie de la foto del magisterio.','bibiano','sancion'],
 ['calleMaestro','registro','18 jul 2011 · callejero','Al final de la noticia se identifica la vía y aparecen juntos el nombre oficial del maestro y el que se usaba en La Aldea.','bibiano','excursion'],
 ['nuevaVia','voz','7 abr 2017 · apertura','El testimonio de don Celestino, el de Correos, acompaña las imágenes de la inauguración.','faustina bibiano','anden'],
 ['titulo44','registro','18 nov 1944 · pág. 8704','El asiento 133 vuelve a dar las dos fechas del documento de 1942.','bibiano','maestros']
];
archivo.documentos.unshift(...piezasAldea.map(([ref,tipo,lugar,nota,ids,historia])=>({ref,tipo,lugar,nota,personas:ids.split(' '),historia})));

